# MoodBooster — Görev Listesi (PRD’den türetildi)



Kaynak: `prd.md` (v1.0.0)  

Durum: PRD ile senkronize edilmiş çalışma görevleri (son güncelleme: kod tabanına göre)



---



## Faz 0 — Proje iskeleti



- [x] **T0.1** HTML5 tek sayfa yapısı: semantik etiketler (`header`, `main`, `section`), erişilebilir başlık hiyerarşisi

- [x] **T0.2** Proje klasör yapısı: `index.html`, `styles/`, `scripts/` (veya eşdeğer düzen)

- [x] **T0.3** Vercel / Netlify için temel deploy hazırlığı (statik site; `README` veya yapılandırma notu) — `netlify.toml` eklendi



---



## Faz 1 — Ruh hali seçim paneli (FR 4.1)



- [x] **T1.1** Ana ekranda üç kategori: **Mutlu**, **Üzgün**, **Stresli** (ikon/emoji ile, büyük tıklanabilir kontroller)

- [x] **T1.2** Her seçimde arka plan rengi veya tema değişimi (CSS sınıfları / `data-*` ile) — `body[data-mood]`

- [x] **T1.3** Klavye ve ekran okuyucu: odak, `aria-label`, Enter/Space ile seçim — native `<button>`, `aria-pressed`, `aria-live` kartta



---



## Faz 2 — Öneri veri seti ve algoritma (FR 4.2)



- [x] **T2.1** Her ruh hali için en az **5–10** öğe içeren veri yapısı (dizi veya JSON benzeri nesne) — mood başına **8** öğe (`scripts/data.js`)

- [x] **T2.2** Seçim sonrası listeden **rastgele** tek öneri seçen JavaScript fonksiyonu — `pickRandomSuggestion`

- [x] **T2.3** Aynı ruh hali tekrar seçildiğinde veya “yeni öneri”de tekrar rastgele seçim



---



## Faz 3 — Öneri kartı içeriği (FR 4.3)



Her öneri için üç alan:



- [x] **T3.1** **Motivasyon sözü** — kısa metin

- [x] **T3.2** **Aktivite görevi** — uygulanabilir eylem metni

- [x] **T3.3** **Ekstra dokunuş** — YouTube linki veya nefes egzersizi görseli (en az bir tür tutarlı şekilde)



---



## Faz 4 — UI tasarımı (Bölüm 6)



- [x] **T4.1** **Üst bölüm:** Karşılama metni: *"Hoş geldin Nazlıcım, bugün nasıl hissediyorsun?"* (PRD’deki metin)

- [x] **T4.2** **Orta bölüm:** Büyük mod butonları (minimal, karmaşasız)

- [x] **T4.3** **Alt bölüm:** Başta gizli; ruh hali seçilince **animasyonla** görünen öneri kartı

- [x] **T4.4** **"Yeni Öneri Getir"** butonu — **sayfa yenilemeden** yeni rastgele öneri



---



## Faz 5 — Teknik uyum (Bölüm 5)



- [x] **T5.1** Stil: **CSS3** ile modern, göze hoş düzen (PRD: HTML/CSS/JS; harici framework zorunlu değil)

- [x] **T5.2** Mantık: **JavaScript** ile tıklama ve rastgele seçim

- [ ] **T5.3** Canlı ortam: **Vercel veya Netlify** üzerinde yayınlama ve doğrulama — *henüz sen yapmadıysan beklemede*



---



## Backlog — Gelecek planları (PRD Bölüm 7)



Aşağıdakiler ilk sürüm kapsamı dışında; ileride işaretlenebilir:



- [ ] **B7.1** Kullanıcının kendi önerilerini ekleyebileceği form

- [ ] **B7.2** Karanlık mod (Dark Mode)

- [ ] **B7.3** Öneriyi paylaşma butonu

- [ ] **B7.4** Spotify API ile otomatik çalma listesi



---



## Özet kontrol listesi (MVP “bitti” sayılması için)



- [x] Üç ruh hali + tema/arka plan değişimi

- [x] Mood başına ≥5 öneri, her öneride söz + aktivite + ekstra

- [x] Rastgele öneri + yenilemeden yeni öneri

- [x] Karşılama + animasyonlu kart + erişilebilir etkileşim

- [ ] Deploy (Vercel veya Netlify) — *hesabına bağlayıp yayına alınca tamamlanır*


