"use client";

import { useEffect, useState } from "react";

import { trackFormSubmit, trackWhatsAppClick } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [customerType, setCustomerType] = useState<"personal" | "business">(
    "personal",
  );

  useEffect(() => {
    const selectBusinessInquiry = () => {
      if (window.location.hash === "#business-inquiry") {
        setCustomerType("business");
      }
    };

    selectBusinessInquiry();
    window.addEventListener("hashchange", selectBusinessInquiry);
    return () => window.removeEventListener("hashchange", selectBusinessInquiry);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim() || "unknown";
    const service = formData.get("service")?.toString().trim() || "unknown";
    const phone = formData.get("phone")?.toString().trim() || "unknown";
    const company = formData.get("company")?.toString().trim() || "";
    const propertyType = formData.get("propertyType")?.toString().trim() || "";
    const serviceFrequency =
      formData.get("serviceFrequency")?.toString().trim() || "";
    const location = formData.get("location")?.toString().trim() || "";

    trackFormSubmit("contact_form", "submit", {
      form_name: "contact_form",
      service_name: service,
      customer_type: customerType,
      property_type: propertyType || undefined,
      service_frequency: serviceFrequency || undefined,
    });

    const message =
      customerType === "business"
        ? [
            "Halo HappyClean, saya ingin konsultasi layanan untuk bisnis/properti.",
            `Nama: ${name}`,
            `Perusahaan: ${company}`,
            `Jenis properti: ${propertyType}`,
            `Lokasi: ${location}`,
            `Kebutuhan layanan: ${service}`,
            `Frekuensi: ${serviceFrequency}`,
            `Nomor WhatsApp: ${phone}`,
          ].join("\n")
        : `Halo HappyClean, saya ${name}. Saya ingin layanan ${service}. Nomor WhatsApp: ${phone}. Mohon bantuannya.`;
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

    trackWhatsAppClick("contact_form", "Kirim permintaan");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    trackFormSubmit("contact_form", "success", {
      form_name: "contact_form",
      service_name: service,
      customer_type: customerType,
    });
  };

  return (
    <section className="bg-[#edf6ff] px-6 py-16 sm:py-24" id="contact">
      <div className="grid gap-10 rounded-[2.35rem] border border-blue-600 bg-[#a9caf7] p-8 shadow-[0_40px_140px_-42px_rgba(19,52,128,0.9)] lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-brand-600">
            Konsultasi & Penawaran
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
            Ceritakan kebutuhan kebersihan Anda.
          </h2>
          <p className="mt-4 max-w-xl text-slate-600">
            Untuk kebutuhan rumah maupun bisnis, kirimkan detail singkat agar
            tim HappyClean dapat menindaklanjuti konsultasi Anda melalui
            WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-[1.5rem] bg-slate-50 p-5 shadow-inner shadow-slate-900/5"
        >
          <div>
            <label
              htmlFor="business-inquiry"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Kebutuhan untuk
            </label>
            <select
              id="business-inquiry"
              name="customerType"
              value={customerType}
              onChange={(event) =>
                setCustomerType(
                  event.target.value === "business" ? "business" : "personal",
                )
              }
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
            >
              <option value="personal">Rumah / personal</option>
              <option value="business">Bisnis / properti</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Nama
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
              placeholder="Nama lengkap"
            />
          </div>

          {customerType === "business" && (
            <>
              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Nama perusahaan / pengelola
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
                  placeholder="Nama perusahaan atau properti"
                />
              </div>

              <div>
                <label
                  htmlFor="propertyType"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Jenis properti
                </label>
                <select
                  id="propertyType"
                  name="propertyType"
                  required
                  defaultValue=""
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
                >
                  <option value="" disabled>
                    Pilih jenis properti
                  </option>
                  <option value="Kantor / ruang kerja">
                    Kantor / ruang kerja
                  </option>
                  <option value="Cafe / restoran">Cafe / restoran</option>
                  <option value="Apartemen / properti">
                    Apartemen / properti
                  </option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Lokasi properti
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
                  placeholder="Kota atau area"
                />
              </div>

              <div>
                <label
                  htmlFor="serviceFrequency"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Pola layanan
                </label>
                <select
                  id="serviceFrequency"
                  name="serviceFrequency"
                  required
                  defaultValue=""
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
                >
                  <option value="" disabled>
                    Pilih pola layanan
                  </option>
                  <option value="Satu kali">Satu kali</option>
                  <option value="Rutin">Rutin</option>
                  <option value="Belum ditentukan">Belum ditentukan</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Nomor WhatsApp
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
              placeholder="08xxxxxxxxxx"
            />
          </div>

          <div>
            <label
              htmlFor="service"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Jenis layanan
            </label>
            <input
              id="service"
              name="service"
              type="text"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500"
              placeholder="Contoh: Sofa, Kasur, Rumah"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#0a58d8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_18px_42px_-20px_rgba(10,88,216,0.9)] transition duration-200 hover:bg-[#0b4fc8] hover:shadow-[0_20px_46px_-18px_rgba(10,88,216,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a58d8] focus-visible:ring-offset-2"
          >
            {submitted
              ? "Permintaan terkirim"
              : customerType === "business"
                ? "Kirim permintaan penawaran"
                : "Kirim permintaan"}
          </button>
        </form>
      </div>
    </section>
  );
}
