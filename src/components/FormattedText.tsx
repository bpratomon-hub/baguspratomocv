import React from 'react';

const FOREIGN_AND_SCIENTIFIC_TERMS: string[] = [
  'Literature Review: Variant of Kratom (Mitragyna speciosa (Korth.) Havil) in West Kalimantan',
  'Biology-Mathematics Integration and 21st-Century Competencies: A Global Systematic Review for Indonesian Merdeka Curriculum Contexts',
  'Integrasi Ekologi, Legalitas, dan Kearifan Lokal Konservasi Eusideroxylon zwageri',
  'Education for Sustainable Development',
  'Associate Risk Management Professional',
  'Sustainable Development Goals',
  'Integrated Pest Management',
  'Project-Based Learning',
  'Problem-Based Learning',
  'Socio-Scientific Issues',
  'Case-Based Learning',
  'Mapping Publication Trends',
  'Fear of Missing Out',
  'Eusideroxylon zwageri',
  'Mitragyna speciosa',
  'Augmented Reality',
  'augmented reality',
  'Flipped Classroom',
  'flipped classroom',
  'social comparison',
  'Derris elliptica',
  'Liaison Officer',
  'Biology Teacher',
  'Master Teacher',
  'Deep Learning',
  'deep learning',
  'slow learners',
  'First Author',
  'Coming Soon',
  'Call Center',
  'Book Chapter',
  'Ngabahu Tiak',
  'Full-time',
  'Mastering',
  'Tembawang',
  'marketplace',
  'merchandise',
  'Talkshow',
  'talkshow',
  'Flipbook',
  'flipbook',
  'grayscale',
  'Website',
  'website',
  'Pretest',
  'Posttest',
  'El Niño',
  'QR Code',
  'rotenone',
  'Database',
  'database',
  'Twibbon',
  'i10-index',
  'h-index',
  'e-book',
  'Jersey',
  'Merch',
  'Slide',
  'Jepin',
  'Mug',
  'Teacher',
];

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SORTED_TERMS = [...FOREIGN_AND_SCIENTIFIC_TERMS].sort(
  (a, b) => b.length - a.length
);

const TERM_REGEX = new RegExp(
  `(${SORTED_TERMS.map(escapeRegExp).join('|')})`,
  'g'
);

const WORD_CHAR_REGEX = /[\p{L}\p{N}]/u;

interface FormattedTextProps {
  text: string;
}

/**
 * Memiringkan istilah asing, nama ilmiah Latin, dan kosakata daerah
 * sesuai kaidah EYD V tanpa merusak tanda baca atau tag HTML.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text }) => {
  if (!text) return null;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  TERM_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TERM_REGEX.exec(text)) !== null) {
    const matched = match[0];
    const start = match.index;
    const end = start + matched.length;

    const prevChar = start > 0 ? text[start - 1] : '';
    const nextChar = end < text.length ? text[end] : '';

    const startsInsideWord = prevChar !== '' && WORD_CHAR_REGEX.test(prevChar);
    const endsInsideWord = nextChar !== '' && WORD_CHAR_REGEX.test(nextChar);

    // Pastikan kecocokan berada pada batas kata utuh (kecuali sudah mengandung karakter non-kata di ujungnya)
    if (startsInsideWord || endsInsideWord) {
      continue;
    }

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    nodes.push(
      <em key={`${start}-${end}`} className="italic">
        {matched}
      </em>
    );

    lastIndex = end;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
};
