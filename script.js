const brewMethods = {
  v60: {
    title: "V60",
    profile: "Clarity tinggi",
    ratio: 16,
    ratioLabel: "1:16",
    grind: "Medium-fine",
    temp: "92-94 C",
    time: "2:45-3:15",
    description:
      "Metode filter dengan kejernihan rasa tinggi untuk menonjolkan karakter origin dan kompleksitas aromatik.",
    steps: [
      "Bilas paper filter dan panaskan server.",
      "Masukkan kopi, ratakan bed, lalu mulai bloom 30-40 detik.",
      "Tuang air bertahap dengan aliran stabil sampai target berat tercapai.",
      "Biarkan drawdown selesai, lalu sajikan."
    ]
  },
  frenchpress: {
    title: "French Press",
    profile: "Body penuh",
    ratio: 15,
    ratioLabel: "1:15",
    grind: "Coarse",
    temp: "93-95 C",
    time: "4:00",
    description:
      "Body lebih penuh dengan mouthfeel kaya, ideal untuk kopi bernuansa nutty, chocolate, dan profil rasa yang menenangkan.",
    steps: [
      "Masukkan kopi kasar ke dalam French Press yang sudah dipanaskan.",
      "Tuang seluruh air, aduk perlahan, lalu diamkan 4 menit.",
      "Pecah crust di permukaan jika perlu dan buang foam tipis.",
      "Tekan plunger perlahan lalu tuang semua seduhan ke server."
    ]
  },
  aeropress: {
    title: "Aeropress",
    profile: "Fleksibel & presisi",
    ratio: 14,
    ratioLabel: "1:14",
    grind: "Medium",
    temp: "85-92 C",
    time: "1:45-2:15",
    description:
      "Metode serbaguna dengan keseimbangan sweetness dan body, ideal untuk resep cepat yang tetap presisi.",
    steps: [
      "Pasang kertas filter dan bilas, lalu siapkan Aeropress.",
      "Masukkan kopi dan tuang air sesuai resep, aduk 8-10 detik.",
      "Tunggu sebentar hingga ekstraksi merata.",
      "Press perlahan selama 25-35 detik sampai selesai."
    ]
  },
  tubruk: {
    title: "Tubruk",
    profile: "Praktis & klasik",
    ratio: 18,
    ratioLabel: "1:18",
    grind: "Medium-coarse",
    temp: "90-94 C",
    time: "3:30-4:00",
    description:
      "Metode tradisional yang sederhana, berkarakter tegas, dan relevan untuk rutinitas harian.",
    steps: [
      "Masukkan kopi ke gelas, lalu tuang air panas sampai target volume.",
      "Aduk singkat agar bubuk kopi basah merata.",
      "Diamkan hingga partikel turun ke dasar gelas.",
      "Minum perlahan tanpa mengaduk ulang agar ampas tetap di bawah."
    ]
  }
};

const flavorDatabase = [
  {
    name: "Gayo Washed",
    notes: ["chocolate", "spicy"],
    description: "Untuk penikmat body bulat dengan nuansa herbal dan cokelat pekat yang rapi."
  },
  {
    name: "Kintamani Honey",
    notes: ["citrus", "fruity"],
    description: "Segar, manis, dan tepat bagi pencinta kopi cerah khas Bali."
  },
  {
    name: "Toraja Natural",
    notes: ["spicy", "chocolate"],
    description: "Kompleks, sedikit earthy, dengan manis gelap dan karakter akhir yang panjang."
  },
  {
    name: "Ethiopia Light Roast",
    notes: ["floral", "fruity", "citrus"],
    description: "Jasmine, berry, dan acidity cerah untuk pencinta clean cup yang ekspresif."
  },
  {
    name: "Brazil Medium Roast",
    notes: ["nutty", "chocolate"],
    description: "Karakter nyaman dan stabil, cocok untuk espresso blend maupun manual brew harian."
  },
  {
    name: "Colombia Washed",
    notes: ["nutty", "citrus", "chocolate"],
    description: "Seimbang, manis karamel, dan mudah diterima oleh berbagai preferensi rasa."
  }
];

