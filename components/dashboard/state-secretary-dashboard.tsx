"use client"

import { useState } from "react"
import { DashboardHeader } from "./dashboard-header"
import { ChangePasswordModal } from "./change-password-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Search, Download, Eye } from "lucide-react"
import { getPlayersByState, type Player } from "@/lib/store"

interface StateSecretaryDashboardProps {
  user: {
    name: string
    role: string
    state?: string
  }
}

export function StateSecretaryDashboard({ user }: StateSecretaryDashboardProps) {
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)

  const players = user.state ? getPlayersByState(user.state) : []

  const filteredPlayers = players.filter(
    (player) =>
      player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader user={user} onChangePassword={() => setShowPasswordModal(true)} />
      <ChangePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{players.length}</p>
                <p className="text-sm text-muted-foreground">Registered Players from {user.state}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-foreground mb-2">Your Role</h3>
              <p className="text-muted-foreground">State Secretary - {user.state}</p>
              <p className="text-sm text-muted-foreground mt-1">You can view all players registered from your state.</p>
            </CardContent>
          </Card>
        </div>

        {/* Players List */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>Players from {user.state}</CardTitle>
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
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">District</th>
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
                      <td className="py-3 px-4 text-sm">{player.district}</td>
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
                <p className="text-center text-muted-foreground py-8">No players found from {user.state}</p>
              )}
            </div>
          </CardContent>
        </Card>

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
                  <div>
                    <p className="text-muted-foreground">Registration Date</p>
                    <p className="font-medium">
                      {new Date(selectedPlayer.registrationDate).toLocaleDateString("en-IN")}
                    </p>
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
