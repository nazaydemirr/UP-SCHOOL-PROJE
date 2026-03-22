# 🧠 MoodBooster: Ruh Haline Göre Öneri Uygulaması
## Ürün Gereksinim Dökümanı (PRD)

Hazırlayan: Nazlıcan Aydemir
Versiyon: 1.0.0
Durum: Taslak (Draft)

---

## 1. Ürün Özeti
**MoodBooster**, kullanıcının anlık duygusal durumuna göre (Mutlu, Üzgün, Stresli) ona özel aktivite, müzik veya motivasyon sözü sunan minimal bir web uygulamasıdır. Kullanıcı karmaşasından uzak, tek tıkla mod yükseltmeyi hedefler.

## 2. Hedefler & Vizyon
* Kullanıcıya o anki ruh haline uygun hızlı bir "çıkış yolu" sunmak.
* Basit, hızlı ve kullanıcı dostu bir arayüz ile pozitif etki yaratmak.
* Yazılım dünyasına giriş için modüler ve geliştirilebilir bir proje iskeleti oluşturmak.

## 3. Kullanıcı Hikayeleri (User Stories)
* **Kullanıcı olarak;** duygumu hızlıca seçebileceğim ikonik butonlar görmek istiyorum.
* **Kullanıcı olarak;** seçimimden sonra karmaşık sayfalar yerine net bir öneri kartı almak istiyorum.
* **Kullanıcı olarak;** önerilen aktiviteyi beğenmezsem sayfayı yenilemeden "Yeni Öneri Getir" butonuna basabilmek istiyorum.

## 4. Fonksiyonel Gereksinimler

### 4.1. Ruh Hali Seçim Paneli
- Ana ekranda üç farklı kategori bulunmalıdır:
  - **Mutlu 😄**
  - **Üzgün 😔**
  - **Stresli 😵**
- Her seçim, uygulamanın arka plan rengini veya temasını değiştirmelidir.

### 4.2. Öneri Algoritması
- Her ruh hali için en az 5-10 arası farklı öneri veri setinde bulunmalıdır.
- Butona basıldığında sistem bu listeden rastgele (random) birini seçmelidir.

### 4.3. İçerik Yapısı
Her öneri şu üç bileşenden oluşmalıdır:
1.  **Motivasyon Sözü:** Kısa ve öz bir metin.
2.  **Aktivite Görevi:** Uygulanabilir bir eylem (Örn: "Yürüyüş yap").
3.  **Ekstra Dokunuş:** Bir YouTube müzik linki veya nefes egzersizi görseli.

## 5. Teknik Gereksinimler & Teknoloji Yığını (Tech Stack)

| Bileşen | Teknoloji | Neden? |
| :--- | :--- | :--- |
| **İskelet** | HTML5 | Sayfa yapısını oluşturmak için. |
| **Tasarım** | CSS3 | Modern ve göze hoş gelen bir görünüm için. |
| **Mantık** | JavaScript | Tıklama olayları ve rastgele seçimler için. |
| **Barındırma** | Vercel veya Netlify | Ücretsiz ve hızlı canlıya alma (deploy) için. |

## 6. Kullanıcı Arayüzü (UI) Taslak Planı
* **Üst Bölüm:** Karşılama mesajı ("Hoş geldin Nazlıcım, bugün nasıl hissediyorsun?").
* **Orta Bölüm:** Büyük, tıklanabilir mod butonları.
* **Alt Bölüm:** Görünmez olan ancak seçimden sonra animasyonla beliren "Öneri Kartı".

## 7. Gelecek Planları (Roadmap)
- [ ] Kullanıcının kendi önerilerini ekleyebileceği bir form.
- [ ] Karanlık mod (Dark Mode) desteği.
- [ ] Öneriyi arkadaşıyla paylaşma butonu.
- [ ] Spotify API entegrasyonu ile otomatik çalma listesi.

---
*Bu döküman Nazlıcım'ın ilk full-stack projesi için bir yol haritasıdır.*