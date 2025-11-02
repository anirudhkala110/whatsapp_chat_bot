// webhook.js
const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");
require("dotenv").config();

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// 📨 This endpoint receives incoming WhatsApp messages
app.post("/incoming", async (req, res) => {
  const from = req.body.From; // WhatsApp sender
  const body = req.body.Body; // User message

  console.log("📩 Message from:", from);
  console.log("💬 Message body:", body);
  console.log("------------------------\n");

  // Automatically reply (optional)
 /* try {
    const message = await client.messages.create({
      from: "whatsapp:+14155238886", // Twilio sandbox or business number
      to: from,
      body: `You said: "${body}" 👋`,
    });
    console.log("✅ Reply sent:", message.sid);
  } catch (err) {
    console.error("❌ Error sending reply:", err);
  }
  */

  //res.sendStatus(200);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Webhook running on port ${PORT}`));
