# Ali Coconut Water

A responsive static website for regular coconut orders and wedding/function bulk orders, with direct WhatsApp message handoff.

## Files

- `index.html` - page structure and order form
- `style.css` - responsive styling
- `script.js` - order type selection, validation and WhatsApp redirect

## Configure the WhatsApp number

Open `script.js` and edit:

```js
const WHATSAPP_NUMBER = "917031862041";
```

Use the full international number with digits only: country code + phone number. Do not include `+`, spaces, brackets or hyphens. The current value assumes the supplied 10-digit number is an Indian mobile number (+91).

## Run locally

Open `index.html` in a browser. No build tools or backend are required.

## Deploy with GitHub Pages

1. Push `index.html`, `style.css`, `script.js` and `README.md` to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Order flow

Customers choose Regular Order or Wedding & Functions, fill in the required details, and continue to WhatsApp with a pre-filled message. The customer must press Send in WhatsApp to submit the order.

This is a static website: it does not collect or store orders, calculate prices, or confirm availability automatically.
