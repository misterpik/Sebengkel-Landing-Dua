"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    description: "Untuk bengkel kecil yang baru memulai",
    monthlyPrice: "99.000",
    yearlyPrice: "990.000",
    features: [
      "Hingga 50 transaksi/bulan",
      "Manajemen servis dasar",
      "Stok sparepart (100 item)",
      "Laporan keuangan sederhana",
      "1 pengguna",
      "Support email",
    ],
    cta: "Mulai Gratis",
    popular: false,
  },
  {
    name: "Professional",
    description: "Paling populer untuk bengkel menengah",
    monthlyPrice: "249.000",
    yearlyPrice: "2.490.000",
    features: [
      "Transaksi unlimited",
      "Semua fitur servis & transaksi",
      "Stok sparepart unlimited",
      "Laporan keuangan lengkap",
      "Riwayat kendaraan detail",
      "Hingga 5 pengguna",
      "Support prioritas",
      "Backup otomatis",
    ],
    cta: "Coba Gratis 14 Hari",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Untuk bengkel besar dengan banyak cabang",
    monthlyPrice: "499.000",
    yearlyPrice: "4.990.000",
    features: [
      "Semua fitur Professional",
      "Multi-cabang unlimited",
      "API akses",
      "Custom branding",
      "Pengguna unlimited",
      "Dedicated account manager",
      "Training & onboarding",
      "SLA 99.9% uptime",
    ],
    cta: "Hubungi Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
              💰 Harga Terjangkau
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Pilih Paket yang{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Sesuai Kebutuhan
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Investasi kecil untuk efisiensi besar. Semua paket sudah termasuk
            update gratis dan support.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white dark:bg-gray-800 rounded-full p-1 shadow-md">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                !isYearly
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-300"
              }`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                isYearly
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-300"
              }`}
            >
              Tahunan
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                Hemat 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-4 border-blue-500 shadow-2xl scale-105 bg-white dark:bg-gray-800"
                  : "border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 bg-white dark:bg-gray-800"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1 shadow-lg">
                    <Star size={14} fill="currentColor" />
                    <span>Paling Populer</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                  {plan.description}
                </p>
                <div className="mb-2">
                  <span className="text-5xl font-bold text-gray-900 dark:text-white">
                    Rp {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  per {isYearly ? "tahun" : "bulan"}
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mt-0.5">
                      <Check
                        size={14}
                        className="text-green-600 dark:text-green-400"
                      />
                    </div>
                    <span className="ml-3 text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className={`w-full py-6 text-lg font-semibold ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl"
                    : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white"
                }`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-300">
            Semua paket termasuk{" "}
            <span className="font-semibold">free trial 14 hari</span> tanpa
            perlu kartu kredit
          </p>
        </div>
      </div>
    </section>
  );
}
