"use client"

import type React from "react"

import { useState } from "react"
import { DashboardHeader } from "./dashboard-header"
import { ChangePasswordModal } from "./change-password-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, MapPin, UserPlus, Search, Download, Eye, Plus, CheckCircle, AlertCircle } from "lucide-react"
import { getAllPlayers, getStateSecretaries, addStateSecretary, type Player } from "@/lib/store"
import { states } from "@/lib/data"

interface GeneralSecretaryDashboardProps {
  user: {
    name: string
    role: string
    state?: string
  }
}

export function GeneralSecretaryDashboard({ user }: GeneralSecretaryDashboardProps) {
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"players" | "secretaries" | "add-secretary">("players")
  const [searchTerm, setSearchTerm] = useState("")
  const [stateFilter, setStateFilter] = useState("all")
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)

  // Add Secretary Form
  const [newSecretary, setNewSecretary] = useState({
    username: "",
    password: "",
    name: "",
    state: "",
    email: "",
    phone: "",
  })
  const [addSuccess, setAddSuccess] = useState(false)
  const [addError, setAddError] = useState("")

  const players = getAllPlayers()
  const stateSecretaries = getStateSecretaries()

  const filteredPlayers = players.filter((player) => {
    const matchesSearch =
      player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesState = stateFilter === "all" || player.state === stateFilter
    return matchesSearch && matchesState
  })

  const stats = [
    { label: "Total Players", value: players.length, icon: Users },
    { label: "States Active", value: [...new Set(players.map((p) => p.state))].length, icon: MapPin },
    { label: "State Secretaries", value: stateSecretaries.length, icon: UserPlus },
  ]

  const handleAddSecretary = (e: React.FormEvent) => {
    e.preventDefault()
    setAddError("")

    if (!newSecretary.username || !newSecretary.password || !newSecretary.name || !newSecretary.state) {
      setAddError("Please fill all required fields")
      return
    }

    const existing = stateSecretaries.find((s) => s.state === newSecretary.state)
    if (existing) {
      setAddError("A secretary already exists for this state")
      return
    }

    addStateSecretary(newSecretary)
    setAddSuccess(true)
    setTimeout(() => {
      setAddSuccess(false)
      setNewSecretary({ username: "", password: "", name: "", state: "", email: "", phone: "" })
      setActiveTab("secretaries")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader user={user} onChangePassword={() => setShowPasswordModal(true)} />
      <ChangePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: "players", label: "All Players", icon: Users },
            { id: "secretaries", label: "State Secretaries", icon: MapPin },
            { id: "add-secretary", label: "Add Secretary", icon: Plus },
          ].map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className="whitespace-nowrap"
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Players Tab */}
        {activeTab === "players" && (
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle>All Registered Players</CardTitle>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search players..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-48"
                    />
                  </div>
                  <Select value={stateFilter} onValueChange={setStateFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">State</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Mobile</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPlayers.map((player) => (
                      <tr key={player.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-sm font-medium">{player.id}</td>
                        <td className="py-3 px-4 text-sm">{player.name}</td>
                        <td className="py-3 px-4 text-sm">{player.state}</td>
                        <td className="py-3 px-4 text-sm">{player.playerType}</td>
                        <td className="py-3 px-4 text-sm">{player.mobile}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-2 py-1 text-xs rounded-full ${
                              player.paymentStatus === "paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {player.paymentStatus}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedPlayer(player)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPlayers.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No players found</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* State Secretaries Tab */}
        {activeTab === "secretaries" && (
          <Card>
            <CardHeader>
              <CardTitle>State Secretaries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">State</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Username</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Phone</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stateSecretaries.map((secretary) => (
                      <tr key={secretary.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-sm font-medium">{secretary.name}</td>
                        <td className="py-3 px-4 text-sm">{secretary.state}</td>
                        <td className="py-3 px-4 text-sm">{secretary.username}</td>
                        <td className="py-3 px-4 text-sm">{secretary.email}</td>
                        <td className="py-3 px-4 text-sm">{secretary.phone}</td>
                        <td className="py-3 px-4 text-sm">
                          {new Date(secretary.createdAt).toLocaleDateString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add Secretary Tab */}
        {activeTab === "add-secretary" && (
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Add New State Secretary</CardTitle>
            </CardHeader>
            <CardContent>
              {addSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <p className="text-lg font-medium">State Secretary Added Successfully!</p>
                </div>
              ) : (
                <form onSubmit={handleAddSecretary} className="space-y-6">
                  {addError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                      <AlertCircle className="h-4 w-4" />
                      {addError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input
                        value={newSecretary.name}
                        onChange={(e) => setNewSecretary({ ...newSecretary, name: e.target.value })}
                        placeholder="Enter full name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">State *</label>
                      <Select
                        value={newSecretary.state}
                        onValueChange={(value) => setNewSecretary({ ...newSecretary, state: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select State" />
                        </SelectTrigger>
                        <SelectContent>
                          {states.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Username *</label>
                      <Input
                        value={newSecretary.username}
                        onChange={(e) => setNewSecretary({ ...newSecretary, username: e.target.value })}
                        placeholder="Enter username"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Password *</label>
                      <Input
                        type="password"
                        value={newSecretary.password}
                        onChange={(e) => setNewSecretary({ ...newSecretary, password: e.target.value })}
                        placeholder="Enter password"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input
                        type="email"
                        value={newSecretary.email}
                        onChange={(e) => setNewSecretary({ ...newSecretary, email: e.target.value })}
                        placeholder="Enter email"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <Input
                        value={newSecretary.phone}
                        onChange={(e) => setNewSecretary({ ...newSecretary, phone: e.target.value })}
                        placeholder="Enter phone"
                      />
                    </div>
                  </div>

                  <Button type="submit">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add State Secretary
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        )}

        {/* Player Details Modal */}
        {selectedPlayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <Card className="max-w-lg w-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Player Details</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedPlayer(null)}>
                    &times;
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Player ID</p>
                    <p className="font-medium">{selectedPlayer.id}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedPlayer.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{"Father's Name"}</p>
                    <p className="font-medium">{selectedPlayer.fatherName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date of Birth</p>
                    <p className="font-medium">{new Date(selectedPlayer.dob).toLocaleDateString("en-IN")}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">State</p>
                    <p className="font-medium">{selectedPlayer.state}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">District</p>
                    <p className="font-medium">{selectedPlayer.district}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Mobile</p>
                    <p className="font-medium">{selectedPlayer.mobile}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedPlayer.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Player Type</p>
                    <p className="font-medium">{selectedPlayer.playerType}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Receipt Number</p>
                    <p className="font-medium">{selectedPlayer.receiptNumber}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Address</p>
                    <p className="font-medium">{selectedPlayer.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
