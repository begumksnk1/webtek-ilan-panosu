// app.js: ilanlar.json dosyasını okur, süzer, Başvuracaklarım listesini yönetir.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let seciliListe = listeyiOku();

function listeyiOku() {
  try {
    const ham = localStorage.getItem(DEPO_ANAHTARI);
    const dizi = ham ? JSON.parse(ham) : [];
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(seciliListe));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  const sayacEl = $("#liste-sayisi");
  if (sayacEl) {
    sayacEl.textContent = `Başvuracaklarım: ${seciliListe.length}`;
  }
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.className = "kart-meta";
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.className = "kart-etiket";
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listedeMi = seciliListe.includes(Number(ilan.id));
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
  if (listedeMi) dugme.classList.add("ekli");

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suzVeCiz() {
  const seciliAlan = $("#alan") ? $("#alan").value : "";
  const aranan = $("#arama") ? $("#arama").value.trim().toLocaleLowerCase("tr-TR") : "";

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUygun = !seciliAlan || ilan.alan === seciliAlan;
    const metinUygun =
      !aranan ||
      ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr-TR").includes(aranan);
    return alanUygun && metinUygun;
  });

  ciz(suzulmus);
}

// Olay delegasyonu: kartlardaki .basvur düğmelerine tıklama
$("#ilanlar").addEventListener("click", (e) => {
  const dugme = e.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);
  if (seciliListe.includes(id)) {
    seciliListe = seciliListe.filter((kayitliId) => kayitliId !== id);
  } else {
    seciliListe.push(id);
  }

  listeyiKaydet();
  suzVeCiz();
});

if ($("#alan")) $("#alan").addEventListener("change", suzVeCiz);
if ($("#arama")) $("#arama").addEventListener("input", suzVeCiz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();