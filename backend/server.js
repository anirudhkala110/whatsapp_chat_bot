const express = require("express");
const bodyParser = require("body-parser");
const { twiml } = require("twilio");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// 📨 Twilio webhook for incoming WhatsApp messages
app.post("/whatsapp", (req, res) => {
  const incomingMsg = req.body.Body;
  const from = req.body.From;
  console.log("📩 New message from:", from);
  console.log("💬 Message body:", incomingMsg);

  // Respond with a reply (Twilio XML format)
  const twimlResponse = new twiml.MessagingResponse();
  twimlResponse.message(`Hi there 👋, you said: "${incomingMsg}"`);

  res.type("text/xml");
  res.send(twimlResponse.toString());
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
