/* ============ EDIT DI SINI ============ */
const NOMOR_WA = "6287823871405";   // format 62, tanpa 0 / + / spasi
const NAMA_TOKO = "Kedai Luviee";
const TIDAK_TERSEDIA = [
  "Netflix | Private 7 day"
];

/*
  Cara menambah / mengubah:
  - Satu aplikasi = satu baris app(...). Urutannya: id, nama, ikon, deskripsi, varian, badge(opsional)
  - varian = daftar paket: v("nama paket", "Rp harga", "catatan")
    Harga dikosongkan ("") -> tampil "Tanya admin" dan tombol berubah jadi "Tanya harga".
  - Mau tambah paket? Tambahkan v(...) lagi di dalam [ ].
*/
const v   = (nama, harga = "", catatan = "") => ({ nama, harga, catatan });
const app = (id, nama, ikon, desc, varian, badge = "") => ({ id, nama, ikon, desc, varian, badge });

const KATEGORI = [
  {
    id:"streaming", nama:"Streaming Apps", ikon:"🍿",
    desc:"Nonton film, drama, dan serial tanpa batas.",
    produk:[
      app("netflix","Netflix","🎬","Film dan serial favorit dalam kualitas terbaik.",[ 
        v("Netflix | 1 user 3 day","Rp 9.000"),
        v("Netflix | 1 user 7 day","Rp 13.000"),
        v("Netflix | 2 user 3 day","Rp 8.000"),
        v("Netflix | 2 user 7 day","Rp 11.000"),
        v("Netflix | 1 user 1 month","Rp 29.000"),
        v("Netflix | 1 user 2 month","Rp 20.000"),
        v("Netflix | Private 7 day","Not Available"),
        v("Netflix | Private 1 month","","PO.Only") ],"Terlaris"),
      app("disney","Disney+","✨","Film, serial, dan tayangan keluarga pilihan.",[ 
        v("Disney+ Premium | 6 user 7 day","Rp 15.000"),
        v("Disney+ Premium | 6 user 1 month","Rp 15.000") ]),
      app("vidio","Vidio","⚽","Liga, film, dan serial lokal.",[ 
        v("Vidio Platinum | 2 user 1 month","Rp 23.000"),
        v("Vidio Platinum | Private 1 month","Rp 40.000"),
        v("Vidio Mobile | 2 user 1 month","Rp 16.000"),
        v("Vidio Mobile | Private 1 month","Rp 25.500") ]),
      app("viu","Viu","💗","Drama dan variety show Asia.",[ 
        v("Viu | Private 1 month","Rp 4.000","Anti Limit"),
        v("Viu | Private 2 month","Rp 5.000","Anti Limit"),
        v("Viu | Private 3 month","Rp 6.000","Anti Limit"),
        v("Viu | Private 4 month","Rp 7.000","Anti Limit"),
        v("Viu | Private 5 month","Rp 8.000","Anti Limit"),
        v("Viu | Private 6 month","Rp 9.000","Anti Limit"),
        v("Viu | Private 1 year","Rp 10.000","Anti Limit") ]),
      app("loklok","LokLok","🍿","Film dan drama dalam satu aplikasi.",[ 
        v("LokLok Basic | 1 month","Rp 17.000"),
        v("LokLok Standard | 5 user 1 month","Rp 20.000"),
        v("LokLok Basic | Private 1 month","Rp 49.000"),
        v("LokLok Standard | Private 1 month","Rp 75.000") ]),
      app("iqiyi","iQIYI","🌸","Drama Asia terbaru.",[ 
        v("iQIYI Standard | 1 month","Rp 8.000"),
        v("iQIYI Premium | 1 month","Rp 15.000"),
        v("iQIYI Premium | 1 year","Rp 18.000"),
        v("iQIYI Standard | 1 month","Rp 19.000","Anti Limit"),
        v("iQIYI Standard | Private 1 month","Rp 28.000"),
        v("iQIYI Premium | Private 1 month","Rp 35.000") ]),
      app("wetv","WeTV","📺","Drama Asia terbaru tanpa iklan.",[ 
        v("WeTV | 6 user 1 month","Rp 7.500"),
        v("WeTV | 6 user 3 month","Rp 18.000"),
        v("WeTV | Private 1 month","Rp 31.000") ]),
      app("youku","Youku","🎞️","Drama dan tayangan Asia.",[ 
        v("Youku | Sharing 1 month","Rp 8.000"),
        v("Youku | Sharing 3 month","Rp 18.000"),
        v("Youku | Sharing 1 year","Rp 19.500"),
        v("Youku | Private 1 month","Rp 28.000") ]),
      app("bstation","Bstation","📱","Anime dan konten hiburan favorit.",[ 
        v("Bstation | Sharing 1 month","Rp 8.000"),
        v("Bstation | Sharing 3 month","Rp 18.000"),
        v("Bstation | Sharing 1 year","Rp 7.500"),
        v("Bstation | Private 1 month","Rp 33.000") ]),
      app("prime","Prime Video","🎥","Film dan serial original maupun pilihan.",[ 
        v("Prime Video | Sharing 1 month","Rp 8.000"),
        v("Prime Video | Private 1 month","Rp 15.000") ]),
      app("visionplus","Vision+","📡","Tayangan TV, film, dan serial.",[ 
        v("Vision+ Sport | Sharing 1 month","Rp 17.000"),
        v("Vision+ Sport | Private 1 month","Rp 26.000") ]),
      app("youtube","YouTube","▶️","Tanpa iklan dan bisa diputar di latar belakang.",[ 
        v("YouTube Premium | 1 month","Rp 5.000","Family Plan"),
        v("YouTube Premium | 2 month","Rp 8.000","Family Plan"),
        v("YouTube Premium | 1 month","Rp 10.000","Individual Plan (acc seller)"),
        v("YouTube Premium | 1 month","Rp 8.000","Individual Plan (acc buyer)"),
        v("YouTube Premium | 3 month","Rp 30.000","Individual Plan") ]),
      app("zoom","Zoom","💻","Meeting dan kelas online.",[ 
        v("Zoom Pro | 7 day 100p","Rp 7.000"),
        v("Zoom Pro | 14 day 100p","Rp 9.000") ])
    ]
  },
  {
    id:"editing", nama:"Editing Apps", ikon:"🎨",
    desc:"Edit foto dan video jadi lebih rapi dan estetik.",
    produk:[
      app("canva","Canva","🎨","Template, brand kit, dan background remover.",[ 
        v("Canva Member | 1 month","Rp 4.000"),
        v("Canva Member | 2 month","Rp 6.000"),
        v("Canva Member | 3 month","Rp 8.000"),
        v("Canva Member | 4 month","Rp 10.000"),
        v("Canva Member | 5 month","Rp 12.000"),
        v("Canva Member Education | 1 year","Rp 15.000","Lifetime") ]),
      app("capcut","CapCut","✂️","Template dan efek premium tanpa watermark.",[ 
        v("CapCut Pro | Sharing 1 month","Rp 15.000"),
        v("CapCut Pro | Private 1 month","Rp 28.000"),
        v("CapCut Pro | Sharing 7 day","Rp 10.000"),
        v("CapCut Pro | Private 7 day","Rp 8.000") ],"Populer"),
      app("alight","Alight Motion","🎞️","Edit video dan animasi lebih lengkap.",[ 
        v("Alight Motion | Sharing 1 year","Rp 5.000") ]),
      app("picsart","Picsart","🖼️","Edit foto dengan fitur premium.",[ 
        v("Picsart | Sharing 1 month","Rp 4.000"),
        v("Picsart | Private 1 month","Rp 9.000") ]),
      app("remini","Remini","✨","Perjelas dan rapikan foto.",[ 
        v("Remini | Sharing Web 1 month","Rp 8.000","Android Only") ]),
      app("meitu","Meitu","💄","Edit foto dengan fitur premium.",[ 
        v("Meitu | Sharing 7 day","Rp 5.000"),
        v("Meitu | Sharing 1 month","Rp 18.000","Renew Tiap Minggu"),
        v("Meitu | Private 1 month","Rp 35.000","Renew Tiap Minggu") ]),
      app("wink","Wink","🪄","Edit dan rapikan video.",[ 
        v("Wink | Private 7 day","Rp 5.500","All Device") ])
    ]
  },
  {
    id:"listening", nama:"Listening Apps", ikon:"🎧",
    desc:"Dengarkan musik favoritmu tanpa gangguan iklan.",
    produk:[
      app("applemusic","Apple Music","🍎","Streaming musik dengan katalog lengkap.",[ 
        v("Apple Music | 1 month","Rp 8.500"),
        v("Apple Music | 2 month","Rp 15.000") ]),
      app("spotify","Spotify","🎧","Musik tanpa iklan dan bisa offline.",[ 
        v("Spotify FamilyPlan | 1 month","Rp 18.500","Full Guarantee"),
        v("Spotify FamilyPlan | 2 month","Rp 32.000","Full Guarantee"),
        v("Spotify IndividualPlan | 1 month","Rp 20.000","Full Guarantee"),
        v("Spotify IndividualPlan | 3 month","Rp 34.500","Full Guarantee") ]),
      app("ytmusic","YouTube Music","🎵","Musik dan video klip tanpa iklan.",[ 
        v("YouTube Music | 1 month","Rp 5.000") ])
    ]
  }
];
/* ======================================= */

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa  = pesan => `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;



document.getElementById("chipList").innerHTML = KATEGORI.map(k =>
  `<a class="chip" href="#${k.id}">${k.ikon} ${esc(k.nama)}</a>`
).join("");

/* Section kategori + section tiap aplikasi */
let urutan = 0;
document.getElementById("produk").innerHTML = KATEGORI.map(k => `
  <div class="category" id="${k.id}">
    <div class="wrap">
      <div class="emoji" aria-hidden="true">${k.ikon}</div>
      <h2>${esc(k.nama)}</h2>
      <p class="sub">${esc(k.desc)}</p>
    </div>
  </div>
  ${k.produk.map(p => {
    const alt = (urutan++ % 2 === 1) ? " alt" : "";
    return `
  <section class="product${alt}" id="${p.id}">
    <div class="wrap">
      <div class="product-head">
        <div class="icon" aria-hidden="true">${p.ikon}</div>
        <div>
          <h3>${esc(p.nama)}${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}</h3>
          <p>${esc(p.desc)}</p>
        </div>
      </div>
      <div class="variants">
         ${p.varian.map(x => {
          const ada = !!x.harga;
          const nonaktif = TIDAK_TERSEDIA.includes(x.nama);
          const pesan = ada
            ? `Halo ${NAMA_TOKO}, saya mau pesan ${p.nama} – ${x.nama} (${x.harga}). Apakah masih tersedia?`
            : `Halo ${NAMA_TOKO}, saya mau tanya harga ${p.nama} – ${x.nama}. Apakah masih tersedia?`;

          const labelTombol = ada ? "Pesan via WhatsApp" : "Tanya Admin";
          const tombol = nonaktif
            ? `<span class="btn nonaktif">${labelTombol}</span>`
            : `<a class="btn" target="_blank" rel="noopener" href="${wa(pesan)}">${labelTombol}</a>`;

          return `
          <article class="variant">
            <h4>${esc(x.nama)}</h4>
            <p class="note">${esc(x.catatan || "")}</p>
            <div class="price${ada ? "" : " ask"}">${ada ? esc(x.harga) : ""}</div>
            ${tombol}
          </article>`;
        }).join("")}
      </div>
      ${p.syarat ? `<p class="terms">${esc(p.syarat)}</p>` : ""}
    </div>
  </section>`;
  }).join("")}
