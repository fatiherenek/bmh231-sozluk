let kavramlar = [];

const durumIletisi = document.createElement("p");
durumIletisi.id = "durum-iletisi";

const anaAlan = document.querySelector("main");
if (anaAlan && anaAlan.parentNode) {
  anaAlan.parentNode.insertBefore(durumIletisi, anaAlan);
}
const aramaKutusu = document.getElementById("arama-kutusu");
aramaKutusu.addEventListener("input", () => { console.log(aramaKutusu.value); });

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
    durumIletisi.textContent = "";
    kartlariCiz(kavramlar);
  } catch (hata) {
    durumIletisi.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
    console.error("Veri çekilemedi:", hata);
  }
}

kavramlariYukle();
