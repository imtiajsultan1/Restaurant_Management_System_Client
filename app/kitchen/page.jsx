"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Clock, Phone, CreditCard, Banknote, CheckCircle, AlertTriangle, Timer } from "lucide-react"

// Mock orders data
const initialOrders = [
  {
    id: "ORD-001",
    items: [
      { name: "Grilled Salmon", quantity: 1, notes: "Medium rare" },
      { name: "Buffalo Wings", quantity: 2, notes: "Extra spicy" },
    ],
    paymentMethod: "card",
    phone: "(555) 123-4567",
    status: "pending",
    timestamp: new Date(Date.now() - 18 * 60 * 1000), // 18 minutes ago
  },
  {
    id: "ORD-002",
    items: [
      { name: "Ribeye Steak", quantity: 1, notes: "Well done, no garlic" },
      { name: "Chocolate Lava Cake", quantity: 1, notes: "" },
    ],
    paymentMethod: "cash",
    phone: "(555) 987-6543",
    status: "pending",
    timestamp: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
  },
  {
    id: "ORD-003",
    items: [{ name: "Chicken Parmesan", quantity: 1, notes: "Light sauce" }],
    paymentMethod: "card",
    phone: "(555) 456-7890",
    status: "pending",
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  },
  {
    id: "ORD-004",
    items: [
      { name: "Crispy Calamari", quantity: 2, notes: "" },
      { name: "Grilled Salmon", quantity: 1, notes: "Lemon on side" },
    ],
    paymentMethod: "card",
    phone: "(555) 111-2222",
    status: "completed",
    timestamp: new Date(Date.now() - 35 * 60 * 1000), // 35 minutes ago
  },
  {
    id: "ORD-005",
    items: [{ name: "Buffalo Wings", quantity: 1, notes: "Mild sauce" }],
    paymentMethod: "cash",
    phone: "(555) 333-4444",
    status: "completed",
    timestamp: new Date(Date.now() - 28 * 60 * 1000), // 28 minutes ago
  },
]

export default function KitchenDisplay() {
  const [orders, setOrders] = useState(initialOrders)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const markOrderReady = (orderId) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: "completed" } : order)))
  }

  const getOrderAge = (timestamp) => {
    return Math.floor((currentTime.getTime() - timestamp.getTime()) / 60000)
  }

  const getOrderPriority = (timestamp) => {
    const ageMinutes = getOrderAge(timestamp)
    if (ageMinutes >= 15) return "urgent"
    if (ageMinutes >= 10) return "high"
    return "normal"
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 border-red-300"
      case "high":
        return "bg-orange-100 border-orange-300"
      default:
        return "bg-white border-gray-200"
    }
  }

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "urgent":
        return (
          <Badge variant="destructive" className="bg-red-600">
            URGENT
          </Badge>
        )
      case "high":
        return (
          <Badge variant="destructive" className="bg-orange-600">
            HIGH
          </Badge>
        )
      default:
        return <Badge variant="outline">NORMAL</Badge>
    }
  }

  const pendingOrders = orders
    .filter((order) => order.status === "pending")
    .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()) // Oldest first

  const recentCompletedOrders = orders
    .filter((order) => order.status === "completed")
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()) // Newest first
    .slice(0, 6)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Kitchen Display</h1>
            <Badge variant="outline" className="text-lg px-3 py-1">
              {pendingOrders.length} Pending
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-lg font-mono">
            <Clock className="w-5 h-5" />
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Pending Orders - Takes up 2/3 of the space */}
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                  Pending Orders ({pendingOrders.length})
                </CardTitle>
                <CardDescription>Orders waiting to be prepared - sorted by oldest first</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-600">All caught up!</h3>
                    <p className="text-gray-500">No pending orders at the moment.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {pendingOrders.map((order) => {
                      const priority = getOrderPriority(order.timestamp)
                      const ageMinutes = getOrderAge(order.timestamp)

                      return (
                        <div key={order.id} className={`p-4 rounded-lg border-2 ${getPriorityColor(priority)}`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-bold">{order.id}</span>
                              {getPriorityBadge(priority)}
                            </div>
                            <div className="flex items-center gap-1 text-sm font-medium">
                              <Timer className="w-4 h-4" />
                              {ageMinutes}m
                            </div>
                          </div>

                          <div className="space-y-3 mb-4">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="bg-white p-3 rounded border">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-semibold text-lg">{item.name}</span>
                                  <Badge variant="outline" className="text-lg px-2 py-1">
                                    x{item.quantity}
                                  </Badge>
                                </div>
                                {item.notes && (
                                  <div className="text-sm text-orange-700 bg-orange-50 p-2 rounded mt-2">
                                    <strong>Note:</strong> {item.notes}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          <Separator className="my-3" />

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Phone className="w-4 h-4" />
                                {order.phone}
                              </div>
                              <div className="flex items-center gap-1">
                                {order.paymentMethod === "card" ? (
                                  <CreditCard className="w-4 h-4" />
                                ) : (
                                  <Banknote className="w-4 h-4" />
                                )}
                                {order.paymentMethod === "card" ? "Card" : "Cash"}
                              </div>
                            </div>
                          </div>

                          <Button
                            onClick={() => markOrderReady(order.id)}
                            className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-3"
                            size="lg"
                          >
                            <CheckCircle className="w-5 h-5 mr-2" />
                            Mark Ready
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recently Completed Orders */}
          <div className="xl:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Recently Completed
                </CardTitle>
                <CardDescription>Last {recentCompletedOrders.length} completed orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentCompletedOrders.map((order) => (
                    <div key={order.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{order.id}</span>
                        <Badge variant="default" className="bg-green-600">
                          {getOrderAge(order.timestamp)}m ago
                        </Badge>
                      </div>

                      <div className="text-sm space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{item.name}</span>
                            <span>x{item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                        <Phone className="w-3 h-3" />
                        {order.phone}
                        {order.paymentMethod === "card" ? (
                          <CreditCard className="w-3 h-3" />
                        ) : (
                          <Banknote className="w-3 h-3" />
                        )}
                      </div>
                    </div>
                  ))}

                  {recentCompletedOrders.length === 0 && (
                    <div className="text-center py-6 text-gray-500">No completed orders yet</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
