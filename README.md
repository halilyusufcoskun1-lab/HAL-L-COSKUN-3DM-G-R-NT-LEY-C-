HALİL 3DM - CAD GÖRÜNTÜLEYİCİ
PROGRAMIN BAŞTAN SONA KULLANIM KILAVUZU
==========================================================

UYGULAMA ADRESİ (HERKES BU ADRESİ KULLANIR, HİÇ DEĞİŞMEZ)
https://halilyusufcoskun1-lab.github.io/HAL-L-COSKUN-3DM-G-R-NT-LEY-C-/HC3DM-Tam-Kod.html

SON SÜRÜM LİNKİ (v72, eski sürüm gelirse bunu aç)
https://halilyusufcoskun1-lab.github.io/HAL-L-COSKUN-3DM-G-R-NT-LEY-C-/HC3DM-Tam-Kod.html?v=73

Telefonda: bu adresi Safari'de aç > Paylaş > "Ana Ekrana Ekle".
Bilgisayarda: adresi Edge/Chrome'da aç, sık kullanılanlara ekle.
Sürüm numarası, ☰ menüsünün başlığında yazar (şu an v72).

İÇİNDEKİLER
 1  Telefonda kullanım ve ana ekran kutuları
 2  Modeli görüntüleme (Nesne, Nokta, Koordinat, Ölç, İzole, Katmanlar)
 3  Aplikasyon (koordinata gitmek)
 4  Navigasyon ve harita
 5  GitHub'a yükleme / güncelleme
 6  Dosyayı kaybedersen
 7  Aplikasyon Hazırla (APL-TXT)
 8  Rapor PDF
 9  Koordinat Dönüşümü
 10 İnternetsiz (çevrimdışı) çalışma
 11 Total Station Rehberi
 12 Duyurular ve yeni sürüm yayınlama
 13 Büyük dosya: Dönüştür (3DM → HC3DM)
 Sorun giderme

KISA ÖZET (İLK KEZ KULLANANLAR)
 1. Adresi aç, ana ekrana ekle.
 2. Ana ekranda "Dosya Aç" ile .3dm veya .hc3dm dosyasını seç.
 3. Büyük dosya telefonda açılmıyorsa bilgisayarda "Dönüştür" ile küçült (bölüm 13).
 4. Sahada: "Aplikasyon - XYZ" ile koordinata git, "Aplikasyon Hazırla" ile nokta listesi çıkar.
 5. İnternetsiz çalışmak için bir kez internetle açıp "Çevrimdışı Çalışma"dan hazırla (bölüm 10).


BU PROGRAM NEDİR?
-----------------
Rhino (.3dm) dosyalarını telefonda ve bilgisayarda açan, koordinat okuyan,
ölçü alan, haritada konumu gösteren ve hedefe yönlendiren bir web programıdır.
Hesap veya üyelik gerekmez. Dosyalar sunucuya gönderilmez, telefonda açılır.

ÖNEMLİ ADRESLER
---------------
Program adresi:
https://halilyusufcoskun1-lab.github.io/HAL-L-COSKUN-3DM-G-R-NT-LEY-C-/HC3DM-Tam-Kod.html

GitHub deposu:
Kullanıcı adı : halilyusufcoskun1-lab
Depo adı      : HAL-L-COSKUN-3DM-G-R-NT-LEY-C-
Program dosyası: HC3DM-Tam-Kod.html  (adı HİÇ DEĞİŞMEMELİ)


BÖLÜM 1 - TELEFONDA KULLANIM
============================

1.1 Ana ekrana simge eklemek (iPhone)
 1. Safari'yi aç (Chrome'da olmaz).
 2. Yukarıdaki program adresini yaz.
 3. Alttaki Paylaş düğmesine bas (kareden yukarı ok çıkan simge).
 4. Listeyi yukarı kaydır, "Ana Ekrana Ekle"ye bas.
 5. İsmi HALİL COŞKUN 3DM yap, "Ekle"ye bas.
 Artık ana ekrandaki simgeye dokununca program açılır.

