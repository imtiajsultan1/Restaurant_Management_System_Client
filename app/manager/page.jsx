"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  BarChart3,
  DollarSign,
  ShoppingBag,
  Clock,
  Plus,
  Edit,
  Trash2,
  Upload,
  Phone,
  CreditCard,
  Banknote,
  CheckCircle,
  AlertCircle,
  Calculator,
  Receipt,
  Users,
  TrendingUp,
  PieChart,
  FileText,
  Settings,
  Printer,
  Tag,
  UserPlus,
} from "lucide-react"

// Mock data
const mockOrders = [
  {
    id: "ORD-001",
    items: [
      { name: "Grilled Salmon", quantity: 1, price: 24.99 },
      { name: "Buffalo Wings", quantity: 2, price: 14.99 },
    ],
    total: 54.97,
    paymentMethod: "card",
    phone: "(555) 123-4567",
    status: "pending",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    tableNumber: "T-05",
    customerName: "John Smith",
  },
  {
    id: "ORD-002",
    items: [
      { name: "Ribeye Steak", quantity: 1, price: 32.99 },
      { name: "Chocolate Lava Cake", quantity: 1, price: 8.99 },
    ],
    total: 41.98,
    paymentMethod: "cash",
    phone: "(555) 987-6543",
    status: "pending",
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    tableNumber: "T-12",
    customerName: "Sarah Johnson",
  },
  {
    id: "ORD-003",
    items: [{ name: "Chicken Parmesan", quantity: 1, price: 19.99 }],
    total: 19.99,
    paymentMethod: "card",
    phone: "(555) 456-7890",
    status: "completed",
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    tableNumber: "T-08",
    customerName: "Mike Davis",
  },
]

const monthlyData = [
  { month: "January", orders: 245, revenue: 5890.5, avgOrder: 24.04 },
  { month: "February", orders: 289, revenue: 6750.25, avgOrder: 23.36 },
  { month: "March", orders: 312, revenue: 7890.75, avgOrder: 25.29 },
  { month: "April", orders: 298, revenue: 7234.8, avgOrder: 24.28 },
  { month: "May", orders: 334, revenue: 8456.9, avgOrder: 25.32 },
  { month: "June", orders: 367, revenue: 9123.45, avgOrder: 24.86 },
]

const mockMenuItems = [
  {
    id: 1,
    name: "Crispy Calamari",
    price: 12.99,
    description: "Fresh squid rings with marinara sauce",
    category: "appetizers",
    image: "/crispy-calamari-rings.png",
    available: true,
    cost: 4.5,
    profit: 8.49,
  },
  {
    id: 2,
    name: "Buffalo Wings",
    price: 14.99,
    description: "8 pieces with blue cheese dip",
    category: "appetizers",
    image: "/buffalo-chicken-wings.png",
    available: true,
    cost: 6.2,
    profit: 8.79,
  },
  {
    id: 3,
    name: "Grilled Salmon",
    price: 24.99,
    description: "Atlantic salmon with lemon herb butter",
    category: "mains",
    image: "/grilled-salmon-fillet.png",
    available: true,
    cost: 12.5,
    profit: 12.49,
  },
  {
    id: 4,
    name: "Ribeye Steak",
    price: 32.99,
    description: "12oz prime cut with garlic mashed potatoes",
    category: "mains",
    image: "/ribeye-steak-dinner.png",
    available: false,
    cost: 18.75,
    profit: 14.24,
  },
]

