import React from 'react';
import PushpinTearFooter from '@/components/ui/pushpin-tear-footer';
import DesktopScaleFrame from './DesktopScaleFrame';

export default function Footer({ theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative mt-12 sm:mt-16 z-10 border-t-2 shadow-[0_-20px_60px_rgba(2,6,30,0.55)] ${
        isDark
          ? 'border-blue-500/45 bg-gradient-to-b from-[#03050c]/95 to-[#020308]'
          : 'border-white/30 bg-gradient-to-b from-[#0a1a75]/90 to-[#061052]/95'
      }`}
    >
      {/* Garis cahaya pembatas atas footer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[2px] inset-x-0 h-[2px] ${
          isDark
            ? 'bg-gradient-to-r from-transparent via-blue-400/90 to-transparent'
            : 'bg-gradient-to-r from-transparent via-sky-200/90 to-transparent'
        }`}
      />

      <div className="px-2 sm:px-0">
        <DesktopScaleFrame baseWidth={1200}>
          <PushpinTearFooter
            brand="PORTOFOLIO"
            name="Rifki Rangga Saputra"
            logoHref="#beranda"
            logo={
              <img
                src="/portfolio-2026-logo.png"
                alt="Portfolio 2026 — Rifki Rangga Saputra"
                className="h-11 w-auto object-contain drop-shadow-[0_0_12px_rgba(191,219,254,0.65)]"
              />
            }
            sheet={isDark ? '#080b14' : '#1d46d8'}
            paper={isDark ? '#1436b5' : '#e8eef8'}
            sheetInk={isDark ? '#93c5fd' : '#ffffff'}
            paperInk={isDark ? '#ffffff' : '#0b1f7a'}
            seed={14}
            height="640px"
            email=""
            newsletter={null}
          status={{
            label: 'terbuka untuk kolaborasi Frontend Dev & Graphic Design',
            href: '#kontak',
          }}
          mark="RRS / 2026"
          timeZone="Asia/Jakarta"
          timeLabel="WIB"
          socials={[]}
          columns={[
            {
              title: 'navigasi',
              links: [
                { label: 'Beranda', href: '#beranda' },
                { label: 'Tentang & Desk', href: '#tentang' },
                { label: 'Pengalaman', href: '#perjalanan' },
              ],
              cta: { label: 'karya.', href: '#proyek' },
            },
            {
              title: 'eksplorasi',
              links: [
                { label: 'Kegiatan', href: '#kegiatan' },
                { label: 'Proyek & Desain', href: '#proyek' },
                { label: 'Unduh CV', href: '/cv.pdf' },
              ],
              cta: { label: 'sapa.', href: '#kontak' },
            },
          ]}
          sideLinks={[
            { icon: 'doc', label: 'unduh cv', href: '/cv.pdf' },
            { icon: 'globe', label: 'polinela', href: '#tentang' },
          ]}
          chat={{
            label: 'ke bagian kontak',
            href: '#kontak',
          }}
          copyright="© 2026 Rifki Rangga Saputra. Dibuat dengan React & Tailwind CSS."
          credit="Frontend Dev · Graphic Design"
          handle={{ label: 'Bandar Lampung', href: '#beranda' }}
        />
        </DesktopScaleFrame>
      </div>
    </div>
  );
}