1.2 Ana ekran kutuları
 - Navigasyon             : Hedefe yönlendirme (bölüm 4)
 - 3D Görüntüleyici       : Modeli gösteren ekrana geçer
 - Dosya Aç               : .3dm veya .hc3dm dosyası seçer
 - Aplikasyon - XYZ       : Koordinat girerek noktaya gider (bölüm 3)
 - Aplikasyon Hazırla     : Modelden nokta alıp APL/TXT/CSV/DXF dosyası hazırlar (bölüm 7)
 - Rapor PDF              : Seçtiğin alanın görüntüsünden PDF rapor (bölüm 8)
 - Koordinat Dönüşümü     : ED50 / ITRF96, enlem-boylam / E-N dönüşümü (bölüm 9)
 - Çevrimdışı Çalışma     : İnternetsiz kullanım hazırlığı (bölüm 10)
 - Total Station Rehberi  : Marka marka cihaz kullanım rehberi (bölüm 11)
 - Dönüştür               : Büyük .3dm dosyasını küçük .hc3dm dosyasına çevirir (bölüm 13)
 - Duyurular              : Yeni sürüm ve duyurular (bölüm 12)
 - Ayarlar                : Koordinat sistemi, orta meridyen, görünüm
 Katmanlar listesi görüntüleyicide ☰ menüsündeki "Katmanlar"dadır.
 Görüntüleyiciden ana sayfaya dönmek için üstteki ⌂ düğmesine bas.
 Telefonda üst çubuğa sığmayan düğmeler ☰ menüsünün içindedir; sürüm numarası
 (ör. v60) bu menünün başlığında yazar.


BÖLÜM 2 - MODELİ GÖRÜNTÜLEME
============================

2.1 Dosya açmak
 - Ana sayfada "Dosya Aç"a bas ve .3dm dosyasını seç.
 - Çok büyük dosyaları (yüzlerce MB) telefonda açmak zor olabilir.
   Önce bilgisayarda açıp "Hafif Kaydet" ile .hc3dm dosyası üret,
   o dosyayı telefonda aç. Çok daha küçük ve hızlıdır.
 - Koordinatlar bozulmaz, dünya koordinatı korunur.

2.2 Üst menü düğmeleri
 - Nesne     : Tek dokunuş nesneyi seçer. Ekranın herhangi bir yerine çift
               dokununca seçili nesneye yaklaşır ve orada döner.
 - Nokta     : Dosyadaki Point nesnelerini seçer. Alttaki "Dosyadaki noktalar"
               listesinden de seçebilirsin. Çift dokununca noktaya yaklaşır.
 - Koordinat : OSNAP ile istediğin yerin E, N, Z koordinatını okur.
               "OSNAP ▴ / ▾" düğmesi yakalama seçeneklerini açıp kapatır.
 - Ölç       : İki nokta arası mesafeyi ölçer.
 - Hafif Kaydet : Hızlı açılan küçük .hc3dm dosyası üretir.
 - Görünüm modu : Gölgeli, Tel Kafes, Hayalet, X-Ray vb.
 - Katmanlar : Katmanları açıp kapatır.
 - İzole     : Projede sadece istediklerini bırakır. Düğmeye basınca bütün
               proje görünür; nesnelere tek tek dokunarak ya da ekranda
               dikdörtgen çizerek (▭ İşaretle) istediklerini işaretle,
               "İzole Et"e bas. Sadece seçtiklerin, kendi point ve
               yazılarıyla kalır, geri kalan her şey gizlenir.
               "＋ Ekle" ile izoleye yenisini eklersin, "Hepsi" ile tüm projeyi
               geri getirirsin.
 - Arkadakiler: ☰ menüsündeki "Arkadakiler: Görünür / Gizli" düğmesi.
   Görünür (varsayılan): yüzeylerin arkasındaki point ve yazı numaraları da
   görünür, projeyi çevirmeden hepsini görürsün.
   Gizli: Gölgeli, Hayalet ve X-Ray modlarında yüzeyin arkasında kalanlar
   gizlenir. Tel kafes modunda hepsi her zaman görünür. Seçim hatırlanır.

2.3 Kısayollar
 - Tek parmak : döndür      - İki parmak : kaydır / yakınlaştır
 - Esc        : seçimi kaldırır (bilgisayarda)


