import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pemilik Bengkel Jaya Motor",
    location: "Jakarta",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
    rating: 5,
    text: "Sebengkel benar-benar mengubah cara saya mengelola bengkel. Sekarang semua data terorganisir dengan baik dan saya bisa fokus melayani pelanggan. Pendapatan meningkat 40% dalam 3 bulan!",
  },
  {
    name: "Andi Wijaya",
    role: "Owner Bengkel Maju Jaya",
    location: "Bandung",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andi",
    rating: 5,
    text: "Fitur stok sparepart sangat membantu. Tidak ada lagi kehabisan stok mendadak karena ada notifikasi otomatis. Pelanggan juga lebih percaya dengan invoice yang profesional.",
  },
  {
    name: "Rudi Hermawan",
    role: "Bengkel Motor Sejahtera",
    location: "Surabaya",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rudi",
    rating: 5,
    text: "Saya punya 3 cabang bengkel dan Sebengkel memudahkan saya memantau semuanya dari satu dashboard. Laporan keuangan yang detail sangat membantu untuk pengambilan keputusan bisnis.",
  },
  {
    name: "Dedi Kurniawan",
    role: "Pemilik Bengkel Sentosa",
    location: "Yogyakarta",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dedi",
    rating: 5,
    text: "Aplikasi yang sangat user-friendly. Karyawan saya yang gaptek pun bisa langsung pakai tanpa training lama. Support team juga sangat responsif membantu.",
  },
  {
    name: "Agus Setiawan",
    role: "Bengkel Motor Express",
    location: "Semarang",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Agus",
    rating: 5,
    text: "Riwayat kendaraan pelanggan tersimpan rapi. Pelanggan senang karena kami bisa langsung tahu history servis mereka. Ini meningkatkan kepercayaan dan loyalitas pelanggan.",
  },
  {
    name: "Hendra Gunawan",
    role: "Owner Bengkel Mandiri",
    location: "Medan",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hendra",
    rating: 5,
    text: "Harga sangat terjangkau untuk fitur yang didapat. ROI-nya cepat sekali. Dalam 2 bulan sudah balik modal dari efisiensi waktu dan peningkatan pelanggan.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-white dark:bg-gray-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
              ⭐ Testimoni
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Dipercaya oleh{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Ratusan Bengkel
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Dengar langsung dari pemilik bengkel yang sudah merasakan manfaat
            Sebengkel
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              500+
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Bengkel Bergabung
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              4.9/5
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Rating Pengguna
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              98%
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Tingkat Kepuasan
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              24/7
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Customer Support
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-10 h-10 text-blue-200 dark:text-blue-900" />
              </div>

              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700"
                />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    📍 {testimonial.location}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
