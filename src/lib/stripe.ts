import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2024-09-30.acacia",
  typescript: true,
});

export const PLANS = {
  FREE: {
    name: "Free",
    priceId: null,
    priceLabel: "£0",
    interval: null,
    features: ["Limited modules", "Basic support", "Community Discord", "Free updates"],
  },
  MONTHLY: {
    name: "Monthly",
    priceId: process.env.STRIPE_PRICE_MONTHLY,
    priceLabel: "£14.99",
    interval: "month",
    features: [
      "All premium modules",
      "Automatic updates",
      "Priority support",
      "HWID protection",
      "Dashboard access",
    ],
  },
  LIFETIME: {
    name: "Lifetime",
    priceId: process.env.STRIPE_PRICE_LIFETIME,
    priceLabel: "£29.99",
    interval: null,
    features: [
      "Everything included",
      "Lifetime updates",
      "Priority support",
      "Future modules",
      "Lifetime dashboard access",
    ],
  },
} as const;
