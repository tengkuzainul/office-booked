"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Crown, Search } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { useInView } from "react-intersection-observer";

const Header = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <header className="relative overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-blue-50"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNlMmU4ZjAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div variants={itemVariants}>
                <Card className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-lg">
                  <Crown className="w-5 h-5" />
                  <span className="text-sm font-semibold">
                    Top Productivity Platform Winner 2024
                  </span>
                </Card>
              </motion.div>

              {/* Main Heading */}
              <motion.div variants={itemVariants} className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  All Great{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Offices
                  </span>
                  . <br />
                  Grow Your Business.
                </h1>
                <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-xl">
                  Temukan ruang kantor premium yang tepat untuk mengembangkan
                  bisnis Anda. Tingkatkan produktivitas dengan fasilitas modern
                  dan lokasi strategis.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  size="xl"
                  variant="gradient"
                  className="group shadow-xl hover:shadow-2xl"
                  asChild
                >
                  <Link href="/offices">
                    <span className="flex items-center gap-3">
                      <Search className="w-5 h-5" />
                      Jelajahi Sekarang
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </Button>

                <Button
                  size="xl"
                  variant="outline"
                  className="group bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
                  asChild
                >
                  <Link href="#video">
                    <span className="flex items-center gap-3">
                      <Play className="w-5 h-5" />
                      Tonton Cerita Kami
                    </span>
                  </Link>
                </Button>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8"
              >
                {[
                  { value: "580M+", label: "Ruang Nyaman" },
                  { value: "98%", label: "Tingkat Sukses" },
                  { value: "90+", label: "Negara" },
                  { value: "139M+", label: "Event Terdukung" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-slate-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              className="relative lg:h-[600px]"
            >
              <div className="relative h-[400px] lg:h-full rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/assets/images/backgrounds/banner.webp"
                  alt="Modern Office Space"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 lg:-left-12"
              >
                <Card className="p-4 bg-white/95 backdrop-blur-sm shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold">Available Now</span>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -top-6 -right-6 lg:-right-12"
              >
                <Card className="p-4 bg-white/95 backdrop-blur-sm shadow-xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">4.9</div>
                    <div className="text-xs text-slate-500">Rating</div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section
        ref={statsRef}
        className="py-16 lg:py-24 bg-gradient-to-r from-green-600 to-emerald-700"
      >
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Dipercaya oleh Perusahaan Terkemuka
            </h2>
          </motion.div>

          {/* Company Logos */}
          <motion.div
            className="flex items-center justify-center flex-wrap gap-8 lg:gap-16 mb-12"
            initial={{ opacity: 0 }}
            animate={statsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[
              { src: "/assets/images/logos/TESLA.svg", alt: "Tesla" },
              { src: "/assets/images/logos/Libra 2.svg", alt: "Libra" },
              { src: "/assets/images/logos/Binance logo.svg", alt: "Binance" },
              { src: "/assets/images/logos/Facebook 7.svg", alt: "Facebook" },
              { src: "/assets/images/logos/Microsoft 6.svg", alt: "Microsoft" },
            ].map((logo, index) => (
              <motion.div
                key={logo.alt}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="filter brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={40}
                  className="h-8 lg:h-10 w-auto"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Statistics */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              { value: "580M+", label: "Ruang Nyaman" },
              { value: "98%", label: "Startup Sukses" },
              { value: "90+", label: "Negara" },
              { value: "139M+", label: "Event Terdukung" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  statsInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-green-100 text-sm lg:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </header>
  );
};

export default Header;
