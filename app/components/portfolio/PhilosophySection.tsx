import { Code2, Palette } from "lucide-react";

export function PhilosophySection() {
  return (
    <section className="bg-[#eef4fa] py-24 sm:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 sm:px-8 md:flex-row">
        <div className="md:w-1/3">
          <h2 className="text-3xl font-bold tracking-tight">Cara Saya Bekerja</h2>
          <div className="mt-4 h-1 w-14 rounded-full bg-[#386668]" />
          <p className="mt-6 max-w-sm leading-8 text-[#566167]">
            Saya membangun website yang bukan hanya bagus dilihat, tapi juga cepat, stabil, dan
            mudah dikembangkan. Fokus saya adalah membantu bisnis punya produk digital yang siap
            dipakai pengguna nyata, bukan sekadar tampilan demo.
          </p>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-8">
            <Code2 className="h-8 w-8 text-[#386668]" />
            <h3 className="mt-5 text-xl font-bold">Fondasi Teknis yang Rapi</h3>
            <p className="mt-3 text-sm leading-7 text-[#566167]">
              Saya mengutamakan arsitektur yang jelas, code yang mudah dirawat, dan performa yang
              konsisten agar project tetap aman saat dikembangkan jangka panjang.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 sm:translate-y-10">
            <Palette className="h-8 w-8 text-[#386668]" />
            <h3 className="mt-5 text-xl font-bold">UI yang Jelas dan Nyaman</h3>
            <p className="mt-3 text-sm leading-7 text-[#566167]">
              Saya merancang antarmuka yang bersih, mudah dipahami, dan responsif di semua device,
              sehingga pengguna bisa fokus ke tujuan tanpa terganggu elemen visual berlebihan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
