import { Building2, Coffee, BriefcaseBusiness } from "lucide-react";

const businessTypes = [
  {
    title: "Kantor & Ruang Kerja",
    description:
      "Perawatan sofa, kursi, karpet, dan area interior untuk ruang kerja.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Cafe & Restoran",
    description:
      "Pembersihan soft furniture dan area pelanggan agar nyaman digunakan.",
    icon: Coffee,
  },
  {
    title: "Apartemen & Properti",
    description:
      "Layanan untuk unit hunian dan kebutuhan kebersihan properti.",
    icon: Building2,
  },
];

export function BusinessSection() {
  return (
    <section
      id="solusi-bisnis"
      className="bg-white py-16 sm:py-24"
      aria-labelledby="business-title"
    >
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-600">
            Solusi untuk Bisnis
          </p>
          <h2
            id="business-title"
            className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl"
          >
            Kebersihan properti bisnis, sesuai kebutuhan operasional Anda.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            HappyClean melayani kantor, cafe, restoran, apartemen, dan properti
            di Jabodetabek. Pilih pengerjaan satu kali atau diskusikan jadwal
            rutin bersama tim kami.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {businessTypes.map((business) => {
            const Icon = business.icon;

            return (
              <article
                key={business.title}
                className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7 shadow-sm shadow-slate-900/5"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">
                  {business.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {business.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#business-inquiry"
            className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            Minta Penawaran Bisnis
          </a>
          <p className="text-sm text-slate-500">
            Sampaikan jenis properti, lokasi, dan kebutuhan layanan Anda.
          </p>
        </div>
      </div>
    </section>
  );
}
