import { NextResponse } from "next/server"

export async function GET() {
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID

  return NextResponse.json({
    razorpayConfigured: !!razorpayKey,
    message: razorpayKey ? "Razorpay is configured" : "Please add NEXT_PUBLIC_RAZORPAY_KEY_ID to environment variables",
  })
}
