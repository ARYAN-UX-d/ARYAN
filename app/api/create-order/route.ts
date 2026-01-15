import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { amount } = await request.json()

    // In a real application, you would create a Razorpay order here
    // using the Razorpay Node SDK with your RAZORPAY_KEY_SECRET
    // For now, we'll return a mock order ID since we're using client-side payment

    const orderId = `order_${Date.now()}`

    return NextResponse.json({ orderId })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
