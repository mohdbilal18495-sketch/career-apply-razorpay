const crypto = require("crypto");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return res.status(500).json({ error: "Payment verification is not configured." });

  const body = req.body || {};
  const paymentId = body.razorpay_payment_id;
  const orderId = body.razorpay_order_id;
  const signature = body.razorpay_signature;

  if (![paymentId, orderId, signature].every(v => typeof v === "string" && v.length > 0)) {
    return res.status(400).json({ verified: false, error: "Missing payment verification fields." });
  }

  try {
    const expected = crypto
      .createHmac("sha256", secret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    const expectedBuffer = Buffer.from(expected, "hex");
    const receivedBuffer = Buffer.from(signature, "hex");
    const matches = expectedBuffer.length === receivedBuffer.length &&
      crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!matches) {
      return res.status(400).json({ verified: false, error: "Payment signature mismatch." });
    }

    return res.status(200).json({ verified: true });
  } catch (error) {
    return res.status(400).json({ verified: false, error: "Unable to verify payment." });
  }
};