BÖLÜM 2.4 - KATMAN RENGİNİ DEĞİŞTİRMEK
--------------------------------------
 - "Katmanlar" düğmesine bas, listedeki katmanın renk karesine dokun.
 - Renk kartelası açılır: hazır renklerden birini seç ya da "Özel renk"ten
   istediğin rengi yap. Model anında yeni renkte görünür.
 - "💾 Renkleri Kaydet": renkleri bu telefona/tarayıcıya kaydeder. Aynı
   dosyayı tekrar açınca renkler otomatik gelir. Kaydetmezsen sayfayı
   kapatınca değişiklik gider.
 - "Renkleri Sıfırla": tüm renkleri ilk haline döndürür, kayıtlı renkleri siler.
 - "Hafif Kaydet" ile üretilen .hc3dm dosyası değiştirdiğin renklerle çıkar.
 - SADECE RENK değiştirilebilir. Geometri, koordinat ve orijinal .3dm dosyası
   hiçbir şekilde değişmez, kaydırılamaz.

BÖLÜM 3 - APLİKASYON (KOORDİNATA GİTMEK)
========================================
 1. Ana sayfada "Aplikasyon - XYZ Koordinat Girişi"ne bas.
 2. E ve N alanlarına Rhino'daki dünya koordinatını yaz. Z istersen boş kalır.
    Ondalık için nokta veya virgül kullan. Binlik ayracı yazma.
 3. Seçenekler:
    - Navigasyonu Başlat   : Telefonun konumuyla hedefe yönlendirir.
    - Modelde Noktaya Git  : Modelde o noktaya yaklaşır.
    - Modelden Nokta Seç   : Modelde bir noktaya dokun, "🧭 Git"e bas,
                             "Onayla ve Git" de.
    - Sadece Haritayı Aç   : Hedefsiz haritayı açar.


BÖLÜM 4 - NAVİGASYON VE HARİTA
==============================
 - Büyük sayı hedefe kalan mesafedir. Yürüdükçe / gittikçe azalır.
 - Mavi nokta "Ben", kırmızı pin "Hedef". Aralarındaki çizgide mesafe yazar.
 - Araba / Yürüyerek / Bisiklet seçeneğini üstten seç. Yol çizilir,
   dönüş uyarıları gelir, Türkçe sesli yönlendirme yapılır.
 - Araç yolu hedefe gitmiyorsa son kısım yürüyerek eklenir.
 - Harita katmanları: Sokak 3B, Sokak, Uydu, Hibrit, Arazi. "3B" eğik görünüm.
 - ◎ Konumum         : Konumuna yaklaşır (mavi noktaya dokunmak da aynı).
 - 📍 Hedef seç       : Haritada bir yere dokun, "Onayla ve Git" de.
 - 🏗️ Proje           : Modeli harita üstüne yerleştirir (aç/kapat).
 - 🔊                 : Sesli yönlendirmeyi açar/kapatır.
 - Google Haritalar'da Yol Tarifi : Araç navigasyonunu Google Haritalar'da açar.
 - Apple Haritalar'da Göster      : Hedefi Apple Haritalar'da işaretler.

 Dikkat edilecekler:
 - Navigasyon ve harita için internet ve konum izni gerekir.
   iPhone: Ayarlar > Gizlilik > Konum Servisleri > Safari > "Uygulamayı
   Kullanırken".
 - Konum telefonun GPS'inden alınır. Bilgisayarda doğruluk düşüktür.
 - Rhino koordinatın haritaya doğru oturması için orta meridyen doğru olmalı.
   Otomatik değilse Ayarlar'dan seç. Bildiğin bir noktayı girip haritada
   doğru yerde çıktığını kontrol et.
 - Ekran kapanırsa konum güncellemesi durabilir. Kullanırken ekranı açık tut.
 - Sesli yönlendirme için telefonda Türkçe ses olmalı:
   Ayarlar > Erişilebilirlik > Konuşulan İçerik > Sesler > Türkçe.


