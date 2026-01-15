// Simple in-memory store for demo purposes
import { type Player, type StateSecretary, demoUsers } from "./data"

interface Store {
  players: Player[]
  stateSecretaries: StateSecretary[]
  currentUser: {
    username: string
    role: string
    name: string
    state?: string
  } | null
}

const initialStateSecretaries: StateSecretary[] = demoUsers.stateSecretaries.map((s, i) => ({
  id: `ss_${i + 1}`,
  username: s.username,
  password: s.password,
  name: s.name,
  state: s.state!,
  email: `${s.username}@t10tbca.in`,
  phone: `+91 98765 ${10001 + i}`,
  createdAt: new Date().toISOString(),
}))

// Demo players
const demoPlayers: Player[] = [
  {
    id: "PLR001",
    name: "Rahul Sharma",
    fatherName: "Suresh Sharma",
    dob: "1995-05-15",
    mobile: "+91 98765 00001",
    email: "rahul.sharma@email.com",
    address: "123, MG Road, Mumbai",
    state: "Maharashtra",
    district: "Mumbai",
    aadhar: "1234-5678-9012",
    playerType: "Batsman",
    registrationDate: "2026-01-05",
    receiptNumber: "RCP2026010001",
    paymentStatus: "paid",
  },
  {
    id: "PLR002",
    name: "Vijay Kumar",
    fatherName: "Rajan Kumar",
    dob: "1998-08-20",
    mobile: "+91 98765 00002",
    email: "vijay.kumar@email.com",
    address: "456, Anna Salai, Chennai",
    state: "Tamil Nadu",
    district: "Chennai",
    aadhar: "2345-6789-0123",
    playerType: "Bowler",
    registrationDate: "2026-01-06",
    receiptNumber: "RCP2026010002",
    paymentStatus: "paid",
  },
  {
    id: "PLR003",
    name: "Amit Patel",
    fatherName: "Bharat Patel",
    dob: "1997-03-10",
    mobile: "+91 98765 00003",
    email: "amit.patel@email.com",
    address: "789, SG Highway, Ahmedabad",
    state: "Gujarat",
    district: "Ahmedabad",
    aadhar: "3456-7890-1234",
    playerType: "All-rounder",
    registrationDate: "2026-01-07",
    receiptNumber: "RCP2026010003",
    paymentStatus: "paid",
  },
]

export const store: Store = {
  players: demoPlayers,
  stateSecretaries: initialStateSecretaries,
  currentUser: null,
}

export function addPlayer(player: Omit<Player, "id" | "receiptNumber" | "registrationDate">): Player {
  const id = `PLR${String(store.players.length + 1).padStart(3, "0")}`
  const receiptNumber = `RCP${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(store.players.length + 1).padStart(4, "0")}`
  const newPlayer: Player = {
    ...player,
    id,
    receiptNumber,
    registrationDate: new Date().toISOString().split("T")[0],
  }
  store.players.push(newPlayer)
  return newPlayer
}

export function getPlayersByState(state: string): Player[] {
  return store.players.filter((p) => p.state === state)
}

export function getAllPlayers(): Player[] {
  return store.players
}

export function addStateSecretary(secretary: Omit<StateSecretary, "id" | "createdAt">): StateSecretary {
  const id = `ss_${store.stateSecretaries.length + 1}`
  const newSecretary: StateSecretary = {
    ...secretary,
    id,
    createdAt: new Date().toISOString(),
  }
  store.stateSecretaries.push(newSecretary)
  return newSecretary
}

export function getStateSecretaries(): StateSecretary[] {
  return store.stateSecretaries
}

export function updatePassword(username: string, newPassword: string): boolean {
  const secretary = store.stateSecretaries.find((s) => s.username === username)
  if (secretary) {
    secretary.password = newPassword
    return true
  }
  if (username === demoUsers.generalSecretary.username) {
    demoUsers.generalSecretary.password = newPassword
    return true
  }
  return false
}

export function authenticate(
  username: string,
  password: string,
): { success: boolean; user?: typeof store.currentUser } {
  // Check general secretary
  if (username === demoUsers.generalSecretary.username && password === demoUsers.generalSecretary.password) {
    const user = {
      username: demoUsers.generalSecretary.username,
      role: "general_secretary",
      name: demoUsers.generalSecretary.name,
    }
    store.currentUser = user
    return { success: true, user }
  }

  // Check state secretaries
  const stateSecretary = store.stateSecretaries.find((s) => s.username === username && s.password === password)
  if (stateSecretary) {
    const user = {
      username: stateSecretary.username,
      role: "state_secretary",
      name: stateSecretary.name,
      state: stateSecretary.state,
    }
    store.currentUser = user
    return { success: true, user }
  }

  return { success: false }
}

export function logout() {
  store.currentUser = null
}
