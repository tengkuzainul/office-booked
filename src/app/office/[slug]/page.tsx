"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Star,
  Phone,
  Mail,
  MessageCircle,
  Users,
  Wifi,
  Car,
  Coffee,
  Shield,
  Clock,
  Calendar,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { mockBookingAPI } from "@/lib/booking";
import { Office } from "@/types";
import { formatCurrency } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import OfficeFeatures from "@/features/offices/components/OfficeFeatures";
import OfficeHeader from "@/features/offices/components/OfficeHeader";
import SalesContactCard from "@/features/offices/components/SalesContactCard";
import { officeSpaces } from "@/features/offices/data/officeSpaces.mock";

export default function OfficeSpaceDetailPage() {
  const params = useParams();
  const [office, setOffice] = useState<any>(null);
  const [modernOffice, setModernOffice] = useState<Office | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const loadOffice = async () => {
      try {
        const slug = params.slug as string;
        const legacyOffice = officeSpaces.find((o) => o.slug === slug);

        if (!legacyOffice) {
          setLoading(false);
          return;
        }

        setOffice(legacyOffice);

        // Try to get modern office data from booking API
        try {
          const modernData = await mockBookingAPI.getOfficeById(slug);
          setModernOffice(modernData);
        } catch (error) {
          console.log("Modern office data not found, using legacy data");
        }
      } catch (error) {
        console.error("Failed to load office:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.slug) {
      loadOffice();
    }
  }, [params.slug]);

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

  if (!office) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Office Not Found
          </h1>
          <p className="text-slate-600 mb-4">
            The requested office could not be found.
          </p>
          <Button asChild>
            <Link href="/offices">Browse All Offices</Link>
          </Button>
        </div>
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

      {/* Back Button */}
      <div className="container mx-auto px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Button variant="ghost" asChild>
            <Link href="/offices" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Offices
            </Link>
          </Button>
        </motion.div>
      </div>

      <OfficeHeader image={office.image} images={office.images} />

      {/* Enhanced Details Section */}
      <section className="relative container mx-auto px-4 py-8 -mt-20 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Office Info Card */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center justify-start gap-3 mb-6">
                    {office.tags?.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-sm rounded-full shadow-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                        {office.title}
                      </h1>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-5 h-5" />
                        <span className="font-medium">{office.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <p className="font-semibold text-slate-700">
                        {office.rating}/5 (19,384 reviews)
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed mb-8">
                    {office.about}
                  </p>

                  <div className="border-t border-slate-200 pt-8 mb-8">
                    <h2 className="text-xl font-bold text-slate-900 mb-6">
                      Features & Amenities
                    </h2>
                    <OfficeFeatures features={office.features} />
                  </div>

                  <div className="border-t border-slate-200 pt-8 mb-8">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">
                      Office Address
                    </h2>
                    <p className="text-slate-600 mb-6">{office.address}</p>

                    <div className="overflow-hidden w-full h-[300px] rounded-lg shadow-inner">
                      <iframe
                        className="h-full w-full border-0"
                        src={`https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(
                          office.title
                        )}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>

                  {/* Modern Booking Integration */}
                  {modernOffice && (
                    <div className="border-t border-slate-200 pt-8">
                      <h2 className="text-xl font-bold text-slate-900 mb-6">
                        Available Spaces
                      </h2>
                      <div className="space-y-6">
                        {modernOffice.spaces.map((space) => (
                          <div
                            key={space.id}
                            className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900">
                                  {space.name}
                                </h3>
                                <p className="text-slate-600 text-sm">
                                  {space.description}
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-blue-600">
                                  {formatCurrency(space.hourlyRate)}
                                </div>
                                <div className="text-sm text-slate-500">
                                  per hour
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-6 mb-4">
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Users className="w-4 h-4" />
                                <span>Up to {space.capacity} people</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <div className="w-4 h-4 bg-slate-400 rounded" />
                                <span>{space.size} sqm</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex gap-2">
                                {space.amenities
                                  .slice(0, 3)
                                  .map((amenity, index) => (
                                    <span
                                      key={index}
                                      className="px-3 py-1 bg-slate-100 text-xs font-medium rounded-full"
                                    >
                                      {amenity}
                                    </span>
                                  ))}
                              </div>

                              <Button
                                asChild
                                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                              >
                                <Link
                                  href={`/booking?office=${office.slug}&space=${space.id}`}
                                >
                                  Book Now
                                </Link>
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing & Booking Card */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  {office.isAvailable ? (
                    <div className="mb-6">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        Rp {office.price.toLocaleString("id-ID")}
                      </div>
                      <p className="text-slate-600 font-medium">
                        For {office.duration} days working
                      </p>
                    </div>
                  ) : (
                    <div className="mb-6">
                      <p className="font-bold text-lg text-slate-900">
                        Sorry. This office is{" "}
                        <span className="text-red-500">fully booked</span> at
                        this moment, try next time.
                      </p>
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-6 mb-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed">
                          Mendapatkan akses pembelajaran terbaru terkait dunia
                          startup
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed">
                          Akses ke komunitas profesional dan networking events
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed">
                          Fasilitas meeting room dan private workspace
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-6 space-y-3">
                    {office.isAvailable ? (
                      <>
                        <Button
                          asChild
                          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        >
                          <Link
                            href={`/booking?office=${office.slug}`}
                            className="flex items-center justify-center gap-2"
                          >
                            <Calendar className="w-4 h-4" />
                            Book This Office
                          </Link>
                        </Button>
                        <Button variant="outline" className="w-full" asChild>
                          <a
                            href="https://wa.me/6289525393290?text=Halo%2C%20saya%20ingin%20melakukan%20konsultasi%20terkait%20pembuatan%20website.%20Mohon%20informasinya%20lebih%20lanjut."
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <MessageCircle className="w-4 h-4" />
                            Contact via WhatsApp
                          </a>
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" className="w-full">
                        <div className="flex items-center justify-center gap-2">
                          <Clock className="w-4 h-4" />
                          Save for Later
                        </div>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-slate-900">
                    Contact Our Sales
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {office.salesContacts?.map((contact: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {contact.name?.charAt(0) || "S"}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">
                          {contact.name || "Sales Representative"}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {contact.role || "Sales Consultant"}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  {(!office.salesContacts ||
                    office.salesContacts.length === 0) && (
                    <div className="text-center py-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-2">
                        Contact Us
                      </h4>
                      <p className="text-sm text-slate-600 mb-4">
                        Get in touch for more information
                      </p>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Sales
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Mail className="w-4 h-4 mr-2" />
                          Email Us
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
