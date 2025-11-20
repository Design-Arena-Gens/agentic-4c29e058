'use client';
import { CVData, ExperienceItem, EducationItem } from '../app/page';

type Props = { cv: CVData; onChange: (next: CVData) => void };

export default function CVEditor({ cv, onChange }: Props) {
  const update = <K extends keyof CVData>(key: K, value: CVData[K]) => onChange({ ...cv, [key]: value });

  const updateKontak = (field: keyof CVData['kontak'], value: string) => onChange({ ...cv, kontak: { ...cv.kontak, [field]: value } });

  const addPengalaman = () => update('pengalaman', [...cv.pengalaman, { posisi: '', perusahaan: '', lokasi: '', dari: '', sampai: '', poin: [''] } as ExperienceItem]);
  const removePengalaman = (idx: number) => update('pengalaman', cv.pengalaman.filter((_, i) => i !== idx));
  const setPengalamanField = (idx: number, field: keyof ExperienceItem, value: any) => {
    const next = [...cv.pengalaman];
    (next[idx] as any)[field] = value;
    update('pengalaman', next);
  };
  const setPoin = (idx: number, subIdx: number, value: string) => {
    const next = [...cv.pengalaman];
    next[idx].poin[subIdx] = value;
    update('pengalaman', next);
  };
  const addPoin = (idx: number) => {
    const next = [...cv.pengalaman];
    next[idx].poin.push('');
    update('pengalaman', next);
  };
  const removePoin = (idx: number, subIdx: number) => {
    const next = [...cv.pengalaman];
    next[idx].poin.splice(subIdx, 1);
    update('pengalaman', next);
  };

  const addPendidikan = () => update('pendidikan', [...cv.pendidikan, { institusi: '', jurusan: '', tahun: '' } as EducationItem]);
  const removePendidikan = (idx: number) => update('pendidikan', cv.pendidikan.filter((_, i) => i !== idx));
  const setPendidikan = (idx: number, field: keyof EducationItem, value: string) => {
    const next = [...cv.pendidikan];
    (next[idx] as any)[field] = value;
    update('pendidikan', next);
  };

  return (
    <form className="editor" onSubmit={e => e.preventDefault()}>
      <h2>Sesuaikan</h2>
      <div className="field-group">
        <label>Nama</label>
        <input value={cv.nama} onChange={e => update('nama', e.target.value)} />
      </div>
      <div className="field-group">
        <label>Peran</label>
        <input value={cv.peran} onChange={e => update('peran', e.target.value)} />
      </div>
      <div className="field-group">
        <label>Ringkasan</label>
        <textarea rows={4} value={cv.ringkasan} onChange={e => update('ringkasan', e.target.value)} />
      </div>

      <h3>Kontak</h3>
      <div className="grid-2">
        <div className="field-group"><label>Email</label><input value={cv.kontak.email} onChange={e => updateKontak('email', e.target.value)} /></div>
        <div className="field-group"><label>Telepon</label><input value={cv.kontak.telepon} onChange={e => updateKontak('telepon', e.target.value)} /></div>
        <div className="field-group"><label>Lokasi</label><input value={cv.kontak.lokasi} onChange={e => updateKontak('lokasi', e.target.value)} /></div>
        <div className="field-group"><label>Website</label><input value={cv.kontak.website} onChange={e => updateKontak('website', e.target.value)} /></div>
        <div className="field-group"><label>LinkedIn</label><input value={cv.kontak.linkedin} onChange={e => updateKontak('linkedin', e.target.value)} /></div>
        <div className="field-group"><label>GitHub</label><input value={cv.kontak.github} onChange={e => updateKontak('github', e.target.value)} /></div>
      </div>

      <div className="field-group">
        <label>Keahlian (pisahkan dengan koma)</label>
        <input value={cv.keahlian.join(', ')} onChange={e => update('keahlian', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} />
      </div>

      <h3>Pengalaman</h3>
      {cv.pengalaman.map((p, i) => (
        <div className="card" key={i}>
          <div className="grid-2">
            <div className="field-group"><label>Posisi</label><input value={p.posisi} onChange={e => setPengalamanField(i, 'posisi', e.target.value)} /></div>
            <div className="field-group"><label>Perusahaan</label><input value={p.perusahaan} onChange={e => setPengalamanField(i, 'perusahaan', e.target.value)} /></div>
            <div className="field-group"><label>Lokasi</label><input value={p.lokasi} onChange={e => setPengalamanField(i, 'lokasi', e.target.value)} /></div>
            <div className="field-group"><label>Rentang</label>
              <div className="grid-2">
                <input placeholder="Dari" value={p.dari} onChange={e => setPengalamanField(i, 'dari', e.target.value)} />
                <input placeholder="Sampai" value={p.sampai} onChange={e => setPengalamanField(i, 'sampai', e.target.value)} />
              </div>
            </div>
          </div>
          <div className="field-group">
            <label>Poin Dampak</label>
            {p.poin.map((b, j) => (
              <div className="row" key={j}>
                <input value={b} onChange={e => setPoin(i, j, e.target.value)} />
                <button type="button" className="ghost" onClick={() => removePoin(i, j)}>Hapus</button>
              </div>
            ))}
            <button type="button" onClick={() => addPoin(i)}>+ Tambah Poin</button>
          </div>
          <div className="row right">
            <button type="button" className="danger" onClick={() => removePengalaman(i)}>Hapus Pengalaman</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={addPengalaman}>+ Tambah Pengalaman</button>

      <h3>Pendidikan</h3>
      {cv.pendidikan.map((ed, i) => (
        <div className="card" key={i}>
          <div className="grid-3">
            <div className="field-group"><label>Institusi</label><input value={ed.institusi} onChange={e => setPendidikan(i, 'institusi', e.target.value)} /></div>
            <div className="field-group"><label>Jurusan</label><input value={ed.jurusan} onChange={e => setPendidikan(i, 'jurusan', e.target.value)} /></div>
            <div className="field-group"><label>Tahun</label><input value={ed.tahun} onChange={e => setPendidikan(i, 'tahun', e.target.value)} /></div>
          </div>
          <div className="row right">
            <button type="button" className="danger" onClick={() => removePendidikan(i)}>Hapus</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={addPendidikan}>+ Tambah Pendidikan</button>

      <div className="field-group">
        <label>Highlight (pisahkan dengan koma)</label>
        <input value={cv.highlight.join(', ')} onChange={e => update('highlight', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} />
      </div>
    </form>
  );
}
