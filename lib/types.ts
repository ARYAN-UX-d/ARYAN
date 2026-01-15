export type UserRole = "general_secretary" | "state_secretary"

export interface User {
  id: string
  email: string
  password: string
  role: UserRole
  name: string
  state?: string // For state secretaries
  createdAt: string
}

export interface Player {
  id: string
  fullName: string
  email: string
  phone: string
  dateOfBirth: string
  state: string
  district: string
  address: string
  playerType: "batsman" | "bowler" | "all-rounder" | "wicket-keeper"
  paymentStatus: "pending" | "completed" | "failed"
  paymentId?: string
  registrationDate: string
  receiptNumber?: string
}

export interface OfficeBearers {
  president: { name: string; photo: string; state?: string }
  generalSecretary: { name: string; photo: string }
  treasurer: { name: string; photo: string }
  stateSecretaries: Array<{ name: string; photo: string; state: string }>
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  venue: string
  image?: string
}

export interface ContactInfo {
  email: string
  facebook: string
  instagram: string
  phone: string
  address: string
}
