let kavramlar = [];

const durumIletisi = document.createElement("p");
durumIletisi.id = "durum-iletisi";

const anaAlan = document.querySelector("main");
if (anaAlan && anaAlan.parentNode) {
  anaAlan.parentNode.insertBefore(durumIletisi, anaAlan);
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
    console.log(kavramlar);
  } catch (hata) {
    durumIletisi.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
    console.error("Veri çekilemedi:", hata);
  }
}

kavramlariYukle();