BÖLÜM 5 - GITHUB'A YÜKLEME (GÜNCELLEME)
=======================================
Yeni sürümü yüklemek için:

 1. github.com'a gir ve hesabınla oturum aç.
 2. HAL-L-COSKUN-3DM-G-R-NT-LEY-C- deposunu aç.
 3. "Dosya ekle" (Add file) menüsüne bas, "Dosya yükle" (Upload files) seç.
 4. HC3DM-Tam-Kod.html dosyasını seç veya sürükle.
    DOSYA ADI TAM OLARAK  HC3DM-Tam-Kod.html  OLMALI.
    İndirirken ismin sonuna (1) gibi bir şey eklenmişse sil.
 5. En alttaki yeşil "Değişiklikleri kaydet" (Commit changes) düğmesine bas.
    Dosya seçmek yetmez, bu düğmeye basmak şart.
 6. 1-2 dakika bekle. Site kendini günceller.
 7. Siteyi aç. Adresin sonuna ?v=67 gibi bir sayı ekle (her yüklemede sayıyı büyüt: 62, 63...) ki eski sürüm gelmesin:
    https://halilyusufcoskun1-lab.github.io/HAL-L-COSKUN-3DM-G-R-NT-LEY-C-/HC3DM-Tam-Kod.html?v=67
 8. Güncellendiğini üst menüdeki yeni düğmelerden anlarsın. Eski görünürse
    sayfayı kapatıp yeniden aç ya da sayıyı değiştir.

Adresi unutursan:
 GitHub > depo > Ayarlar (Settings) > Pages bölümü > "Siteniz şu adreste
 yayında" yazan adres. Sonuna /HC3DM-Tam-Kod.html ekle.


Önemli: İlk kez v49 ve sonrasına geçerken sw.js dosyasını da (HTML ile aynı
yere, aynı adla) yükle. Sonraki güncellemelerde sadece HC3DM-Tam-Kod.html
yeter. Sürüm numarası ☰ menüsünün başlığında yazar; yüklemeden sonra buradan
kontrol et.

Adres hiç değişmez: yeni sürümü aynı adla yüklediğinde herkesin telefonunda
aynı adres yeni sürümü açar, kimseye yeni adres vermen gerekmez.


BÖLÜM 6 - DOSYAYI KAYBEDERSEN
=============================
"HALIL COSKUN 3DM Tam Kod.txt" dosyası programın kendisidir.
 1. Dosyayı bir klasöre koy.
 2. Windows'ta: Dosya Gezgini > Görünüm > Göster > "Dosya adı uzantıları"nı aç.
 3. Dosyaya sağ tıkla > Yeniden adlandır. Adı HC3DM-Tam-Kod.html yap
    (sondaki .txt gitsin, .html gelsin). İçine dokunma.
 4. Çift tıkla: bilgisayarda tarayıcıda açılır.
 5. Telefonda kullanmak için bölüm 5'teki adımlarla GitHub'a yükle.
 Bu dosyayı e-postanda, bulutta ve bilgisayarda yedekle. Sürüm yenilendikçe
 yedeği de yenile. Hafif dosyaları (.hc3dm) da sakla.


BÖLÜM 7 - APLİKASYON HAZIRLA (APL-TXT)
======================================
 1. Ana sayfada "Aplikasyon Hazırla APL-TXT"ye bas, modeli aç.
 2. Modelde nokta almak istediğin yere dokun (OSNAP ile köşe, uç, orta nokta).
    Alınan noktalar numaralanır ve ekranda görünür.
 3. Noktalar katmanlara ayrılabilir, renklendirilebilir, görünürlüğü açılıp
    kapatılabilir. Her şey dosya adıyla birlikte telefona kaydedilir; aynı
    dosyayı tekrar açınca noktalar geri gelir.
 4. Dışa aktarma: TXT, ASC, CSV (no E N Z) ve DXF. Total station'a aktarmak
    için bölüm 11'deki marka rehberine bak.
 5. Koordinatlar Rhino'daki dünya koordinatlarıdır, kaydırılmaz.

BÖLÜM 8 - RAPOR PDF
===================
 1. Ana sayfada "Rapor PDF"e bas. Model açık değilse "📁 Proje Aç" ile aç.
 2. Ekranda raporlamak istediğin alanı dikdörtgenle seç. İstediğin kadar
    görüntü ekleyebilirsin (çok görüntü = çok sayfa).
 3. PDF'i oluştur ve kaydet. Yazılar görüntü olarak basılır (kopyalanamaz).
 4. İpucu: İzole ile gereksiz parçaları gizledikten sonra rapor al, çıktı daha
    temiz olur.

