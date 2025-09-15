"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PaymentForm from "@/components/payment/PaymentForm";
import { useAuth } from "@/contexts/AuthContext";

function PaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated } = useAuth();

  const [bookingData, setBookingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login?redirect=/payment");
      return;
    }

    const bookingParam = searchParams.get("booking");
    if (!bookingParam) {
      router.push("/booking");
      return;
    }

    try {
      const data = JSON.parse(bookingParam);
      setBookingData(data);
    } catch (error) {
      console.error("Invalid booking data:", error);
      router.push("/booking");
      return;
    }

    setLoading(false);
  }, [isAuthenticated, router, searchParams]);

  const handlePaymentSuccess = (paymentResult: any) => {
    // In a real app, you would save the booking to the database here
    console.log("Payment successful:", paymentResult);

    // Redirect to success page or booking history
    router.push("/booking/success?payment=" + paymentResult.id);
  };

  const handleGoBack = () => {
    // Go back to booking page with preserved data
    const params = new URLSearchParams({
      office: bookingData.officeId,
      space: bookingData.spaceId,
    });
    router.push(`/booking?${params.toString()}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Payment Not Available
          </h1>
          <p className="text-slate-600">No booking data found for payment.</p>
        </div>
      </div>
    );
  }

  return (
    <PaymentForm
      bookingData={bookingData}
      onPaymentSuccess={handlePaymentSuccess}
      onGoBack={handleGoBack}
    />
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      }
    >
      <PaymentPageContent />
    </Suspense>
  );
}
