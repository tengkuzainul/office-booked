"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Users, MapPin, Star } from "lucide-react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import { Office, OfficeSpace } from "@/types";
import Image from "next/image";

interface BookingFormProps {
  office: Office;
  space?: OfficeSpace;
  onBookingComplete: (bookingData: {
    officeId: string;
    spaceId: string;
    date: Date;
    startTime: string;
    endTime: string;
    totalPrice: number;
    notes: string;
    userId: string;
  }) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  office,
  space,
  onBookingComplete,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<OfficeSpace | undefined>(
    space
  );
  const [bookingDetails, setBookingDetails] = useState({
    attendees: 1,
    notes: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // If no space is provided, let user select from available spaces
  if (!selectedSpace) {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Select a Space
          </h3>
          <div className="grid gap-4">
            {office.spaces.map((availableSpace) => (
              <Card
                key={availableSpace.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-1">
                        {availableSpace.name}
                      </h4>
                      <p className="text-slate-600 text-sm mb-3">
                        {availableSpace.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>Up to {availableSpace.capacity} people</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-4 bg-slate-400 rounded" />
                          <span>{availableSpace.size} sqm</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600 mb-2">
                        {formatCurrency(availableSpace.hourlyRate)}/hr
                      </div>
                      <Button
                        onClick={() => setSelectedSpace(availableSpace)}
                        size="sm"
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const availableSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  const handleTimeSlotToggle = (slot: string) => {
    setSelectedTimeSlots((prev) => {
      if (prev.includes(slot)) {
        return prev.filter((s) => s !== slot);
      } else {
        return [...prev, slot].sort();
      }
    });
  };

  const calculatePrice = () => {
    return selectedTimeSlots.length * selectedSpace!.hourlyRate;
  };

  const handleSubmit = async () => {
    if (!selectedDate || selectedTimeSlots.length === 0) return;

    setIsLoading(true);
    try {
      const bookingData = {
        officeId: office.id,
        spaceId: selectedSpace!.id,
        date: selectedDate,
        startTime: selectedTimeSlots[0],
        endTime: selectedTimeSlots[selectedTimeSlots.length - 1],
        totalPrice: calculatePrice(),
        notes: bookingDetails.notes,
        userId: "1", // Demo user ID
      };

      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call
      onBookingComplete(bookingData);
    } catch (error) {
      console.error("Booking failed:", error);
    } finally {
      setIsLoading(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Office & Space Details */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="overflow-hidden">
              <CardHeader className="p-0">
                <div className="relative h-48">
                  <Image
                    src={selectedSpace.images[0]}
                    alt={selectedSpace.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{selectedSpace.name}</h3>
                    <p className="text-sm opacity-90">{office.name}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <MapPin className="w-4 h-4" />
                      <span>Jakarta, SCBD</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">
                        {office.rating}
                      </span>
                      <span className="text-sm text-slate-500">
                        ({office.reviewCount})
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600">{selectedSpace.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">
                        Up to {selectedSpace.capacity} people
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-slate-500 rounded" />
                      <span className="text-sm">{selectedSpace.size} sqm</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Amenities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedSpace.amenities
                        .slice(0, 6)
                        .map((amenity, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 text-sm text-slate-600"
                          >
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {amenity}
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">
                        Hourly Rate
                      </span>
                      <span className="text-lg font-bold text-blue-600">
                        {formatCurrency(selectedSpace.hourlyRate)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Booking Form */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  Book Your Space
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Select Date
                  </label>
                  <Card className="p-4">
                    <DayPicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={{ before: new Date() }}
                      className="mx-auto"
                    />
                  </Card>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-2"
                  >
                    <label className="block text-sm font-medium text-slate-900">
                      Select Time Slots
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant={
                            selectedTimeSlots.includes(slot)
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => handleTimeSlotToggle(slot)}
                          className="text-xs"
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Attendees */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Number of Attendees
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max={selectedSpace.capacity}
                    value={bookingDetails.attendees}
                    onChange={(e) =>
                      setBookingDetails((prev) => ({
                        ...prev,
                        attendees: parseInt(e.target.value) || 1,
                      }))
                    }
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                    placeholder="Any special requirements or requests..."
                    value={bookingDetails.notes}
                    onChange={(e) =>
                      setBookingDetails((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                  />
                </div>

                {/* Booking Summary */}
                {selectedTimeSlots.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                  >
                    <h4 className="font-semibold text-blue-900 mb-2">
                      Booking Summary
                    </h4>
                    <div className="space-y-1 text-sm text-blue-800">
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span>
                          {selectedDate ? format(selectedDate, "PPP") : "-"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time:</span>
                        <span>
                          {selectedTimeSlots[0]} -{" "}
                          {selectedTimeSlots[selectedTimeSlots.length - 1]}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>{selectedTimeSlots.length} hour(s)</span>
                      </div>
                      <div className="flex justify-between font-semibold text-base pt-2 border-t border-blue-200">
                        <span>Total:</span>
                        <span>{formatCurrency(calculatePrice())}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Submit Button */}
                <Button
                  onClick={handleSubmit}
                  disabled={
                    !selectedDate || selectedTimeSlots.length === 0 || isLoading
                  }
                  loading={isLoading}
                  size="lg"
                  variant="gradient"
                  className="w-full"
                >
                  Proceed to Payment
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingForm;
