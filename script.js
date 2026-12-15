// ====== UBAH BAGIAN INI SAJA ======
const NAMA = "Giselle Clarissa Angeline Wahyudi";
const PESAN =
  "mungkin kamu jarang dengernya sel, jadi biar hari ini aku yang bilang: kamu sudah melakukan yang terbaik. terima kasih untuk semua sabar yang tidak dilihat orang, untuk tangis yang kamu simpan sendiri, dan untuk tetap bangun keesokan harinya. semoga di umur yang baru ini kamu lebih sering tersenyum, lebih pelan pada dirimu sendiri, dan selalu punya tempat untuk pulang. kita bersyukur kamu lahir. Selamat ulang tahun Giselle Clarisa Angeline Wahyudi.";
const FOTO = [
  {
    src: "foto/1.jpg",
    teks: "Merry Christmas",
    kata: "may your heart be light, and your days be merry sell.",
  },
  {
    src: "foto/2.jpg",
    teks: "Lesung Pipi",
    kata: "giselll jadii orangg baikk teruss yakk.",
  },
  {
    src: "foto/3.jpg",
    teks: "Baddy Girl",
    kata: "dibalikk pribadimu yang lembut, ternyataa bisa se-keceee inii.",
  },
  {
    src: "foto/4.jpg",
    teks: "Pretty Mirror",
    kata: "cermin pun tauu kalauu kamu itu cantikk sell.",
  },
  {
    src: "foto/5.jpg",
    teks: "Puji Tuhan",
    kata: "semoga doa doa baik yang kamu terbangkan itu kembali kepada dirimu sendiri, giselle.",
  },
];
// Lagu sendiri (opsional): taruh file di lagu/lagu.mp3. Kalau tidak ada, dipakai musik kotak bawaan.
const LAGU = "lagu/lagu.mp3";
const ALASAN = [
  "Karena kamu tetap baik, bahkan di hari ketika kamu sendiri sedang lelah.",
  "Karena ketawamu bisa mengubah suasana satu ruangan.",
  "Karena kamu mau mendengarkan tanpa buru-buru menghakimi.",
  "Karena hal kecil yang kamu lakukan sering jadi hal besar buat orang lain.",
  "Karena kamu sudah bertahan sejauh ini, dan itu hebat sekali.",
  "Karena kamu selalu ceria, bisa membawa kebahagiaan kepada orang lain..",
  "Karena dunia ini sedikit lebih hangat sejak ada kamu.",
];


const $ = (s) => document.querySelector(s);
const buat = (tag, props = {}) =>
  Object.assign(document.createElement(tag), props);
const acak = (a, b) => a + Math.random() * (b - a);
const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-nama]").forEach((e) => (e.textContent = NAMA));

/* ---------- langit dan partikel ---------- */
const sky = $("#sky"),
  fx = $("#fx"),
  sc = sky.getContext("2d"),
  fc = fx.getContext("2d");
let W,
  H,
  bintang = [],
  serpih = [],
  tunjuk = { x: 0, y: 0 };
