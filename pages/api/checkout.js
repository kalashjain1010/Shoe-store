import { buildLineItems } from "@/lib/checkout";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed" });
    }

    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
        return res.status(501).json({ error: "Stripe is not configured. Use the demo checkout." });
    }

    let lineItems;
    try {
        lineItems = buildLineItems(req.body?.items);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }

    const proto = req.headers["x-forwarded-proto"] || "http";
    const origin = process.env.SITE_URL || `${proto}://${req.headers.host}`;

    const params = new URLSearchParams({
        mode: "payment",
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/failed`,
    });
    lineItems.forEach((item, i) => {
        params.append(`line_items[${i}][quantity]`, String(item.quantity));
        params.append(`line_items[${i}][price_data][currency]`, "inr");
        params.append(`line_items[${i}][price_data][unit_amount]`, String(item.unitAmount));
        params.append(`line_items[${i}][price_data][product_data][name]`, item.name);
        params.append(`line_items[${i}][price_data][product_data][images][0]`, item.image);
    });

    try {
        const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${secretKey}`,
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params,
        });
        const session = await stripeRes.json();
        if (!stripeRes.ok) {
            console.error("Stripe error:", session.error?.message);
            return res.status(502).json({ error: "Payment provider error. Please try again." });
        }
        return res.status(200).json({ url: session.url });
    } catch (error) {
        console.error("Stripe request failed:", error.message);
        return res.status(502).json({ error: "Could not reach the payment provider." });
    }
}
