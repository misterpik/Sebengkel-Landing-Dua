import { Card } from "@/components/ui/card";
import {
  Settings,
  PackageSearch,
  FileText,
  BarChart3,
  Receipt,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Settings,
    title: "Servis & Transaksi",
    description:
      "Kelola servis motor dengan mudah, catat transaksi, dan cetak invoice profesional dalam hitungan detik.",
    iconColor: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: PackageSearch,
    title: "Stok Sparepart",
    description:
      "Pantau stok sparepart real-time, notifikasi otomatis saat stok menipis, dan kelola supplier dengan efisien.",
    iconColor: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
  },
  {
    icon: FileText,
    title: "Riwayat Kendaraan",
    description:
      "Simpan riwayat servis lengkap setiap kendaraan, akses cepat data pelanggan, dan tingkatkan kepercayaan.",
    iconColor: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: BarChart3,
    title: "Laporan Keuangan",
    description:
      "Dashboard keuangan lengkap dengan grafik interaktif, analisis pendapatan, dan proyeksi bisnis.",
    iconColor: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
  },
  {
    icon: Receipt,
    title: "Pembukuan Otomatis",
    description:
      "Sistem pembukuan terintegrasi yang mencatat setiap transaksi secara otomatis dan akurat.",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
  },
  {
    icon: Smartphone,
    title: "Akses Multi-Device",
    description:
      "Akses dari mana saja melalui smartphone, tablet, atau komputer dengan sinkronisasi real-time.",
    iconColor: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-50 dark:bg-pink-900/20",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-20 md:py-32 bg-white dark:bg-gray-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
              🚀 Fitur Lengkap
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Semua yang Anda Butuhkan untuk{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Bengkel Modern
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Fitur-fitur powerful yang dirancang khusus untuk memudahkan
            operasional bengkel motor Anda sehari-hari.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 bg-white dark:bg-gray-800"
              >
                <div
                  className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon
                    className={`w-8 h-8 ${feature.iconColor}`}
                    strokeWidth={2.5}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Ingin melihat fitur lengkapnya?
          </p>
          <button className="text-blue-600 dark:text-blue-400 font-semibold hover:underline text-lg">
            Jelajahi Semua Fitur →
          </button>
        </div>
      </div>
    </section>
  );
}
