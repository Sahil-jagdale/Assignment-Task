# WhatsApp Business Platform (Cloud API) Integration

A Node.js and Express backend demonstrating two-way messaging using Meta's official **WhatsApp Business Platform (Cloud API)**, including outbound template/text messaging and inbound webhook handling with HMAC SHA-256 signature verification.

## Open-Source Tools, Libraries & Frameworks Used

- **Node.js & Express** – Backend server and REST API routing.
- **Axios** – HTTP client for calling Meta's Graph API.
- **dotenv** – Environment variable management for keeping credentials out of source code.
- **Node.js `crypto`** – Verifying Meta's `X-Hub-Signature-256` HMAC webhook signatures.

* **Postman** – API testing tool used to send HTTP requests to the backend endpoints and inspect JSON responses.

- **Cloudflare Tunnel (`cloudflared`)** – Open-source HTTPS tunneling tool used to expose the local webhook endpoint to Meta's servers during development.

## Prerequisites

- Node.js (v18+ recommended)
- A Meta for Developers account with a WhatsApp Business Account (Test WABA)
- `cloudflared` (or `ngrok`) for exposing `localhost` over HTTPS

## Setup & Configuration

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

## Open-Source Tools List

- **Framework / Runtime:** Node.js, Express
- **Libraries:** Axios, dotenv, Node.js `crypto`

* **Tunneling & Testing Tools:** Cloudflare Tunnel (`cloudflared`) for public HTTPS webhook exposure, Postman for API request/response verification

## Brief Explanation

> I built a Node.js and Express backend integrated with Meta's official WhatsApp Business Platform (Cloud API) using a Meta Developer App and Test WABA.
>
> **Integration:** Outbound messaging is handled via HTTP `POST` requests (using Axios) to Meta's Graph API (`/{PHONE_NUMBER_ID}/messages`) authenticated with a Bearer Access Token stored in environment variables. Two endpoints were implemented: `/send-template` for initiating conversations with pre-approved templates (`hello_world`) and `/send-text` for free-form replies within the 24-hour customer service window. For inbound messaging, I implemented `GET /webhook` to complete Meta's verification handshake (`hub.verify_token` and `hub.challenge`) and `POST /webhook` to receive incoming messages and delivery status updates. All incoming webhook requests are validated against Meta's `X-Hub-Signature-256` header using HMAC SHA-256 and `crypto.timingSafeEqual` before processing.
>
> **Testing:** Outbound messaging was verified using **Postman**, sending JSON `POST` requests to `/send-template` and `/send-text` and confirming an HTTP `200 OK` response containing a valid WhatsApp Message ID (`wamid`) along with message delivery to a verified recipient phone number. To test inbound webhooks locally, I exposed the Express server over HTTPS using Cloudflare Tunnel (`cloudflared`), verified the callback URL in the Meta Developer Dashboard, subscribed to the `messages` field, and confirmed that incoming webhook payloads passed signature validation and were parsed and logged by the backend.
