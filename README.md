# Staj ve İş İlanı Panosu

- **Geliştirici:** Begüm Kaşnak
- **Canlı Site (GitHub Pages):** https://begumksnk1.github.io/webtek-ilan-panosu/

## Proje Adımları

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages üzerinden `main` dalı yayına alındı.
- **Adım 1 (Anlamsal İskelet):** `index.html` dosyasında `header`, `nav`, `main`, `section` ve `footer` etiketleriyle erişilebilir sayfa yapısı kuruldu.
- **Adım 2 (Başvuru Formu):** `index.html` içinde HTML5 doğrulama öznitelikleri (`required`, `pattern`, `type="url"`) ile form alanları oluşturuldu ve `form.js` ile sayfa yenilenmeden bildirim verilmesi sağlandı.
- **Adım 3 (Tema):** `stil.css` dosyasında `--ton: 56` özel değişkeni tanımlanarak sayfanın renk paleti HSL üzerinden oluşturuldu.
- **Adım 4 (Duyarlı İlan Izgarası):** CSS Grid (`repeat(auto-fit, minmax(300px, 1fr))`) kullanılarak mobil ekranlarda tek sütun, geniş ekranlarda çok sütunlu kart düzeni sağlandı.
- **Adım 5 (İlanları Veriden Üretmek):** `ilanlar.json` dosyasına iki yeni ilan eklendi ve `fetch()` ile veriler okunarak dinamik kartlar üretildi.
- **Adım 6 (Süzgeç ve Arama):** Alan seçim kutusu (`#alan`) ve arama girişi (`#arama`) eklenerek ilanların hem alana hem anahtar kelimeye göre anlık filtrelenmesi sağlandı.
- **Adım 7 (Başvuracaklarım):** İlanların `localStorage` üzerinde `basvuracaklarim` anahtarıyla saklanması, kart düğmeleriyle eklenip çıkarılması ve `#liste-sayisi` sayacının güncellenmesi eklendi.
- **Adım 8 (ES Modülleri):** Veri çekme işlevi `veri.js` modülüne taşındı ve `app.js` içinden `import` edilerek `type="module"` ile bağlandı.

## Yapay Zekâ Kullanımı

Geliştirme sürecinde kod yapısının kontrolü, hata ayıklama ve modül yapısının düzenlenmesi aşamalarında yapay zekâ desteğinden yararlanılmıştır; tüm adımlar Live Server ve tarayıcı DevTools üzerinde tek tek test edilerek doğrulanmıştır.