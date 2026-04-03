import { ArrowUpRight, Globe, Mail, MapPin } from "lucide-react";
import { SectionLabel } from "./SectionLabel";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel>Kontak</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Mari Mulai Kolaborasi</h2>
          <p className="mt-6 max-w-md leading-8 text-[#566167]">
            Punya ide project website atau butuh partner developer untuk membangun produk digital?
            Saya siap membantu dari tahap perencanaan sampai rilis.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3 text-[#455362]">
              <Mail className="h-5 w-5 text-[#386668]" />
              <span>inosensius06@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-[#455362]">
              <MapPin className="h-5 w-5 text-[#386668]" />
              <span>Indonesia (Remote)</span>
            </div>
            <div className="flex items-center gap-3 text-[#455362]">
              <Globe className="h-5 w-5 text-[#386668]" />
              <span>Tersedia untuk project lokal & global</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:pl-10">
          <form className="rounded-[28px] bg-[#eef4fa] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-[#566167]">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="Nama kamu"
                  className="w-full border-0 border-b border-[#a9b3bb]/40 bg-transparent px-0 py-3 text-sm text-[#2a343a] placeholder:text-[#7c878e] focus:border-b-2 focus:border-[#386668] focus:ring-0"
                />
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-[#566167]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border-0 border-b border-[#a9b3bb]/40 bg-transparent px-0 py-3 text-sm text-[#2a343a] placeholder:text-[#7c878e] focus:border-b-2 focus:border-[#386668] focus:ring-0"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-[#566167]">
                  Subjek
                </label>
                <input
                  type="text"
                  placeholder="Kebutuhan project"
                  className="w-full border-0 border-b border-[#a9b3bb]/40 bg-transparent px-0 py-3 text-sm text-[#2a343a] placeholder:text-[#7c878e] focus:border-b-2 focus:border-[#386668] focus:ring-0"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-[#566167]">
                  Pesan
                </label>
                <textarea
                  rows={5}
                  placeholder="Ceritakan kebutuhan project kamu..."
                  className="w-full resize-none border-0 border-b border-[#a9b3bb]/40 bg-transparent px-0 py-3 text-sm text-[#2a343a] placeholder:text-[#7c878e] focus:border-b-2 focus:border-[#386668] focus:ring-0"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-[#386668] to-[#2c5a5b] px-6 py-3 text-sm font-semibold text-[#e0ffff]"
            >
              Kirim Pesan
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
