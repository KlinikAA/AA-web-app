"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, ChevronDown } from "lucide-react";
import { contactInfo as contactData, faqData } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

const iconMap = { MapPin, Phone, Mail, Clock };

const contactInfo = contactData.map((item) => ({
  icon: iconMap[item.icon as keyof typeof iconMap],
  title: item.title,
  details: item.details,
}));

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className="font-serif font-medium text-base text-ink">
          {question}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-ink-muted shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <p className="pb-5 text-sm text-ink-muted leading-relaxed max-w-[68ch]">
          {answer}
        </p>
      )}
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
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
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
      <PageHero
        title="Kontak & Lokasi"
        subtitle="Informasi korespondensi, alamat kampus, serta formulir komunikasi untuk keperluan kolaborasi riset, bimbingan, dan kunjungan akademik."
      />
      <Breadcrumb items={[{ label: "Kontak" }]} />

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom space-y-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="p-6 border-r border-b border-line bg-canvas/40 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-indigo-brand dark:text-ice">
                  <item.icon className="h-4 w-4" />
                  <h2 className="font-serif font-semibold text-base text-ink">
                    {item.title}
                  </h2>
                </div>
                <div className="space-y-1 text-sm text-ink-muted">
                  {item.details.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="heading-2 mb-3">Kirim Pesan</h2>
              <p className="text-sm text-ink-muted mb-6">
                Gunakan formulir berikut untuk menghubungi sekretariat
                Laboratorium AAP.
              </p>

              {isSubmitted ? (
                <div className="p-6 bg-subtle border border-line rounded-md space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    Pesan dicatat
                  </h3>
                  <p className="text-sm text-ink-muted">
                    Terima kasih telah menghubungi Laboratorium AAP. Tim kami
                    akan menindaklanjuti pesan Anda melalui alamat email yang
                    dicantumkan.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm border border-line bg-canvas text-ink rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                        placeholder="Nama lengkap dan gelar (opsional)"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm border border-line bg-canvas text-ink rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                        placeholder="nama@institusi.ac.id"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="category"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Keperluan
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm border border-line bg-canvas text-ink rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                      >
                        <option value="">Pilih kategori</option>
                        <option value="riset">Kerja Sama Riset</option>
                        <option value="akademik">Informasi Akademik</option>
                        <option value="mahasiswa">Bimbingan / Magang</option>
                        <option value="umum">Pertanyaan Umum</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Subjek
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm border border-line bg-canvas text-ink rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                        placeholder="Ringkasan topik pesan"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-ink mb-1.5"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm border border-line bg-canvas text-ink rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none resize-none"
                      placeholder="Tuliskan pesan Anda secara ringkas dan jelas..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h2 className="heading-2 mb-3">Akses & Petunjuk Arah</h2>
              <div className="p-6 bg-canvas border border-line rounded-md space-y-4">
                <div>
                  <h3 className="font-serif text-base font-semibold text-ink mb-1">
                    Gedung F Lantai 2 (Ruang F.201 – F.205)
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Departemen Matematika, Fakultas Sains dan Analitika Data
                    (FSAD / FMKSD), Institut Teknologi Sepuluh Nopember, Kampus
                    ITS Sukolilo, Surabaya 60111.
                  </p>
                </div>

                <dl className="divide-y divide-line border-t border-line pt-2 text-sm">
                  <div className="py-2.5">
                    <dt className="text-xs text-ink-muted">Koordinat Kampus</dt>
                    <dd className="font-mono text-xs text-ink tabular-nums mt-0.5">
                      7.2820° S, 112.7946° E
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-ink-muted">Dari Terminal Purabaya</dt>
                    <dd className="text-ink-muted text-xs mt-0.5">
                      Transportasi daring atau bus kota arah Sukolilo (±30 menit).
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-ink-muted">Dari Bandara Juanda</dt>
                    <dd className="text-ink-muted text-xs mt-0.5">
                      Taksi bandara atau transportasi daring (±45 menit).
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-canvas">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-6">Pertanyaan Umum</h2>
          <div className="border-t border-line">
            {faqData.map((faq) => (
              <FAQItem
                key={faq.question}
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
