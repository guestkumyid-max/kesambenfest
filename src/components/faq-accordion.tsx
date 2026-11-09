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
    question: 'Kapan dan di mana pengambilan race pack (BIB & jersey) dilaksanakan?',
    answer:
      'Pengambilan Race Pack akan diselenggarakan H-2 hingga H-1 sebelum hari acara di Sekretariat Panitia Kesamben Fest (Kecamatan Kesamben, Kabupaten Blitar). Peserta cukup menunjukkan email konfirmasi pendaftaran atau E-Ticket digital.',
  },
  {
    question: 'Apakah nomor BIB dan tiket pendaftaran bisa dipindahtangankan?',
    answer:
      'Nomor dada (BIB) dan tiket terdaftar atas nama peserta bersangkutan untuk keperluan keselamatan dan undian doorprize. Jika ada perubahan data darurat, silakan konfirmasi ke panitia Karang Taruna via WhatsApp.',
  },
  {
    question: 'Bagaimana kondisi rute Run On Sunday 5K?',
    answer:
      'Rute sepanjang 5 Kilometer melintasi jalanan asri Kecamatan Kesamben yang sejuk dan aman. Marshall dari Karang Taruna serta pihak keamanan setempat siaga di setiap persimpangan jalan untuk memandu peserta.',
  },
  {
    question: 'Bagaimana mekanisme verifikasi pembayaran transfer?',
    answer:
      'Setelah mengunggah bukti transfer, panitia Kesamben Fest akan memverifikasi dalam waktu 1x24 jam. Setelah disetujui, notifikasi email otomatis dan E-Ticket resmi akan langsung terbit.',
  },
];

export function FaqAccordion({ items = defaultFaqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const activeItems = items && items.length > 0 ? items : defaultFaqs;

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