const quizRecommendations = {
  clean: {
    slow: {
      beginner: "Mulailah dengan Kintamani atau Colombia menggunakan V60 untuk memahami profil rasa cerah dengan struktur yang jelas.",
      explorer: "Ethiopia light roast dengan V60 ideal untuk mengejar clarity, floral notes, dan kompleksitas aromatik.",
      nerd: "Pilih Ethiopia washed atau Kintamani honey, lalu eksplor variasi suhu untuk membaca detail rasa secara lebih presisi."
    },
    practical: {
      beginner: "Aeropress dengan Colombia washed memberikan hasil bersih dan konsisten dengan proses yang efisien.",
      explorer: "Aeropress dengan Kintamani cocok untuk cangkir cerah yang tetap praktis disiapkan.",
      nerd: "Gunakan Aeropress dengan teknik bypass untuk mengontrol clarity dan intensitas secara lebih akurat."
    },
    milk: {
      beginner: "Colombia medium roast sesuai untuk basis kopi susu yang tetap menjaga karakter rasa tetap bersih.",
      explorer: "Brazil-Colombia blend memberi keseimbangan acidity dan sweetness yang tetap hadir di dalam susu.",
      nerd: "Gunakan roast medium-light agar note caramel dan citrus tetap terbaca saat dipadukan dengan susu."
    }
  },
  bold: {
    slow: {
      beginner: "French Press dengan Gayo atau Toraja adalah titik awal yang solid untuk profil rasa tegas dan memuaskan.",
      explorer: "Toraja natural di French Press memberikan body tebal dengan karakter spicy yang menonjol.",
      nerd: "Eksplor rasio yang lebih rapat di French Press dengan medium-dark roast untuk memperoleh body maksimal."
    },
    practical: {
      beginner: "Tubruk atau Aeropress dengan Gayo cocok untuk profil rasa kuat tanpa kebutuhan alat yang kompleks.",
      explorer: "Tubruk dengan Robusta fine blend menghadirkan karakter tegas dengan identitas lokal yang kuat.",
      nerd: "Gunakan Aeropress dengan dosis lebih tinggi untuk cangkir pekat yang tetap terkendali."
    },
    milk: {
      beginner: "Robusta blend atau Brazil dark roast sesuai untuk kebutuhan kopi susu harian dengan rasa yang tetap hadir.",
      explorer: "Blend Toraja-Brazil memberikan karakter chocolate pekat dan crema yang lebih stabil.",
      nerd: "Roast medium-dark dengan body tinggi akan bertahan lebih baik dalam minuman berbasis susu."
    }
  },
  sweet: {
    slow: {
      beginner: "Mulailah dengan honey process seperti Kintamani atau Flores menggunakan V60 untuk rasa manis yang mudah dikenali.",
      explorer: "Ethiopia natural di V60 menghadirkan rasa berry manis dengan aroma yang sangat ekspresif.",
      nerd: "Gunakan light roast natural dengan bloom lebih panjang untuk mengangkat sweetness yang lebih matang."
    },
    practical: {
      beginner: "Aeropress dengan honey process memberikan cangkir manis tanpa teknik yang terlalu kompleks.",
      explorer: "Aeropress inverted efektif untuk mengejar fruity sweetness yang lebih padat.",
      nerd: "Eksplor bypass dan agitasi rendah untuk mempertahankan note manis yang tetap bersih."
    },
    milk: {
      beginner: "Brazil medium roast atau honey process sesuai untuk kopi susu dengan kesan manis alami.",
      explorer: "Pilih blend caramel-fruity agar rasa susu dan kopi sama-sama tetap menonjol.",
      nerd: "Gunakan roast medium dengan sweetness dominan agar kopi susu terasa lebih kompleks."
    }
  }
};

const brewButtons = document.querySelectorAll(".brew-tab");
const brewTitle = document.getElementById("brew-title");
const brewProfile = document.getElementById("brew-profile");
const brewRatio = document.getElementById("brew-ratio");
const brewGrind = document.getElementById("brew-grind");
const brewTemp = document.getElementById("brew-temp");
const brewTime = document.getElementById("brew-time");
const brewDescription = document.getElementById("brew-description");
const brewSteps = document.getElementById("brew-steps");

