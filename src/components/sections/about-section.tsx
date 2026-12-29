export function AboutSection() {
  return (
    <section
      id="tentang"
      className="bg-[#edf6ff] py-16 sm:py-24"
      aria-labelledby="about-title"
    >
      <div className="container mx-auto px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-brand-600">
              Tentang Kami
            </p>
            <h2
              id="about-title"
              className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl"
            >
              HappyClean, perusahaan cleaning home service sejak 2021.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              HappyClean adalah perusahaan jasa cleaning home service yang
              melayani wilayah Jabodetabek. Layanan kami meliputi vacuum tungau
              dan deep washing untuk kasur, sofa, karpet, gorden, serta soft
              furniture dengan teknologi Hydro Vacuum Tungau.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Kami juga melayani deep cleaning ruangan kantor, rumah, dan
              apartemen. Fokus kami membantu mengangkat debu halus dan tungau
              serta menghilangkan noda pada furnitur. Bersama HappyClean, hidup
              bersih dan sehat jadi lebih terjangkau.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm shadow-slate-900/5 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">
              Nilai yang kami pegang
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-semibold text-slate-950">
                  Jujur, ramah, dan profesional
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Kami mencintai pekerjaan dan berkomitmen memberikan layanan
                  dengan sepenuh hati.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-950">
                  Garansi untuk setiap layanan
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Komitmen HappyClean terhadap kualitas setiap pengerjaan.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-950">
                  Karya anak bangsa
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  HappyClean dibangun oleh anak Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
