# Rev Claw

Marketing site for Rev Claw, with working forms for hosting a machine, reporting a machine issue or refund request, and newsletter signup.

## What it does

- Home page buttons open real forms instead of a mail client.
- `/host` collects a request to place a machine at a business, including average weekday and weekend foot traffic.
- `/help` collects a machine issue or refund request.
- `/newsletter` signs someone up for revenue-trend notes. This version only collects the signup.
- `/scan` is the page a machine QR code opens. It offers both help and hosting.
- `/qr` shows a printable QR code for the current site address.

Form submissions are emailed through [Web3Forms](https://web3forms.com/). The free plan allows 250 submissions a month.

## Run locally

```bash
npm install
npm run dev
```

Set `WEB3FORMS_ACCESS_KEY` in the environment before sending a form. Create the key at [web3forms.com](https://web3forms.com/) by verifying the inbox that should receive submissions, such as `contact@rev-claw.com`.

If the key is missing, the form stays on the page and offers a mailto link so the request is not lost.

## Scripts

- `npm run dev` starts the development server
- `npm run build` builds for production
- `npm run start` serves the production build
- `npm run lint` runs ESLint
