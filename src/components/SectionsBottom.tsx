import React, { useEffect, useRef, useState } from 'react';
import {
  BookCategoryFilter,
  BookItem,
  PROFILE_DATA,
} from '../data/profileData';
import { FormattedText } from './FormattedText';
import { CitationBarChart, WorkDonutChart } from './ResearchCharts';

interface SectionsBottomProps {
  onOpenBookSynopsis: (book: BookItem) => void;
  onOpenBookPurchase: (book: BookItem) => void;
  onCopyText: (label: string, text: string) => void;
  onLayoutMutate: () => void;
  onNavigateSection: (id: string) => void;
}

function AnimatedStat({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const runAnim = () => {
      let frame = 0;
      const totalFrames = 28;
      let raf = 0;
      const step = () => {
        frame += 1;
        const p = 1 - Math.pow(1 - frame / totalFrames, 3);
        setVal(Math.round(target * p));
        if (frame < totalFrames) {
          raf = requestAnimationFrame(step);
        } else {
          setVal(target);
        }
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    };

    if (!el || typeof IntersectionObserver === 'undefined') {
      return runAnim();
    }

    let cleanup: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          cleanup = runAnim();
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (cleanup) cleanup();
    };
  }, [target]);

  return <span ref={ref}>{val}</span>;
}

const BOOK_FILTERS: BookCategoryFilter[] = [
  'Semua',
  'Pendidikan & Psikologi Digital',
  'Filsafat',
  'Sejarah Sains',
  'Hukum & Etika',
];

function EmojiIcon({
  symbol,
  className = 'text-[16px]',
}: {
  symbol: string;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`apple-emoji shrink-0 ${className}`}>
      {symbol}
    </span>
  );
}

function getCredentialEmoji(id: string): string {
  switch (id) {
    case 'sdgs-101':
      return '🌍';
    case 'haki-antroposen':
      return '📜';
    default:
      return '🏅';
  }
}

