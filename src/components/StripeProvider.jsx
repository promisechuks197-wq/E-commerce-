import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const appearance = {
  theme: "night",
  variables: {
    colorPrimary: "#c9a227",
    colorBackground: "#1a1a1a",
    colorText: "#f3ebd9",
    colorDanger: "#ef4444",
    fontFamily: "inherit",
    borderRadius: "12px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": {
      border: "1px solid rgba(255,255,255,0.1)",
      padding: "12px",
      backgroundColor: "#111111",
    },
    ".Input:focus": {
      border: "1px solid #c9a227",
    },
    ".Label": {
      fontSize: "10px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      color: "rgba(243,235,217,0.4)",
    },
  },
};

export default function StripeProvider({ children, amount }) {
  const options = {
    mode: "payment",
    amount: Math.round(amount * 100),
    currency: "usd",
    appearance,
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      {children}
    </Elements>
  );
}