export default function ManagerDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    description: "",
    category: "appetizers",
    image: "",
    cost: "",
  })
  const [editingItem, setEditingItem] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState("December 2024")
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Kitchen Staff",
      phone: "(555) 123-4567",
      email: "sarah@bellavista.com",
      status: "on-shift",
      hourlyRate: 18.5,
      hoursWorked: 32,
      joinDate: "2023-06-15",
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Server",
      phone: "(555) 234-5678",
      email: "mike@bellavista.com",
      status: "on-shift",
      hourlyRate: 15.0,
      hoursWorked: 28,
      joinDate: "2023-08-20",
    },
    {
      id: 3,
      name: "Emma Davis",
      role: "Manager",
      phone: "(555) 345-6789",
      email: "emma@bellavista.com",
      status: "off-shift",
      hourlyRate: 25.0,
      hoursWorked: 40,
      joinDate: "2022-03-10",
    },
  ])
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    phone: "",
    email: "",
    hourlyRate: "",
  })
  const [attendance, setAttendance] = useState([
    { id: 1, employeeId: 1, date: "2024-12-09", clockIn: "08:00", clockOut: "16:00", hours: 8 },
    { id: 2, employeeId: 2, date: "2024-12-09", clockIn: "10:00", clockOut: "18:00", hours: 8 },
    { id: 3, employeeId: 1, date: "2024-12-08", clockIn: "08:00", clockOut: "16:00", hours: 8 },
  ])
  const [categories, setCategories] = useState([
    { id: "appetizers", name: "Appetizers" },
    { id: "mains", name: "Main Courses" },
    { id: "desserts", name: "Desserts" },
    { id: "beverages", name: "Beverages" },
  ])
  const [newCategory, setNewCategory] = useState("")
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState(null)
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)
  const [salesFilter, setSalesFilter] = useState("today")
  const [salesData, setSalesData] = useState({
    today: { orders: 12, revenue: 287.45, avgOrder: 23.95 },
    week: { orders: 89, revenue: 2156.78, avgOrder: 24.23 },
    month: { orders: 367, revenue: 9123.45, avgOrder: 24.86 },
    year: { orders: 4234, revenue: 98567.23, avgOrder: 23.28 },
  })

  const addEmployee = () => {
    if (newEmployee.name && newEmployee.role && newEmployee.phone && newEmployee.email && newEmployee.hourlyRate) {
      const employee = {
        id: Date.now(),
        ...newEmployee,
        hourlyRate: Number.parseFloat(newEmployee.hourlyRate),
        status: "off-shift",
        hoursWorked: 0,
        joinDate: new Date().toISOString().split("T")[0],
      }
      setEmployees((prev) => [...prev, employee])
      setNewEmployee({ name: "", role: "", phone: "", email: "", hourlyRate: "" })
    }
  }

  const toggleEmployeeStatus = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, status: emp.status === "on-shift" ? "off-shift" : "on-shift" } : emp,
      ),
    )
  }

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  const addCategory = () => {
    if (newCategory.trim()) {
      const category = {
        id: newCategory.toLowerCase().replace(/\s+/g, "-"),
        name: newCategory.trim(),
      }
      setCategories((prev) => [...prev, category])
      setNewCategory("")
    }
  }

  const deleteCategory = (id) => {
    if (categories.length > 1) {
      setCategories((prev) => prev.filter((cat) => cat.id !== id))
    }
  }

  const printInvoice = (order) => {
    setSelectedOrderForInvoice(order)
    setShowInvoiceModal(true)
  }

  const generateInvoiceContent = (order) => {
    const invoiceDate = new Date().toLocaleDateString()
    const invoiceNumber = `INV-${order.id}-${Date.now().toString().slice(-4)}`

    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; border-bottom: 2px solid #ea580c; padding-bottom: 20px; margin-bottom: 20px;">
          <h1 style="color: #ea580c; margin: 0;">Bella Vista Restaurant</h1>
          <p style="margin: 5px 0;">123 Restaurant Street, Food City, FC 12345</p>
          <p style="margin: 5px 0;">Phone: (555) 123-FOOD | Email: info@bellavista.com</p>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
          <div>
            <h3 style="color: #ea580c;">Invoice Details</h3>
            <p><strong>Invoice #:</strong> ${invoiceNumber}</p>
            <p><strong>Date:</strong> ${invoiceDate}</p>
            <p><strong>Order ID:</strong> ${order.id}</p>
          </div>
          <div>
            <h3 style="color: #ea580c;">Customer Details</h3>
            <p><strong>Name:</strong> ${order.customerName}</p>
            <p><strong>Phone:</strong> ${order.phone}</p>
            <p><strong>Table:</strong> ${order.tableNumber}</p>
          </div>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #fed7aa;">
              <th style="border: 1px solid #ea580c; padding: 10px; text-align: left;">Item</th>
              <th style="border: 1px solid #ea580c; padding: 10px; text-align: center;">Qty</th>
              <th style="border: 1px solid #ea580c; padding: 10px; text-align: right;">Price</th>
              <th style="border: 1px solid #ea580c; padding: 10px; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items
              .map(
                (item) => `
              <tr>
                <td style="border: 1px solid #ea580c; padding: 10px;">${item.name}</td>
                <td style="border: 1px solid #ea580c; padding: 10px; text-align: center;">${item.quantity}</td>
                <td style="border: 1px solid #ea580c; padding: 10px; text-align: right;">$${item.price.toFixed(2)}</td>
                <td style="border: 1px solid #ea580c; padding: 10px; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
        
        <div style="text-align: right; margin-bottom: 20px;">
          <p style="font-size: 18px;"><strong>Subtotal: $${order.total.toFixed(2)}</strong></p>
          <p style="font-size: 18px;"><strong>Tax (8.5%): $${(order.total * 0.085).toFixed(2)}</strong></p>
          <p style="font-size: 24px; color: #ea580c;"><strong>Total: $${(order.total * 1.085).toFixed(2)}</strong></p>
          <p><strong>Payment Method:</strong> ${order.paymentMethod === "card" ? "Credit Card" : "Cash"}</p>
        </div>
        
        <div style="text-align: center; border-top: 2px solid #ea580c; padding-top: 20px; color: #666;">
          <p>Thank you for dining with us!</p>
          <p>Visit us again soon at Bella Vista Restaurant</p>
        </div>
      </div>
    `
  }

  const handlePrintInvoice = () => {
    if (!selectedOrderForInvoice) return

    const printWindow = window.open("", "_blank")
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${selectedOrderForInvoice.id}</title>
          <style>
            @media print {
              body { margin: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          ${generateInvoiceContent(selectedOrderForInvoice)}
          <div class="no-print" style="text-align: center; margin-top: 20px;">
            <button onclick="window.print()" style="background: #ea580c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Print Invoice</button>
            <button onclick="window.close()" style="background: #666; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-left: 10px;">Close</button>
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    setShowInvoiceModal(false)
  }

  const [orders, setOrders] = useState(mockOrders)
  const [menuItems, setMenuItems] = useState(mockMenuItems)
  const [showPOSCalculator, setShowPOSCalculator] = useState(false)
  const [calculatorValue, setCalculatorValue] = useState("")

  const markOrderComplete = (orderId) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: "completed" } : order)))
  }

  const toggleItemAvailability = (itemId) => {
    setMenuItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, available: !item.available } : item)))
  }

  const deleteMenuItem = (itemId) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId))
  }

  const addMenuItem = () => {
    if (!newItem.name || !newItem.price) return

    const price = Number.parseFloat(newItem.price)
    const cost = Number.parseFloat(newItem.cost) || 0
    const item = {
      id: Date.now(),
      ...newItem,
      price: price,
      cost: cost,
      profit: price - cost,
      available: true,
    }

    setMenuItems((prev) => [...prev, item])
    setNewItem({
      name: "",
      price: "",
      description: "",
      category: "appetizers",
      image: "",
      cost: "",
    })
  }

  const updateMenuItem = () => {
    if (!editingItem) return

    const updatedItem = {
      ...editingItem,
      profit: editingItem.price - (editingItem.cost || 0),
    }

    setMenuItems((prev) => prev.map((item) => (item.id === editingItem.id ? updatedItem : item)))
    setEditingItem(null)
  }

  const handleCalculatorInput = (value) => {
    if (value === "C") {
      setCalculatorValue("")
    } else if (value === "=") {
      try {
        setCalculatorValue(eval(calculatorValue).toString())
      } catch {
        setCalculatorValue("Error")
      }
    } else {
      setCalculatorValue((prev) => prev + value)
    }
  }

  const pendingOrders = orders.filter((order) => order.status === "pending")
  const completedOrders = orders.filter((order) => order.status === "completed")
  const todayRevenue = orders
    .filter((order) => order.status === "completed")
    .reduce((sum, order) => sum + order.total, 0)

  const currentMonthData = monthlyData.find((m) => m.month === selectedMonth) || monthlyData[monthlyData.length - 1]
  const totalProfit = menuItems.reduce((sum, item) => sum + item.profit * 10, 0) // Estimated based on sales

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">Restaurant POS Manager</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => setShowPOSCalculator(true)}>
              <Calculator className="w-4 h-4 mr-2" />
              Calculator
            </Button>
            <Button variant="outline">
              <Printer className="w-4 h-4 mr-2" />
              Print Reports
            </Button>
            <div className="text-sm text-muted-foreground">{new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="pos">POS Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{pendingOrders.length}</div>
                  <p className="text-xs text-muted-foreground">Awaiting preparation</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${todayRevenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">From {completedOrders.length} completed orders</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Menu Items</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{menuItems.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {menuItems.filter((item) => item.available).length} available
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Est. Profit</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${totalProfit.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">Based on current menu</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Latest customer orders with table information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{order.id}</span>
                          <Badge variant={order.status === "pending" ? "destructive" : "default"}>{order.status}</Badge>
                          <Badge variant="outline">{order.tableNumber}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.customerName} •{" "}
                          {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.phone} • {order.paymentMethod === "card" ? "Card" : "Cash"}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${order.total.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.floor((Date.now() - order.timestamp.getTime()) / 60000)}m ago
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    Pending Orders ({pendingOrders.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingOrders.map((order) => (
                      <div key={order.id} className="p-4 border rounded-lg bg-orange-50">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold text-lg">{order.id}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="destructive">
                              {Math.floor((Date.now() - order.timestamp.getTime()) / 60000)}m ago
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => printInvoice(order)}
                              className="text-orange-600 hover:text-orange-700"
                            >
                              <Printer className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-2 mb-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>
                                {item.name} x{item.quantity}
                              </span>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        <Separator className="my-3" />

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="w-4 h-4" />
                            {order.phone}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {order.paymentMethod === "card" ? (
                              <CreditCard className="w-4 h-4" />
                            ) : (
                              <Banknote className="w-4 h-4" />
                            )}
                            {order.paymentMethod === "card" ? "Card" : "Cash"}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg">${order.total.toFixed(2)}</span>
                          <Button
                            onClick={() => markOrderComplete(order.id)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Mark Complete
                          </Button>
                        </div>
                      </div>
                    ))}

                    {pendingOrders.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">No pending orders</div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Completed Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Completed Orders ({completedOrders.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {completedOrders.slice(0, 10).map((order) => (
                      <div key={order.id} className="p-4 border rounded-lg bg-green-50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">{order.id}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="default">
                              {Math.floor((Date.now() - order.timestamp.getTime()) / 60000)}m ago
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => printInvoice(order)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Printer className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground mb-2">
                          {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{order.phone}</span>
                            <span>{order.paymentMethod === "card" ? "Card" : "Cash"}</span>
                          </div>
                          <span className="font-bold">${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}

                    {completedOrders.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">No completed orders yet</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="menu" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Category Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    Manage Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Add New Category</Label>
                    <div className="flex gap-2">
                      <Input
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="e.g., Salads, Drinks"
                      />
                      <Button onClick={addCategory} size="sm">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Current Categories</Label>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between p-2 border rounded-lg">
                          <span className="font-medium">{category.name}</span>
                          {categories.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteCategory(category.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Add New Item */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Menu Item
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Item Name</Label>
                    <Input
                      id="name"
                      value={newItem.name}
                      onChange={(e) => setNewItem((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Grilled Chicken"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={newItem.price}
                      onChange={(e) => setNewItem((prev) => ({ ...prev, price: e.target.value }))}
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newItem.description}
                      onChange={(e) => setNewItem((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Brief description of the item"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={newItem.category}
                      onValueChange={(value) => setNewItem((prev) => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">Image URL</Label>
                    <div className="flex gap-2">
                      <Input
                        id="image"
                        value={newItem.image}
                        onChange={(e) => setNewItem((prev) => ({ ...prev, image: e.target.value }))}
                        placeholder="https://example.com/image.jpg"
                      />
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cost">Cost ($)</Label>
                    <Input
                      id="cost"
                      type="number"
                      step="0.01"
                      value={newItem.cost}
                      onChange={(e) => setNewItem((prev) => ({ ...prev, cost: e.target.value }))}
                      placeholder="0.00"
                    />
                  </div>

                  <Button onClick={addMenuItem} className="w-full">
                    Add Menu Item
                  </Button>
                </CardContent>
              </Card>

              {/* Menu Items List */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Menu Items</CardTitle>
                  <CardDescription>Manage your restaurant menu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {menuItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold truncate">{item.name}</h3>
                            <Badge variant={item.available ? "default" : "secondary"}>
                              {item.available ? "Available" : "Unavailable"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{item.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold">${item.price}</span>
                            <span className="text-sm text-muted-foreground capitalize">{item.category}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1">
                          <Button variant="outline" size="sm" onClick={() => toggleItemAvailability(item.id)}>
                            {item.available ? "Disable" : "Enable"}
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => setEditingItem(item)}>
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => deleteMenuItem(item.id)}>
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Edit Item Modal */}
            {editingItem && (
              <Card className="fixed inset-4 z-50 bg-white shadow-lg">
                <CardHeader>
                  <CardTitle>Edit Menu Item</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Item Name</Label>
                    <Input
                      value={editingItem.name}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Price ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingItem.price}
                      onChange={(e) =>
                        setEditingItem((prev) => ({ ...prev, price: Number.parseFloat(e.target.value) }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={editingItem.description}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Cost ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingItem.cost}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, cost: Number.parseFloat(e.target.value) }))}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={updateMenuItem}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setEditingItem(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="employees" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Add New Employee */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5" />
                    Add New Employee
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      value={newEmployee.name}
                      onChange={(e) => setNewEmployee((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select
                      value={newEmployee.role}
                      onValueChange={(value) => setNewEmployee((prev) => ({ ...prev, role: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Kitchen Staff">Kitchen Staff</SelectItem>
                        <SelectItem value="Server">Server</SelectItem>
                        <SelectItem value="Cashier">Cashier</SelectItem>
                        <SelectItem value="Host">Host</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input
                      value={newEmployee.phone}
                      onChange={(e) => setNewEmployee((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={newEmployee.email}
                      onChange={(e) => setNewEmployee((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="john@bellavista.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Hourly Rate ($)</Label>
                    <Input
                      type="number"
                      step="0.25"
                      value={newEmployee.hourlyRate}
                      onChange={(e) => setNewEmployee((prev) => ({ ...prev, hourlyRate: e.target.value }))}
                      placeholder="15.00"
                    />
                  </div>

                  <Button onClick={addEmployee} className="w-full">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Employee
                  </Button>
                </CardContent>
              </Card>

              {/* Employee List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Current Employees ({employees.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employees.map((employee) => (
                      <div key={employee.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{employee.name}</h3>
                            <p className="text-sm text-muted-foreground">{employee.role}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={employee.status === "on-shift" ? "default" : "secondary"}>
                              {employee.status === "on-shift" ? "On Shift" : "Off Shift"}
                            </Badge>
                            <Button variant="outline" size="sm" onClick={() => toggleEmployeeStatus(employee.id)}>
                              {employee.status === "on-shift" ? "Clock Out" : "Clock In"}
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Phone:</span>
                            <p>{employee.phone}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Email:</span>
                            <p>{employee.email}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Hourly Rate:</span>
                            <p>${employee.hourlyRate}/hr</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Hours This Week:</span>
                            <p>{employee.hoursWorked}h</p>
                          </div>
                        </div>

                        <div className="flex justify-end mt-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteEmployee(employee.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-3 h-3 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Attendance Tracking */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Attendance Tracking
                  </CardTitle>
                  <CardDescription>Employee clock-in/out records for this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {attendance.map((record) => {
                      const employee = employees.find((emp) => emp.id === record.employeeId)
                      return (
                        <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div>
                              <h4 className="font-semibold">{employee?.name}</h4>
                              <p className="text-sm text-muted-foreground">{employee?.role}</p>
                            </div>
                            <div className="text-sm">
                              <p>
                                <span className="text-muted-foreground">Date:</span> {record.date}
                              </p>
                              <p>
                                <span className="text-muted-foreground">Shift:</span> {record.clockIn} -{" "}
                                {record.clockOut}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{record.hours}h</div>
                            <div className="text-sm text-muted-foreground">
                              ${(record.hours * (employee?.hourlyRate || 0)).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Weekly Summary</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total Hours:</span>
                        <p className="font-bold">{attendance.reduce((sum, record) => sum + record.hours, 0)}h</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Labor Cost:</span>
                        <p className="font-bold">
                          $
                          {attendance
                            .reduce((sum, record) => {
                              const employee = employees.find((emp) => emp.id === record.employeeId)
                              return sum + record.hours * (employee?.hourlyRate || 0)
                            }, 0)
                            .toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Active Staff:</span>
                        <p className="font-bold">{employees.filter((emp) => emp.status === "on-shift").length}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="flex items-center gap-4 mb-4">
              <Label htmlFor="sales-filter">Sales Period:</Label>
              <Select value={salesFilter} onValueChange={setSalesFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>

              <Label htmlFor="month-select">Monthly View:</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {monthlyData.map((month) => (
                    <SelectItem key={month.month} value={month.month}>
                      {month.month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Sales ({salesFilter})</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${salesData[salesFilter].revenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">
                    {salesData[salesFilter].orders} orders • ${salesData[salesFilter].avgOrder.toFixed(2)} avg
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">+12.5%</div>
                  <p className="text-xs text-muted-foreground">vs previous {salesFilter}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Top Category</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Main Courses</div>
                  <p className="text-xs text-muted-foreground">45% of total sales</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8/5</div>
                  <p className="text-xs text-muted-foreground">Based on 156 reviews</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Monthly Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Revenue</span>
                      <span className="font-bold text-2xl">${currentMonthData.revenue.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Total Orders</span>
                      <span className="font-bold">{currentMonthData.orders}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Order</span>
                      <span className="font-bold">${currentMonthData.avgOrder.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Daily Average</span>
                      <span className="font-bold">${(currentMonthData.revenue / 30).toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>Card Payments</span>
                      </div>
                      <span className="font-bold">68%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4" />
                        <span>Cash Payments</span>
                      </div>
                      <span className="font-bold">32%</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <span>Processing Fees</span>
                      <span className="font-bold text-red-600">-$89.45</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Net Revenue</span>
                      <span className="font-bold text-green-600">${(currentMonthData.revenue - 89.45).toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Peak Hours</span>
                      <span className="font-bold">7-9 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Avg Prep Time</span>
                      <span className="font-bold">18 min</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Customer Rating</span>
                      <span className="font-bold">4.7/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Return Customers</span>
                      <span className="font-bold">73%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>6-Month Revenue Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {monthlyData.map((month) => (
                      <div key={month.month} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                        <span className="font-medium">{month.month}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{month.orders} orders</span>
                          <span className="font-bold">${month.revenue.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {menuItems
                      .sort((a, b) => b.profit - a.profit)
                      .slice(0, 5)
                      .map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <span className="font-medium">{item.name}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-green-600">${item.profit.toFixed(2)}</div>
                            <div className="text-xs text-muted-foreground">profit margin</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pos" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Receipt className="w-5 h-5" />
                    Quick Order Entry
                  </CardTitle>
                  <CardDescription>Create manual orders for walk-in customers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Table Number</Label>
                      <Input placeholder="T-01" />
                    </div>
                    <div>
                      <Label>Customer Name</Label>
                      <Input placeholder="John Doe" />
                    </div>
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <Input placeholder="(555) 123-4567" />
                  </div>
                  <div>
                    <Label>Payment Method</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="card">Credit Card</SelectItem>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="gift">Gift Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Order
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Staff Management
                  </CardTitle>
                  <CardDescription>Current shift and staff performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-semibold">Sarah Johnson</div>
                        <div className="text-sm text-muted-foreground">Kitchen Staff</div>
                      </div>
                      <Badge variant="default">On Shift</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-semibold">Mike Chen</div>
                        <div className="text-sm text-muted-foreground">Server</div>
                      </div>
                      <Badge variant="default">On Shift</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-semibold">Emma Davis</div>
                        <div className="text-sm text-muted-foreground">Manager</div>
                      </div>
                      <Badge variant="secondary">Off Shift</Badge>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Staff
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Daily Reports
                  </CardTitle>
                  <CardDescription>Generate and view daily business reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 border rounded-lg text-center">
                      <div className="text-2xl font-bold">{orders.length}</div>
                      <div className="text-sm text-muted-foreground">Total Orders</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                      <div className="text-2xl font-bold">${todayRevenue.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Revenue</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full bg-transparent">
                      <FileText className="w-4 h-4 mr-2" />
                      Sales Report
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Inventory Report
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Users className="w-4 h-4 mr-2" />
                      Staff Report
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Cash Register
                  </CardTitle>
                  <CardDescription>End-of-day cash management</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Opening Balance</span>
                      <span className="font-bold">$200.00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Cash Sales</span>
                      <span className="font-bold">$156.78</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Cash Tips</span>
                      <span className="font-bold">$45.20</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <span>Expected Total</span>
                      <span className="font-bold text-green-600">$401.98</span>
                    </div>
                  </div>
                  <div>
                    <Label>Actual Count</Label>
                    <Input placeholder="Enter actual cash count" />
                  </div>
                  <Button className="w-full">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Close Register
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={showInvoiceModal} onOpenChange={setShowInvoiceModal}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Invoice Preview - {selectedOrderForInvoice?.id}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedOrderForInvoice && (
              <div dangerouslySetInnerHTML={{ __html: generateInvoiceContent(selectedOrderForInvoice) }} />
            )}
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowInvoiceModal(false)}>
                Cancel
              </Button>
              <Button onClick={handlePrintInvoice} className="bg-orange-600 hover:bg-orange-700">
                <Printer className="w-4 h-4 mr-2" />
                Print Invoice
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPOSCalculator} onOpenChange={setShowPOSCalculator}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>POS Calculator</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-gray-50">
              <div className="text-right text-2xl font-mono">{calculatorValue || "0"}</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {["C", "/", "*", "-", "7", "8", "9", "+", "4", "5", "6", "+", "1", "2", "3", "=", "0", "0", ".", "="].map(
                (btn, idx) => (
                  <Button
                    key={idx}
                    variant={["C", "/", "*", "-", "+", "="].includes(btn) ? "secondary" : "outline"}
                    className={btn === "=" ? "col-span-1" : btn === "0" && idx === 16 ? "col-span-2" : ""}
                    onClick={() => handleCalculatorInput(btn)}
                  >
                    {btn}
                  </Button>
                ),
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
