require("dotenv").config();

const express = require("express");
const axios = require("axios");
const crypto = require("crypto");

const app = express();

app.use(
  express.json({
    verify: (req, res, buff) => {
      req.rawBody = buff;
    },
  }),
);

const WHATSAPP_API_URL = `https://graph.facebook.com/${process.env.GRAPH_API_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`;

function verifyMetaSignature(req) {
  const signature = req.headers["x-hub-signature-256"];
  if (!signature || !process.env.APP_SECRET || !req.rawBody) return false;
  const expectedHash =
    "sha256=" +
    crypto
      .createHmac("sha256", process.env.APP_SECRET)
      .update(req.rawBody)
      .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedHash),
  );
}

app.post("/send-template", async (req, res) => {
  const { to, templateName = "hello_world", languageCode = "en_US" } = req.body;

  try {
    const response = await axios.post(
      WHATSAPP_API_URL,
      {
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: templateName,
          language: { code: languageCode },
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    );

    res.status(200).json({ success: true, data: response.data });
  } catch (error) {
    console.error(
      "Send Template Error:",
      error.response?.data || error.message,
    );
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

app.post("/send-text", async (req, res) => {
  const { to, message } = req.body;

  try {
    const response = await axios.post(
      WHATSAPP_API_URL,
      {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { body: message },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    );

    res.status(200).json({ success: true, data: response.data });
  } catch (error) {
    console.error("Send Text Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.WEBHOOK_VERIFY_TOKEN) {
    console.log("Webhook verified successfully!");
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
  if (process.env.APP_SECRET && !verifyMetaSignature(req)) {
    console.warn("Invalid webhook signature rejected.");
    return res.sendStatus(401);
  }

  const body = req.body;

  if (body.object === "whatsapp_business_account") {
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0]?.value;

    if (change?.messages?.[0]) {
      const msg = change.messages[0];
      console.log("Incoming Message:", {
        from: msg.from,
        id: msg.id,
        type: msg.type,
        text: msg.text?.body,
      });
    }

    if (change?.statuses?.[0]) {
      const status = change.statuses[0];
      console.log("Message Status Update:", {
        id: status.id,
        recipient: status.recipient_id,
        status: status.status,
      });
    }

    return res.sendStatus(200);
  }

  return res.sendStatus(404);
});

app.listen(process.env.PORT, () => {
  console.log(
    `WhatsApp API server running on http://localhost:${process.env.PORT}`,
  );
});