function renderBrewMethod(methodKey) {
  const method = brewMethods[methodKey];

  if (!method) {
    return;
  }

  brewButtons.forEach((button) => {
    const isActive = button.dataset.method === methodKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  brewTitle.textContent = method.title;
  brewProfile.textContent = method.profile;
  brewRatio.textContent = method.ratioLabel;
  brewGrind.textContent = method.grind;
  brewTemp.textContent = method.temp;
  brewTime.textContent = method.time;
  brewDescription.textContent = method.description;
  brewSteps.innerHTML = method.steps.map((step) => `<li>${step}</li>`).join("");
}

brewButtons.forEach((button) => {
  button.addEventListener("click", () => renderBrewMethod(button.dataset.method));
});

const calculatorForm = document.getElementById("calculator-form");
const calcMethod = document.getElementById("calc-method");
const calcCups = document.getElementById("calc-cups");
const calcStrength = document.getElementById("calc-strength");
const calcResult = document.getElementById("calc-result");

function calculateRecipe() {
  const method = brewMethods[calcMethod.value];
  const cups = Math.max(1, Number(calcCups.value) || 1);
  const strengthAdjustments = {
    bright: 1,
    balanced: 0,
    bold: -1
  };
  const ratio = Math.max(method.ratio + (strengthAdjustments[calcStrength.value] ?? 0), 10);
  const waterMl = cups * 240;
  const coffeeGrams = Math.round((waterMl / ratio) * 10) / 10;
  const ratioLabel = `1:${ratio}`;

  calcResult.innerHTML = `
    <strong>${coffeeGrams} g kopi</strong>
    <span>${waterMl} ml air, target seduh ${method.time}, rasio ${ratioLabel}</span>
  `;
}

calculatorForm.addEventListener("input", calculateRecipe);

const flavorButtons = document.querySelectorAll(".chip");
const flavorResults = document.getElementById("flavor-results");
const selectedNotes = new Set(["chocolate"]);

function renderFlavorMatches() {
  const matches = flavorDatabase
    .map((coffee) => {
      const score = coffee.notes.filter((note) => selectedNotes.has(note)).length;
      return { ...coffee, score };
    })
    .filter((coffee) => coffee.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (matches.length === 0) {
    flavorResults.innerHTML = `
      <article class="match-card">
        <strong>Belum ada rekomendasi spesifik</strong>
        <p>Pilih setidaknya satu flavor note untuk melihat rekomendasi kopi yang paling relevan.</p>
      </article>
    `;
    return;
  }

  flavorResults.innerHTML = matches
    .map(
      (match) => `
        <article class="match-card">
          <strong>${match.name}</strong>
          <p>${match.description}</p>
        </article>
      `
    )
    .join("");
}

flavorButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("is-selected")));
  button.addEventListener("click", () => {
    const note = button.dataset.note;

    if (selectedNotes.has(note)) {
      selectedNotes.delete(note);
      button.classList.remove("is-selected");
    } else {
      selectedNotes.add(note);
      button.classList.add("is-selected");
    }

    button.setAttribute("aria-pressed", String(selectedNotes.has(note)));
    renderFlavorMatches();
  });
});

const quizForm = document.getElementById("quiz-form");
const quizTaste = document.getElementById("quiz-taste");
const quizStyle = document.getElementById("quiz-style");
const quizLevel = document.getElementById("quiz-level");
const quizResult = document.getElementById("quiz-result");

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const recommendation =
    quizRecommendations[quizTaste.value]?.[quizStyle.value]?.[quizLevel.value] ??
    "Mulailah dengan roast medium dan metode seduh yang paling sesuai dengan rutinitas Anda.";

  quizResult.innerHTML = `
    <strong>Rekomendasi untuk Anda</strong>
    <span>${recommendation}</span>
  `;
});

const revealTargets = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((target) => revealObserver.observe(target));

function revealHashTarget() {
  if (!window.location.hash) {
    return;
  }

  const target = document.querySelector(window.location.hash);

  if (target?.classList.contains("reveal")) {
    target.classList.add("is-visible");
    revealObserver.unobserve(target);
  }
}

window.addEventListener("hashchange", revealHashTarget);
revealHashTarget();

const yearLabel = document.getElementById("current-year");
yearLabel.textContent = `\u00A9 ${new Date().getFullYear()} Koppi Atlas`;

renderBrewMethod("v60");
calculateRecipe();
renderFlavorMatches();
