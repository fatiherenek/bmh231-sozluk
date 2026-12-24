let kavramlar = [];
let seciliHafta = "tumu";

const durumIletisi = document.createElement("p");
durumIletisi.id = "durum-iletisi";

const anaAlan = document.querySelector("main");
if (anaAlan && anaAlan.parentNode) {
  anaAlan.parentNode.insertBefore(durumIletisi, anaAlan);
}

const aramaKutusu = document.getElementById("arama-kutusu");
const filtreDugmeleri = document.querySelectorAll(".filtre-cubugu button");
const siralamaSecimi = document.getElementById("siralama-secimi");

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const bulunanlar = kavramlar.filter(function (kavram) {
    const haftaUyuyor = seciliHafta === "tumu" || kavram.hafta === seciliHafta;

    const terim = kavram.terim.toLocaleLowerCase("tr");
    const tanim = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUyuyor = terim.includes(aranan) || tanim.includes(aranan);

    return haftaUyuyor && aramaUyuyor;
  });

  const siralama = siralamaSecimi.value;
  if (siralama === "az") {
    bulunanlar.sort(function (a, b) {
      return a.terim.localeCompare(b.terim, "tr");
    });
  } else if (siralama === "za") {
    bulunanlar.sort(function (a, b) {
      return b.terim.localeCompare(a.terim, "tr");
    });
  } else if (siralama === "hafta-artan") {
    bulunanlar.sort(function (a, b) {
      return a.hafta - b.hafta;
    });
  } else if (siralama === "hafta-azalan") {
    bulunanlar.sort(function (a, b) {
      return b.hafta - a.hafta;
    });
  }

  kartlariCiz(bulunanlar);

  if (bulunanlar.length === 0) {
    durumIletisi.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durumIletisi.textContent = bulunanlar.length + " kavram gösteriliyor";
  }
}

aramaKutusu.addEventListener("input", listeyiGuncelle);
siralamaSecimi.addEventListener("change", listeyiGuncelle);

for (const dugme of filtreDugmeleri) {
  dugme.addEventListener("click", function () {
    for (const d of filtreDugmeleri) {
      d.classList.remove("secili");
    }
    dugme.classList.add("secili");

    const metin = dugme.textContent.trim();
    if (metin === "Tümü") {
      seciliHafta = "tumu";
    } else if (metin.startsWith("Hafta ")) {
      seciliHafta = Number(metin.replace("Hafta ", ""));
    } else {
      return;
    }

    listeyiGuncelle();
  });
}

function kartlariCiz(liste) {
  const kapsayici = document.getElementById("kart-listesi");
  if (!kapsayici) return;

  kapsayici.textContent = "";

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";

    const ingilizceSpan = document.createElement("span");
    ingilizceSpan.className = "ingilizce";
    ingilizceSpan.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizceSpan);

    const haftaP = document.createElement("p");
    haftaP.className = "etiket";
    haftaP.textContent = "Hafta " + kavram.hafta;

    const tanimP = document.createElement("p");
    tanimP.textContent = kavram.tanim;

    const ornekP = document.createElement("p");
    ornekP.className = "ornek";

    const ornekEtiket = document.createElement("strong");
    ornekEtiket.textContent = "Örnek: ";

    ornekP.appendChild(ornekEtiket);
    ornekP.appendChild(document.createTextNode(kavram.ornek));

    kart.appendChild(baslik);
    kart.appendChild(haftaP);
    kart.appendChild(tanimP);
    kart.appendChild(ornekP);

    kapsayici.appendChild(kart);
  }
}

async function kavramlariYukle() {
  durumIletisi.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }
    kavramlar = await yanit.json();
    listeyiGuncelle();
  } catch (hata) {
    durumIletisi.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
    console.error("Veri çekilemedi:", hata);
  }
}

kavramlariYukle();
