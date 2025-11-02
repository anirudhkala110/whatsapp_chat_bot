const https = require("https");

https.get("https://api.twilio.com", (res) => {
  console.log("✅ Connected to Twilio:", res.statusCode);
}).on("error", (err) => {
  console.error("❌ Connection failed:", err);
});