`).join("");

const umum = wa(`Halo ${NAMA_TOKO}, saya mau tanya soal aplikasi premium.`);
document.getElementById("floatWA").href = umum;
document.getElementById("year").textContent = new Date().getFullYear();

/* Pencarian aplikasi */
const formCari = document.getElementById("formCari");
const cari = document.getElementById("cari");
const kosong = document.getElementById("kosong");

function saring() {
  const kata = cari.value.trim().toLowerCase();
  let total = 0, urut = 0;

  document.querySelectorAll("#produk .category").forEach(kategori => {
    let cocokDiKategori = 0;
    let el = kategori.nextElementSibling;

    while (el && !el.classList.contains("category")) {
      const nama = el.querySelector("h3").textContent.toLowerCase();
      const cocok = nama.includes(kata);
      el.hidden = !cocok;
      if (cocok) {
        cocokDiKategori++;
        el.classList.toggle("alt", urut++ % 2 === 1);
      }
      el = el.nextElementSibling;
    }

    kategori.hidden = cocokDiKategori === 0;
    total += cocokDiKategori;
  });

  kosong.hidden = total > 0;
  return total;
}

if (formCari && cari && kosong) {
  // Klik tombol "Cari" (atau Enter) -> saring lalu lompat ke hasil pertama
  formCari.addEventListener("submit", e => {
    e.preventDefault();
    if (saring() > 0) {
      document.querySelector("#produk .product:not([hidden])")
        .scrollIntoView({ behavior: "smooth" });
    }
  });

  // Kalau kotak dikosongkan (mis. klik tanda X), tampilkan semua aplikasi lagi
  cari.addEventListener("input", () => {
    if (cari.value.trim() === "") saring();
  });
} else {
  console.error("Form pencarian tidak ditemukan: cek id='formCari', 'cari', dan 'kosong' di HTML.");
}

/* Efek per huruf pada judul Hero */
const heroJudul = document.querySelector(".hero h1");
if (heroJudul) {
  heroJudul.innerHTML = heroJudul.textContent
    .split("")
    .map(huruf => huruf === " " ? " " : `<span class="huruf">${huruf}</span>`)
    .join("");
}