function ukur() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  for (const c of [sky, fx]) {
    c.width = W * d;
    c.height = H * d;
    c.getContext("2d").setTransform(d, 0, 0, d, 0, 0);
  }
  bintang = Array.from({ length: Math.min(140, ((W * H) / 7000) | 0) }, () => ({
    x: acak(0, W),
    y: acak(0, H),
    r: acak(0.5, 1.8),
    f: acak(0, 6),
  }));
}
function ledak(x, y, n = 60, kuat = 7) {
  for (let i = 0; i < (tenang ? 8 : n); i++) {
    const a = acak(0, Math.PI * 2),
      v = acak(1, kuat);
    serpih.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 2,
      w: acak(4, 9),
      a: acak(0, 6),
      s: acak(-0.3, 0.3),
      g: 0.13,
      hidup: 1,
      c: ["#fff", "#d9d6e8", "#b58cff", "#8e55d8"][i % 4],
    });
  }
}
const pusat = (el) => {
  const r = el.getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
};
function gambar(t) {
  sc.clearRect(0, 0, W, H);
  fc.clearRect(0, 0, W, H);
  for (const b of bintang) {
    // bintang menyingkir dari sentuhan dan bergeser saat digulir
    const y = (((b.y - scrollY * b.r * 0.15) % H) + H) % H,
      dx = b.x - tunjuk.x,
      dy = y - tunjuk.y,
      j = Math.hypot(dx, dy),
      d = j < 110 && j > 0 ? ((110 - j) / j) * 0.6 : 0;
    sc.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + b.f));
    sc.fillStyle = "#fff";
    sc.beginPath();
    sc.arc(b.x + dx * d, y + dy * d, b.r * (1 + d), 0, 7);
    sc.fill();
  }
  serpih = serpih.filter((p) => p.hidup > 0);
  for (const p of serpih) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.g;
    p.vx *= 0.98;
    p.a += p.s;
    p.hidup -= 0.012;
    fc.save();
    fc.translate(p.x, p.y);
    fc.rotate(p.a);
    fc.globalAlpha = Math.max(0, p.hidup);
    fc.fillStyle = p.c;
    fc.fillRect(
      -p.w / 2,
      -p.w / 4,
      p.w,
      (p.w / 2) * Math.abs(Math.sin(p.a * 2)) + 1,
    );
    fc.restore();
  }
  requestAnimationFrame(gambar);
}
addEventListener(
  "pointermove",
  (e) => (tunjuk = { x: e.clientX, y: e.clientY }),
);
addEventListener("pointerup", (e) => {
  if (e.pointerType !== "mouse") tunjuk = { x: -999, y: -999 };
});

/* ---------- suara ---------- */
let audio,
  bisu = false;
const hidupkan = () => {
  try {
    audio = audio || new AudioContext();
  } catch {}
};
addEventListener("pointerdown", hidupkan, true);
addEventListener("keydown", hidupkan, true);
function nada(f, kapan = 0, lama = 0.25) {
  if (bisu || !audio) return;
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime + kapan;
  o.type = "triangle";
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.15, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + lama);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + lama);
}
function lagu() {
  const n = { g: 392, a: 440, b: 494, C: 523, D: 587, E: 659, F: 698, G: 784 };
  let t = 0;
  for (const s of "g.5 g.5 a1 g1 C1 b2 g.5 g.5 a1 g1 D1 C2 g.5 g.5 G1 E1 C1 b1 a1 F.5 F.5 E1 C1 D1 C2".split(
    " ",
  )) {
    const d = parseFloat(s.slice(1)) * 0.42;
    nada(n[s[0]], t, d * 1.4);
    t += d;
  }
}
$("#mute").onclick = (e) => {
  bisu = !bisu;
  berkas.muted = bisu;
  if (induk) induk.gain.value = bisu ? 0 : 1;
  e.target.textContent = "Suara: " + (bisu ? "mati" : "nyala");
  e.target.setAttribute("aria-pressed", bisu);
};

/* ---------- tahan untuk mengisi ---------- */
function tahan(el, lama, selesai) {
  let p = 0,
    aktif = false,
    jam;
  const set = () =>
    el.style.setProperty("--p", el.id === "segel" ? p * 100 : p);
  const mulai = () => {
    aktif = true;
    if (jam) return;
    jam = setInterval(() => {
      p = Math.max(0, Math.min(1, p + (aktif ? 40 : -60) / lama));
      set();
      if (p === 1 || (!aktif && !p)) {
        clearInterval(jam);
        jam = null;
        if (p === 1) selesai();
      }
    }, 40);
  };
  const lepas = () => (aktif = false);
  el.onpointerdown = mulai;
  el.onpointerup = el.onpointerleave = el.onpointercancel = lepas;
  el.onkeydown = (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      mulai();
    }
  };
  el.onkeyup = lepas;
  el.oncontextmenu = (e) => e.preventDefault();
  return () => {
    clearInterval(jam);
    jam = null;
    p = 0;
    set();
  };
}

