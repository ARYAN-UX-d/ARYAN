"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { GeneralSecretaryDashboard } from "@/components/dashboard/general-secretary-dashboard"
import { StateSecretaryDashboard } from "@/components/dashboard/state-secretary-dashboard"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (user.role === "general_secretary") {
    return <GeneralSecretaryDashboard user={user} />
  }

  return <StateSecretaryDashboard user={user} />
}
