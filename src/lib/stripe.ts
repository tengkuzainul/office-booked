// Mock Stripe integration for demo purposes
export const DEMO_STRIPE_CONFIG = {
  publishableKey: "pk_test_demo_key_for_development",
  webhookSecret: "whsec_demo_webhook_secret",
};

// Mock payment methods
export const DEMO_PAYMENT_METHODS = [
  {
    id: "card_visa",
    type: "card",
    brand: "visa",
    last4: "4242",
    exp_month: 12,
    exp_year: 2025,
  },
  {
    id: "card_mastercard",
    type: "card",
    brand: "mastercard",
    last4: "5555",
    exp_month: 8,
    exp_year: 2026,
  },
];

// Mock Stripe API functions
export const mockStripeAPI = {
  createPaymentIntent: async (amount: number, currency: string = "idr") => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      id: `pi_demo_${Date.now()}`,
      client_secret: `pi_demo_${Date.now()}_secret`,
      amount,
      currency,
      status: "requires_payment_method",
      created: Date.now(),
    };
  },

  confirmPayment: async (paymentIntentId: string, paymentMethodId: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock successful payment (90% success rate for demo)
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      return {
        id: paymentIntentId,
        status: "succeeded",
        amount_received: 750000,
        currency: "idr",
        payment_method: {
          id: paymentMethodId,
          type: "card",
          card: {
            brand: "visa",
            last4: "4242",
          },
        },
      };
    } else {
      throw new Error(
        "Your card was declined. Please try a different payment method."
      );
    }
  },

  retrievePaymentIntent: async (paymentIntentId: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      id: paymentIntentId,
      status: "succeeded",
      amount: 750000,
      currency: "idr",
      created: Date.now() - 300000, // 5 minutes ago
    };
  },
};

// Payment status helpers
export const getPaymentStatusColor = (status: string) => {
  switch (status) {
    case "succeeded":
      return "text-green-600 bg-green-50 border-green-200";
    case "processing":
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "requires_payment_method":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "failed":
      return "text-red-600 bg-red-50 border-red-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

export const getPaymentStatusText = (status: string) => {
  switch (status) {
    case "succeeded":
      return "Payment Successful";
    case "processing":
      return "Processing Payment";
    case "requires_payment_method":
      return "Requires Payment";
    case "failed":
      return "Payment Failed";
    default:
      return "Unknown Status";
  }
};
