const Razorpay = require("razorpay");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    return res.status(500).json({ error: "Payment gateway is not configured." });
  }

  try {
    const amount = Number(req.body && req.body.amount);
    const currency = String((req.body && req.body.currency) || "INR").toUpperCase();

    // The Career Apply fee is fixed at ₹21. Do not trust a client-supplied amount.
    if (!Number.isInteger(amount) || amount < 100 || amount !== 2100 || currency !== "INR") {
      return res.status(400).json({ error: "Invalid application fee." });
    }

    const razorpay = new Razorpay({ key_id, key_secret });
    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt: `ca_${Date.now()}`
    });

    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id
    });
  } catch (error) {
    const status = error && error.statusCode === 401 ? 401 : 500;
    return res.status(status).json({ error: "Unable to create Razorpay order." });
  }
};
