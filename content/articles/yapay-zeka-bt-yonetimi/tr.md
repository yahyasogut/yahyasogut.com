---
title: Kurumsal BT'de Yapay Zekâ — Nereden Başlamalı?
date: 2026-10-12
summary: Yapay zekâ projelerinin çoğu araçla değil, doğru problemi seçmekle başlar. Kurum içi GPT platformumuz ANKAGPT'yi kurarken öğrendiğim beş ders, BT yöneticisi gözüyle.
tags: [Yapay Zekâ, BT Yönetimi, Bilgi Yönetimi, Veri Güvenliği]
linkedin: false  # LinkedIn'de paylaşmak istediğinde true yap
---
Kurumlarda yapay zekâ konuşulmaya başlandığında ilk soru genellikle "Hangi aracı alalım?" oluyor. Oysa o soru sorulduğunda çalışanların bir kısmı çoktan bir yapay zekâ aracı kullanmaya başlamış oluyor; çoğu zaman da kurum verisini farkında olmadan dış servislere taşıyarak.

Ankutsan'da bu ihtiyaca yasaklarla değil, kuruma ait bir platformla cevap verdik: yerel sistemde çalışan, kurumun bilgi hafızasını yetki bazlı erişilebilir kılan **ANKAGPT**. Bu süreçte öğrendiğim beş dersi, aynı yolun başındaki BT yöneticileri için paylaşıyorum.

## 1. Önce problemi seç, sonra aracı

Yapay zekâ bir çözüm arayan teknoloji olarak başlarsa ortaya etkileyici bir demo çıkar, ama kimse kullanmaz. Doğru başlangıç noktası, zaman kaybettiren, tekrar eden ve ölçülebilir bir iş bulmak.

Bizim için bu iş belliydi: **doğru bilgiye ulaşmak.** Prosedürler, talimatlar, teknik dokümanlar ve kullanım kılavuzları farklı sistemlere dağılmıştı. Bir çalışanın bir prosedürü bulması ya da bir sistemin nasıl kullanıldığını öğrenmesi gereğinden uzun sürüyordu. Teknoloji ikinci sırada geldi.

## 2. Veriyi ve güvenliği ilk gün düşün

Hangi veri modele gidecek, nerede saklanacak, kim erişebilecek? Bu sorular sonradan değil, ilk gün cevaplanmalı. Çünkü yapay zekâ projesi aslında bir **veri projesi**.

Bizim kararımız net oldu: kurum verisi kurum dışına çıkmayacak. ANKAGPT bu yüzden **yerel sistemde** çalışıyor; model de veri de kurum altyapısında. Mimariyi ISO 27001 bilgi güvenliği gereklilikleri ve veri güvenliği politikalarımız düşünülerek kurguladık. Bu kararı baştan vermek, sonraki her adımı kolaylaştırdı; çünkü "bu veriyi buraya koyabilir miyiz?" sorusu her seferinde yeniden tartışılmadı.

## 3. Yetki, bilgi kadar önemlidir

Kurumsal bir asistanın en büyük riski, herkese her şeyi söylemesi. Finans ekibinin bir dokümanı, sahadaki bir çalışanın sorusuna cevap olarak çıkmamalı.

Bu yüzden ANKAGPT'yi **yetki bazlı** kurguladık: kullanıcı yalnızca kendi yetkisi dahilindeki bilgiye ulaşabiliyor. Asistanı akıllı yapan şey modelin büyüklüğü değil, doğru kişiye doğru bilgiyi vermesi. Kaynak göstermek de bu güvenin parçası: kullanıcı cevabın hangi dokümana dayandığını görebildiğinde ona güveniyor.

## 4. Küçük başla, hızlı öğren

İlk günden tüm kurumu kapsayan bir yapay zekâ projesi, büyük ihtimalle hiç bitmeyen bir proje olur. Tek bir alan, tek bir doküman seti, kısa bir pilot süresi çok daha fazlasını öğretir.

Pilot döneminde en değerli girdi kullanıcıların sorduğu sorulardı. Hangi sorulara iyi cevap veriliyor, hangilerinde bilgi eksik, hangi dokümanlar güncel değil; bunların hepsi ancak gerçek kullanımla ortaya çıkıyor. Platformu bir proje olarak değil, **sürekli gelişen bir ürün** olarak ele almak bu yüzden önemli.

## 5. Çalışanın olduğu yere git

Masa başında çalışanlar için bir web arayüzü yeterli olabilir. Ama üretimde, sahada ya da vardiyada çalışan biri bilgisayar başına geçip bir sisteme giriş yapmaz.

Bu yüzden aynı mimarinin bir sonraki adımı bir **WhatsApp robotu**: çalışanlar prosedürlere, BT destek süreçlerine ve kurumsal bilgilere zaten her gün kullandıkları kanaldan ulaşabilecek. Kanal değişiyor ama kurallar değişmiyor; robot da web arayüzüyle aynı yetki ve güvenlik kurallarına tabi olacak.

## Sonuç

> Teknoloji hızlandırır; yönü insanlar belirler.

Yapay zekâ bir proje değil, kurumun yeni bir çalışma alışkanlığı. Başarıyı belirleyen şey seçilen model değil; doğru problemi seçmek, veriyi korumak, yetkiyi doğru kurmak ve kullanıcıyı dinleyerek geliştirmeye devam etmek. ANKAGPT'de bugün geldiğimiz nokta bir son değil, bu alışkanlığın başlangıcı.
