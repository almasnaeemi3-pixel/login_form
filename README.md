# Modern React Login Demo

A Vite + React demo designed for a short “HTML to React” tutorial. It includes:

- Responsive modern styling
- Controlled email and password fields
- Show/hide password control
- Client-side validation
- Loading, success, and error states
- Accessible labels and status messages

## Run locally

Use a current Node.js release supported by Vite, then run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Test the interface

Successful demo login:

```text
Email: demo@react.dev
Password: Password123!
```

Try these cases:

1. Submit empty fields to see required-field errors.
2. Enter an invalid email to see format validation.
3. Enter a password shorter than eight characters.
4. Use valid-looking but incorrect credentials to see the error state.
5. Use the demo credentials to see loading followed by success.
6. Resize the browser to test the responsive layout.

## Important

This project demonstrates front-end behavior only. It does not authenticate
against a server and must not be used as real authentication without a secure
backend, HTTPS, rate limiting, secure session/token handling, and server-side
validation.
