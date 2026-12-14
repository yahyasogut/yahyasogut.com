---
title: Üretimi ERP'ye Bağlamak — BT ve OT Entegrasyonunda 4 Ders
date: 2026-09-18
summary: Hat otomasyonu ile ERP'yi konuşturmak teknik bir iş gibi görünür; asıl zorluk veri sahipliği, güvenlik ve ekipler arası dildir. SAP S/4HANA, MII ve PCO ile tüm fabrikalarda yaşadığımız sürecten dört ders.
tags: [ERP, Otomasyon, SAP S/4HANA, SAP MII, OT Güvenliği]
linkedin: false  # LinkedIn'de paylaşmak istediğinde true yap
---
Üretim sistemleriyle ERP'yi entegre etmek, iki farklı dünyayı birleştirmek demek. Bir tarafta milisaniyelerle çalışan, makinanın diliyle konuşan otomasyon; diğer tarafta iş emirleri, stok ve maliyetle düşünen ERP.

Ankutsan'da bu iki dünyayı SAP S/4HANA, SAP MII ve PCO üzerinden Modbus haberleşmesiyle tüm fabrikalarda birbirine bağladık. Makina sayaçları, proses parametreleri ve enerji verisi artık ERP'ye elle değil, sahadan doğrudan akıyor. Bu süreçte en çok zorlandığımız yerler teknik olanlar değildi. Aşağıdaki dört ders, işe yeniden başlasam en baştan uygulayacağım şeyler.

## 1. Önce veri sözlüğünü ortak yaz

Üretimde "parti" ne demek, ERP'de ne demek? Bir operatör için "duruş" makinanın durduğu an, planlama için ise iş emrinin ilerlemediği süre olabilir. Aynı kelimeyi iki ekip farklı anlıyorsa entegrasyon da teknik olarak kusursuz ama iş açısından yanlış çalışır.

Bu yüzden ilk iş bir **ortak veri sözlüğü** oldu: her verinin adı, birimi, kaynağı, hangi anda üretildiği ve ERP'de neye karşılık geldiği. Sahadaki her makinayı S/4HANA'daki iş yeriyle eşleştirdik; her fabrikada aynı veri aynı isimle ve aynı birimle tanımlandı.

Bu sözlük bir kere yazılıp unutulan bir doküman değil. Yeni bir makina ya da yeni bir ölçüm eklendiğinde ilk güncellenen yer orası olmalı.

## 2. OT ağını BT'den ayır

Entegrasyon, üretim ağını internete ya da ofis ağına açmak anlamına gelmemeli. Fabrikadaki bir PLC, ofisteki bir dizüstü bilgisayarla aynı ağda olmamalı.

Bizim yaklaşımımız **katmanlı bir ağ yapısı** oldu: saha cihazları kendi ağında kalıyor, veri yalnızca tanımlı bir geçiş katmanından, PCO üzerinden yukarı çıkıyor. Bu katmanda kim neye erişebilir, hangi yönde veri akabilir, hepsi baştan belli. Mümkün olan her yerde veri **tek yönlü** akıyor: sahadan ERP'ye.

Bu ayrım entegrasyonu yavaşlatan bir engel gibi görünebilir. Ama bir fidye yazılımının ofisten üretim hattına sıçramasını engelleyen şey tam olarak bu ayrım.

## 3. Her şeyi değil, kararı etkileyen veriyi taşı

Bir makina saniyede onlarca sinyal üretebilir. Bunların hepsinin ERP'de yeri yok. ERP'yi bir veri çöplüğüne çevirmek hem sistemi yavaşlatır hem de kimsenin bakmadığı tablolar üretir.

Kendimize sorduğumuz soru şuydu: **"Bu veri hangi kararı değiştirecek?"** Üretim teyidi stok ve maliyeti etkiler, ERP'ye gitmeli. Duruş süresi ve nedeni verimlilik kararlarını etkiler, gitmeli. Enerji tüketimi birim maliyeti etkiler, gitmeli. Ama bir motorun her saniyelik sıcaklık değeri ERP'nin değil, izleme ve bakım sistemlerinin işi.

SAP MII burada kritik bir rol oynuyor: ham makina verisini alıp **iş olayına** çeviriyor. ERP'ye "sayaç 15.230 oldu" değil, "bu iş emri için 500 adet teyit edildi" bilgisi gidiyor.

## 4. Hata akışını baştan tasarla

Her şey çalışırken entegrasyon kolaydır. Asıl soru, bir şey bozulduğunda ne olacağı. Ağ kesilirse, ERP bakımdaysa, bir makina yanlış değer gönderirse veri ne olacak?

Bu soruların cevabı sonradan eklenemez, ilk günden mimaride olmalı:

- **Tamponlama:** Bağlantı koptuğunda veri kaybolmamalı; ara katmanda bekleyip bağlantı geldiğinde sırayla aktarılmalı.
- **Yeniden deneme:** Başarısız bir aktarım kendiliğinden tekrar denenmeli, ama aynı veri iki kez yazılmamalı.
- **Uyarı:** Haberleşme hatası ya da tutarsız bir değer, birinin fark etmesini beklemeden ilgili ekibe bildirilmeli.
- **Zaman senkronizasyonu:** Saha ve ERP aynı saati kullanmalı; yoksa olaylar yanlış vardiyaya ve yanlış iş emrine yazılır.

## Bugün neredeyiz?

Bu dört ilkeyle kurduğumuz yapı bugün tüm fabrikalarda canlı çalışıyor. Bir fabrikada kurgulanan PCO ve MII yapısı diğerlerine şablon olarak taşındı; bu sayede her yeni fabrika sıfırdan değil, hazır bir standarttan başladı.

> Veri sahada bir kez üretilir, bir daha elle girilmez.

En büyük kazanç, rakamlardan önce **güven** oldu. Üretim, planlama ve finans artık aynı veriye bakıyor ve aynı sonucu görüyor. Bundan sonraki adımlar, yani MES, kestirimci bakım ve yapay zekâ destekli analizler, bu güvenilir veri temelinin üzerine kurulacak.
