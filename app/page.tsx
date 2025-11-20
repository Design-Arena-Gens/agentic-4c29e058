'use client';
import { useMemo, useState } from 'react';
import CVEditor from '../components/CVEditor';
import CVPreview from '../components/CVPreview';

export type ExperienceItem = {
  posisi: string;
  perusahaan: string;
  lokasi: string;
  dari: string;
  sampai: string;
  poin: string[];
};

export type EducationItem = {
  institusi: string;
  jurusan: string;
  tahun: string;
};

export type CVData = {
  nama: string;
  peran: string;
  ringkasan: string;
  kontak: {
    email: string;
    telepon: string;
    lokasi: string;
    website: string;
    linkedin: string;
    github: string;
  };
  keahlian: string[];
  pengalaman: ExperienceItem[];
  pendidikan: EducationItem[];
  highlight: string[];
};

const defaultData: CVData = {
  nama: 'Alya Pratama',
  peran: 'Product Designer ? AI/GenAI',
  ringkasan:
    'Desainer produk dengan fokus pada AI/GenAI, terbiasa membangun pengalaman yang sederhana, humanis, dan terukur dampaknya. Berpengalaman memimpin discovery hingga shipping fitur end-to-end.',
  kontak: {
    email: 'alya@example.com',
    telepon: '+62 812-XXXX-XXXX',
    lokasi: 'Jakarta, Indonesia',
    website: 'alya.design',
    linkedin: 'linkedin.com/in/alya',
    github: 'github.com/alyapr'
  },
  keahlian: ['Design Systems', 'User Research', 'Prototyping', 'GenAI Prompting', 'Data Visualization', 'Figma', 'Notion', 'Framer'],
  pengalaman: [
    {
      posisi: 'Senior Product Designer',
      perusahaan: 'HaloAI',
      lokasi: 'Jakarta',
      dari: '2023',
      sampai: 'Sekarang',
      poin: [
        'Memimpin perancangan Copilot untuk CS, menurunkan AHT 18% (N=120K tiket).',
        'Mendesain dashboard insight berbasis LLM; meningkatkan CR temuan 24%.',
        'Menskalakan design system v2 hingga 40+ komponen siap aksesibilitas.'
      ]
    },
    {
      posisi: 'Product Designer',
      perusahaan: 'RuangProduk',
      lokasi: 'Bandung',
      dari: '2021',
      sampai: '2023',
      poin: [
        'Eksperimen onboarding berbasis persona, menaikkan aktivasi D7 dari 32% ke 41%.',
        'Membangun library prototyping interaktif untuk usability test jarak jauh.'
      ]
    }
  ],
  pendidikan: [
    { institusi: 'ITB', jurusan: 'Desain Komunikasi Visual', tahun: '2016 ? 2020' }
  ],
  highlight: ['Open to Remote', 'Portofolio: alya.design/folio', 'Top 1% Dribbble Shots 2024']
};

export default function Page() {
  const [cv, setCv] = useState<CVData>(defaultData);
  const [style, setStyle] = useState<'neo' | 'klasik'>('neo');

  const handlePrint = () => window.print();

  const atsText = useMemo(
    () => [cv.nama, cv.peran, cv.ringkasan, cv.kontak.email, cv.kontak.website, cv.keahlian.join(', '), cv.pengalaman.map(p => [p.posisi, p.perusahaan, ...p.poin].join(' ')).join(' | ')].join(' '),
    [cv]
  );

  return (
    <main className="container">
      <header className="topbar no-print">
        <div className="brand">Template CV Modern</div>
        <div className="actions">
          <select aria-label="Gaya" value={style} onChange={e => setStyle(e.target.value as any)}>
            <option value="neo">Neo-Modern</option>
            <option value="klasik">Klasik Bersih</option>
          </select>
          <button onClick={handlePrint} className="primary">Unduh PDF</button>
        </div>
      </header>

      <div className="grid">
        <section className="panel no-print">
          <CVEditor cv={cv} onChange={setCv} />
        </section>
        <section className="panel">
          <CVPreview cv={cv} styleName={style} />
          <div aria-hidden className="visually-hidden">{atsText}</div>
        </section>
      </div>
      <footer className="foot no-print">Didesain untuk era AI ? ATS-friendly ? Cetak A4</footer>
    </main>
  );
}
