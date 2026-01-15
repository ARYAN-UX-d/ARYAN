"use client"

import type { Player, Event } from "./types"

const PLAYERS_KEY = "cricket_players"
const EVENTS_KEY = "cricket_events"

// Players
export const savePlayers = (players: Player[]) => {
  localStorage.setItem(PLAYERS_KEY, JSON.stringify(players))
}

export const getPlayers = (): Player[] => {
  if (typeof window === "undefined") return []
  const players = localStorage.getItem(PLAYERS_KEY)
  return players ? JSON.parse(players) : []
}

export const addPlayer = (player: Player) => {
  const players = getPlayers()
  players.push(player)
  savePlayers(players)
}

export const updatePlayerPayment = (playerId: string, paymentId: string, receiptNumber: string) => {
  const players = getPlayers()
  const playerIndex = players.findIndex((p) => p.id === playerId)
  if (playerIndex !== -1) {
    players[playerIndex].paymentStatus = "completed"
    players[playerIndex].paymentId = paymentId
    players[playerIndex].receiptNumber = receiptNumber
    savePlayers(players)
  }
}

export const getPlayersByState = (state: string): Player[] => {
  return getPlayers().filter((p) => p.state === state)
}

// Events
export const getEvents = (): Event[] => {
  if (typeof window === "undefined") return []
  const events = localStorage.getItem(EVENTS_KEY)
  return events
    ? JSON.parse(events)
    : [
        {
          id: "1",
          title: "State Championship 2026",
          description: "Annual state-level cricket championship",
          date: "2026-03-15",
          venue: "National Cricket Stadium",
          image: "/cricket-stadium.jpg",
        },
      ]
}