/* ---------- 1. kado ---------- */
let ketuk = 3;
const kado = $("#kado");
kado.onclick = () => {
  if (!ketuk) return;
  ketuk--;
  $("#sisa").textContent = ketuk;
  kado.classList.remove("goyang");
  void kado.offsetWidth;
  kado.classList.add("goyang");
  const [x, y] = pusat(kado);
  ledak(x, y, 14 * (3 - ketuk), 6);
  nada(300 + (3 - ketuk) * 180);
  if (ketuk)
    $("#kadoInfo").textContent =
      ketuk === 2 ? "Ada yang bergerak di dalam. Dua lagi." : "Sedikit lagi.";
  else {
    mainkan(true);
    kado.classList.add("buka");
    ledak(x, y - 40, 220, 14);
    nada(1046, 0.1, 0.8);
    $("#kadoJudul").textContent = `Selamat ulang tahun, ${NAMA}!`;
    $("#kadoInfo").textContent = "Gulir ke bawah, masih banyak kejutan.";
  }
};

/* ---------- 2. balon ---------- */
const KATA = [
  "Semoga",
  "selalu",
  "sehat,",
  "bahagia,",
  "rezekinya",
  "lancar,",
  "dipermudah",
  "amin.",
];
function isiBalon() {
  let sisa = KATA.length;
  $("#kalimat").textContent = "";
  document.querySelectorAll(".kataterbang").forEach((e) => e.remove());
  $("#arena").replaceChildren(
    ...KATA.map((k, i) => {
      const b = buat("button", {
        className: "balon",
        ariaLabel: "Balon " + (i + 1),
      });
      b.style.setProperty("--b", i % 3 ? "#8e55d8" : "#c9c4dc");
      b.style.animationDelay = -i * 0.4 + "s";
      b.onclick = () => {
        const [x, y] = pusat(b);
        b.classList.add("pecah");
        ledak(x, y, 40, 8);
        nada(500 + i * 90, 0, 0.15);
        const t = buat("span", {
          className: "kataterbang",
          textContent: k,
          ariaHidden: "true",
        });
        t.style.left = Math.max(100, Math.min(W - 100, x)) + "px";
        t.onanimationend = () => t.remove();
        document.body.append(t);
        $("#kalimat").textContent = k;
        if (!--sisa) {
          ledak(W / 2, H / 3, 160, 12);
          [659, 784, 1046].forEach((f, n) => nada(f, n * 0.15, 0.5));
        }
      };
      return b;
    }),
  );
}

/* ---------- 3. kue ---------- */
const cake = $("#cake"),
  tiup = $("#tiup");
let menyala,
  geser = null;
