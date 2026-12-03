const ilanListesiEl = document.getElementById('ilanlar');
const durumEl = document.getElementById('durum');
const aramaKutusu = document.getElementById('arama-kutusu');
const turFiltresi = document.getElementById('tur-filtresi');
const pozisyonSecimi = document.getElementById('pozisyon');

let tumIlanlar = [];

function pozisyonSecenekleriniGuncelle(ilanlar) {
  if (!pozisyonSecimi) return;
  pozisyonSecimi.innerHTML = '<option value="">Seçiniz...</option>';
  ilanlar.forEach((ilan) => {
    const secenek = document.createElement('option');
    secenek.value = ilan.baslik;
    secenek.textContent = `${ilan.baslik} (${ilan.sirket})`;
    pozisyonSecimi.appendChild(secenek);
  });
}

function ilanlariCiz(liste) {
  ilanListesiEl.innerHTML = '';

  if (liste.length === 0) {
    durumEl.textContent = 'Arama kriterlerinize uygun ilan bulunamadı.';
    return;
  }

  durumEl.textContent = `Toplam ${liste.length} ilan listeleniyor.`;

  liste.forEach((ilan) => {
    const li = document.createElement('li');
    li.className = 'ilan-karti';

    li.innerHTML = `
      <span class="etiket">${ilan.tur}</span>
      <h3>${ilan.baslik}</h3>
      <p class="ilan-meta">${ilan.sirket} · ${ilan.konum}</p>
      <p>${ilan.aciklama}</p>
      <p class="ilan-meta">Son Başvuru: ${ilan.sonTarih}</p>
      <button type="button" class="basvur-sec-btn" data-baslik="${ilan.baslik}">Bu İlana Başvur</button>
    `;

    li.querySelector('.basvur-sec-btn').addEventListener('click', () => {
      if (pozisyonSecimi) {
        pozisyonSecimi.value = ilan.baslik;
      }
      document.getElementById('basvuru-bolumu').scrollIntoView({ behavior: 'smooth' });
    });

    ilanListesiEl.appendChild(li);
  });
}

function filtrele() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase('tr-TR');
  const seciliTur = turFiltresi.value;

  const filtrelenmis = tumIlanlar.filter((ilan) => {
    const turUyuyor = seciliTur === 'hepsi' || ilan.tur === seciliTur;
    const metinUyuyor =
      ilan.baslik.toLocaleLowerCase('tr-TR').includes(aranan) ||
      ilan.sirket.toLocaleLowerCase('tr-TR').includes(aranan) ||
      ilan.konum.toLocaleLowerCase('tr-TR').includes(aranan);

    return turUyuyor && metinUyuyor;
  });

  ilanlariCiz(filtrelenmis);
}

async function ilanlariYukle() {
  durumEl.textContent = 'İlanlar yükleniyor...';
  try {
    const yanit = await fetch('ilanlar.json');
    if (!yanit.ok) {
      throw new Error('Veri dosyası okunamadı: ' + yanit.status);
    }
    tumIlanlar = await yanit.json();
    pozisyonSecenekleriniGuncelle(tumIlanlar);
    ilanlariCiz(tumIlanlar);
  } catch (hata) {
    durumEl.textContent = 'İlanlar yüklenirken bir hata oluştu. Lütfen sayfayı Live Server üzerinden açtığınızdan emin olun.';
    console.error(hata);
  }
}

aramaKutusu.addEventListener('input', filtrele);
turFiltresi.addEventListener('change', filtrele);

ilanlariYukle();