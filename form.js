const form = document.getElementById('basvuru-formu');
const sonuc = document.getElementById('form-sonuc');

function hataGoster(id, mesaj) {
  const hataAlani = document.getElementById('hata-' + id);
  const inputAlani = document.getElementById(id);
  if (hataAlani) hataAlani.textContent = mesaj;
  if (inputAlani) {
    if (mesaj) {
      inputAlani.setAttribute('aria-invalid', 'true');
    } else {
      inputAlani.removeAttribute('aria-invalid');
    }
  }
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  sonuc.textContent = '';
  let gecerli = true;

  const adSoyad = document.getElementById('ad-soyad').value.trim();
  const eposta = document.getElementById('eposta').value.trim();
  const telefon = document.getElementById('telefon').value.trim();
  const pozisyon = document.getElementById('pozisyon').value;
  const onYazi = document.getElementById('on-yazi').value.trim();
  const kvkk = document.getElementById('kvkk').checked;

  // 1. Ad Soyad kontrolü
  if (adSoyad.length < 3) {
    hataGoster('ad-soyad', 'Ad soyad en az 3 karakter olmalıdır.');
    gecerli = false;
  } else {
    hataGoster('ad-soyad', '');
  }

  // 2. E-posta kontrolü
  const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!epostaDeseni.test(eposta)) {
    hataGoster('eposta', 'Geçerli bir e-posta adresi giriniz.');
    gecerli = false;
  } else {
    hataGoster('eposta', '');
  }

  // 3. Telefon kontrolü (Türkiye cep telefonu formatı)
  const temizTel = telefon.replace(/\s+/g, '');
  if (!/^05\d{9}$/.test(temizTel)) {
    hataGoster('telefon', 'Telefon 05 ile başlamalı ve 11 haneli olmalıdır (Örn: 0555 123 45 67).');
    gecerli = false;
  } else {
    hataGoster('telefon', '');
  }

  // 4. Pozisyon seçimi
  if (!pozisyon) {
    hataGoster('pozisyon', 'Lütfen bir pozisyon seçiniz.');
    gecerli = false;
  } else {
    hataGoster('pozisyon', '');
  }

  // 5. Ön yazı kontrolü
  if (onYazi.length < 20) {
    hataGoster('on-yazi', 'Ön yazı en az 20 karakter olmalıdır.');
    gecerli = false;
  } else {
    hataGoster('on-yazi', '');
  }

  // 6. KVKK onayı
  if (!kvkk) {
    hataGoster('kvkk', 'Devam etmek için KVKK onayını işaretlemelisiniz.');
    gecerli = false;
  } else {
    hataGoster('kvkk', '');
  }

  if (gecerli) {
    sonuc.textContent = `Teşekkürler ${adSoyad}, "${pozisyon}" pozisyonu için başvurunuz alındı!`;
    form.reset();
  }
});