# WhatsApp Business Platform (Cloud API) Integration

A Node.js and Express backend demonstrating two-way messaging using Meta's official **WhatsApp Business Platform (Cloud API)**, including outbound template/text messaging and inbound webhook handling with HMAC SHA-256 signature verification.

## Open-Source Tools, Libraries & Frameworks Used

- **Node.js & Express** – Backend server and REST API routing.
- **Axios** – HTTP client for calling Meta's Graph API.
- **dotenv** – Environment variable management for keeping credentials out of source code.
- **Node.js `crypto`** – Verifying Meta's `X-Hub-Signature-256` HMAC webhook signatures.
- **cURL** – Command-line HTTP client used to test outbound messaging endpoints and inspect JSON responses.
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
