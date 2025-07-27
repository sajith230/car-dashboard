"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Home, Car, Heart, Settings, User, MoreHorizontal, TrendingUp, Eye, Share2 } from "lucide-react"

const hotCollections = [
  {
    id: 1,
    name: "Range Rover",
    price: "$38,700",
    image: "/placeholder.svg?height=120&width=200",
    badge: "HOT CAR",
    stats: [
      { icon: TrendingUp, value: "2.5k", label: "Views" },
      { icon: Share2, value: "1.2k", label: "Shares" },
    ],
    color: "bg-orange-100",
  },
  {
    id: 2,
    name: "Nissan GTR",
    price: "$187,900",
    image: "/placeholder.svg?height=120&width=200",
    badge: "TOP PICK",
    stats: [
      { icon: TrendingUp, value: "4.1k", label: "Views" },
      { icon: Eye, value: "890", label: "Interested" },
    ],
    color: "bg-blue-100",
  },
]

const regularCollections = [
  {
    id: 1,
    car: "Honda Cr-V 2021",
    image: "/placeholder.svg?height=40&width=60",
    totalPrice: "$35,000 Inc",
    condition: "Clean",
    askingPrice: "$30,000",
  },
  {
    id: 2,
    car: "Audi A8 2023",
    image: "/placeholder.svg?height=40&width=60",
    totalPrice: "$85,000 Inc",
    condition: "New Servicing",
    askingPrice: "$78,000",
  },
  {
    id: 3,
    car: "Audi Q3 2019",
    image: "/placeholder.svg?height=40&width=60",
    totalPrice: "$45,000 Inc",
    condition: "Clean",
    askingPrice: "$38,000",
  },
  {
    id: 4,
    car: "Mercedes-Benz C-Class 2019",
    image: "/placeholder.svg?height=40&width=60",
    totalPrice: "$55,000 Inc",
    condition: "Excellent",
    askingPrice: "$50,000",
  },
]

export function CarDashboard() {
  const [activeNav, setActiveNav] = useState("collections")

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <Car className="w-5 h-5 text-gray-900" />
            </div>
            <span className="text-xl font-bold">ZART</span>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback>JR</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-400">Good Morning</p>
              <p className="font-semibold">Jeff Reeves</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {[
              { id: "dashboard", icon: Home, label: "Dashboard" },
              { id: "collections", icon: Car, label: "Collections" },
              { id: "favorites", icon: Heart, label: "Favorites" },
              { id: "profile", icon: User, label: "Profile" },
              { id: "settings", icon: Settings, label: "Settings" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeNav === item.id ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Bottom Profile */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src="/placeholder.svg?height=32&width=32" />
              <AvatarFallback>JR</AvatarFallback>
            </Avatar>
            <span className="text-sm">Jeff Reeves</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Collections</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input placeholder="Search here" className="pl-10 w-64" />
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Hot Collections */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-6 bg-red-500 rounded"></div>
              <h2 className="text-xl font-semibold">Hot Collections</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotCollections.map((car) => (
                <Card key={car.id} className={`${car.color} border-0 overflow-hidden`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-white/80 text-gray-700">
                        {car.badge}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{car.name}</h3>
                        <p className="text-2xl font-bold mb-4">{car.price}</p>

                        <div className="flex gap-4">
                          {car.stats.map((stat, index) => (
                            <div key={index} className="flex items-center gap-1">
                              <stat.icon className="w-4 h-4 text-gray-600" />
                              <span className="text-sm font-medium">{stat.value}</span>
                              <span className="text-xs text-gray-500">{stat.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="ml-4">
                        <img
                          src={car.image || "/placeholder.svg"}
                          alt={car.name}
                          className="w-32 h-20 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Regular Collections */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Regular Collections</h2>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>CAR MODEL</TableHead>
                    <TableHead>TOTAL PRICE</TableHead>
                    <TableHead>CONDITION</TableHead>
                    <TableHead>ASKING PRICE</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regularCollections.map((car) => (
                    <TableRow key={car.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={car.image || "/placeholder.svg"}
                            alt={car.car}
                            className="w-12 h-8 object-cover rounded"
                          />
                          <span className="font-medium">{car.car}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-600">{car.totalPrice}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            car.condition === "Clean"
                              ? "bg-green-100 text-green-700"
                              : car.condition === "Excellent"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          {car.condition}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold">{car.askingPrice}</TableCell>
                      <TableCell>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          See details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </section>
        </main>
      </div>
    </div>
  )
}
