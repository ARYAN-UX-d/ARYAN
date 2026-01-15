"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { UserPlus, AlertCircle } from "lucide-react"
import { INDIAN_STATES, REGISTRATION_FEE } from "@/lib/constants"
import { addPlayer } from "@/lib/storage"
import { initiatePayment, type RazorpayResponse } from "@/lib/razorpay"
import type { Player } from "@/lib/types"
import { Receipt } from "@/components/receipt"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    state: "",
    district: "",
    address: "",
    playerType: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [registeredPlayer, setRegisteredPlayer] = useState<Player | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const playerId = `PLAYER-${Date.now()}`
      const player: Player = {
        id: playerId,
        ...formData,
        playerType: formData.playerType as Player["playerType"],
        paymentStatus: "pending",
        registrationDate: new Date().toISOString(),
      }

      // Check for Razorpay key
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID

      if (!razorpayKey) {
        setError("Payment gateway not configured. Please add NEXT_PUBLIC_RAZORPAY_KEY_ID environment variable.")
        setLoading(false)
        return
      }

      // Initiate Razorpay payment
      await initiatePayment({
        key: razorpayKey,
        amount: REGISTRATION_FEE,
        currency: "INR",
        name: "Cricket Association",
        description: "Tournament Registration Fee",
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#3b82f6",
        },
        handler: (response: RazorpayResponse) => {
          const receiptNumber = `REC-${Date.now()}`
          player.paymentStatus = "completed"
          player.paymentId = response.razorpay_payment_id
          player.receiptNumber = receiptNumber

          addPlayer(player)
          setRegisteredPlayer(player)
          setLoading(false)
        },
      })
    } catch (err) {
      setError("Payment failed. Please try again.")
      setLoading(false)
    }
  }

  if (registeredPlayer) {
    return <Receipt player={registeredPlayer} />
  }

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-4xl">Player Registration</CardTitle>
            <CardDescription className="text-lg">
              Register for the upcoming cricket tournament - Registration Fee: ₹{REGISTRATION_FEE / 100}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2">Personal Information</h3>

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>
              </div>

              {/* Location Information */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2">Location Details</h3>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select
                      required
                      value={formData.state}
                      onValueChange={(value) => setFormData({ ...formData, state: value })}
                    >
                      <SelectTrigger id="state">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDIAN_STATES.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="district">District</Label>
                    <Input
                      id="district"
                      required
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      placeholder="Enter your district"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Full Address</Label>
                  <Textarea
                    id="address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Enter your complete address"
                  />
                </div>
              </div>

              {/* Cricket Information */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2">Cricket Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="playerType">Player Type</Label>
                  <Select
                    required
                    value={formData.playerType}
                    onValueChange={(value) => setFormData({ ...formData, playerType: value })}
                  >
                    <SelectTrigger id="playerType">
                      <SelectValue placeholder="Select your playing role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="batsman">Batsman</SelectItem>
                      <SelectItem value="bowler">Bowler</SelectItem>
                      <SelectItem value="all-rounder">All-Rounder</SelectItem>
                      <SelectItem value="wicket-keeper">Wicket Keeper</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-muted p-6 rounded-lg space-y-3">
                <h3 className="text-xl font-semibold">Payment Summary</h3>
                <div className="flex justify-between text-lg">
                  <span>Registration Fee:</span>
                  <span className="font-bold text-primary">₹{REGISTRATION_FEE / 100}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Payment will be processed securely through Razorpay. You will receive a receipt after successful
                  payment.
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? "Processing..." : "Proceed to Payment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