const resetTiup = tahan(tiup, 1600, () =>
  cake
    .querySelectorAll(".sumbu:not(.mati)")
    .forEach((l, i) => setTimeout(() => matikan(l), i * 110)),
);
function matikan(l) {
  if (l.classList.contains("mati")) return;
  l.classList.add("mati");
  nada(260, 0, 0.2);
  if (--menyala) return;
  const [x, y] = pusat(cake);
  ledak(x, y - 80, 150, 11);
  if (!berputar) lagu();
  tiup.hidden = true;
  $("#kueJudul").textContent = "Sekarang potong kuenya";
  $("#kueInfo").textContent = "Geser jarimu melintasi kue.";
}
function isiKue() {
  menyala = 5;
  resetTiup();
  tiup.hidden = false;
  cake.classList.remove("terbelah");
  $("#kueJudul").textContent = "Matikan lilinnya";
  $("#kueInfo").textContent =
    "Sentuh apinya satu per satu, atau tahan tombol untuk meniup.";
  const paruh = (sisi) =>
    `<div class="paruh ${sisi}"><div class="tingkat" style="width:52%"></div><div class="tingkat" style="width:74%"></div><div class="tingkat" style="width:96%"></div><div class="piring"></div></div>`;
  cake.innerHTML =
    '<span class="hati">♥</span>' +
    paruh("kiri") +
    paruh("kanan") +
    '<div class="lilin"></div>';
  for (let i = 0; i < 5; i++) {
    const l = buat("button", {
      className: "sumbu",
      innerHTML: "<i></i>",
      ariaLabel: "Matikan lilin " + (i + 1),
    });
    l.onclick = l.onpointerenter = () => matikan(l);
    cake.querySelector(".lilin").append(l);
  }
}
cake.onpointerdown = (e) => (geser = e.clientX);
cake.onpointermove = (e) => {
  if (
    menyala ||
    geser === null ||
    Math.abs(e.clientX - geser) < 80 ||
    cake.classList.contains("terbelah")
  )
    return;
  cake.classList.add("terbelah");
  const [x, y] = pusat(cake);
  ledak(x, y, 120, 10);
  nada(880, 0, 0.6);
  $("#kueJudul").textContent = "Potongan pertama untukmu";
  $("#kueInfo").textContent = "Harapanmu sudah terkirim.";
};
addEventListener("pointerup", () => (geser = null));

