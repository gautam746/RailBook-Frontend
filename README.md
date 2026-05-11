# IRCTC Frontend - Upgraded 🚆

## Files to Copy into Your Project

```
src/
├── App.js            ← Updated (Footer added)
├── App.css           ← Updated (new animations)
├── index.css         ← Same
└── components/
    ├── Navbar.js         ← Same as before
    ├── BookTicket.js     ← UPDATED (payment integration + class selector)
    ├── PaymentModal.js   ← NEW (UPI / Card / Net Banking)
    ├── Footer.js         ← NEW (Why Book + Explore + Footer)
    ├── Login.js          ← Same as before
    ├── Register.js       ← Same as before
    ├── SearchTrain.js    ← Same as before
    ├── PnrStatus.js      ← Same as before
    └── MyBookings.js     ← Same as before
```

## No New Packages Needed

Everything is built with plain React — no Razorpay SDK required.
The payment modal is a fully custom UI (simulated payment flow).

## What's New in This Update

- ✅ PaymentModal — UPI (GPay/PhonePe/Paytm/BHIM + UPI ID), Credit/Debit Card with live preview, Net Banking with bank selector
- ✅ BookTicket — Class selector (SL/3A/2A/1A/CC) with prices, 2-step flow, payment trigger
- ✅ Footer — "Why Book" features grid, Explore quick links, full dark footer
- ✅ Bounce + processing animations in payment modal
- ✅ App.js — Footer shown on all pages