BÖLÜM 9 - KOORDİNAT DÖNÜŞÜMÜ
============================
 Ana sayfada "Koordinat Dönüşümü".
 - Yöntem 1, Datum / dilim dönüşümü: ED50 ile ITRF96 arası, enlem-boylam ile
   E-N arası, 3° (TM) ve 6° (UTM) dilimler. Kaynak ve hedef sistemi, dilimi
   (orta meridyen) ve satır biçimini (no E N Z, no E N, E N Z, E N) seç.
   Noktaları yapıştır ya da TXT/CSV dosyası aç, sonucu kopyala ya da kaydet.
 - Yöntem 2, Ortak noktalarla yerel dönüşüm: İki sistemde de koordinatı bilinen
   noktalardan 4 parametreli benzerlik dönüşümü hesaplanır, artıklar (RMS)
   gösterilir. Santimetre hassasiyeti gerekiyorsa bunu kullan.
 - Z (kot) değişmez.
 - Dikkat: ED50 ile ITRF96 arasındaki ülke geneli parametreler yaklaşık 2 m
   doğruluk verir. Hassas işte yöntem 2'yi kullan.

BÖLÜM 10 - İNTERNETSİZ (ÇEVRİMDIŞI) ÇALIŞMA
==========================================
Ne işe yarar? Uygulama bir kez telefona kaydedilir. Sonra sahada internet yokken
de açılır ve çalışır.