/* ---------- 4. tumpukan foto ---------- */
const tumpuk = $("#tumpuk");
let urut;
function susun() {
  urut.forEach((k, n) => {
    k.style.zIndex = 5 - n;
    k.style.opacity = 1;
    k.tabIndex = n ? -1 : 0;
    k.style.transform = `translateY(${n * 9}px) rotate(${n ? (n % 2 ? 1 : -1) * n * 2.4 : 0}deg) scale(${1 - n * 0.035})`;
  });
  [...$("#titik").children].forEach((t, i) =>
    t.classList.toggle("on", i === +urut[0].dataset.i),
  );
}
function lempar(k, arah) {
  k.style.transform = `translate(${arah * 120}%, -10%) rotate(${arah * 28}deg)`;
  k.style.opacity = 0;
  nada(420, 0, 0.15);
  setTimeout(() => {
    k.classList.remove("balik");
    urut.push(urut.shift());
    susun();
  }, 320);
}
function balik(k) {
  k.classList.toggle("balik");
  nada(660 + k.dataset.i * 60, 0, 0.4);
  const [x, y] = pusat(k);
  ledak(x, y, 26, 7);
}
function isiFoto() {
  urut = FOTO.map((f, i) => {
    const k = buat("div", {
      className: "kartu",
      role: "button",
      ariaLabel: "Foto " + (i + 1),
    });
    k.dataset.i = i;
    k.innerHTML =
      '<div class="dalam"><div class="muka"><div></div></div><div class="muka belakang"><div><b></b><p></p></div></div></div>';
    k.querySelector("b").textContent = f.teks;
    k.querySelector("p").textContent = f.kata;
    const img = buat("img", { alt: f.teks, src: f.src, draggable: false });
    img.onerror = () =>
      img.replaceWith(
        buat("div", {
          className: "kosong",
          textContent: i + 1,
          style: `--h:${i * 72}deg`,
        }),
      );
    k.querySelector(".muka>div").append(img);
    let awal = null,
      dx = 0;
    k.onpointerdown = (e) => {
      if (k !== urut[0]) return;
      awal = e.clientX;
      dx = 0;
      k.setPointerCapture(e.pointerId);
      k.style.transition = "none";
    };
    k.onpointermove = (e) => {
      if (awal === null) return;
      dx = e.clientX - awal;
      k.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`;
    };
    k.onpointerup = () => {
      if (awal === null) return;
      awal = null;
      k.style.transition = "";
      if (Math.abs(dx) > 80) lempar(k, Math.sign(dx));
      else {
        susun();
        if (Math.abs(dx) < 8) balik(k);
      }
    };
    k.onpointercancel = () => {
      awal = null;
      k.style.transition = "";
      susun();
    };
    k.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        balik(k);
      }
      if (e.key === "ArrowRight") lempar(k, 1);
      if (e.key === "ArrowLeft") lempar(k, -1);
    };
    return k;
  });
  tumpuk.replaceChildren(...urut);
  $("#titik").replaceChildren(...FOTO.map(() => buat("i")));
  susun();
}

/* ---------- 5. surat bersegel ---------- */
const amplop = $("#amplop");
let tunda = [];
const resetSegel = tahan($("#segel"), 1300, () => {
  amplop.classList.add("buka");
  const [x, y] = pusat($("#segel"));
  ledak(x, y, 130, 10);
  [523, 659, 784].forEach((f, n) => nada(f, n * 0.12, 0.6));
  tunda = [
    setTimeout(() => amplop.classList.add("pergi"), 700),
    setTimeout(() => {
      amplop.hidden = true;
      $("#suratInfo").hidden = true;
      $("#surat").hidden = false;
      $("#suratJudul").textContent = "Untukmu, dari hati";
    }, 1300),
  ];
});
function isiSurat() {
  tunda.forEach(clearTimeout);
  resetSegel();
  amplop.className = "amplop";
  amplop.hidden = false;
  $("#suratInfo").hidden = false;
  $("#surat").hidden = true;
  $("#suratJudul").textContent = "Ada surat bersegel";
  $("#isi").textContent = PESAN;
}

/* ---------- 6. langit: kembang api dan gambar bintang ---------- */
const akhir = $("#s-akhir");
let nyala = 0,
  turun = null;
akhir.onpointerdown = (e) => (turun = [e.clientX, e.clientY]);
akhir.onpointermove = (e) => {
  if (e.pointerType === "mouse" && !e.buttons) return;
  serpih.push({
    x: e.clientX + acak(-6, 6),
    y: e.clientY + acak(-6, 6),
    vx: acak(-0.4, 0.4),
    vy: acak(-0.4, 0.4),
    w: acak(4, 10),
    a: acak(0, 6),
    s: 0.1,
    g: 0.01,
    hidup: 1,
    c: acak(0, 1) > 0.5 ? "#fff" : "#b58cff",
  });
};
akhir.onpointerup = (e) => {
  if (
    !turun ||
    e.target.closest("button") ||
    Math.hypot(e.clientX - turun[0], e.clientY - turun[1]) > 10
  )
    return;
  const x = e.clientX,
    y = e.clientY;
  nada(300, 0, 0.3);
  ledak(x, y, 90, 10);
  setTimeout(() => ledak(x + acak(-60, 60), y + acak(-60, 60), 60, 6), 220);
  nada(acak(700, 1300), 0.2, 0.4);
  $("#jumlah").textContent = `${++nyala} kembang api dinyalakan`;
};

/* ---------- piringan hitam ---------- */
const piringan = $("#piringan"),
  berkas = new Audio(LAGU);
berkas.loop = true;
let punyaLagu = false,
  berputar = false,
  induk = null,
  ulangLagu = null,
  sudut = 0,
  pegang = null,
  geserPutar = 0;
berkas.oncanplay = () => (punyaLagu = true);
function kotakMusik() {
  const n = { g: 392, a: 440, b: 494, C: 523, D: 587, E: 659, F: 698, G: 784 };
  let t = audio.currentTime + 0.1;
  const petik = (f, kapan, lama, keras) => {
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0, kapan);
    g.gain.linearRampToValueAtTime(keras, kapan + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, kapan + lama);
    o.connect(g).connect(induk);
    o.start(kapan);
    o.stop(kapan + lama);
  };
  for (const s of "g.5 g.5 a1 g1 C1 b2 g.5 g.5 a1 g1 D1 C2 g.5 g.5 G1 E1 C1 b1 a1 F.5 F.5 E1 C1 D1 C2".split(
    " ",
  )) {
    const d = parseFloat(s.slice(1)) * 0.65,
      f = n[s[0]];
    petik(f, t, 1.8, 0.16);
    petik(f * 2, t, 1, 0.04);
    if (d >= 0.6) petik(f / 2, t, 2.2, 0.07);
    t += d;
  }
  ulangLagu = setTimeout(kotakMusik, (t - audio.currentTime + 1) * 1000);
}
function mainkan(ya) {
  if (ya === berputar) return;
  berputar = ya;
  hidupkan();
  $("#pemutar").classList.toggle("main", ya);
  piringan.ariaLabel = ya ? "Jeda lagu" : "Putar lagu";
  if (punyaLagu)
    return ya ? void berkas.play().catch(() => {}) : berkas.pause();
  clearTimeout(ulangLagu);
  induk?.disconnect();
  induk = null;
  if (ya && audio) {
    audio.resume();
    induk = audio.createGain();
    induk.gain.value = bisu ? 0 : 1;
    induk.connect(audio.destination);
    kotakMusik();
  }
}
const arah = (e) => {
  const [x, y] = pusat(piringan);
  return (Math.atan2(e.clientY - y, e.clientX - x) * 180) / Math.PI;
};
piringan.onpointerdown = (e) => {
  pegang = arah(e);
  geserPutar = 0;
  piringan.setPointerCapture(e.pointerId);
};
piringan.onpointermove = (e) => {
  if (pegang === null) return;
  const a = arah(e),
    d = ((a - pegang + 540) % 360) - 180;
  pegang = a;
  sudut += d;
  geserPutar += Math.abs(d);
  if (geserPutar % 30 < Math.abs(d)) {
    nada(200 + Math.abs(d) * 30, 0, 0.08);
  }
};
piringan.onpointerup = () => {
  pegang = null;
};
piringan.onpointercancel = () => {
  pegang = null;
};
piringan.onclick = () => {
  if (geserPutar < 10) mainkan(!berputar);
  geserPutar = 0;
};
let detak = 0;
(function putarPiringan(t) {
  if (berputar && pegang === null && !tenang) sudut += 1.4;
  piringan.style.transform = `rotate(${sudut}deg)`;
  if (berputar && t - detak > 420) {
    detak = t;
    const r = $("#pemutar").getBoundingClientRect();
    if (r.bottom > 0 && r.top < H)
      melayang(
        acak(r.left, r.right - 10),
        r.top,
        ["♪", "♫", "♥"][(Math.random() * 3) | 0],
      );
  }
  requestAnimationFrame(putarPiringan);
})(0);
const foto1 = new Image();
foto1.onload = () => $("#tengah").replaceChildren(foto1);
foto1.alt = "";
foto1.src = FOTO[0].src;

/* ---------- keramaian: lampu hias dan hati ---------- */
function melayang(x, y, isi = "♥") {
  if (tenang) return;
  const h = buat("span", { className: "hatikecil", textContent: isi });
  h.style.cssText = `left:${x}px;top:${y}px;--dx:${acak(-50, 50)}px;font-size:${acak(16, 30)}px;color:${["#fff", "#d9d6e8", "#b58cff"][(Math.random() * 3) | 0]}`;
  h.onanimationend = () => h.remove();
  document.body.append(h);
}
addEventListener("click", (e) => {
  if (!e.target.closest("button,input,.kartu,#s-akhir"))
    for (let i = 0; i < 6; i++) melayang(e.clientX + acak(-20, 20), e.clientY);
});
setInterval(() => melayang(acak(10, W - 30), H - 20), 900);
document.querySelectorAll("section").forEach((s) => {
  const l = buat("div", { className: "lampu" });
  for (let i = 0; i < 11; i++) {
    const b = buat("button", { tabIndex: -1, ariaHidden: "true" });
    b.style.cssText = `top:${Math.sin((i / 10) * Math.PI) * 26}px;animation-delay:-${i * 0.23}s;--c:${["#fff", "#b58cff", "#d9d6e8"][i % 3]}`;
    b.onclick = () => {
      b.classList.toggle("mati");
      nada(520 + i * 60, 0, 0.3);
      ledak(...pusat(b), 12, 4);
    };
    l.append(b);
  }
  s.prepend(l);
});

/* ---------- toples alasan ---------- */
let ambil = 0;
function isiAlasan() {
  $("#isiToples").replaceChildren(
    ...ALASAN.map((_, i) =>
      buat("i", { style: `rotate:${((i * 47) % 70) - 35}deg;--h:${i % 3}` }),
    ),
  );
}
$("#toples").onclick = () => {
  const gulungan = $("#isiToples").children,
    t = $("#toples");
  t.classList.remove("kocok");
  void t.offsetWidth;
  t.classList.add("kocok");
  const i = ambil % ALASAN.length;
  ambil++;
  gulungan[ALASAN.length - 1 - i].classList.add("diambil");
  const c = $("#catatan");
  c.hidden = false;
  c.textContent = ALASAN[i];
  c.classList.remove("buka");
  void c.offsetWidth;
  c.classList.add("buka");
  $("#toplesInfo").textContent =
    ambil < ALASAN.length
      ? `${ambil} dari ${ALASAN.length} alasan.`
      : "Itu baru sebagian. Alasannya masih banyak.";
  nada(520 + i * 70, 0, 0.5);
  ledak(...pusat(t), 30, 7);
};

/* ---------- pelukan ---------- */
tahan($("#peluk"), 3000, () => {
  $("#s-peluk").classList.add("hangat");
  $("#pelukJudul").textContent = "Kamu tidak sendirian";
  $("#pelukInfo").textContent =
    "Apa pun yang kamu lalui tahun ini, kamu sudah sampai di sini. jangan menyerah ya!.";
  const [x, y] = pusat($("#peluk"));
  for (let i = 0; i < 40; i++)
    setTimeout(() => melayang(x + acak(-120, 120), y + acak(-40, 60)), i * 50);
  [392, 494, 587, 784].forEach((f, n) => nada(f, n * 0.18, 1.4));
});

/* ---------- lentera harapan ---------- */
$("#formHarap").onsubmit = (e) => {
  e.preventDefault();
  if (!$("#harap").value.trim()) {
    $("#harapInfo").textContent = "Tulis dulu harapanmu, satu kalimat saja.";
    return;
  }
  const asal = $("#lentera"),
    r = asal.getBoundingClientRect(),
    terbang = buat("div", { className: "lentera lepas" });
  terbang.style.left = r.left + "px";
  terbang.style.top = r.top + "px";
  terbang.onanimationend = () => terbang.remove();
  document.body.append(terbang);
  $("#harap").value = "";
  $("#harapInfo").textContent =
    "Harapanmu sedang naik ke langit. Semoga dikabulkan.";
  [523, 659, 784, 1046].forEach((f, n) => nada(f, n * 0.25, 1.2));
  ledak(...pusat(asal), 60, 6);
};

function mulai() {
  isiAlasan();
  ketuk = 3;
  nyala = 0;
  kado.className = "kado";
  $("#sisa").textContent = 3;
  $("#kadoJudul").textContent = "Ketuk kadonya";
  $("#kadoInfo").textContent = "Tiga ketukan lagi.";
  $("#jumlah").textContent = "0 kembang api dinyalakan";
  isiBalon();
  isiKue();
  isiFoto();
  isiSurat();
}
addEventListener("resize", ukur);
ukur();
mulai();
requestAnimationFrame(gambar);
