import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return new Response(JSON.stringify({ error: "Λείπει το orderId" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // 1. Ανάκτηση παραγγελίας μαζί με το delivery_fee
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select(
        "id, total_amount, delivery_fee, daily_order_number, customer_last_name, customer_phone"
      )
      .eq("id", orderId)
      .single();

    if (orderError || !order) {
      return new Response(
        JSON.stringify({ error: "Η παραγγελία δεν βρέθηκε" }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // 2. Τελικό ποσό = total_amount + delivery_fee (σε λεπτά για τη Viva)
    // 2. Τελικό ποσό σε λεπτά για τη Viva (το total_amount έχει ήδη μέσα το delivery_fee)
    const amountInCents = Math.round(Number(order.total_amount || 0) * 100);

    if (!amountInCents || amountInCents <= 0) {
      return new Response(
        JSON.stringify({ error: "Μη έγκυρο ποσό παραγγελίας" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // 3. Επιλογή Demo ή Live URLs από το VIVA_ENV secret
    const isDemo = Deno.env.get("VIVA_ENV") === "demo";
    const ACCOUNTS_URL = isDemo
      ? "https://demo-accounts.vivapayments.com"
      : "https://accounts.vivapayments.com";
    const API_URL = isDemo
      ? "https://demo-api.vivapayments.com"
      : "https://api.vivapayments.com";
    const CHECKOUT_BASE_URL = isDemo
      ? "https://demo.vivapayments.com/web/checkout"
      : "https://www.vivapayments.com/web/checkout";

    const clientId = Deno.env.get("VIVA_CLIENT_ID")!;
    const clientSecret = Deno.env.get("VIVA_CLIENT_SECRET")!;
    const sourceCode = Deno.env.get("VIVA_SOURCE_CODE")!;

    // 4. Λήψη OAuth2 Access Token από τη Viva
    const tokenRes = await fetch(`${ACCOUNTS_URL}/connect/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
      },
      body: "grant_type=client_credentials",
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error("Viva Token Error:", tokenData);
      return new Response(
        JSON.stringify({ error: "Αποτυχία σύνδεσης με Viva (Token)" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // 5. Δημιουργία Payment Order στη Viva
    const orderLabel = order.daily_order_number
      ? `Παραγγελία #${order.daily_order_number}`
      : `Παραγγελία #${order.id}`;

    const customerPayload: Record<string, string> = {
      requestLang: "el-GR",
    };
    if (order.customer_last_name) {
      customerPayload.fullName = order.customer_last_name;
    }
    if (order.customer_phone) {
      customerPayload.phone = order.customer_phone;
    }

    const vivaOrderRes = await fetch(`${API_URL}/checkout/v2/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInCents,
        customerTrns: `${orderLabel} - Όλα Κατσαρόλα`,
        merchantTrns: `order_${order.id}`,
        sourceCode: sourceCode,
        paymentTimeout: 1800,
        customer: customerPayload,
      }),
    });

    const vivaOrderData = await vivaOrderRes.json();
    if (!vivaOrderRes.ok || !vivaOrderData.orderCode) {
      console.error("Viva Create Order Error:", vivaOrderData);
      return new Response(
        JSON.stringify({
          error: "Αποτυχία δημιουργίας πληρωμής στη Viva",
          details: vivaOrderData,
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const vivaOrderCode = String(vivaOrderData.orderCode);

    // 6. Αποθήκευση του viva_order_code στη βάση
    const { error: updateError } = await supabase
      .from("orders")
      .update({
        viva_order_code: vivaOrderCode,
        payment_method: "CARD",
        payment_status: "PENDING",
      })
      .eq("id", order.id);

    if (updateError) {
      console.error("DB Update Error:", updateError);
    }

    // 7. Επιστροφή του link πληρωμής στο frontend
    const checkoutUrl = `${CHECKOUT_BASE_URL}?ref=${vivaOrderCode}`;

    return new Response(
      JSON.stringify({
        orderCode: vivaOrderCode,
        checkoutUrl,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(JSON.stringify({ error: "Εσωτερικό σφάλμα server" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});