export const SectionsBottom: React.FC<SectionsBottomProps> = ({
  onOpenBookSynopsis,
  onOpenBookPurchase,
  onCopyText,
  onLayoutMutate,
  onNavigateSection,
}) => {
  const [openPubIds, setOpenPubIds] = useState<number[]>([1]);
  const [bookFilter, setBookFilter] = useState<BookCategoryFilter>('Semua');

  // State Formulir Kolaborasi Email
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [collabTopic, setCollabTopic] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [composedDraft, setComposedDraft] = useState<string | null>(null);

  const togglePub = (id: number) => {
    setOpenPubIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    window.setTimeout(onLayoutMutate, 50);
  };

  const handleBookFilter = (cat: BookCategoryFilter) => {
    setBookFilter(cat);
    window.setTimeout(onLayoutMutate, 50);
  };

  const handleCollabSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanContact = senderContact.trim();
    const cleanTopic = collabTopic.trim();
    const cleanMsg = messageBody.trim();

    if (!cleanName || !cleanContact || !cleanTopic || !cleanMsg) {
      setFormError(
        'Mohon lengkapi nama, email atau instansi, topik kolaborasi, serta pesan Anda terlebih dahulu.'
      );
      setComposedDraft(null);
      window.setTimeout(onLayoutMutate, 50);
      return;
    }

    setFormError(null);
    const subject = `[Kolaborasi] ${cleanTopic} — ${cleanName}`;
    const fullBody = [
      `Halo Bagus Pratomo Nusantoro,`,
      '',
      `Nama: ${cleanName}`,
      `Email / Instansi: ${cleanContact}`,
      `Topik: ${cleanTopic}`,
      '',
      'Pesan:',
      cleanMsg,
    ].join('\n');

    setComposedDraft(`Kepada: ${PROFILE_DATA.emails[0]}\nSubjek: ${subject}\n\n${fullBody}`);
    window.setTimeout(onLayoutMutate, 50);

    const mailtoUrl = `mailto:${PROFILE_DATA.emails[0]}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailtoUrl;
  };

  const filteredBooks =
    bookFilter === 'Semua'
      ? PROFILE_DATA.books
      : PROFILE_DATA.books.filter((b) => b.filterCategory === bookFilter);

  return (
    <>
      {/* 5. RISET & PUBLIKASI */}
      <section
        id="riset"
        aria-labelledby="riset-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
              <img
                src={PROFILE_DATA.socialLogos.scholar}
                alt="Logo Google Scholar"
                width={16}
                height={16}
                className="w-4 h-4 object-contain shrink-0"
              />
              <span>Google Scholar · ID {PROFILE_DATA.research.scholarId}</span>
            </p>
            <h2
              id="riset-heading"
              className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
            >
              Riset, Metrik Sitasi &amp; Publikasi Ilmiah
            </h2>
          </div>

          <a
            href={PROFILE_DATA.research.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#134E4A] text-white text-[13px] font-semibold hover:bg-[#0f3f3c] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-[2px] shrink-0">
              <img
                src={PROFILE_DATA.socialLogos.scholar}
                alt="Logo Google Scholar"
                width={16}
                height={16}
                className="w-full h-full object-contain"
              />
            </span>
            <span>Profil Google Scholar</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4">
          {/* 4 Metrik Scholar (2 kolom di ponsel, 4 kolom di tablet/desktop) */}
          <div className="col-span-1 sm:col-span-6 lg:col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] font-bold text-[#134E4A] leading-none">
                  <AnimatedStat target={PROFILE_DATA.metrics.citations} />
                </p>
                <img
                  src={PROFILE_DATA.socialLogos.scholar}
                  alt="Logo Google Scholar"
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] object-contain shrink-0"
                />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                Total Sitasi (Sejak 2021)
              </p>
            </div>
            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] font-bold text-[#134E4A] leading-none">
                  <AnimatedStat target={PROFILE_DATA.metrics.hIndex} />
                </p>
                <EmojiIcon symbol="📈" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                <em className="italic">h-index</em>
              </p>
            </div>
            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] font-bold text-[#134E4A] leading-none">
                  <AnimatedStat target={PROFILE_DATA.metrics.i10Index} />
                </p>
                <EmojiIcon symbol="🏅" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                <em className="italic">i10-index</em>
              </p>
            </div>
            <div className="liquid-card rounded-[22px] p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="tabular-nums text-[32px] font-bold text-[#B45309] leading-none">
                  <AnimatedStat target={PROFILE_DATA.metrics.verifiedWorks} />
                </p>
                <EmojiIcon symbol="📚" className="text-[19px]" />
              </div>
              <p className="text-[13px] font-medium text-[#46605D] mt-2">
                Karya Terverifikasi (7 + 5)
              </p>
            </div>
          </div>

          {/* Grafik Batang Sitasi Tahunan (7 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-7 rounded-[30px] p-6">
            <h3 className="inline-flex items-center gap-2 text-[17px] font-semibold text-[#134E4A] mb-1">
              <EmojiIcon symbol="📊" className="text-[18px]" />
              <span>Tren Sitasi Google Scholar (2023–2026)</span>
            </h3>
            <p className="text-[13px] text-[#46605D] mb-4">
              Pertumbuhan sitasi tahunan dan akumulasi total 29 sitasi.
            </p>
            <CitationBarChart />
          </div>

          {/* Donat Distribusi 7 Artikel : 5 Buku (5 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-5 rounded-[30px] p-6 flex flex-col">
            <div className="mb-3">
              <h3 className="inline-flex items-center gap-2 text-[17px] font-semibold text-[#134E4A] mb-1">
                <EmojiIcon symbol="🥧" className="text-[18px]" />
                <span>Distribusi Karya Terverifikasi</span>
              </h3>
              <p className="text-[13px] text-[#46605D]">
                Proporsi 7 artikel jurnal/pengabdian dan 5 buku Guepedia.
              </p>
            </div>
            <WorkDonutChart onSelectCategoryTarget={onNavigateSection} />
          </div>

          {/* Akordeon 7 Publikasi Ilmiah (12 kolom) */}
          <div
            id="daftar-publikasi"
            className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[30px] p-6 sm:p-7 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <h3 className="inline-flex items-center gap-2 text-[18px] font-semibold text-[#134E4A]">
                <EmojiIcon symbol="📄" className="text-[18px]" />
                <span>Daftar Lengkap 7 Publikasi Jurnal &amp; Pengabdian (2023–2026)</span>
              </h3>
              <p className="text-[12.5px] text-[#46605D]">
                Klik setiap judul artikel untuk membuka ringkasan dan daftar penulis
              </p>
            </div>

            <div className="space-y-3">
              {PROFILE_DATA.research.publications.map((pub) => {
                const isOpen = openPubIds.includes(pub.id);
                return (
                  <div key={pub.id} className="glass-inner rounded-[20px] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePub(pub.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left px-4 sm:px-5 py-4 flex items-start justify-between gap-4 hover:bg-white/60 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#46605D] mb-1">
                          <span className="tabular-nums font-bold text-[#134E4A]">
                            #{pub.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-semibold text-[#0D2624]">
                            {pub.monthLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{pub.citations} sitasi</span>
                          {pub.isFirstAuthor && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#134E4A]">
                                Penulis Pertama
                              </span>
                            </>
                          )}
                          {pub.sintaTier && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#B45309]">
                                {pub.sintaTier}
                              </span>
                            </>
                          )}
                          {pub.isI10 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#B45309]">
                                Artikel <em className="italic">i10-index</em>
                              </span>
                            </>
                          )}
                        </div>

                        <h4 className="text-[15.5px] font-semibold text-[#0D2624] leading-snug">
                          <FormattedText text={pub.title} />
                        </h4>
                        <p className="text-[13px] text-[#46605D] mt-1">{pub.journal}</p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`text-[18px] leading-none text-[#134E4A] shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        ▾
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[#134E4A]/10 text-[13.5px] leading-[1.65] text-[#0D2624] space-y-2.5">
                        <p>
                          <span className="font-semibold text-[#134E4A]">Penulis: </span>
                          <span className="text-[#46605D]">{pub.authors}</span>
                        </p>
                        <p>
                          <span className="font-semibold text-[#134E4A]">Ringkasan: </span>
                          <FormattedText text={pub.summary} />
                        </p>
                        {pub.extraNotes && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                            <div className="rounded-xl bg-white/70 px-3.5 py-2.5 border border-[#134E4A]/8">
                              <p className="text-[12px] font-semibold text-[#B45309]">
                                Latar Belakang Masalah
                              </p>
                              <p className="text-[13px] text-[#46605D] mt-0.5">
                                <FormattedText text={pub.extraNotes.problem} />
                              </p>
                            </div>
                            <div className="rounded-xl bg-white/70 px-3.5 py-2.5 border border-[#134E4A]/8">
                              <p className="text-[12px] font-semibold text-[#134E4A]">
                                Solusi &amp; Dampak
                              </p>
                              <p className="text-[13px] text-[#46605D] mt-0.5">
                                <FormattedText text={pub.extraNotes.solution} />
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="flex flex-wrap items-center gap-4 pt-1 text-[12.5px]">
                          {pub.doi && (
                            <a
                              href={`https://doi.org/${pub.doi}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-[#134E4A] hover:text-[#B45309]"
                            >
                              <span>DOI: {pub.doi}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                          <a
                            href={PROFILE_DATA.research.scholarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#B45309] hover:underline"
                          >
                            <img
                              src={PROFILE_DATA.socialLogos.scholar}
                              alt="Logo Google Scholar"
                              width={16}
                              height={16}
                              className="w-4 h-4 object-contain shrink-0"
                            />
                            <span>Lihat di Google Scholar</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUKU NON-FIKSI GUEPEDIA */}
      <section
        id="buku"
        aria-labelledby="buku-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <EmojiIcon symbol="📖" className="text-[14px]" />
            <span>Karya Literasi · Penerbit Guepedia</span>
          </p>
          <h2
            id="buku-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Etalase 5 Buku Non-Fiksi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4">
          {/* Bar Filter Kategori (12 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[22px] p-3.5 sm:p-4">
            <div
              role="tablist"
              aria-label="Filter kategori buku"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#46605D] px-2">
                <EmojiIcon symbol="🏷️" className="text-[14px]" />
                <span>Kategori:</span>
              </span>
              {BOOK_FILTERS.map((cat) => {
                const isSelected = bookFilter === cat;
                const label = cat === 'Semua' ? 'Semua (5)' : cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleBookFilter(cat)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#134E4A] text-white shadow-sm'
                        : 'glass-inner text-[#0D2624] hover:bg-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid 3 Kolom untuk Kartu Buku */}
          <div className="col-span-1 sm:col-span-6 lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="liquid-card rounded-[30px] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Sampul Bergaya Tipografi */}
                  <div
                    className="rounded-[20px] p-5 text-white min-h-[176px] flex flex-col justify-between shadow-[0_12px_24px_-12px_rgba(13,38,36,0.35)]"
                    style={{
                      background: `linear-gradient(135deg, ${book.coverTheme.from}, ${book.coverTheme.to})`,
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-white/85">
                      <span>Penerbit Guepedia</span>
                      <span className="tabular-nums">
                        {book.codeType} {book.codeNumber}
                      </span>
                    </div>

                    <div className="my-3">
                      <h3 className="font-display-serif font-bold text-[17px] leading-snug text-white">
                        <FormattedText text={book.title} />
                      </h3>
                      {book.subtitle && (
                        <p className="text-[11.5px] text-white/80 mt-1 line-clamp-2">
                          <FormattedText text={book.subtitle} />
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11.5px] font-medium">
                      <span style={{ color: book.coverTheme.accent }}>
                        Bagus Pratomo Nusantoro
                      </span>
                      <span className="tabular-nums text-white/90">{book.publishLabel}</span>
                    </div>
                  </div>

                  {/* Metadata Teks Bersih */}
                  <div className="mt-4 space-y-1.5">
                    <p className="text-[12.5px] font-medium text-[#46605D]">
                      {book.categoryLabel} · <span className="tabular-nums">{book.publishLabel}</span>
                    </p>

                    <div className="flex items-baseline justify-between gap-2">
                      <p className="tabular-nums text-[16px] font-bold text-[#134E4A]">
                        {book.price}
                      </p>
                      {book.citationsCount && (
                        <p className="tabular-nums text-[12px] font-semibold text-[#B45309]">
                          Tersitasi di Google Scholar ({book.citationsCount})
                        </p>
                      )}
                    </div>

                    {book.scholarNote && (
                      <p className="text-[11.5px] text-[#46605D] leading-snug">
                        Catatan: <FormattedText text={book.scholarNote} />.
                      </p>
                    )}

                    <p className="text-[13.5px] leading-[1.6] text-[#0D2624] pt-1">
                      “<FormattedText text={book.promoQuote} />”
                    </p>
                  </div>
                </div>

                {/* Tombol Aksi Ganda */}
                <div className="mt-5 pt-4 border-t border-[#134E4A]/10 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenBookSynopsis(book)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#134E4A] text-white text-[13px] font-semibold hover:bg-[#0f3f3c] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <EmojiIcon symbol="📖" className="text-[14px]" />
                    <span>Baca Sinopsis</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenBookPurchase(book)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full glass-inner text-[#B45309] border border-[#B45309]/25 hover:bg-white text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <EmojiIcon symbol="🛍️" className="text-[14px]" />
                    <span>Dapatkan Buku</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. KREDENSIAL & HAK CIPTA */}
      <section
        id="kredensial"
        aria-labelledby="kredensial-heading"
        className="scroll-mt-20 py-8"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <EmojiIcon symbol="🏅" className="text-[14px]" />
            <span>Sertifikasi &amp; Kekayaan Intelektual</span>
          </p>
          <h2
            id="kredensial-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Kredensial Terverifikasi &amp; Hak Cipta
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4">
          {PROFILE_DATA.credentials.map((cred) => (
            <article
              key={cred.id}
              className="liquid-card col-span-1 sm:col-span-3 lg:col-span-6 rounded-[22px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[12px] mb-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
                    {cred.id === 'sdgs-101' ? (
                      <img
                        src={PROFILE_DATA.socialLogos.sdgs}
                        alt="Logo Sustainable Development Goals (SDGs)"
                        width={18}
                        height={18}
                        className="w-[18px] h-[18px] object-contain shrink-0"
                      />
                    ) : (
                      <EmojiIcon symbol={getCredentialEmoji(cred.id)} className="text-[15px]" />
                    )}
                    <span>{cred.kind}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#134E4A]">
                    <EmojiIcon symbol="✅" className="text-[13px]" />
                    <span>Terverifikasi</span>
                  </span>
                </div>

                <h3 className="text-[17.5px] font-bold text-[#0D2624] leading-snug">
                  <FormattedText text={cred.title} />
                </h3>
                <p className="text-[13.5px] font-medium text-[#134E4A] mt-1">{cred.issuer}</p>
                <p className="tabular-nums text-[12.5px] text-[#46605D] mt-0.5">
                  {cred.validity}
                </p>

                <p className="text-[13.5px] leading-[1.6] text-[#46605D] mt-3">
                  <FormattedText text={cred.description} />
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#134E4A]/10">
                <p className="text-[11.5px] text-[#46605D] mb-1">ID Kredensial</p>
                <div className="flex items-center justify-between gap-2 glass-inner rounded-xl px-3 py-2">
                  <code className="tabular-nums text-[12px] font-semibold text-[#0D2624] truncate">
                    {cred.credentialId}
                  </code>
                  <button
                    type="button"
                    onClick={() => onCopyText('ID Kredensial', cred.credentialId)}
                    aria-label={`Salin ID Kredensial ${cred.title}`}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#134E4A] hover:text-[#B45309] shrink-0 cursor-pointer"
                  >
                    <EmojiIcon symbol="📋" className="text-[13px]" />
                    <span>Salin</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. KONTAK & KOLABORASI */}
      <section
        id="kontak"
        aria-labelledby="kontak-heading"
        className="scroll-mt-20 pt-8 pb-28"
      >
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B45309]">
            <img
              src={PROFILE_DATA.socialLogos.gmail}
              alt="Logo Gmail"
              width={15}
              height={15}
              className="w-[15px] h-[15px] object-contain shrink-0"
            />
            <span>Kolaborasi Riset, Pengajaran &amp; Literasi</span>
          </p>
          <h2
            id="kontak-heading"
            className="text-[24px] sm:text-[28px] font-bold text-[#134E4A] tracking-tight mt-0.5 [text-wrap:balance]"
          >
            Kontak &amp; Jejaring Profesional
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4 items-stretch">
          {/* Formulir Kolaborasi Email (7 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-7 rounded-[30px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="inline-flex items-center gap-2 text-[20px] font-bold text-[#134E4A]">
                <EmojiIcon symbol="🤝" className="text-[20px]" />
                <span>Formulir Kolaborasi Email</span>
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#46605D] mt-2">
                {PROFILE_DATA.contactCta}
              </p>

              <form onSubmit={handleCollabSubmit} noValidate className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="collab-name"
                      className="block text-[12px] font-semibold text-[#134E4A] mb-1"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="collab-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Dr. Ratna Sari"
                      className="w-full rounded-2xl glass-inner px-3.5 py-2.5 text-[13.5px] text-[#0D2624] placeholder:text-[#46605D]/60 focus:outline-none focus:ring-2 focus:ring-[#134E4A]/35 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="collab-contact"
                      className="block text-[12px] font-semibold text-[#134E4A] mb-1"
                    >
                      Email / Instansi Anda
                    </label>
                    <input
                      id="collab-contact"
                      type="text"
                      required
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder="nama@instansi.ac.id"
                      className="w-full rounded-2xl glass-inner px-3.5 py-2.5 text-[13.5px] text-[#0D2624] placeholder:text-[#46605D]/60 focus:outline-none focus:ring-2 focus:ring-[#134E4A]/35 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="collab-topic"
                    className="block text-[12px] font-semibold text-[#134E4A] mb-1"
                  >
                    Topik Kolaborasi (Angket Terbuka)
                  </label>
                  <input
                    id="collab-topic"
                    type="text"
                    required
                    value={collabTopic}
                    onChange={(e) => setCollabTopic(e.target.value)}
                    placeholder="Tuliskan topik apa saja secara bebas, mis. riset, pelatihan, buku, atau lainnya..."
                    className="w-full rounded-2xl glass-inner px-3.5 py-2.5 text-[13.5px] text-[#0D2624] placeholder:text-[#46605D]/60 focus:outline-none focus:ring-2 focus:ring-[#134E4A]/35 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="collab-message"
                    className="block text-[12px] font-semibold text-[#134E4A] mb-1"
                  >
                    Pesan &amp; Rencana Kerja Sama
                  </label>
                  <textarea
                    id="collab-message"
                    rows={3}
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Tuliskan ringkasan agenda riset, pelatihan, atau undangan kolaborasi Anda..."
                    className="w-full rounded-2xl glass-inner px-3.5 py-2.5 text-[13.5px] text-[#0D2624] placeholder:text-[#46605D]/60 focus:outline-none focus:ring-2 focus:ring-[#134E4A]/35 focus:bg-white transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-[#B45309]/10 border border-[#B45309]/25 px-3.5 py-2 text-[12.5px] font-medium text-[#B45309]"
                  >
                    ⚠️ {formError}
                  </p>
                )}

                {composedDraft && (
                  <div
                    role="status"
                    className="rounded-2xl glass-inner border border-[#134E4A]/20 px-4 py-3 text-[12.5px] text-[#0D2624] flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>
                      ✅ Draf pesan disiapkan untuk aplikasi email ke{' '}
                      <strong className="text-[#134E4A]">{PROFILE_DATA.emails[0]}</strong>.
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyText('Draf Pesan Email', composedDraft)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#134E4A]/15 text-[12px] font-semibold text-[#134E4A] hover:bg-[#134E4A]/5 cursor-pointer"
                    >
                      <EmojiIcon symbol="📋" className="text-[12px]" />
                      <span>Salin Draf</span>
                    </button>
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#134E4A] text-white text-[13.5px] font-semibold hover:bg-[#0f3f3c] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span className="w-5 h-5 rounded-md bg-white flex items-center justify-center p-[2px] shrink-0">
                      <img
                        src={PROFILE_DATA.socialLogos.gmail}
                        alt="Logo Gmail"
                        width={16}
                        height={16}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span>Kirim via Email</span>
                  </button>
                  <a
                    href={PROFILE_DATA.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B45309] text-white text-[13.5px] font-semibold hover:bg-[#92400E] transition-colors whitespace-nowrap"
                  >
                    <img
                      src={PROFILE_DATA.socialLogos.whatsapp}
                      alt="Logo WhatsApp"
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px] object-contain shrink-0 rounded-[4px]"
                    />
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </form>
            </div>
          </div>

          {/* Kartu Kontak Resmi (5 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-5 rounded-[30px] p-6 sm:p-7 space-y-3 flex flex-col justify-center">
            <h3 className="text-[17px] font-semibold text-[#134E4A]">
              Informasi Kontak Resmi
            </h3>

            {PROFILE_DATA.emails.map((email, idx) => (
              <div
                key={email}
                className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.gmail}
                      alt="Logo Gmail"
                      width={18}
                      height={18}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[#46605D]">
                      {idx === 0 ? 'Email Utama' : 'Email Akademik UNY'}
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="block text-[13.5px] font-semibold text-[#0D2624] truncate hover:text-[#134E4A]"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopyText('Email', email)}
                  aria-label={`Salin ${email}`}
                  className="px-3 py-1.5 rounded-full bg-white/80 border border-[#134E4A]/10 text-[12px] font-semibold text-[#134E4A] hover:bg-white shrink-0 inline-flex items-center gap-1 cursor-pointer"
                >
                  <EmojiIcon symbol="📋" className="text-[12px]" />
                  <span>Salin</span>
                </button>
              </div>
            ))}

            <div className="glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1 shadow-xs">
                  <img
                    src={PROFILE_DATA.socialLogos.whatsapp}
                    alt="Logo WhatsApp"
                    width={20}
                    height={20}
                    className="w-full h-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px] text-[#46605D]">Telepon / WhatsApp</p>
                  <a
                    href={PROFILE_DATA.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums block text-[13.5px] font-semibold text-[#0D2624] hover:text-[#134E4A]"
                  >
                    {PROFILE_DATA.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onCopyText('Nomor WhatsApp', PROFILE_DATA.phone)}
                aria-label="Salin nomor WhatsApp"
                className="px-3 py-1.5 rounded-full bg-white/80 border border-[#134E4A]/10 text-[12px] font-semibold text-[#134E4A] hover:bg-white shrink-0 inline-flex items-center gap-1 cursor-pointer"
              >
                <EmojiIcon symbol="📋" className="text-[12px]" />
                <span>Salin</span>
              </button>
            </div>
          </div>

          {/* Tautan Sosial & Akademik (12 kolom) */}
          <div className="liquid-card col-span-1 sm:col-span-6 lg:col-span-12 rounded-[22px] p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-3">
              <a
                href={PROFILE_DATA.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 lg:col-span-4 glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.instagram}
                      alt="Logo Instagram"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#134E4A]">Instagram</p>
                    <p className="text-[12px] text-[#46605D] truncate">@baguspratomo_n</p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE_DATA.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 lg:col-span-4 glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.youtube}
                      alt="Logo YouTube"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#134E4A]">YouTube</p>
                    <p className="text-[12px] text-[#46605D] truncate">
                      @baguspratomonusantoro-n2m
                    </p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE_DATA.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 lg:col-span-4 glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.linkedin}
                      alt="Logo LinkedIn"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#134E4A]">LinkedIn</p>
                    <p className="text-[12px] text-[#46605D] truncate">
                      Profil Karier &amp; Kredensial
                    </p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE_DATA.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-3 lg:col-span-6 glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.scholar}
                      alt="Logo Google Scholar"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#134E4A]">Google Scholar</p>
                    <p className="text-[12px] text-[#46605D] truncate">
                      29 Sitasi · <em className="italic">h-index</em> 3 · 12 Karya
                    </p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE_DATA.links.researchgate}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-3 lg:col-span-6 glass-inner rounded-2xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#134E4A]/8 flex items-center justify-center shrink-0 p-1 shadow-xs">
                    <img
                      src={PROFILE_DATA.socialLogos.researchgate}
                      alt="Logo ResearchGate"
                      width={24}
                      height={24}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#134E4A]">ResearchGate</p>
                    <p className="text-[12px] text-[#46605D] truncate">
                      Jejaring Riset &amp; Publikasi
                    </p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-[#134E4A] font-semibold shrink-0">
                  ↗
                </span>
              </a>
            </div>

            <div className="mt-4 pt-3 border-t border-[#134E4A]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#46605D]">
              <span className="inline-flex items-center gap-1.5">
                <EmojiIcon symbol="✅" className="text-[13px]" />
                <span>© 2026 Bagus Pratomo Nusantoro, S.Pd. · Edisi 1.3</span>
              </span>
              <span>Pendidikan Biologi, STEM &amp; Keberlanjutan</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
