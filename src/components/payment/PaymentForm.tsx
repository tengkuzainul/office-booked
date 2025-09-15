"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CreditCard,
  Lock,
  Check,
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Users,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { cn, formatCurrency } from "@/lib/utils";
import {
  mockStripeAPI,
  DEMO_PAYMENT_METHODS,
  getPaymentStatusColor,
  getPaymentStatusText,
} from "@/lib/stripe";

interface PaymentFormProps {
  bookingData: any;
  onPaymentSuccess: (paymentResult: any) => void;
  onGoBack: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
  bookingData,
  onPaymentSuccess,
  onGoBack,
}) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    DEMO_PAYMENT_METHODS[0].id
  );
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle" as "idle" | "processing" | "success" | "error");
  const [error, setError] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStatus("processing");
    setError("");

    try {
      // Create payment intent
      const paymentIntent = await mockStripeAPI.createPaymentIntent(
        bookingData.totalPrice
      );

      // Confirm payment
      const result = await mockStripeAPI.confirmPayment(
        paymentIntent.id,
        selectedPaymentMethod
      );

      setPaymentStatus("success");
      setTimeout(() => {
        onPaymentSuccess({
          ...result,
          bookingData,
        });
      }, 1500);
    } catch (err) {
      setPaymentStatus("error");
      setError(
        err instanceof Error ? err.message : "Payment failed. Please try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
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

  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Payment Successful!
          </h1>
          <p className="text-slate-600 mb-6">
            Your booking has been confirmed. You'll receive a confirmation email
            shortly.
          </p>
          <Button
            onClick={() => (window.location.href = "/")}
            variant="gradient"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Booking Summary */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Button
              variant="ghost"
              onClick={onGoBack}
              className="mb-4 p-0 h-auto font-normal"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Booking
            </Button>

            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-slate-500 mt-0.5" />
                    <div>
                      <p className="font-medium">SCBD Premium Tower</p>
                      <p className="text-sm text-slate-600">
                        Executive Meeting Room
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-slate-500" />
                    <p className="text-sm">September 20, 2024</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-slate-500" />
                    <p className="text-sm">09:00 - 12:00 (3 hours)</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-slate-500" />
                    <p className="text-sm">Up to 12 people</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Room rental (3 hours)</span>
                      <span>{formatCurrency(bookingData.totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Service fee</span>
                      <span>{formatCurrency(0)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg pt-2 border-t border-slate-200">
                      <span>Total</span>
                      <span>{formatCurrency(bookingData.totalPrice)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Form */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  Secure Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Status */}
                {paymentStatus !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={cn(
                      "p-4 rounded-lg border text-sm font-medium",
                      getPaymentStatusColor(
                        paymentStatus === "processing"
                          ? "processing"
                          : paymentStatus === "error"
                          ? "failed"
                          : "succeeded"
                      )
                    )}
                  >
                    {paymentStatus === "processing" && (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Processing your payment...
                      </div>
                    )}
                    {paymentStatus === "error" && error}
                  </motion.div>
                )}

                {/* Payment Methods */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-slate-900">
                    Payment Method
                  </label>
                  <div className="space-y-2">
                    {DEMO_PAYMENT_METHODS.map((method) => (
                      <label
                        key={method.id}
                        className={cn(
                          "flex items-center p-4 border rounded-lg cursor-pointer transition-all",
                          selectedPaymentMethod === method.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        )}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={selectedPaymentMethod === method.id}
                          onChange={(e) =>
                            setSelectedPaymentMethod(e.target.value)
                          }
                          className="sr-only"
                        />
                        <CreditCard className="w-5 h-5 text-slate-500 mr-3" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium capitalize">
                              {method.brand}
                            </span>
                            <span className="text-sm text-slate-500">
                              •••• {method.last4}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            Expires {method.exp_month}/{method.exp_year}
                          </p>
                        </div>
                        {selectedPaymentMethod === method.id && (
                          <Check className="w-5 h-5 text-blue-500" />
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Billing Information */}
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-900">
                    Billing Information
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First name" defaultValue="Demo" />
                    <Input placeholder="Last name" defaultValue="User" />
                  </div>
                  <Input
                    placeholder="Email address"
                    defaultValue="demo@officereservation.com"
                  />
                  <Input
                    placeholder="Company (optional)"
                    defaultValue="Tech Startup"
                  />
                </div>

                {/* Security Notice */}
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <Lock className="w-5 h-5 text-slate-500 mt-0.5" />
                  <div className="text-sm text-slate-600">
                    <p className="font-medium">Your payment is secure</p>
                    <p>
                      This is a demo payment system. No real charges will be
                      made.
                    </p>
                  </div>
                </div>

                {/* Pay Button */}
                <Button
                  onClick={handlePayment}
                  disabled={
                    isProcessing || (paymentStatus as string) === "success"
                  }
                  loading={isProcessing}
                  size="lg"
                  variant="gradient"
                  className="w-full"
                >
                  {(paymentStatus as string) === "success"
                    ? "Payment Successful!"
                    : isProcessing
                    ? "Processing Payment..."
                    : `Pay ${formatCurrency(bookingData.totalPrice)}`}
                </Button>

                <p className="text-xs text-slate-500 text-center">
                  By clicking "Pay", you agree to our Terms of Service and
                  Privacy Policy.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentForm;
