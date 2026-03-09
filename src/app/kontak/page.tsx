"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { contactInfo as contactData, faqData } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

const iconMap = { MapPin, Phone, Mail, Clock };

const contactInfo = contactData.map((item) => ({
  icon: iconMap[item.icon as keyof typeof iconMap],
  title: item.title,
  details: item.details,
}));

function FAQAccordionItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white pr-4">
          {question}
        </h3>
        <ChevronDown
          className={`h-5 w-5 text-its-blue dark:text-its-lightblue shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <p className="px-6 pb-6 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function KontakPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Kontak"
        title="Hubungi Kami"
        subtitle="Kami siap membantu menjawab pertanyaan Anda tentang riset, kerjasama, atau informasi lainnya."
      />
      <Breadcrumb items={[{ label: "Kontak" }]} />

      {/* Contact Info Cards */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="card p-6 text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-its-blue flex items-center justify-center">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <div className="space-y-1">
                  {item.details.map((detail, i) => (
                    <p
                      key={i}
                      className="text-gray-600 dark:text-gray-300 text-sm"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="heading-3 mb-6">Kirim Pesan</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Isi formulir di bawah ini dan kami akan segera merespons pesan
                Anda.
              </p>

              {isSubmitted ? (
                <div className="card p-8 bg-green-50 border-green-200 text-center">
                  <CheckCircle className="h-16 w-16 mx-auto text-green-500 mb-4" />
                  <h3 className="text-xl font-semibold text-green-700 mb-2">
                    Pesan Terkirim!
                  </h3>
                  <p className="text-green-600">
                    Terima kasih telah menghubungi kami. Kami akan segera
                    merespons pesan Anda.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
                        placeholder="email@domain.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                      >
                        Kategori
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all bg-white dark:bg-gray-800 dark:text-white"
                      >
                        <option value="">Pilih Kategori</option>
                        <option value="riset">Kerjasama Riset</option>
                        <option value="akademik">Informasi Akademik</option>
                        <option value="mahasiswa">Pendaftaran Mahasiswa</option>
                        <option value="umum">Pertanyaan Umum</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                      >
                        Subjek *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
                        placeholder="Subjek pesan"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                    >
                      Pesan *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tulis pesan Anda..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary inline-flex items-center"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div>
              <h2 className="heading-3 mb-6">Lokasi</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Kunjungi kami di kampus ITS Sukolilo, Surabaya.
              </p>
              <div className="card overflow-hidden">
                <div className="aspect-square bg-gray-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6088729618947!2d112.79456731477407!3d-7.2819959947959955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fa10ea2ae883%3A0xbe22c55d60ef09c7!2sInstitut%20Teknologi%20Sepuluh%20Nopember!5e0!3m2!1sen!2sid!4v1645000000000!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "400px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Petunjuk Arah
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>
                    • Dari Terminal Purabaya: Naik bus kota jurusan ITS atau
                    taksi (~30 menit)
                  </li>
                  <li>
                    • Dari Bandara Juanda: Naik taksi atau ojol (~45 menit)
                  </li>
                  <li>
                    • Di dalam kampus: Menuju Gedung FMKSD, Departemen
                    Matematika Lantai 2
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Pertanyaan Umum</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Beberapa pertanyaan yang sering ditanyakan.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqData.map((faq, index) => (
              <FAQAccordionItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
