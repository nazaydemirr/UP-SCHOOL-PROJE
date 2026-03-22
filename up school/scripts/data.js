/**
 * Her ruh hali için 15 öneri: motivasyon sözü, aktivite, ekstra (YouTube veya görsel)
 * wild = Nazlıcan modu (çılgın / eğlenceli öneriler)
 */
const MOOD_SUGGESTIONS = {
  happy: [
    {
      quote: "Bugün küçük bir zafer bile büyük bir gülümsemeye değer.",
      activity: "Sevdiğin bir şarkıyı son ses açıp dans et (2 dakika yeter).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=ZbZSe6N_BXs",
      extraTitle: "Mutlu müzik — Pharrell Williams Happy"
    },
    {
      quote: "Enerjin bulaşıcı; paylaştıkça çoğalır.",
      activity: "Birine gününü güzelleştiren kısa bir mesaj gönder.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=y6120QOlsfU",
      extraTitle: "Sandstorm — enerji veren parça"
    },
    {
      quote: "İyi hissettiğin anları not al; yarın sana hatırlatır.",
      activity: "Bugün seni güldüren üç şeyi kağıda veya not defterine yaz.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
      extraTitle: "Hafif nefes ve doğa görseli"
    },
    {
      quote: "Neşe, bazen sadece derin bir nefesten başlar.",
      activity: "Pencereyi aç; 10 derin nefes al, omuzlarını yavaşça indir.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
      extraTitle: "Yoga ve nefes — sakin görsel"
    },
    {
      quote: "Küçük adımlar, büyük kutlamalar getirir.",
      activity: "Kendine küçük bir ödül ver: sıcak içecek veya tatlı bir mola.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
      extraTitle: "Mark Ronson — Uptown Funk"
    },
    {
      quote: "Gülümsemek kasları gevşetir; bedenin de teşekkür eder.",
      activity: "Aynada kendine bilinçli bir gülümseme yap, 20 saniye tut.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=09R8_2nJtjg",
      extraTitle: "Maroon 5 — Sugar"
    },
    {
      quote: "Mutluluk paylaşıldığında iki katına çıkar.",
      activity: "Yakınındaki birine iltifat et veya teşekkür et.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1499203004012-0aaee730be2f?w=800&q=80",
      extraTitle: "Doğa ve huzur"
    },
    {
      quote: "Bugün harikasın; bunu duymaya ihtiyacın olabilir.",
      activity: "5 dakika güneşe veya taze havaya çık.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=1G4isv_Fylg",
      extraTitle: "Europe — The Final Countdown"
    },
    {
      quote: "Playlist’e yeni bir şarkı ekle; rutin kırıldığında gün açılır.",
      activity: "Hiç dinlemediğin bir türden 1 şarkı seç, en az refrenini dinle.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=ApXoWvfEYqo",
      extraTitle: "İyi hisset — neşeli parça"
    },
    {
      quote: "Küçük bir ‘evet’ bile kapı aralar.",
      activity: "Bugün yapmak istediğin tek küçük şeyi yaz ve yarına bırakma.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      extraTitle: "Doğa — ferahlık"
    },
    {
      quote: "Neşe bazen paylaşılan bir kahkahadır.",
      activity: "Komik bir kısa video izle (5 dk); güldükten sonra omuzlarını gevşet.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=ZbZSe6N_BXs",
      extraTitle: "Happy — tekrar neşe"
    },
    {
      quote: "Beden hareket edince zihin de hafifler.",
      activity: "Müzik açıp 20 jumping jack veya hafif zıplama — kendi temponda.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
      extraTitle: "Spor enerjisi — görsel"
    },
    {
      quote: "Şükür listesi modası geçmez; işe yarar.",
      activity: "3 maddelik mini şükür listesi: bugün iyi giden ne var?",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
      extraTitle: "Funk — ritim"
    },
    {
      quote: "Renk görmek ruhu uyandırır.",
      activity: "Camına veya masana tek bir renkli nesne koy (çiçek, kalem, kart).",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
      extraTitle: "Çiçekler — renk terapisi"
    }
  ],
  sad: [
    {
      quote: "Üzülmek insandır; kendine bu alanı ver.",
      activity: "Sıcak bir içecek hazırla ve ellerini fincanın etrafında hisset.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=RgKAFK5djSk",
      extraTitle: "Yumuşak, sakin müzik"
    },
    {
      quote: "Fırtına geçici; sen kalıcısın.",
      activity: "Gözlerini kapat; 4 saniye nefes al, 4 tut, 4 ver — 3 tur.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800&q=80",
      extraTitle: "Sakin deniz manzarası"
    },
    {
      quote: "Kendine nazik ol; bugün sadece ‘yeter’ demek bile yeter.",
      activity: "Güvendiğin birine kısa bir ses mesajı bırak veya yaz.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=450p7goxZqg",
      extraTitle: "Hafif piyano — rahatlatıcı"
    },
    {
      quote: "Duygularını adlandırmak, onları hafifletmeye başlar.",
      activity: "Şu an hissettiklerini tek cümleyle kağıda dök.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80",
      extraTitle: "Gün doğumu — umut görseli"
    },
    {
      quote: "Yalnız değilsin; bu an geçecek.",
      activity: "Yumuşak bir battaniye veya yastıkla kendini sar; 5 dakika dinlen.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=2vjPBrBU-TM",
      extraTitle: "Sakin ambient müzik"
    },
    {
      quote: "Küçük bir adım bile ileriye sayılır.",
      activity: "Yavaş tempoda odanda veya balkonda kısa bir yürüyüş yap.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
      extraTitle: "Orman yolu — sakinlik"
    },
    {
      quote: "Kendine acıma değil; anlayış göster.",
      activity: "Sevdiğin bir film veya diziden tek bir sahneyi izle (nostalji).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=mWRsgZuwf_8",
      extraTitle: "Imagine — yumuşak versiyon"
    },
    {
      quote: "Gözyaşı da arındırır; bedenin neye ihtiyacı olduğunu bilir.",
      activity: "Ilık suyla yüzünü yıka; ellerinle nazikçe kurula.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
      extraTitle: "Karlı dağlar — sakin nefes"
    },
    {
      quote: "Üzgün hissetmek zayıflık değil; duygusal cesarettir.",
      activity: "Kendine ‘şu an zor ama geçecek’ diye sesli söyle — alçak sesle de olur.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=2vjPBrBU-TM",
      extraTitle: "Ambient — sakin ton"
    },
    {
      quote: "Bazen en iyi plan hiç plan yapmamaktır.",
      activity: "15 dakika ‘hiçbir şey yapma’ modu: telefon uzağa, sadece otur.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d5e?w=800&q=80",
      extraTitle: "Sahil — dinginlik"
    },
    {
      quote: "Karanlık gece yıldızları daha iyi gösterir.",
      activity: "Pencereden gökyüzüne veya tek bir noktaya 1 dakika bak.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&q=80",
      extraTitle: "Gece gökyüzü"
    },
    {
      quote: "Kendine sor: şu an gerçekten neye ihtiyacım var?",
      activity: "Cevabı tek kelimeyle yaz; o kelimeye göre küçük bir adım at (su, uyku, konuşma).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=450p7goxZqg",
      extraTitle: "Yumuşak piyano"
    },
    {
      quote: "Yumuşaklık, sertlikten daha çok güç taşır.",
      activity: "Evcil hayvan veya peluş varsa kısa sarılma molası; yoksa yumuşak bir kumaşa sarın.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&q=80",
      extraTitle: "Kedi — sıcaklık"
    },
    {
      quote: "Duygular dalga gibidir; üstüne binmek zorunda değilsin.",
      activity: "Gözyaşını bastırmadan ‘bu geçici’ diye içinden tekrar et.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=mWRsgZuwf_8",
      extraTitle: "Imagine — yumuşak"
    }
  ],
  stressed: [
    {
      quote: "Stres bir dalga; nefesin kıyıya çıkmanı sağlar.",
      activity: "Ayaklarını yere bas; 4-7-8 nefesi dene: 4 al, 7 tut, 8 ver.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      extraTitle: "Dağ ve gökyüzü — odaklan"
    },
    {
      quote: "Şimdi sadece bir şey yap: omuzlarını yavaşça indir.",
      activity: "Boyun ve omuz çevresinde nazik esneme hareketleri yap.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=inpok4MKVLM",
      extraTitle: "5 dakikalık nefes ve rahatlama"
    },
    {
      quote: "Kontrol edemediğin şeyleri bırak; nefesini kontrol edebilirsin.",
      activity: "Telefonu uçak moduna al; 3 dakika sessizlik ver.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
      extraTitle: "Sisli orman — derin sakinlik"
    },
    {
      quote: "Küçük molalar, büyük netlik getirir.",
      activity: "Gözlerini kapat; 10 yavaş nefes; sadece nefese odaklan.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=aEqlM52XtT0",
      extraTitle: "Doğa sesleri ve meditasyon"
    },
    {
      quote: "Beynin yorulduğunda vücudun sinyal verir; dinle.",
      activity: "Su iç; sonra ellerine ve bileklerine soğuk su tut.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1439405326854-014607f0d800?w=800&q=80",
      extraTitle: "Su ve huzur"
    },
    {
      quote: "Tek seferde her şeyi çözmek zorunda değilsin.",
      activity: "Yapılacaklar listesinden tek bir maddeyi seç ve onu bitir.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=UfcAVejslrU",
      extraTitle: "Lo-fi çalışma / odak müziği"
    },
    {
      quote: "Gerginlik kaslarda birikir; hareket onu serbest bırakır.",
      activity: "Yerinde yürü veya merdiven çık; 3 dakika hafif hareket.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&q=80",
      extraTitle: "Yeşil doğa — rahatlama"
    },
    {
      quote: "Şu an güvendesin; nefesin seni şimdiki ana bağlar.",
      activity: "5-5-5 kuralı: 5 şey gör, 4 şey duy, 3 şeye dokun (farkındalık).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=1ZYbU82GVz4",
      extraTitle: "Rahatlatıcı enstrümantal"
    },
    {
      quote: "Zihin gürültülüyse bedenle konuş.",
      activity: "Tavana veya duvara karşı duvara yaslan; omurgayı uzun hisset.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80",
      extraTitle: "Aile — sıcak an"
    },
    {
      quote: "Deadline değil, nefes hatırlatıcısı.",
      activity: "Telefon alarmını 25 dakikaya kur; o süre bitene kadar tek işe odaklan, sonra 5 dk mola.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=UfcAVejslrU",
      extraTitle: "Lo-fi — odak"
    },
    {
      quote: "Kaslar gevşeyince düşünce de yer açar.",
      activity: "Çenedeki gerginliği fark et; çeneyi yavaşça bırak, dili damağa değdir.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80",
      extraTitle: "Meditasyon — sakin görsel"
    },
    {
      quote: "Stres bazen ‘çok şey umursuyorum’ demektir; sınır çizmek iyidir.",
      activity: "Bugün hayır diyebileceğin tek şeyi yaz ve gerekiyorsa nazikçe ilet.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=aEqlM52XtT0",
      extraTitle: "Doğa sesleri"
    },
    {
      quote: "Gürültüyü kesmek cesaret ister.",
      activity: "Bildirimleri 30 dakika kapat; ‘acil değilse sonra’ modu.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
      extraTitle: "Orman yolu"
    },
    {
      quote: "Küçük tekrarlar, büyük sakinlik getirir.",
      activity: "Nefes say: 1’den 10’a kadar yavaşça; takılırsan baştan, acele yok.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=inpok4MKVLM",
      extraTitle: "Nefes egzersizi — video"
    }
  ],
  wild: [
    {
      quote: "Bugün main character enerjisisin; sahne senin, kamera da sende.",
      activity: "Koridorda veya odada 60 saniye ‘tiktok dansı’ gibi random hareket et — utanma, vibe önemli.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=ZbZSe6N_BXs",
      extraTitle: "Full neşe — Happy"
    },
    {
      quote: "Çılgınlık bazen en iyi filtre; ciddiyeti bir yana bırak.",
      activity: "En absürt selfie’ni çek (filtre serbest). Kaydetme zorunluluğu yok, sadece gülmek için.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
      extraTitle: "Konfeti ve parti hissi"
    },
    {
      quote: "Random = yaratıcı; bugün plan yok, sadece olay var.",
      activity: "Rastgele bir şarkı aç, refleksle sesi aç ve ilk 30 saniyede ‘hayali konser’ ver.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
      extraTitle: "Uptown Funk — ev konseri modu"
    },
    {
      quote: "Enerji yüksekken bile küçük bir nefes, performansı uçurur.",
      activity: "10 saniye: burnundan al, ağzından ver — sonra tekrar ‘olay moduna’ dön.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
      extraTitle: "Parti ışıkları — görsel reset"
    },
    {
      quote: "Arkadaşa tek mesaj: ‘Bugün Nazlıcan modundayım, ayık ol.’",
      activity: "En yakın arkadaşına sesli veya yazılı gönder; sonra birlikte gülecek bir an uydurun.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=09R8_2nJtjg",
      extraTitle: "Sugar — tatlı kaos"
    },
    {
      quote: "Slay demek zorunda değilsin; bazen sadece ‘idare eder’ bile ikonik.",
      activity: "Buzdolabından üç random malzeme söyle; akşam için saçma ama eğlenceli bir kombinasyon uydur.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=y6120QOlsfU",
      extraTitle: "Eski ama gold — tempo yükselt"
    },
    {
      quote: "Çılgın hissetmek, hayatta kaldığının ters köşe halidir — keyfini çıkar.",
      activity: "Yastık dövüşü veya yastığa bağırma (komşuya saygı modu açık): 1 dakika stres turnuvası.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
      extraTitle: "Renk patlaması — eğlence görseli"
    },
    {
      quote: "Yarın düşünülür; bugün ‘şimdilik eğlendim’ yeter.",
      activity: "Kısa bir ‘özgüven yürüyüşü’ yap: kulaklık tak, başını dik, yavaş çekim hayali.",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=1G4isv_Fylg",
      extraTitle: "Final countdown — dramatik çıkış"
    },
    {
      quote: "Chaos mode açık; en azından eğlenceli chaos.",
      activity: "Aynada en ciddi suratını yap, sonra pat diye gül — 3 tekrar.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
      extraTitle: "Konser — enerji görseli"
    },
    {
      quote: "‘Niye yaptım?’ deme; ‘yaptım işte’ de.",
      activity: "Rastgele bir dans hareketi icat et ve adını koy (ör. Nazlıcan shuffle).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
      extraTitle: "Funk — dans provası"
    },
    {
      quote: "Komik filtreler ciddi günleri kurtarır.",
      activity: "Telefonda en absürt filtreyi aç, kayıt alma; sadece 20 saniye izle.",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
      extraTitle: "Işıklar — parti atmosferi"
    },
    {
      quote: "Arkadaş grubu yoksa bile vibe var.",
      activity: "Kendine sesli ‘duyuru’ yap: ‘Nazlıcan modu aktif, çevre uyarılsın.’",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=ZbZSe6N_BXs",
      extraTitle: "Happy — loop"
    },
    {
      quote: "Hayat simülasyonu; bugün DLC: kaos paketi.",
      activity: "Bir cümlelik absürt hikâye uydur (3 kelime: mesela ‘kedi, UFO, kahve’).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=y6120QOlsfU",
      extraTitle: "Tempo — random enerji"
    },
    {
      quote: "Ciddi olmak zorunluluğu yok; bugün opt-out.",
      activity: "Yastık veya montu şapka gibi tak; ev içinde defile yap (30 sn).",
      extraType: "breathing",
      extraUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
      extraTitle: "Parti ışığı — tekrar"
    },
    {
      quote: "Icon değilsin, insansın; ara sıra glitch normal.",
      activity: "En sevdiğin cringe şarkıyı aç ve refreninde eşlik et (komşu modu: düşük ses).",
      extraType: "youtube",
      extraUrl: "https://www.youtube.com/watch?v=09R8_2nJtjg",
      extraTitle: "Sugar — eşlik"
    }
  ]
}