GEREKENLER
 - GitHub'da HC3DM-Tam-Kod.html ile AYNI yerde sw.js dosyası durmalı
   (sw.js bu klasörle birlikte verilir; adı ve yeri değişmemeli).
 - Uygulama GitHub'ın https adresinden açılmalı. Bilgisayarda masaüstündeki
   dosyadan (file://) açınca çevrimdışı kayıt yapılmaz, ama zaten internetsiz açılır.

HAZIRLAMA (TELEFONDA, BİR KEZ, İNTERNETLİ)
 1. Uygulamayı Safari'de adresten aç.
 2. Ana ekranda "Çevrimdışı Çalışma" kutusuna bas.
 3. "Şimdi çevrimdışı için hazırla / yenile" düğmesine bas.
 4. "Çevrimdışı hazır ✓" yazısını gör. Ana ekranın altında da bu yazı çıkar.
 5. Uygulamayı ana ekrana ekle (Paylaş > Ana Ekrana Ekle). iPhone, ana ekrana
    eklenmeyen sitelerin kayıtlı verisini bir süre sonra silebilir.

İNTERNETSİZ KULLANIM
 - Uygulamayı ana ekran simgesinden aç. İnternet olmasa da açılır.
 - Çalışanlar: 3D görüntüleyici, dosya açma, aplikasyon, Aplikasyon Hazırla,
   Rapor PDF, Koordinat Dönüşümü, Dönüştür, Total Station Rehberi.
 - İnternet gerekenler: harita altlığı (uydu/yol), yol tarifi, duyurular.
 - Dosyalar (.3dm, .hc3dm) telefonda kayıtlıdır; internet gerekmez.

GÜNCELLEME
 - Uygulama her açılışta kayıtlı kopyadan ANINDA açılır (internet olsa da olmasa da).
 - İnternet varsa arkada sadece "değişiklik var mı" diye küçük bir kontrol yapılır.
   Yeni sürüm varsa indirilir ve ekranın altında "Yeni sürüm indirildi - Yenile"
   çıkar. "Yenile"ye basınca yeni sürüm açılır. Basmazsan bir sonraki açılışta gelir.
 - Sürüm numarası ana ekranın altında ve ☰ menüsünde yazar.
 - Bu özellik için GitHub'daki sw.js dosyasının da yeni sürümü yüklenmeli.

KAYDI SİLMEK
 - "Çevrimdışı Çalışma" > "Çevrimdışı kaydı sil".

SORUN OLURSA
 - "Hazırlanamadı" yazarsa: internet bağlantısını ve sw.js dosyasının GitHub'da
   yüklü olduğunu kontrol et.
 - Sahaya çıkmadan önce uygulamayı internetsiz (uçak modunda) bir kez dene.

BÖLÜM 11 - TOTAL STATION REHBERİ
================================
 Ana sayfada "Total Station Rehberi": genel kontrol listesi, cihaz kurma,
 istasyon kurma (resection dahil), detay alma, aplikasyon, sık hatalar.
 Marka butonları: Leica, Trimble, Topcon, Sokkia, South, Kolida. Her markada
 Kurulum, Bağlantı, Röleve alma, Aplikasyon, Kalibrasyon, Dosya aktarma ve Dosya
 alma bölümleri vardır. Menü adları cihaz modeline göre değişebilir; kesin bilgi
 için cihazın kendi kılavuzuna bak. Topcon, Sokkia, South, Kolida ve Trimble
 kalibrasyon bölümleri genel anlatımdır.

BÖLÜM 12 - DUYURULAR VE YENİ SÜRÜM YAYINLAMA
============================================
 Kullanıcılar için:
 - Uygulamayı açınca yeni bir duyuru varsa ekranda pencere çıkar. "Yeni sürümü
   aç" düğmesi yeni adresi açar. Oradan "Ana Ekrana Ekle" yapılır.
 - Duyurular kutusundan son duyuru istenince tekrar görülür.

 Yönetici (sen) için duyuru yayınlamak:
 1. Ana sayfa > Duyurular > "Yönetici: duyuru hazırla". İlk kullanımda bu
    cihaz için bir şifre belirle. Sonra aynı şifreyle girersin.
 2. Başlık, mesaj, sürüm ve yeni sürümün adresini (https://...) yaz.
 3. "duyuru.json dosyasını hazırla"ya bas. Dosya kaydedilir.
 4. GitHub > depo > Dosya ekle > Dosya yükle: duyuru.json dosyasını,
    HC3DM-Tam-Kod.html ile AYNI yere yükle > Değişiklikleri kaydet.
 5. 1-2 dakika sonra uygulamayı açan herkes duyuruyu görür.
 Duyuruyu kaldırmak için aynı ekrandaki "Duyuruyu kaldıran dosyayı hazırla"
 ile dosya üretip yine GitHub'a yükle.
 Şifre sadece o cihazda bir kolaylıktır. Gerçek koruma GitHub hesabındır:
 duyuru.json dosyasını sadece depo sahibi değiştirebilir.
 Önerilen sıra: önce yeni sürümü yükle ve kendin dene, sonra duyuruyu yayınla.


BÖLÜM 13 - BÜYÜK DOSYA: DÖNÜŞTÜR
===============================
 Büyük .3dm dosyaları (yüzlerce MB) telefonda açılırken bellek yetmeyip çökebilir.
 Çözüm: dosyayı bir kez BİLGİSAYARDA küçültmek.
 1. Bilgisayarda uygulamayı aç > ana sayfada "Dönüştür 3DM → HC3DM".
 2. ".3dm dosyası seç" ile dosyayı seç. Model ekranda çizilmez, sadece çevrilir.
    Büyük dosyada birkaç dakika sürebilir.
 3. Çıkan .hc3dm dosyasını kaydet (bilgisayarda klasörü kendin seçersin).
    Örnek: 302 MB'lık dosya 48 MB oldu. Koordinatlar aynı kalır.
 4. .hc3dm dosyasını telefona WhatsApp, e-posta ya da bulutla gönder.
 5. Telefonda iPhone: dosyaya dokun > Paylaş > "Dosyalara Kaydet". Sonra
    uygulamada "Dosya Aç" ile Dosyalar'dan seç.
 Not: iPhone'da WhatsApp'ın "Birlikte aç" listesinde web uygulamaları çıkmaz;
 bu yüzden Dosyalara Kaydet yolu kullanılır. Telefonda çok büyük (200 MB üzeri)
 dosyayı doğrudan dönüştürmeye çalışma, bellek yetmeyebilir.


BÖLÜM 14 - KULLANIM SAYACI (YEŞİL VE MAVİ IŞIK)
===============================================
 Ana ekranın sağ üstünde iki küçük ışık ve sayı çıkar:
   Yeşil = şu an uygulamayı açık tutanlar (son 3 dakika)
   Mavi  = uygulamayı kullanan toplam cihaz sayısı
 Kurulum için SAYAC-KURULUM.txt dosyasındaki adımları izle (Firebase, ücretsiz).
 sayac.json dosyası GitHub'a yüklenmezse ışıklar görünmez, uygulama normal çalışır.
 Kimlik, IP ya da konum toplanmaz; her cihaza rastgele bir kod verilir.


SORUN GİDERME
=============
 - Ana ekrandaki resim bozuk görünüyorsa v58 ve sonrasını yükle.
 - Dosya açılmıyor        : Adrese ?tani=2 ekleyip açıl ekrandaki kutunun
                            görüntüsünü gönder. iPhone'da Safari kullan.
 - Eski sürüm görünüyor   : Adrese ?v=67 gibi yeni bir sayı ekle.
 - Harita boş             : İnternet bağlantısını kontrol et. Sokak 3B yüklenmezse
                            Sokak veya Uydu'ya geç.
 - Hedef haritada yanlış yerde : Ayarlar'dan orta meridyeni ve UTM/TM tipini seç.
 - Konum bulunamıyor      : Konum iznini aç, açık havada bekle.
 - Ses İngilizce          : Telefona Türkçe ses indir (bölüm 4).

Haritalar: OpenStreetMap, OpenFreeMap, Esri, OpenTopoMap. Yol verisi:
OpenStreetMap. Gerekli kaynak bilgileri harita köşesinde görünür.


15. ANDROID TELEFONDA ANA EKRANA EKLEME (v68)
 GitHub'a şu dosyaları da yükle (hepsi aynı klasörde, HTML ile yan yana):
   HC3DM-Tam-Kod.html, sw.js, manifest.webmanifest, hc-192.png, hc-512.png, hc-maskable-512.png
 Telefonda (Chrome):
   1) Adresi aç (?v=73 linkiyle). 1 dakika bekle.
   2) Uygulamada Çevrimdışı Çalışma kutusuna gir -> "Ana ekrana ekle" düğmesine dokun.
      (Düğme çalışmazsa Chrome'un sağ üstündeki ⋮ menüsü -> "Uygulamayı yükle" / "Ana ekrana ekle".)
   3) HC 3DM simgesi ana ekrana ve uygulama listesine gelir; adres çubuğu olmadan tam ekran açılır.
 WhatsApp'tan dosya açma (yalnız Android, uygulama yüklendikten sonra):
   WhatsApp'taki .3dm / .hc3dm dosyasına dokun -> Paylaş / Birlikte aç -> "HC 3DM" seç.
   Dosya uygulamada açılır. Listede görünmezse dosyayı telefona kaydedip "Dosya Aç" ile seç.
 iPhone'da: Safari -> Paylaş -> Ana Ekrana Ekle (değişmedi).

16. BİLGİSAYARDA UYGULAMA OLARAK KULLANMA (v69)
 Edge: ⋯ menüsü -> Diğer araçlar -> Uygulamalar -> Bu siteyi uygulama olarak yükle
 (veya adres çubuğundaki "Uygulamayı yükle" simgesi). Masaüstü kısayolu ve görev çubuğu kutularını işaretle.
 Chrome: ⋮ -> Yayınla ve paylaş -> HC 3DM'yi yükle.
 Geniş ekranda ana menü bilgisayar düzenine geçer: solda başlık ve resim, sağda 12 kutu.

17. UYGULAMA OLARAK YÜKLE (v72)
 Ana menüde "Çevrimdışı Çalışma / Yükle" kutusuna gir. Orada:
   - Windows ve Android (Chrome / Edge): "Uygulama olarak yükle" düğmesine bas, çıkan soruyu onayla.
   - iPhone / iPad (Safari): Paylaş düğmesi -> "Ana Ekrana Ekle". (Apple siteye yükle düğmesi koydurmaz.)
 Uygulama yüklüyse kutuda "Uygulama bu cihaza yüklü" yazar.
