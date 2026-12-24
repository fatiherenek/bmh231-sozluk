# BMH231 Kavram Sözlüğü

- Öğrenci: Fatih Eren Ekinci
- Öğrenci Numarası: 16008125051
- Ders: BMH231 Web Programlama

BMH231 Web Programlama dersinde işlenen temel kavramları kavramlar.json üzerinden çekip kartlar halinde listeleyen tek sayfalık bir sözlük uygulamasıdır. Toplam 30 kavram yer alır ve kapsam Hafta 3–7 ile 9–12 arasındadır. Kullanıcılar terim ve tanımlarda büyük-küçük harf duyarsız arama yapabilir, hafta düğmeleriyle süzgeç uygulayabilir ve görünen kavram sayısını takip edebilir.

Canlı Site: https://fatiherenek.github.io/bmh231-sozluk/

Düz HTML, CSS ve JavaScript kullanıldı, herhangi bir framework yok.

## Özellikler
- kavramlar.json verilerinin fetch ile yüklenmesi ve kartların dinamik çizilmesi
- Terim ve tanımda büyük-küçük harf duyarsız arama
- Hafta düğmeleriyle süzgeç (Tümü varsayılan seçili, aktif düğmede .secili sınıfı)
- Arama ve hafta süzgecinin birlikte çalışması ve sonuç sayacı
- Sıralama seçimi (Varsayılan, A → Z, Z → A, Hafta artan/azalan)
- Düğmelerde :hover ve klavyeyle gezerken odak çerçevesi (:focus-visible)

## Dosya Yapısı
- index.html — Sayfa iskeleti, arama kutusu, hafta filtre çubuğu ve sıralama seçimi
- stil.css — Flexbox ve Grid düzeni, bej-kahve renkler ve .secili / odak stilleri
- betik.js — Veri çekme, arama-hafta süzgeci, sıralama ve kart oluşturma kodları
- kavramlar.json — Kavram kayıtları (id, terim, ingilizce, hafta, tanim, ornek)
- README.md — Proje bilgileri ve kullanım notları

## Yerelde Çalıştırma
Tarayıcıda doğrudan file:// ile açınca fetch güvenlik nedeniyle çalışmaz. Projeyi VS Code Live Server gibi yerel bir sunucu üzerinden açmalısın.

## Ek Özellik
- Sıralama açılır kutusu: Arama ve hafta süzgecinden sonra Türkçe harf duyarlı localeCompare (tr) ile alfabetik, hafta numarasına göre artan/azalan veya varsayılan sıraya göre listeler.
