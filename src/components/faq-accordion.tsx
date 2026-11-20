'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items?: FaqItem[];
}

const defaultFaqs: FaqItem[] = [
  {
    question: 'Kapan dan di mana pengambilan Nomor BIB dilaksanakan?',
    answer:
      'Pengambilan nomor BIB dilaksanakan pada tanggal 16 - 17 Desember 2026 di Samadya Coffee Kesamben. Peserta wajib membawa bukti nomor registrasi (e-ticket). Pengambilan Nomor BIB dapat diwakilkan dengan membawa bukti nomor registrasi peserta yang diwakilkan. Pelayanan hanya dilayani pada tempat, tanggal, dan jam yang ditentukan panitia.',
  },
  {
    question: 'Apakah tiket yang sudah dibeli dapat di-refund atau dibatalkan?',
    answer:
      'Tidak bisa. Seluruh tiket atau biaya pendaftaran yang telah dibeli bersifat final dan tidak dapat di-refund (tidak dapat dikembalikan uangnya) dengan alasan apa pun sebagaimana tercantum dalam Regulasi & Syarat Ketentuan resmi.',
  },
  {
    question: 'Apakah ada batasan usia dan Cut Off Time (COT)?',
    answer:
      'Tidak ada batasan usia! Kegiatan ini terbuka untuk umum, pemuda, keluarga, dan seluruh komunitas lari dengan syarat identitas KTP / KK. Acara berkonsep Fun Run 5K sehingga tidak ada batasan Cut Off Time (COT).',
  },
  {
    question: 'Kapan jadwal Race Day dan jam berapa peserta harus hadir?',
    answer:
      'Race Day diselenggarakan pada hari Minggu, 20 Desember 2026 dengan titik Start & Finish di SMK Pemuda 3 Kesamben. Start (flag-off) dimulai tepat pukul 05:30 WIB. Seluruh peserta wajib hadir di lokasi kumpul minimal 30 menit sebelum race dimulai (pukul 05:00 WIB).',
  },
  {
    question: 'Apa saja fasilitas yang didapatkan peserta?',
    answer:
      'Setiap peserta mendapatkan Nomor BIB resmi, Medali Finisher 3D, Free Fast Cleaning Shoes di venue, dukungan Official Medic siaga, hidrasi & refreshment, serta kupon doorprize.',
  },
];

export function FaqAccordion({ items = defaultFaqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const activeItems = (items && items.length > 0 ? items : defaultFaqs).map(item => ({
    question: item.question,
    answer: item.answer.replace(/Raya Coff?ee?/gi, 'Samadya Coffee'),
  }));

  return (
    <div className="space-y-3">
      {activeItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`border rounded-xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-[#1d1e2d] border-[#b0f032]/60 shadow-[0_4px_16px_rgba(176,240,50,0.1)]'
                : 'bg-[#1d1e2d]/60 border-[#282938] hover:border-[#333443]'
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
            >
              <span className="font-heading font-bold text-base sm:text-lg text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#b0f032] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#c7c5d3] leading-relaxed border-t border-[#282938] animate-in fade-in-50 duration-200">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
