"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Filter,
} from "lucide-react";
import { Button, Card, CardContent, Input } from "@/components/ui";
import { mockBookingAPI } from "@/lib/booking";
import { Office } from "@/types";
import { formatCurrency } from "@/lib/utils";
import Navbar from "@/components/Navbar";

export default function OfficesPage() {
  const [offices, setOffices] = useState<Office[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    const loadOffices = async () => {
      try {
        const data = await mockBookingAPI.getOffices();
        setOffices(data);
      } catch (error) {
        console.error("Failed to load offices:", error);
      } finally {
        setLoading(false);
      }
    };

    loadOffices();
  }, []);

  const filteredOffices = offices.filter((office) => {
    const matchesSearch =
      office.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      office.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = !selectedCity || office.cityId === selectedCity;
    return matchesSearch && matchesCity;
  });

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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Find Your Perfect{" "}
            <span className="text-blue-600">Office Space</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover premium office spaces in prime locations with modern
            facilities and flexible booking options.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Search offices, locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Cities</option>
                <option value="1">Jakarta</option>
                <option value="2">Surabaya</option>
                <option value="3">Bandung</option>
              </select>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                More Filters
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredOffices.map((office) => (
              <motion.div key={office.id} variants={itemVariants}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-48">
                    <Image
                      src={office.images[0]}
                      alt={office.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-medium">
                        {formatCurrency(office.priceRange.min)}/hour
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {office.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">
                          {office.rating}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="line-clamp-1">{office.address}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      {office.amenities.slice(0, 3).map((amenity, index) => {
                        const icons = [Wifi, Car, Coffee];
                        const Icon = icons[index] || Wifi;
                        return (
                          <div
                            key={index}
                            className="flex items-center gap-1 text-xs text-slate-500"
                          >
                            <Icon className="w-3 h-3" />
                            <span className="truncate">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        {office.spaces.length} spaces available
                      </span>
                      <Button size="sm" asChild>
                        <Link href={`/office/${office.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredOffices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No offices found
            </h3>
            <p className="text-slate-600">
              Try adjusting your search criteria.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
