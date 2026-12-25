// src/components/Footer.tsx
import Image from "next/image";
import { AtSign, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const tautan = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Poin", href: "#poin" },
  { label: "UMKM", href: "#umkm" },
  { label: "Panduan", href: "#panduan" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Daftar", href: "#daftar" },
  { label: "FAQ", href: "#faq" },
];

export async function Footer() {
  "use cache";
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-[var(--deep-green)] text-white">
      <div className="container-site py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand: logo resmi apa adanya di atas Deep Green */}
          <div>
            <div className="inline-block rounded-xl bg-white p-3 mb-4">
              <Image
                src="/logo.png"
                alt="Logo JelantahKu — One Drop, One Change"
                width={120}
                height={120}
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="font-heading font-bold text-[18px] mb-1">
              JelantahKu
            </p>
            <p className="text-white/80 text-[14px] italic mb-3">
              {siteConfig.tagline}
            </p>
            <p className="text-white/80 text-[14px] leading-relaxed max-w-xs">
              Layanan pengepul minyak jelantah dari rumah tangga dan UMKM,
              ditimbang dan ditukar poin.
            </p>
          </div>

          {/* Tautan */}
          <nav aria-label="Tautan footer">
            <h2 className="font-heading font-semibold text-[16px] mb-4">
              Jelajahi
            </h2>
            <ul className="flex flex-col gap-2.5">
              {tautan.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-white/80 text-[14px] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kontak */}
          <div>
            <h2 className="font-heading font-semibold text-[16px] mb-4">
              Kontak
            </h2>
            <ul className="flex flex-col gap-3 text-[14px]">
              <li className="flex items-center gap-2.5 text-white/80">
                <MapPin size={16} aria-hidden="true" className="shrink-0" />
                {siteConfig.city}, {siteConfig.province}
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <MessageCircle
                    size={16}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  WhatsApp JelantahKu
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <Mail size={16} aria-hidden="true" className="shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                >
                  <AtSign
                    size={16}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  Instagram JelantahKu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-[13px] text-white/70">
          <p>
            © {tahun} JelantahKu. {siteConfig.tagline}.
          </p>
          {/* TODO: tautkan ke halaman Kebijakan Privasi resmi bila sudah ada */}
          <p>Kebijakan Privasi [ISI]</p>
        </div>
      </div>
    </footer>
  );
}
