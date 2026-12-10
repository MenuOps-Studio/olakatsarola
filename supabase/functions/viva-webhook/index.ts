import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

async function getVivaAccessToken(
  accountsUrl: string,
  clientId: string,
  clientSecret: string
): Promise<string | null> {
  const res = await fetch(`${accountsUrl}/connect/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
    },
    body: "grant_type=client_credentials",
  });

  if (!res.ok) {
    console.error("Viva Webhook OAuth Error:", res.status, await res.text());
    return null;
  }

  const data = await res.json();
  return data?.access_token ?? null;
}

Deno.serve(async (req) => {
  // 1. GET Request: Επαλήθευση (Verification) από τη Viva
  if (req.method === "GET") {
    const webhookKey = Deno.env.get("VIVA_WEBHOOK_KEY")?.trim();

    if (!webhookKey) {
      return new Response(
        JSON.stringify({ error: "Missing VIVA_WEBHOOK_KEY" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(JSON.stringify({ Key: webhookKey }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. POST Request: Ειδοποίηση πληρωμής από τη Viva (με server-to-server επιβεβαίωση)
  if (req.method === "POST") {
    try {
      const payload = await req.json();
      const eventTypeId = payload?.EventTypeId;
      const eventData = payload?.EventData;

      // Αγνοούμε events που δεν μας αφορούν
      if (eventTypeId !== 1796 && eventTypeId !== 1798) {
        return new Response("OK", { status: 200 });
      }

      const transactionId =
        typeof eventData?.TransactionId === "string"
          ? eventData.TransactionId.trim()
          : null;

      if (!transactionId) {
        console.warn("Webhook ignored: missing TransactionId");
        return new Response("OK", { status: 200 });
      }

      const isDemo = Deno.env.get("VIVA_ENV")?.trim() === "demo";
      const ACCOUNTS_URL = isDemo
        ? "https://demo-accounts.vivapayments.com"
        : "https://accounts.vivapayments.com";
      const API_URL = isDemo
        ? "https://demo-api.vivapayments.com"
        : "https://api.vivapayments.com";

      const clientId = Deno.env.get("VIVA_CLIENT_ID")?.trim();
      const clientSecret = Deno.env.get("VIVA_CLIENT_SECRET")?.trim();

      if (!clientId || !clientSecret) {
        console.error("Missing VIVA_CLIENT_ID or VIVA_CLIENT_SECRET");
        return new Response("Server misconfigured", { status: 500 });
      }

      // Επιστρέφουμε 500 σε προσωρινό σφάλμα της Viva ώστε να ξαναπροσπαθήσει αυτόματα
      const accessToken = await getVivaAccessToken(
        ACCOUNTS_URL,
        clientId,
        clientSecret
      );
      if (!accessToken) {
        return new Response("Viva Auth Error", { status: 500 });
      }

      // Επιβεβαίωση συναλλαγής απευθείας από το API της Viva
      const txRes = await fetch(
        `${API_URL}/checkout/v2/transactions/${encodeURIComponent(transactionId)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      // Αν η Viva πει 400/404, το TransactionId είναι ψεύτικο/άγνωστο -> αγνοούμε
      if (txRes.status === 400 || txRes.status === 404) {
        console.warn("Security: Invalid/unknown Viva transactionId:", transactionId);
        return new Response("OK", { status: 200 });
      }

      if (!txRes.ok) {
        console.error("Viva Transaction Lookup Failed:", txRes.status, await txRes.text());
        return new Response("Viva API Error", { status: 500 });
      }

      const tx = await txRes.json();

      // Χρησιμοποιούμε ΜΟΝΟ τα επαληθευμένα δεδομένα που επέστρεψε η Viva
      const verifiedStatusId = String(tx?.statusId || "");
      const verifiedOrderCode = tx?.orderCode ? String(tx.orderCode) : null;
      const verifiedMerchantTrns =
        typeof tx?.merchantTrns === "string" ? tx.merchantTrns : null;
      const verifiedAmountEuros = Number(tx?.amount);

      console.log("Verified Viva Transaction:", {
        eventTypeId,
        transactionId,
        verifiedStatusId,
        verifiedOrderCode,
        verifiedAmountEuros,
      });

      let fallbackOrderId: number | null = null;
      if (verifiedMerchantTrns?.startsWith("order_")) {
        const parsed = Number(verifiedMerchantTrns.replace("order_", ""));
        if (!Number.isNaN(parsed)) fallbackOrderId = parsed;
      }

      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
      );

      // Εύρεση της παραγγελίας στη βάση
      let orderQuery = supabase
        .from("orders")
        .select("id, total_amount, payment_status, viva_order_code");

      if (verifiedOrderCode) {
        orderQuery = orderQuery.eq("viva_order_code", verifiedOrderCode);
      } else if (fallbackOrderId) {
        orderQuery = orderQuery.eq("id", fallbackOrderId);
      } else {
        console.warn("Webhook ignored: no order identifier in verified tx");
        return new Response("OK", { status: 200 });
      }

      const { data: order, error: fetchError } = await orderQuery.maybeSingle();

      if (fetchError || !order) {
        console.warn("Order not found for verified Viva tx:", {
          verifiedOrderCode,
          fallbackOrderId,
          fetchError,
        });
        return new Response("OK", { status: 200 });
      }

      // Event 1796: Επιτυχής πληρωμή
      if (eventTypeId === 1796) {
        if (verifiedStatusId !== "F") {
          console.warn(
            "Security: 1796 ignored because Viva statusId is not F:",
            verifiedStatusId
          );
          return new Response("OK", { status: 200 });
        }

        const expectedCents = Math.round(Number(order.total_amount || 0) * 100);
        const paidCents = Math.round(verifiedAmountEuros * 100);

        if (
          !Number.isFinite(paidCents) ||
          Math.abs(paidCents - expectedCents) > 1
        ) {
          console.error("Security: Amount mismatch!", {
            orderId: order.id,
            expectedCents,
            paidCents,
            transactionId,
          });
          return new Response("OK", { status: 200 });
        }

        if (order.payment_status === "PAID") {
          return new Response("OK", { status: 200 });
        }

        const { error: updateError } = await supabase
          .from("orders")
          .update({
            payment_status: "PAID",
            viva_transaction_id: transactionId,
            paid_at: new Date().toISOString(),
          })
          .eq("id", order.id);

        if (updateError) {
          console.error("DB Update PAID Error:", updateError);
          return new Response("DB Error", { status: 500 });
        }
      }

      // Event 1798: Αποτυχημένη πληρωμή
      if (eventTypeId === 1798) {
        if (verifiedStatusId === "F") {
          return new Response("OK", { status: 200 });
        }

        const { error: updateError } = await supabase
          .from("orders")
          .update({
            payment_status: "FAILED",
            viva_transaction_id: transactionId,
          })
          .eq("id", order.id)
          .neq("payment_status", "PAID");

        if (updateError) {
          console.error("DB Update FAILED Error:", updateError);
        }
      }

      return new Response("OK", { status: 200 });
    } catch (err) {
      console.error("Webhook POST Error:", err);
      return new Response("Error", { status: 500 });
    }
  }

  return new Response("Method Not Allowed", { status: 405 });
});