import { BriefcaseBusiness, Sofa } from "lucide-react";

const businessServices = [
  {
    title: "Deep cleaning ruangan",
    description:
      "Pembersihan ruangan untuk kebutuhan kantor dan properti bisnis.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Cuci soft furniture",
    description:
      "Perawatan sofa, karpet, dan soft furniture di lingkungan bisnis.",
    icon: Sofa,
  },
];

export function ClientExperienceSection() {
  return (
    <section
      className="bg-white py-16 sm:py-24"
      aria-labelledby="client-experience-title"
    >
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-600">
            Pengalaman Bisnis
          </p>
          <h2
            id="client-experience-title"
            className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl"
          >
            50+ perusahaan telah menggunakan jasa HappyClean.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            HappyClean pernah menangani kebutuhan deep cleaning ruangan dan
            pencucian soft furniture untuk klien bisnis. Cakupan layanan dapat
            didiskusikan sesuai kebutuhan properti Anda.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {businessServices.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7 shadow-sm shadow-slate-900/5"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <a
            href="#business-inquiry"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Konsultasikan kebutuhan bisnis
          </a>
        </div>
      </div>
    </section>
  );
}
