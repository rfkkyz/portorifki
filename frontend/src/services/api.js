import { STATIC_PORTFOLIO_DATA } from '../data/portfolioData';

// Frontend-only standalone: seluruh data portofolio diambil langsung dari portfolioData.js
export async function fetchAllPortfolioData() {
  return STATIC_PORTFOLIO_DATA;
}

// Kirim pesan formulir Kartu Pos Kolaborasi langsung ke WhatsApp Rifki
export async function sendContactMessage({ name, email, subject, message }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanSubject = String(subject || '').trim();
  const cleanMessage = String(message || '').trim();

  if (cleanName.length < 2) {
    throw new Error('Nama lengkap minimal terdiri dari 2 karakter.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Mohon masukkan alamat email yang valid.');
  }
  if (cleanMessage.length < 5) {
    throw new Error('Isi pesan minimal terdiri dari 5 karakter.');
  }

  const baseWaUrl =
    STATIC_PORTFOLIO_DATA.profile?.contacts?.whatsappUrl ||
    'https://wa.me/6285832303702';

  const lines = [
    'Halo Rifki!',
    'Saya menghubungi Anda melalui Kartu Pos Kolaborasi di Web Portofolio.',
    '',
    `*Nama:* ${cleanName}`,
    `*Email:* ${cleanEmail}`,
    ...(cleanSubject ? [`*Topik:* ${cleanSubject}`] : []),
    '',
    '*Pesan:*',
    cleanMessage,
  ];

  const waUrl = `${baseWaUrl}?text=${encodeURIComponent(lines.join('\n'))}`;

  if (typeof window !== 'undefined') {
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = waUrl;
    }
  }

  return {
    success: true,
    waUrl,
    message:
      'WhatsApp sudah dibuka dengan isi pesan Anda! Tinggal tekan tombol Kirim di WhatsApp.',
  };
}
