// pages-data.js — Konten halaman buku P5 Lingkungan Hidup
// Jika PAGES sudah ada di window, gunakan itu. Jika tidak, gunakan array di sini
window.BOOK_PAGES = [
  // ── Halaman 1: Cover ──────────────────────────────────────
  {
    bg: '#1f4e35',
    html: `
    <div style="width:100%;height:100%;background:linear-gradient(155deg,#1a3d28 0%,#2d6a4f 45%,#3a8060 80%,#2d6a4f 100%);
      display:flex;flex-direction:column;justify-content:flex-end;padding:36px 32px;position:relative;overflow:hidden;font-family:'DM Sans',sans-serif;">
      <!-- hatching texture -->
      <div style="position:absolute;top:0;left:0;width:100%;height:100%;opacity:.05;
        background:repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 0,transparent 50%);background-size:18px 18px;pointer-events:none"></div>
      <!-- big leaf shape -->
      <div style="position:absolute;top:-60px;right:-60px;width:280px;height:280px;border-radius:50%;
        background:radial-gradient(circle,rgba(116,198,157,.18) 0%,transparent 70%);pointer-events:none"></div>
      <div style="font-size:52px;margin-bottom:16px;filter:drop-shadow(0 4px 12px rgba(0,0,0,.3))">🌿</div>
      <div style="font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#74c69d;font-weight:700;margin-bottom:8px">Modul Ajar P5 · SMK · Fase E</div>
      <div style="font-family:'DM Serif Display',serif;font-size:38px;line-height:1.05;color:#fff;margin-bottom:12px;text-shadow:0 2px 12px rgba(0,0,0,.3)">
        Menjaga<br>Bumi<br>Kita
      </div>
      <p style="color:rgba(255,255,255,.65);font-size:12.5px;margin-bottom:18px;line-height:1.6">
        Projek Penguatan Profil Pelajar Pancasila<br>
        Tema: <strong>Gaya Hidup Berkelanjutan</strong>
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
        <span style="padding:4px 14px;background:rgba(255,255,255,.12);border-radius:20px;font-size:10px;color:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.2)">32 JP</span>
        <span style="padding:4px 14px;background:rgba(255,255,255,.12);border-radius:20px;font-size:10px;color:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.2)">Kelas XI</span>
        <span style="padding:4px 14px;background:rgba(255,255,255,.12);border-radius:20px;font-size:10px;color:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.2)">Semester 2</span>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,.12);padding-top:12px;font-size:10px;color:rgba(255,255,255,.35)">
        Modul Guru · Lingkungan Hidup · 2026
      </div>
    </div>`
  },

  // ── Halaman 2: Daftar Isi ─────────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:34px 30px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="position:absolute;top:-40px;right:-40px;width:160px;height:160px;border-radius:50%;
        background:rgba(45,106,79,.06);pointer-events:none"></div>
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Daftar Isi</div>
      <div style="font-family:'DM Serif Display',serif;font-size:22px;color:#2d6a4f;margin-bottom:4px">Isi Modul</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:18px"></div>
      ${[
        ['1','Tentang Modul','Tujuan, target, cara penggunaan'],
        ['2','Profil Pelajar Pancasila','Dimensi yang dikembangkan'],
        ['3','Alur Projek','Tahapan & waktu pelaksanaan'],
        ['4','Aktivitas 1–3','Eksplorasi & riset lingkungan'],
        ['5','Aktivitas 4–6','Aksi nyata & produk akhir'],
        ['6','Asesmen','Rubrik & instrumen penilaian'],
        ['7','Refleksi & Penutup','Tindak lanjut guru'],
      ].map(([n,t,s])=>`
        <div style="display:flex;gap:10px;margin-bottom:9px;align-items:flex-start">
          <div style="min-width:22px;height:22px;border-radius:50%;background:#2d6a4f;color:#fff;
            font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">${n}</div>
          <div style="font-size:11.5px;line-height:1.45"><strong>${t}</strong><span style="color:#52796f"> — ${s}</span></div>
        </div>`).join('')}
      <div style="margin-top:auto;background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;
        padding:9px 12px;font-size:11px;color:#2d6a4f">
        📌 Modul ini untuk 10 aktivitas selama 1 semester. Sesuaikan kondisi sekolah.
      </div>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">2</div>
    </div>`
  },

  // ── Halaman 3: Tentang Modul ──────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 3</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Tentang Modul Projek</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:8px">Target & Tujuan</span>
      <ul style="padding-left:14px;margin-bottom:10px">
        <li style="font-size:11px;margin-bottom:4px;color:#3a4a3e">Siswa mengenal isu lingkungan di sekitar sekolah dan rumah</li>
        <li style="font-size:11px;margin-bottom:4px;color:#3a4a3e">Siswa merancang solusi sederhana berbasis data lapangan</li>
        <li style="font-size:11px;margin-bottom:4px;color:#3a4a3e">Siswa mengembangkan sikap peduli dan tanggung jawab terhadap alam</li>
        <li style="font-size:11px;margin-bottom:4px;color:#3a4a3e">Siswa mengomunikasikan gagasan melalui presentasi & media</li>
      </ul>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:8px">Cara Penggunaan</span>
      <p style="font-size:11.5px;color:#3a4a3e;margin-bottom:10px;line-height:1.6">
        Modul ini digunakan guru sebagai panduan pelaksanaan projek kokurikuler P5. Setiap aktivitas memiliki langkah fasilitasi, pertanyaan pemantik, dan rubrik penilaian yang siap digunakan.
      </p>
      <div style="background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;padding:9px 12px;font-size:11px;color:#2d6a4f">
        💡 Guru dianjurkan membaca seluruh modul sebelum memulai agar alur projek berjalan runtut dan kohesif.
      </div>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(0,0,0,.18)">3</div>
    </div>`
  },

  // ── Halaman 4: Profil Pelajar ─────────────────────────────
  {
    bg: '#eef7f2',
    html: `
    <div style="width:100%;height:100%;background:#eef7f2;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 4</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Profil Pelajar Pancasila</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <p style="font-size:11.5px;color:#3a4a3e;margin-bottom:14px">Projek ini mengembangkan <strong>3 dimensi utama</strong>:</p>
      ${[
        ['🌱','Beriman & Bertakwa','Merawat alam sebagai bentuk syukur dan tanggung jawab kepada Tuhan'],
        ['🤝','Bergotong Royong','Bekerja sama dalam tim untuk mengidentifikasi dan menyelesaikan masalah lingkungan'],
        ['💡','Bernalar Kritis','Menganalisis data lingkungan, menyimpulkan temuan, dan mengusulkan solusi berbasis bukti'],
      ].map(([e,t,s])=>`
        <div style="display:flex;gap:10px;margin-bottom:12px;align-items:flex-start">
          <div style="font-size:20px;flex-shrink:0;line-height:1">${e}</div>
          <div><div style="font-size:12px;font-weight:700;color:#2d6a4f;margin-bottom:2px">${t}</div>
            <div style="font-size:11px;color:#3a4a3e;line-height:1.5">${s}</div></div>
        </div>`).join('')}
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
        ${['Kreatif','Mandiri','Kebhinekaan Global'].map(p=>`
        <span style="padding:4px 12px;border-radius:20px;border:1.5px solid #74c69d;font-size:10px;color:#2d6a4f;font-weight:600">${p}</span>`).join('')}
      </div>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">4</div>
    </div>`
  },

  // ── Halaman 5: Alur Projek ────────────────────────────────
  {
    bg: '#2d6a4f',
    html: `
    <div style="width:100%;height:100%;background:linear-gradient(135deg,#1b4332,#2d6a4f);
      padding:32px 28px;display:flex;flex-direction:column;font-family:'DM Sans',sans-serif;
      color:#fff;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#74c69d;font-weight:700;margin-bottom:4px">Halaman 5</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#fff;margin-bottom:3px">Alur Projek</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <p style="font-size:11.5px;color:rgba(255,255,255,.75);margin-bottom:14px">Total Waktu: <strong style="color:#fff">32 JP</strong></p>
      ${[
        ['1','Temukan','8 JP','Observasi & identifikasi masalah lingkungan di sekitar sekolah'],
        ['2','Bayangkan','6 JP','Brainstorming solusi, diskusi kelompok, studi kasus lingkungan'],
        ['3','Lakukan','10 JP','Aksi nyata: kampanye, daur ulang, atau kebun sekolah'],
        ['4','Bagikan','8 JP','Presentasi hasil & publikasi di media sosial sekolah'],
      ].map(([n,t,jp,s])=>`
        <div style="display:flex;gap:10px;margin-bottom:11px;align-items:flex-start">
          <div style="min-width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.18);
            color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">${n}</div>
          <div style="font-size:11px;line-height:1.5;color:rgba(255,255,255,.85)">
            <strong style="color:#fff">${t} (${jp})</strong> — ${s}
          </div>
        </div>`).join('')}
      <div style="background:rgba(255,255,255,.08);border-left:3px solid #d4a017;border-radius:4px;
        padding:9px 12px;font-size:11px;color:rgba(255,255,255,.8);margin-top:auto">
        Setiap tahap disertai lembar kerja siswa (LKS) yang dapat digandakan.
      </div>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(255,255,255,.2)">5</div>
    </div>`
  },

  // ── Halaman 6: Jadwal ─────────────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 6</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Jadwal Pelaksanaan</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <table style="width:100%;border-collapse:collapse;font-size:11px">
        <thead>
          <tr>
            <th style="background:#2d6a4f;color:#fff;padding:7px 8px;text-align:left;font-size:10px;border-radius:4px 0 0 0">Minggu</th>
            <th style="background:#2d6a4f;color:#fff;padding:7px 8px;text-align:left;font-size:10px">Aktivitas</th>
            <th style="background:#2d6a4f;color:#fff;padding:7px 8px;text-align:center;font-size:10px;border-radius:0 4px 0 0">JP</th>
          </tr>
        </thead>
        <tbody>
          ${[
            ['1–2','Observasi lapangan & wawancara warga','8'],
            ['3','Analisis data & diskusi kelompok','4'],
            ['4','Penyusunan rencana aksi bersama','4'],
            ['5–6','Pelaksanaan aksi nyata','8'],
            ['7','Pembuatan produk / laporan akhir','4'],
            ['8','Presentasi & refleksi bersama','4'],
          ].map(([w,a,j],i)=>`
            <tr style="background:${i%2===1?'rgba(45,106,79,.05)':'transparent'}">
              <td style="padding:5px 8px;border-bottom:1px solid rgba(45,106,79,.1);font-weight:600;color:#2d6a4f;white-space:nowrap">${w}</td>
              <td style="padding:5px 8px;border-bottom:1px solid rgba(45,106,79,.1);color:#3a4a3e">${a}</td>
              <td style="padding:5px 8px;border-bottom:1px solid rgba(45,106,79,.1);text-align:center;font-weight:700;color:#2d6a4f">${j}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <div style="background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;
        padding:9px 12px;font-size:11px;color:#2d6a4f;margin-top:10px">
        📅 Dapat dimulai September. Sesuaikan dengan kalender akademik sekolah.
      </div>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">6</div>
    </div>`
  },

  // ── Halaman 7: Aktivitas 1 & 2 ───────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 7</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Aktivitas 1 & 2</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:12px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:7px">Aktivitas 1 · 4 JP · Observasi</span>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#2d6a4f;margin-bottom:5px">Apa yang Terjadi di Sekitar Kita?</div>
      <p style="font-size:11px;color:#3a4a3e;margin-bottom:6px"><em>Pertanyaan Pemantik:</em> <strong>"Apa masalah lingkungan yang paling terasa di sekitar sekolah atau rumahmu?"</strong></p>
      <ul style="padding-left:14px;margin-bottom:10px">
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Berjalan di area sekolah/kampung, catat temuan</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Foto dokumentasi minimal 5 titik masalah</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Diskusi kelompok 4–5 orang, pilih 1 isu utama</li>
      </ul>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:7px">Aktivitas 2 · 4 JP · Riset Mendalam</span>
      <ul style="padding-left:14px">
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Wawancara warga / guru tentang isu lingkungan</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Cari data pendukung dari artikel / internet</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Sajikan temuan dalam poster atau infografis sederhana</li>
      </ul>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(0,0,0,.18)">7</div>
    </div>`
  },

  // ── Halaman 8: Aktivitas 3 ────────────────────────────────
  {
    bg: '#eef7f2',
    html: `
    <div style="width:100%;height:100%;background:#eef7f2;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 8</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Aktivitas 3</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:12px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:8px">Aktivitas 3 · 4 JP · Analisis & Solusi</span>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#2d6a4f;margin-bottom:6px">Dari Masalah ke Solusi</div>
      <p style="font-size:11.5px;color:#3a4a3e;margin-bottom:8px">Siswa menggunakan teknik <strong>5W+1H</strong> untuk menganalisis isu yang dipilih.</p>
      <div style="background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;padding:9px 12px;font-size:11px;color:#2d6a4f;margin-bottom:10px">
        <strong>Langkah fasilitasi:</strong><br>
        1. Guru memperkenalkan template analisis masalah<br>
        2. Kelompok mengisi bagan sebab–akibat<br>
        3. Brainstorming minimal 3 solusi alternatif<br>
        4. Pilih 1 solusi paling feasible
      </div>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#2d6a4f;margin-bottom:6px">Produk yang Dihasilkan</div>
      <ul style="padding-left:14px">
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Bagan analisis masalah (fishbone / mind map)</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Proposal mini rencana aksi (1 halaman)</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Pembagian peran dalam kelompok</li>
      </ul>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">8</div>
    </div>`
  },

  // ── Halaman 9: Aktivitas 4 & 5 ───────────────────────────
  {
    bg: '#1f4e35',
    html: `
    <div style="width:100%;height:100%;background:linear-gradient(135deg,#1b4332,#2d6a4f);
      padding:32px 28px;display:flex;flex-direction:column;font-family:'DM Sans',sans-serif;
      color:#fff;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#74c69d;font-weight:700;margin-bottom:4px">Halaman 9</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#fff;margin-bottom:3px">Aktivitas 4 & 5</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:12px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(255,255,255,.12);color:#fff;margin-bottom:7px">Aktivitas 4 · 4 JP · Aksi Nyata</span>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#74c69d;margin-bottom:6px">Bergerak untuk Bumi</div>
      <ul style="padding-left:14px;margin-bottom:12px">
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">🌱 Berkebun sayur di pot / lahan sekolah</li>
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">♻️ Bank sampah mini di kelas</li>
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">💧 Kampanye hemat air & energi</li>
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">🎨 Mural / poster edukasi lingkungan</li>
      </ul>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(255,255,255,.12);color:#fff;margin-bottom:7px">Aktivitas 5 · 4 JP · Dokumentasi</span>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#74c69d;margin-bottom:6px">Catat Setiap Langkah</div>
      <ul style="padding-left:14px">
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">Jurnal harian aksi (foto + catatan singkat)</li>
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">Video pendek proses kegiatan (max 3 menit)</li>
        <li style="font-size:11px;margin-bottom:4px;color:rgba(255,255,255,.85)">Data perbandingan sebelum vs sesudah aksi</li>
      </ul>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(255,255,255,.2)">9</div>
    </div>`
  },

  // ── Halaman 10: Aktivitas 6 ───────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 10</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Aktivitas 6 & Produk Akhir</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:12px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:7px">Aktivitas 6 · 4 JP · Presentasi Publik</span>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#2d6a4f;margin-bottom:6px">Berbagi dengan Dunia</div>
      <div style="background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;padding:9px 12px;font-size:11px;color:#2d6a4f;margin-bottom:12px">
        <strong>Format presentasi (pilih 1):</strong><br>
        • Pameran poster + demo langsung<br>
        • Video dokumenter yang ditayangkan<br>
        • Pidato singkat + sesi tanya jawab
      </div>
      <div style="font-family:'DM Serif Display',serif;font-size:13px;color:#2d6a4f;margin-bottom:8px">Produk Akhir</div>
      ${[['✔','Laporan projek tertulis (3–5 halaman)'],['✔','Video/poster publikasi di media sosial sekolah'],['✔','Jurnal refleksi pribadi masing-masing siswa']].map(([i,t])=>`
      <div style="display:flex;gap:9px;margin-bottom:7px;align-items:center">
        <div style="min-width:20px;height:20px;border-radius:50%;background:#2d6a4f;color:#fff;font-size:10px;
          display:flex;align-items:center;justify-content:center;flex-shrink:0">${i}</div>
        <div style="font-size:11px;color:#3a4a3e">${t}</div>
      </div>`).join('')}
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">10</div>
    </div>`
  },

  // ── Halaman 11: Asesmen ───────────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:30px 26px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:3px">Halaman 11</div>
      <div style="font-family:'DM Serif Display',serif;font-size:19px;color:#2d6a4f;margin-bottom:3px">Asesmen & Rubrik</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:12px"></div>
      <table style="width:100%;border-collapse:collapse;font-size:10px">
        <thead><tr>
          ${['Aspek','BB','MB','BSH','SB'].map(h=>`<th style="background:#2d6a4f;color:#fff;padding:5px 6px;text-align:left;font-size:9.5px">${h}</th>`).join('')}
        </tr></thead>
        <tbody>
          ${[
            ['Observasi','Tidak sistematis','Ada catatan','Sistematis','Sangat detail'],
            ['Analisis','Deskriptif','Ada sebab','Sebab-akibat','+ Solusi'],
            ['Kolaborasi','Pasif','Aktif kadang','Aktif','Memimpin'],
            ['Produk','Tidak selesai','Selesai dasar','Lengkap','Kreatif'],
            ['Presentasi','Tidak jelas','Cukup jelas','Jelas','Meyakinkan'],
          ].map(([a,...cols],i)=>`<tr style="background:${i%2===1?'rgba(45,106,79,.04)':'transparent'}">
            <td style="padding:5px 6px;border-bottom:1px solid rgba(45,106,79,.1);font-weight:700;color:#2d6a4f">${a}</td>
            ${cols.map(c=>`<td style="padding:5px 6px;border-bottom:1px solid rgba(45,106,79,.1);color:#3a4a3e">${c}</td>`).join('')}
          </tr>`).join('')}
        </tbody>
      </table>
      <p style="font-size:9px;margin-top:6px;color:#999">BB=Belum Berkembang · MB=Mulai · BSH=Sesuai Harapan · SB=Sangat Berkembang</p>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(0,0,0,.18)">11</div>
    </div>`
  },

  // ── Halaman 12: Instrumen ─────────────────────────────────
  {
    bg: '#eef7f2',
    html: `
    <div style="width:100%;height:100%;background:#eef7f2;padding:32px 28px;display:flex;flex-direction:column;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:4px">Halaman 12</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#2d6a4f;margin-bottom:3px">Instrumen Penilaian</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:7px">Formatif</span>
      <ul style="padding-left:14px;margin-bottom:12px">
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Observasi guru saat diskusi kelompok (checklist)</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Jurnal harian siswa (4×)</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Peer assessment antar anggota kelompok</li>
      </ul>
      <span style="display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;
        background:rgba(45,106,79,.1);color:#2d6a4f;margin-bottom:7px">Sumatif</span>
      <ul style="padding-left:14px;margin-bottom:12px">
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Penilaian laporan projek akhir (rubrik hal. 11)</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Penilaian presentasi publik</li>
        <li style="font-size:11px;margin-bottom:3px;color:#3a4a3e">Self-assessment refleksi akhir</li>
      </ul>
      <div style="background:rgba(45,106,79,.08);border-left:3px solid #74c69d;border-radius:4px;
        padding:9px 12px;font-size:11px;color:#2d6a4f">
        <strong>Catatan:</strong> P5 tidak dinilai dengan angka. Gunakan deskripsi capaian dimensi PPP untuk rapor siswa.
      </div>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">12</div>
    </div>`
  },

  // ── Halaman 13: Refleksi Guru ─────────────────────────────
  {
    bg: '#1f4e35',
    html: `
    <div style="width:100%;height:100%;background:linear-gradient(155deg,#1b4332,#2d6a4f);
      padding:32px 28px;display:flex;flex-direction:column;font-family:'DM Sans',sans-serif;
      color:#fff;position:relative;overflow:hidden">
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#74c69d;font-weight:700;margin-bottom:4px">Halaman 13</div>
      <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#fff;margin-bottom:3px">Refleksi Guru</div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin-bottom:14px"></div>
      <p style="font-size:11.5px;color:rgba(255,255,255,.75);margin-bottom:14px">Setelah projek selesai, lakukan refleksi atas proses fasilitasi:</p>
      ${[
        'Apa yang berjalan baik dalam projek ini?',
        'Apa hambatan terbesar yang ditemui?',
        'Bagaimana keterlibatan siswa secara keseluruhan?',
        'Apa yang akan diperbaiki di projek berikutnya?',
      ].map(q=>`
        <div style="display:flex;gap:10px;margin-bottom:11px;align-items:flex-start">
          <div style="min-width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.18);
            color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0">?</div>
          <div style="font-size:11.5px;color:rgba(255,255,255,.85);line-height:1.5">${q}</div>
        </div>`).join('')}
      <div style="background:rgba(255,255,255,.08);border-left:3px solid #d4a017;border-radius:4px;
        padding:9px 12px;font-size:11px;color:rgba(255,255,255,.8);margin-top:auto">
        Dokumentasikan refleksi ini untuk bahan pengembangan modul tahun berikutnya.
      </div>
      <div style="position:absolute;bottom:12px;left:18px;font-size:9px;color:rgba(255,255,255,.2)">13</div>
    </div>`
  },

  // ── Halaman 14: Penutup ───────────────────────────────────
  {
    bg: '#f5f0e8',
    html: `
    <div style="width:100%;height:100%;background:#f5f0e8;padding:32px 28px;display:flex;flex-direction:column;
      align-items:center;justify-content:center;text-align:center;
      font-family:'DM Sans',sans-serif;color:#1a2e22;position:relative;overflow:hidden">
      <div style="position:absolute;top:-50px;left:-50px;width:200px;height:200px;border-radius:50%;background:rgba(45,106,79,.06)"></div>
      <div style="position:absolute;bottom:-50px;right:-50px;width:200px;height:200px;border-radius:50%;background:rgba(212,160,23,.06)"></div>
      <div style="font-size:56px;margin-bottom:14px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.15))">🌍</div>
      <div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#52796f;font-weight:700;margin-bottom:6px">Penutup</div>
      <div style="font-family:'DM Serif Display',serif;font-size:26px;color:#2d6a4f;line-height:1.2;margin-bottom:12px">
        Selamat Bergerak<br>untuk Bumi!
      </div>
      <div style="width:36px;height:3px;background:#d4a017;border-radius:2px;margin:0 auto 16px"></div>
      <p style="font-size:12px;color:#3a4a3e;font-style:italic;max-width:280px;line-height:1.65;margin-bottom:18px">
        "Pendidikan bukan hanya membekali siswa dengan ilmu, tetapi menumbuhkan kepedulian yang mereka bawa sepanjang hidup."
      </p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <span style="padding:4px 14px;border-radius:20px;border:1.5px solid #74c69d;font-size:10px;color:#2d6a4f;font-weight:600">P5 · 2025</span>
        <span style="padding:4px 14px;border-radius:20px;border:1.5px solid #74c69d;font-size:10px;color:#2d6a4f;font-weight:600">Gaya Hidup Berkelanjutan</span>
      </div>
      <p style="font-size:10px;color:#aaa;margin-top:auto">Modul Ajar untuk Guru SMK · Fase E</p>
      <div style="position:absolute;bottom:12px;right:18px;font-size:9px;color:rgba(0,0,0,.18)">14</div>
    </div>`
  }
];