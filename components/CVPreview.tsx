'use client';
import { CVData } from '../app/page';

export default function CVPreview({ cv, styleName }: { cv: CVData; styleName: 'neo' | 'klasik' }) {
  return (
    <div className={`cv ${styleName}`}>
      <header className="cv-header">
        <h1>{cv.nama}</h1>
        <p className="role">{cv.peran}</p>
        <div className="tags">
          {cv.highlight.map((t, i) => <span className="tag" key={i}>{t}</span>)}
        </div>
        <ul className="contacts">
          {cv.kontak.email && <li>{cv.kontak.email}</li>}
          {cv.kontak.telepon && <li>{cv.kontak.telepon}</li>}
          {cv.kontak.lokasi && <li>{cv.kontak.lokasi}</li>}
          {cv.kontak.website && <li>{cv.kontak.website}</li>}
          {cv.kontak.linkedin && <li>{cv.kontak.linkedin}</li>}
          {cv.kontak.github && <li>{cv.kontak.github}</li>}
        </ul>
      </header>

      <section className="summary">
        <h2>Ringkasan</h2>
        <p>{cv.ringkasan}</p>
      </section>

      <div className="columns">
        <section>
          <h2>Pengalaman</h2>
          {cv.pengalaman.map((p, i) => (
            <div className="xp" key={i}>
              <div className="xp-head">
                <div>
                  <div className="xp-title">{p.posisi} ? {p.perusahaan}</div>
                  <div className="xp-meta">{p.lokasi}</div>
                </div>
                <div className="xp-date">{p.dari} ? {p.sampai}</div>
              </div>
              <ul className="xp-points">
                {p.poin.filter(Boolean).map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <aside>
          <section>
            <h2>Keahlian</h2>
            <div className="skill-chips">
              {cv.keahlian.map((s, i) => <span key={i}>{s}</span>)}
            </div>
          </section>

          <section>
            <h2>Pendidikan</h2>
            <ul className="edu">
              {cv.pendidikan.map((ed, i) => (
                <li key={i}>
                  <div className="edu-title">{ed.institusi}</div>
                  <div className="edu-meta">{ed.jurusan} ? {ed.tahun}</div>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
