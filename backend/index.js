// Download the helper library from https://www.twilio.com/docs/node/install
const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

// Find your Account SID and Auth Token at twilio.com/console
// and set the environment variables. See http://twil.io/secure
const dotenv = require("dotenv");
dotenv.config();
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

const recipients = [
  "whatsapp:+917668490213"
  //"whatsapp:+919389536559"
  //"whatsapp:+918920103629",
  //"whatsapp:+911234567890",
];

async function sendWhatsAppMessage() {
  try {
    const message = await client.messages.create({
      // Twilio Sandbox WhatsApp number — must be this for testing
      from: "whatsapp:+14155238886",

      // The recipient must have joined your sandbox (via WhatsApp invite)
      to: recipients, //"whatsapp:+917668490213",

      // Your message body
      body: "Hii 👋! Mintu 🚀",
      //body: "Hello 👋! This is a WhatsApp message sent using Twilio API in Node.js 🚀",
    });

    console.log("✅ Message sent successfully!");
    console.log("Message SID:", message.sid);
  } catch (error) {
    console.error("❌ Error sending WhatsApp message:");
    console.error(error);
  }
}

// Optional: create a conversation (uncomment if needed)
async function createConversation() {
  try {
    const conversation = await client.conversations.v1.conversations.create({
      friendlyName: "Friendly Conversation",
    });
    console.log("Conversation SID:", conversation.sid);
    console.log("Conversation Message:", conversation.friendlyName);
  } catch (error) {
    console.error("❌ Error creating conversation:", error);
  }
}
createConversation();
// Run the WhatsApp message sender
sendWhatsAppMessage();