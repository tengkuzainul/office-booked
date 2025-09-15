"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Users,
  MapPin,
  CreditCard,
  Check,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import BookingForm from "@/components/booking/BookingForm";
import { mockBookingAPI } from "@/lib/booking";
import { Office, OfficeSpace } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { formatCurrency } from "@/lib/utils";
import Navbar from "@/components/Navbar";

function BookingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [office, setOffice] = useState<Office | null>(null);
  const [space, setSpace] = useState<OfficeSpace | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Confirmation

  const officeId = searchParams.get("office");
  const spaceId = searchParams.get("space");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login?redirect=/booking");
      return;
    }

    const loadBookingData = async () => {
      try {
        if (!officeId) {
          router.push("/offices");
          return;
        }

        const officeData = await mockBookingAPI.getOfficeById(officeId);
        setOffice(officeData);

        // If spaceId is provided, find and set the specific space
        if (spaceId) {
          const spaceData = officeData.spaces.find((s) => s.id === spaceId);
          if (spaceData) {
            setSpace(spaceData);
          }
        }
        // If no spaceId, user can select from available spaces
      } catch (error) {
        console.error("Failed to load booking data:", error);
        router.push("/offices");
      } finally {
        setLoading(false);
      }
    };

    loadBookingData();
  }, [officeId, spaceId, isAuthenticated, router]);

  const handleBookingComplete = (bookingData: {
    officeId: string;
    spaceId: string;
    date: Date;
    startTime: string;
    endTime: string;
    totalPrice: number;
    notes: string;
    userId: string;
  }) => {
    console.log("Booking completed:", bookingData);
    setStep(2); // Move to payment step
  };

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
            Booking Not Available
          </h1>
          <p className="text-slate-600 mb-4">
            The requested booking could not be processed.
          </p>
          <Button asChild>
            <Link href="/offices">Browse Offices</Link>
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

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" asChild>
              <Link
                href={`/office/${office.id}`}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Office
              </Link>
            </Button>

            {/* Progress Steps */}
            <div className="flex items-center gap-4">
              {[1, 2, 3].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                      step >= stepNumber
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {step > stepNumber ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      stepNumber
                    )}
                  </div>
                  {stepNumber < 3 && (
                    <div
                      className={`w-12 h-0.5 mx-2 transition-colors ${
                        step > stepNumber ? "bg-blue-600" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {step === 1 && "Book Your Space"}
              {step === 2 && "Payment Details"}
              {step === 3 && "Booking Confirmed"}
            </h1>
            <p className="text-slate-600">
              {step === 1 &&
                "Select your preferred date, time, and space details"}
              {step === 2 && "Complete your payment to confirm the booking"}
              {step === 3 && "Your booking has been successfully confirmed"}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div variants={itemVariants}>
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Booking Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BookingForm
                      office={office}
                      space={space || undefined}
                      onBookingComplete={handleBookingComplete}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div variants={itemVariants}>
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Payment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CreditCard className="w-8 h-8 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        Payment Integration
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Payment system integration will be implemented here
                      </p>
                      <div className="space-y-3">
                        <Button
                          onClick={() => setStep(3)}
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-700"
                        >
                          Simulate Payment Success
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setStep(1)}
                          className="w-full"
                        >
                          Back to Booking Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div variants={itemVariants}>
                <Card className="shadow-lg">
                  <CardContent className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                      Booking Confirmed!
                    </h2>
                    <p className="text-slate-600 mb-8">
                      Your office space has been successfully booked. You will
                      receive a confirmation email shortly.
                    </p>
                    <div className="space-y-3">
                      <Button asChild className="w-full">
                        <Link href="/dashboard">View My Bookings</Link>
                      </Button>
                      <Button variant="outline" asChild className="w-full">
                        <Link href="/offices">Book Another Space</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Sidebar - Booking Summary */}
          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-slate-200 rounded-lg overflow-hidden">
                      <img
                        src={
                          office.images?.[0] ||
                          "/assets/images/thumbnails/thumbnail-details-1.png"
                        }
                        alt={office.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {office.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <MapPin className="w-3 h-3" />
                        <span>{office.address}</span>
                      </div>
                    </div>
                  </div>

                  {space && (
                    <div className="border-t border-slate-200 pt-4">
                      <h4 className="font-medium text-slate-900 mb-2">
                        Selected Space
                      </h4>
                      <div className="bg-slate-50 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{space.name}</span>
                          <span className="text-blue-600 font-semibold">
                            {formatCurrency(space.hourlyRate)}/hr
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>Up to {space.capacity} people</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-slate-400 rounded" />
                            <span>{space.size} sqm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {space && (
                    <div className="border-t border-slate-200 pt-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-600">
                          Subtotal (8 hours)
                        </span>
                        <span className="font-medium">
                          {formatCurrency(space.hourlyRate * 8)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-600">Service fee</span>
                        <span className="font-medium">
                          {formatCurrency(50000)}
                        </span>
                      </div>
                      <div className="flex justify-between font-semibold text-lg pt-2 border-t border-slate-200">
                        <span>Total</span>
                        <span className="text-blue-600">
                          {formatCurrency(space.hourlyRate * 8 + 50000)}
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Help & Support */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-sm mb-4">
                    Have questions about your booking? Our support team is here
                    to help.
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full text-sm">
                      Contact Support
                    </Button>
                    <Button variant="outline" className="w-full text-sm">
                      View FAQ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
          />
        </div>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}
