import { useEffect, useRef, useState } from 'react';
import { LiquidGlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { sendContactMessage } from '../services/api';
import DesktopScaleFrame from './DesktopScaleFrame';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
  WhatsAppIcon,
} from './Icons';
import { useToast } from './ToastContext';

const QUICK_TOPICS = [
  { id: 'design', label: 'Desain Grafis & Poster', tag: 'CANVA · VISUAL' },
  { id: 'frontend', label: 'Pengembangan Web React', tag: 'REACT · TAILWIND' },
  { id: 'branding', label: 'Branding & Visual Media', tag: 'POSTER · SOSMED' },
  { id: 'collab', label: 'Diskusi & Kolaborasi', tag: 'OPEN PROJECT' },
];

export default function Contact({ profile }) {
  const { toast } = useToast();
  const contacts = profile?.contacts || {
    email: 'rifkiranggasaputraa@gmail.com',
    githubUrl: 'https://github.com/rfkkyz',
    whatsappDisplay: '0858-3230-3702',
    whatsappUrl: 'https://wa.me/6285832303702',
    linkedinUrl: '#',
  };

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [selectedTopic, setSelectedTopic] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedWa, setCopiedWa] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
  });

  // 3D Interactive Tilt for the Studio Postcard
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setLocalTime(`${formatted} WIB`);
      } catch {
        setLocalTime('WIB (UTC+7)');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6;
    const rx = (0.5 - py) * 5;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      toast.success(
        'Email Disalin',
        `${contacts.email} siap ditempel ke aplikasi email Anda.`
      );
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        'Gagal Menyalin',
        'Silakan salin alamat email secara manual.'
      );
    }
  };

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(contacts.whatsappDisplay);
      setCopiedWa(true);
      toast.success(
        'Nomor WhatsApp Disalin',
        `${contacts.whatsappDisplay} berhasil disalin ke clipboard.`
      );
      window.setTimeout(() => setCopiedWa(false), 2500);
    } catch {
      toast.error('Gagal Menyalin', 'Silakan salin nomor secara manual.');
    }
  };

  const handleLinkedinClick = (e) => {
    if (!contacts.linkedinUrl || contacts.linkedinUrl === '#') {
      e.preventDefault();
      toast.info(
        'Placeholder LinkedIn',
        'Tautan LinkedIn masih berupa placeholder. Perbarui kolom linkedin_url pada tabel profile.'
      );
    }
  };

  const handleTopicSelect = (topicLabel) => {
    const nextTopic = selectedTopic === topicLabel ? '' : topicLabel;
    setSelectedTopic(nextTopic);
    setForm((prev) => ({
      ...prev,
      subject: nextTopic,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'subject' && selectedTopic && value !== selectedTopic) {
      setSelectedTopic('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'sending', message: '', waUrl: '' });

    try {
      const res = await sendContactMessage({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      const msg =
        res?.message ||
        'WhatsApp sudah dibuka dengan pesan Anda! Silakan tekan Kirim di WhatsApp.';
      setStatus({ type: 'success', message: msg, waUrl: res?.waUrl || '' });
      toast.success('Meneruskan ke WhatsApp', msg);
      setForm({ name: '', email: '', subject: '', message: '' });
      setSelectedTopic('');
    } catch (err) {
      const errMsg =
        err.message ||
        'Maaf, pengiriman pesan belum berhasil. Silakan coba kembali.';
      setStatus({ type: 'error', message: errMsg, waUrl: '' });
      toast.error('Periksa Formulir', errMsg);
    }
  };

  return (
    <section
      id="kontak"
      className="relative py-12 sm:py-24 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header Seksi Kontak (ukuran penuh & jelas di mobile) */}
      <div className="flex flex-col items-center text-center mb-8 sm:mb-14">
        <div className="clay-badge inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-mono mb-2.5 sm:mb-3">
          <MailIcon className="w-3.5 h-3.5 text-pink-300" />
          <span>04 • STUDIO DISPATCH &amp; DIRECT LINE</span>
        </div>
        <h2 className="portfolio-glow-text flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3 gap-y-0.5 text-3xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight">
          <span>
            <span className="font-script text-5xl sm:text-7xl pr-0.5 sm:pr-1">M</span>
            ari
          </span>
          <span className="font-heading italic year-pink-text">
            Wujudkan Ide Anda.
          </span>
        </h2>
        <p className="mt-2.5 sm:mt-4 text-blue-100/90 text-xs sm:text-base max-w-2xl leading-relaxed px-2">
          Punya proyek frontend web, desain grafis, atau sekadar
          ingin berdiskusi? Ambil tiket kontak di kiri atau kirimkan kartu pos
          digital langsung ke meja studio saya.
        </p>
      </div>

      <DesktopScaleFrame baseWidth={1020}>
        <div className="grid grid-cols-12 gap-8 items-stretch">
          {/* ================= KIRI: STUDIO DISPATCH PASS & TACTILE TICKETS ================= */}
          <div className="col-span-5 flex flex-col justify-between gap-6">
            {/* Kartu Utama: Boarding Pass / Studio Dispatch Card */}
            <div
              data-silk-anchor
              className="contact-dark-card relative rounded-[28px] overflow-hidden border border-white/30 bg-gradient-to-br from-[#1644b8]/90 via-[#0f3196]/95 to-[#091f6e]/95 shadow-[0_24px_60px_-15px_rgba(3,12,46,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)] p-7"
            >
            {/* Cahaya latar */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-40"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,114,182,0.45), transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 w-60 h-60 rounded-full opacity-35"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.45), transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Baris Atas: Status Ketersediaan & Jam Lokal */}
            <div className="relative flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-dashed border-blue-200/30">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/40 text-emerald-200 text-[11px] font-mono font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>AVAILABLE FOR COLLABORATION</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-blue-200/90 bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
                <ClockIcon className="w-3.5 h-3.5 text-pink-300" />
                <span>{localTime || 'WIB (UTC+7)'}</span>
              </div>
            </div>

            {/* Identitas Studio & Koordinat */}
            <div className="relative py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-blue-200/75">
                  DESIGN &amp; FRONTEND STUDIO
                </p>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-0.5">
                  Rifki Rangga Saputra
                </h3>
                <p className="text-xs text-blue-100/85 mt-1 flex items-center gap-1.5">
                  <MapPinIcon className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                  <span>Bandar Lampung · Politeknik Negeri Lampung</span>
                </p>
              </div>

              {/* Monogram Stamp */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/30 flex flex-col items-center justify-center shrink-0 shadow-inner">
                <span className="font-script text-2xl leading-none text-pink-200">
                  RRS
                </span>
                <span className="text-[9px] font-mono tracking-widest text-blue-100/80 mt-0.5">
                  2026
                </span>
              </div>
            </div>

            {/* Perforated Ticket Cutout Divider */}
            <div className="relative my-1 flex items-center" aria-hidden="true">
              <span className=" -ml-9 w-5 h-5 rounded-full bg-[#0e36a8] border border-white/25 shrink-0" />
              <div className="w-full border-t-2 border-dashed border-blue-200/30 mx-2" />
              <span className="-mr-9 w-5 h-5 rounded-full bg-[#0e36a8] border border-white/25 shrink-0" />
            </div>

            {/* 2 Tiket Salin Cepat: Email & WhatsApp */}
            <div className="relative pt-4 space-y-3">
              {/* Baris Email */}
              <div className="group rounded-2xl bg-[#071957]/60 hover:bg-[#071957]/85 border border-white/20 p-3.5 transition-all duration-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400/30 to-indigo-500/30 border border-white/25 flex items-center justify-center shrink-0 text-white">
                    <MailIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-semibold">
                        DIRECT EMAIL
                      </span>
                      <span className="hidden sm:inline text-[10px] font-mono text-emerald-300/90 bg-emerald-500/15 px-1.5 py-0.2 rounded">
                        Fast Reply
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono font-bold text-white truncate mt-0.5">
                      {contacts.email}
                    </p>
                  </div>
                </div>
                <LiquidGlassButton
                  type="button"
                  interactive
                  material="clear"
                  appearance="dark"
                  refraction={10}
                  size="sm"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  title="Salin alamat email"
                  className="px-3.5 py-2 text-xs font-mono font-semibold text-white shrink-0"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-300" />
                      <span className="text-emerald-200">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </LiquidGlassButton>
              </div>

              {/* Baris WhatsApp */}
              <div className="group rounded-2xl bg-[#071957]/60 hover:bg-[#071957]/85 border border-white/20 p-3.5 transition-all duration-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/25 to-teal-500/25 border border-emerald-300/30 flex items-center justify-center shrink-0 text-emerald-200">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-semibold block">
                      WHATSAPP LANGSUNG
                    </span>
                    <p className="text-xs sm:text-sm font-mono font-bold text-white truncate mt-0.5">
                      {contacts.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <LiquidGlassButton
                    type="button"
                    interactive
                    material="clear"
                    appearance="dark"
                    refraction={8}
                    size="icon"
                    onClick={handleCopyWa}
                    aria-label="Salin nomor WhatsApp"
                    title="Salin nomor WhatsApp"
                    className="w-9 h-9 text-white"
                  >
                    {copiedWa ? (
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-300" />
                    ) : (
                      <CopyIcon className="w-3.5 h-3.5" />
                    )}
                  </LiquidGlassButton>
                  <LiquidGlassButton
                    asChild
                    interactive
                    material="clear"
                    appearance="dark"
                    tint="#10b981"
                    refraction={10}
                    size="sm"
                    className="px-3.5 py-2 text-xs font-mono font-semibold text-white"
                  >
                    <a
                      href={contacts.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Chat</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  </LiquidGlassButton>
                </div>
              </div>
            </div>

            {/* Barcode Dekoratif Studio */}
            <div className="relative mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-[2px] h-6 opacity-70"
                aria-hidden="true"
              >
                {[3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2].map(
                  (w, idx) => (
                    <span
                      key={idx}
                      className="h-full bg-blue-100 rounded-[1px]"
                      style={{ width: `${w * 2}px` }}
                    />
                  )
                )}
              </div>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.12em] sm:tracking-[0.22em] text-blue-200/75 whitespace-nowrap">
                PASS // BDL-26
              </span>
            </div>
          </div>

          {/* Kartu Bawah: Dock Jejaring (GitHub & Instagram — tanpa duplikasi Email/WA) */}
          <div
            data-silk-anchor
            className="contact-dark-card rounded-[26px] border border-white/30 bg-gradient-to-br from-[#153fae]/85 to-[#0b2578]/90 shadow-[0_18px_45px_-15px_rgba(3,12,46,0.7),inset_0_1px_1px_rgba(255,255,255,0.35)] p-5"
          >
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-pink-200 font-semibold">
                JEJARING &amp; MEDIA SOSIAL
              </span>
              <span className="text-[10px] font-mono text-blue-200/75">
                @RFKKYZ
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* GitHub Card */}
              <a
                href={contacts.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl p-3.5 bg-[#081b5e]/60 hover:bg-[#0c2785]/80 border border-white/20 hover:border-sky-300/60 transition-all duration-300 flex flex-col justify-between gap-2.5 overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-sky-400/25 group-hover:border-sky-300/50 transition-all">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <ArrowUpRightIcon className="w-4 h-4 text-blue-200/60 group-hover:text-sky-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">GitHub</p>
                  <p className="text-[11px] font-mono text-blue-200/80 truncate">
                    github.com/rfkkyz
                  </p>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href="https://www.instagram.com/77.rfky"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl p-3.5 bg-[#081b5e]/60 hover:bg-[#0c2785]/80 border border-white/20 hover:border-pink-300/60 transition-all duration-300 flex flex-col justify-between gap-2.5 overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-pink-400/25 group-hover:border-pink-300/50 transition-all">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                  <ArrowUpRightIcon className="w-4 h-4 text-blue-200/60 group-hover:text-pink-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Instagram</p>
                  <p className="text-[11px] font-mono text-blue-200/80 truncate">
                    @77.rfky
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* ================= KANAN: AIRMAIL STUDIO POSTCARD FORM ================= */}
        <div
          className="col-span-7 flex"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={cardRef}
            data-silk-anchor
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 90ms linear',
            }}
            className="relative w-full rounded-[30px] p-[6px] bg-gradient-to-br from-white/50 via-sky-200/35 to-pink-300/40 shadow-[0_28px_70px_-15px_rgba(3,10,40,0.8)]"
          >
            {/* Airmail Striped Inner Rim */}
            <div
              className="contact-postcard-paper relative h-full w-full rounded-[25px] overflow-hidden bg-[#f6f9ff] text-slate-900 p-9 shadow-inner"
              style={{
                backgroundImage: `
                  radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(59,130,246,0.10), transparent 55%),
                  repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(30,64,175,0.06) 31px, rgba(30,64,175,0.06) 32px)
                `,
              }}
            >
              {/* Airmail Top Border Ribbon */}
              <div
                className="absolute top-0 inset-x-0 h-2.5"
                style={{
                  background:
                    'repeating-linear-gradient(-45deg, #1d4ed8 0px, #1d4ed8 14px, #f8fafc 14px, #f8fafc 22px, #ec4899 22px, #ec4899 36px, #f8fafc 36px, #f8fafc 44px)',
                }}
                aria-hidden="true"
              />

              {/* Postcard Header + Postage Stamp */}
              <div className="relative flex items-start justify-between gap-4 pt-2 pb-6 border-b border-slate-300/80">
                <div className="min-w-0">
                  <div className="postcard-badge inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-600/10 border border-blue-600/25 text-blue-800 text-[10px] font-mono font-bold tracking-wider uppercase">
                    <span>PAR AVION · PRIORITY STUDIO MAIL</span>
                  </div>
                  <h3 className="font-display text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
                    Kartu Pos Kolaborasi
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Tulis detail proyek atau pesan Anda — saat dikirim akan
                    langsung diteruskan ke WhatsApp saya.
                  </p>
                </div>

                {/* Custom Perforated Postage Stamp & Postmark */}
                <div className="flex items-center gap-2 shrink-0 select-none">
                  {/* Wavy Postmark SVG */}
                  <svg
                    className="postcard-postmark w-20 h-14 text-blue-900/35 -mr-4 z-10 pointer-events-none block"
                    viewBox="0 0 100 60"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="30"
                      cy="30"
                      r="22"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="17"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <text
                      x="30"
                      y="28"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="6.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      BANDAR
                    </text>
                    <text
                      x="30"
                      y="36"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="6"
                      fontFamily="monospace"
                    >
                      LAMPUNG
                    </text>
                    <path
                      d="M54 20 Q65 15 76 20 T98 20 M54 30 Q65 25 76 30 T98 30 M54 40 Q65 35 76 40 T98 40"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Stamp Box */}
                  <div
                    className="w-16 h-20 rounded-md p-1.5 bg-white shadow-md border-2 border-dashed border-blue-400/70 flex flex-col items-center justify-between text-center rotate-3"
                    aria-hidden="true"
                  >
                    <div className="w-full h-full rounded bg-gradient-to-b from-blue-700 to-indigo-900 p-1.5 flex flex-col items-center justify-between text-white">
                      <span className="text-[7px] font-mono tracking-widest uppercase text-blue-200">
                        INDONESIA
                      </span>
                      <span className="font-script text-xl leading-none text-pink-200">
                        Rfk
                      </span>
                      <span className="text-[8px] font-mono font-bold text-white">
                        2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pilihan Cepat Topik Diskusi */}
              <div className="mt-5 mb-5">
                <span className="postcard-muted block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Pilih Topik Cepat (Opsional):
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic.label;
                    return (
                      <LiquidGlassButton
                        key={topic.id}
                        type="button"
                        interactive
                        material="clear"
                        appearance={active ? 'dark' : 'light'}
                        tint={active ? '#2563eb' : undefined}
                        refraction={8}
                        size="sm"
                        onClick={() => handleTopicSelect(topic.label)}
                        className={`px-3.5 py-1.5 text-xs font-mono font-semibold ${
                          active ? 'text-white' : 'text-slate-700'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            active ? 'bg-pink-300' : 'bg-blue-600'
                          }`}
                        />
                        <span>{topic.label}</span>
                      </LiquidGlassButton>
                    );
                  })}
                </div>
              </div>

              {/* Formulir Utama */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Nama Pengirim */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      01. Nama Pengirim <span className="text-pink-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      disabled={status.type === 'sending'}
                      placeholder="Misal: Budi Santoso"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-slate-200 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all"
                    />
                  </div>

                  {/* Email Balasan */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      02. Alamat Email <span className="text-pink-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      disabled={status.type === 'sending'}
                      placeholder="budi@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-slate-200 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all"
                    />
                  </div>
                </div>

                {/* Subjek / Topik */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    03. Subjek / Topik Diskusi
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    disabled={status.type === 'sending'}
                    placeholder="Kolaborasi Frontend Web atau Desain Grafis"
                    className="w-full px-4 py-3 rounded-xl bg-white border-2 border-slate-200 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all"
                  />
                </div>

                {/* Isi Pesan */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700"
                    >
                      04. Pesan Anda <span className="text-pink-600">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-slate-400">
                      {form.message.length} karakter
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    disabled={status.type === 'sending'}
                    placeholder="Halo Rifki, saya tertarik untuk berdiskusi mengenai..."
                    className="w-full px-4 py-3 rounded-xl bg-white border-2 border-slate-200 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15 text-sm font-medium text-slate-900 placeholder-slate-400 resize-none transition-all leading-relaxed"
                  />
                </div>

                {/* Notifikasi Sukses / Error */}
                {status.type === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl border-2 border-emerald-500/60 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{status.message}</span>
                    </div>
                    {status.waUrl && (
                      <a
                        href={status.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-emerald-700 hover:text-emerald-900 font-bold text-xs shrink-0"
                      >
                        Buka WhatsApp Lagi ↗
                      </a>
                    )}
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border-2 border-rose-500/60 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800"
                  >
                    {status.message}
                  </div>
                )}

                {/* Footer Kartu Pos & Tombol Kirim */}
                <div className="pt-2 flex flex-row items-center justify-between gap-4">
                  <div className="postcard-muted text-[11px] font-mono text-slate-500 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    <span>TO: RIFKI RANGGA SAPUTRA · WHATSAPP DIRECT</span>
                  </div>

                  <LiquidGlassButton
                    type="submit"
                    interactive
                    material="clear"
                    appearance="dark"
                    tint="#16a34a"
                    refraction={14}
                    size="sm"
                    disabled={status.type === 'sending'}
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(34, 197, 94, 0.92) 0%, rgba(16, 185, 129, 0.94) 55%, rgba(5, 150, 105, 0.96) 100%)',
                      boxShadow:
                        '0 12px 28px -6px rgba(16, 185, 129, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.55)',
                    }}
                    className="min-h-[48px] px-7 py-3.5 text-white font-display font-bold text-sm hover:brightness-105 disabled:opacity-70"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {status.type === 'sending'
                        ? 'Membuka WhatsApp...'
                        : 'Kirim ke WhatsApp'}
                    </span>
                  </LiquidGlassButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      </DesktopScaleFrame>
    </section>
  );
}
