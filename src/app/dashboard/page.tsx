"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  CreditCard,
  Settings,
  LogOut,
  Building2,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus,
  Filter,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { formatCurrency } from "@/lib/utils";
import Navbar from "@/components/Navbar";

interface Booking {
  id: string;
  officeName: string;
  spaceName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "confirmed" | "pending" | "cancelled";
  amount: number;
  address: string;
  image: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    // Mock bookings data
    const mockBookings: Booking[] = [
      {
        id: "1",
        officeName: "WeWork Pacific Century",
        spaceName: "Executive Meeting Room",
        date: "2024-12-20",
        startTime: "09:00",
        endTime: "17:00",
        status: "confirmed",
        amount: 800000,
        address: "Sudirman Central Business District, Jakarta",
        image: "/assets/images/thumbnails/thumbnails-1.png",
      },
      {
        id: "2",
        officeName: "CoHive 101",
        spaceName: "Private Office Space",
        date: "2024-12-15",
        startTime: "10:00",
        endTime: "18:00",
        status: "pending",
        amount: 600000,
        address: "Menteng, Central Jakarta",
        image: "/assets/images/thumbnails/thumbnails-2.png",
      },
      {
        id: "3",
        officeName: "Regus Kuningan",
        spaceName: "Hot Desk",
        date: "2024-12-10",
        startTime: "08:00",
        endTime: "16:00",
        status: "cancelled",
        amount: 400000,
        address: "Kuningan, South Jakarta",
        image: "/assets/images/thumbnails/thumbnails-3.png",
      },
    ];

    setBookings(mockBookings);
    setLoading(false);
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (filter === "all") return true;
    const bookingDate = new Date(booking.date);
    const today = new Date();

    if (filter === "upcoming") {
      return bookingDate >= today;
    } else {
      return bookingDate < today;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-slate-600">
                Manage your office bookings and account settings
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/offices" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  New Booking
                </Link>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-4 gap-8"
        >
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {user?.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">{user?.email}</p>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-slate-600">
                        Total Bookings
                      </span>
                    </div>
                    <span className="font-semibold">{bookings.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-slate-600">Confirmed</span>
                    </div>
                    <span className="font-semibold">
                      {bookings.filter((b) => b.status === "confirmed").length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-slate-500" />
                      <span className="text-sm text-slate-600">
                        Total Spent
                      </span>
                    </div>
                    <span className="font-semibold text-blue-600">
                      {formatCurrency(
                        bookings.reduce((sum, b) => sum + b.amount, 0)
                      )}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Filters */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-900">
                      My Bookings
                    </h2>
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-slate-500" />
                      <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                        className="border border-slate-300 rounded-lg px-3 py-1 text-sm"
                      >
                        <option value="all">All Bookings</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="past">Past</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Bookings List */}
            <div className="space-y-4">
              {filteredBookings.length === 0 ? (
                <motion.div variants={itemVariants}>
                  <Card className="shadow-lg">
                    <CardContent className="text-center py-12">
                      <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        No bookings found
                      </h3>
                      <p className="text-slate-600 mb-6">
                        You haven't made any bookings yet. Start by exploring
                        our available offices.
                      </p>
                      <Button asChild>
                        <Link href="/offices">Browse Offices</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                filteredBookings.map((booking) => (
                  <motion.div key={booking.id} variants={itemVariants}>
                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={booking.image}
                              alt={booking.officeName}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                                  {booking.officeName}
                                </h3>
                                <p className="text-slate-600 font-medium">
                                  {booking.spaceName}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                {getStatusIcon(booking.status)}
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                    booking.status
                                  )}`}
                                >
                                  {booking.status.charAt(0).toUpperCase() +
                                    booking.status.slice(1)}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm text-slate-600">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>
                                  {new Date(booking.date).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {booking.startTime} - {booking.endTime}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span className="truncate">
                                  {booking.address}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="text-lg font-bold text-blue-600">
                                {formatCurrency(booking.amount)}
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">
                                  View Details
                                </Button>
                                {booking.status === "confirmed" && (
                                  <Button variant="outline" size="sm">
                                    Cancel
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
