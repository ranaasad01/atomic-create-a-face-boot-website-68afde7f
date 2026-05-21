// Mock Stripe service — replace with real Stripe integration when ready
export interface CheckoutSession {
  id: string;
  url: string;
  status: "open" | "complete" | "expired";
}

export interface LineItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export async function createCheckoutSession(items: LineItem[]): Promise<CheckoutSession> {
  // In production, call your API route which uses Stripe SDK:
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
  // const session = await stripe.checkout.sessions.create({ ... })
  
  const mockSessionId = "cs_mock_" + Math.random().toString(36).slice(2);
  
  return {
    id: mockSessionId,
    url: "/cart?checkout=mock&session=" + mockSessionId,
    status: "open",
  };
}

export function formatPrice(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}
