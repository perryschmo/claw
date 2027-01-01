# Rev Claw

Static GitHub Pages site for Rev Claw. The live site is served from `main` at rev-claw.com.

## Pages

- `index.html` is the home page. Become a host and the newsletter button open forms.
- `host.html` collects a request to place a machine, including average weekday and weekend foot traffic.
- `help.html` collects a machine issue or a refund request.
- `newsletter.html` signs someone up for revenue-trend notes. This version only collects the signup.
- `scan.html` is the page a machine QR code opens.
- `qr.html` shows a printable QR code for the current site address.

## Forms

Submissions go to Web3Forms from the visitor's browser and are emailed to the inbox verified on that Web3Forms account. Each submit includes a plain `name`, `email`, and `message`, which is the shape Web3Forms expects.

Put the Web3Forms access key in `forms-config.js`:

```js
window.REV_CLAW_WEB3FORMS_KEY = "your-access-key";
```

Create the key at [web3forms.com](https://web3forms.com/) with the inbox that should receive submissions, such as `contact@rev-claw.com`. If the key is blank, the form stays on the page and offers an email link. The form pages load `forms-config.js` with a version query so a browser does not keep an older blank copy.

## Local preview

```bash
python3 -m http.server 43191 --bind 127.0.0.1
```
