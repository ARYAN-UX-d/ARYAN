"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { store, authenticate, logout as logoutStore, updatePassword } from "./store"

interface User {
  username: string
  role: string
  name: string
  state?: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => { success: boolean; message: string }
  logout: () => void
  changePassword: (oldPassword: string, newPassword: string) => { success: boolean; message: string }
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const sessionUser = store.currentUser
    if (sessionUser) {
      setUser(sessionUser)
    }
    setIsLoading(false)
  }, [])

  const login = (username: string, password: string) => {
    const result = authenticate(username, password)
    if (result.success && result.user) {
      setUser(result.user)
      return { success: true, message: "Login successful" }
    }
    return { success: false, message: "Invalid username or password" }
  }

  const logout = () => {
    logoutStore()
    setUser(null)
  }

  const changePassword = (oldPassword: string, newPassword: string) => {
    if (!user) return { success: false, message: "Not logged in" }

    // Verify old password
    const verifyResult = authenticate(user.username, oldPassword)
    if (!verifyResult.success) {
      return { success: false, message: "Current password is incorrect" }
    }

    // Update password
    const updated = updatePassword(user.username, newPassword)
    if (updated) {
      return { success: true, message: "Password changed successfully" }
    }
    return { success: false, message: "Failed to change password" }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, changePassword, isLoading }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
