(() => {
  
const risks = [
  {
    id: "R1",
    name: "Ransomware",
    probability: 4,
    impact: 5,
    description: "Złośliwe oprogramowanie może doprowadzić do zaszyfrowania centralnych baz danych oraz dokumentacji serwisowej. W rezultacie pracownicy mogą utracić dostęp do informacji niezbędnych do realizacji usług.",
    consequences: [
      "Niedostępność danych klientów i historii napraw.",
      "Zakłócenie pracy wszystkich oddziałów.",
      "Straty finansowe oraz wizerunkowe."
    ],
    controls: [
      "Regularne wykonywanie kopii zapasowych.",
      "Stosowanie systemów EDR na stacjach roboczych i serwerach.",
      "Regularne aktualizowanie systemów.",
      "Monitorowanie infrastruktury przez SOC."
    ],
    treatment: "Mitygacja"
  },
  {
    id: "R2",
    name: "Złośliwe oprogramowanie na urządzeniu klienta",
    probability: 3,
    impact: 4,
    description: "Urządzenie przekazane przez klienta do naprawy może być zainfekowane złośliwym oprogramowaniem. Podczas diagnostyki istnieje ryzyko przeniesienia infekcji na stanowisko serwisowe lub inne zasoby organizacji.",
    consequences: [
      "Zainfekowanie stanowisk diagnostycznych.",
      "Możliwość rozprzestrzenienia infekcji w oddziale.",
      "Zakłócenie realizacji usług serwisowych."
    ],
    controls: [
      "Izolowanie urządzeń klientów od sieci firmowej.",
      "Wykorzystywanie odseparowanych stanowisk diagnostycznych.",
      "Skanowanie nośników i plików.",
      "Monitorowanie aktywności urządzeń."
    ],
    treatment: "Mitygacja"
  },
  {
    id: "R3",
    name: "Phishing",
    probability: 2,
    impact: 3,
    description: "Pracownik może otrzymać wiadomość podszywającą się pod zaufaną osobę lub instytucję. Kliknięcie złośliwego odnośnika lub podanie danych logowania może doprowadzić do przejęcia konta.",
    consequences: [
      "Utrata danych uwierzytelniających.",
      "Nieautoryzowany dostęp do systemów.",
      "Możliwość dalszego rozprzestrzeniania ataku."
    ],
    controls: [
      "Szkolenia z zakresu cyberbezpieczeństwa.",
      "Uwierzytelnianie wieloskładnikowe MFA.",
      "Filtrowanie poczty elektronicznej.",
      "Monitorowanie podejrzanych logowań."
    ],
    treatment: "Mitygacja"
  },
  {
    id: "R4",
    name: "Atak na aplikację internetową",
    probability: 5,
    impact: 5,
    description: "Publicznie dostępne aplikacje organizacji, takie jak witryna internetowa lub portal partnerski, mogą zawierać podatności umożliwiające przeprowadzenie ataku i uzyskanie nieautoryzowanego dostępu.",
    consequences: [
      "Ujawnienie danych użytkowników.",
      "Modyfikacja lub usunięcie informacji.",
      "Niedostępność usług internetowych.",
      "Utrata zaufania klientów i partnerów."
    ],
    controls: [
      "Regularne aktualizacje aplikacji.",
      "Testy bezpieczeństwa i skanowanie podatności.",
      "Zapora WAF.",
      "Monitorowanie ruchu sieciowego i logów."
    ],
    treatment: "Mitygacja"
  },
  {
    id: "R5",
    name: "Awaria lub zakłócenie łączności",
    probability: 1,
    impact: 5,
    description: "Awaria infrastruktury sieciowej lub połączenia internetowego może uniemożliwić oddziałom komunikację z centralą oraz dostęp do centralnych systemów informatycznych.",
    consequences: [
      "Brak dostępu do systemów ERP/CRM.",
      "Problemy z obsługą zleceń serwisowych.",
      "Opóźnienia w realizacji usług."
    ],
    controls: [
      "Zapasowe łącza internetowe.",
      "Monitoring dostępności sieci.",
      "Redundancja kluczowych urządzeń sieciowych.",
      "Procedury pracy awaryjnej oddziałów."
    ],
    treatment: "Mitygacja"
  },
  {
    id: "R6",
    name: "Service disruption",
    probability: 5,
    impact: 1,
    description: "Czasowa niedostępność pojedynczej usługi informatycznej może utrudnić pracę wybranych pracowników, jednak nie musi bezpośrednio wpływać na funkcjonowanie całej organizacji.",
    consequences: [
      "Czasowe utrudnienia w pracy.",
      "Opóźnienia w realizacji wybranych zadań."
    ],
    controls: [
      "Monitoring dostępności usług.",
      "Procedury obsługi awarii.",
      "Mechanizmy przywracania usług.",
      "Dokumentowanie incydentów."
    ],
    treatment: "Akceptacja / Mitygacja"
  },
  {
    id: "R7",
    name: "Data loss",
    probability: 2,
    impact: 4,
    description: "Utrata danych może nastąpić wskutek awarii sprzętu, błędu pracownika, przypadkowego usunięcia plików lub nieprawidłowego działania systemów informatycznych.",
    consequences: [
      "Utrata historii napraw.",
      "Brak dostępu do dokumentacji klientów.",
      "Konieczność odtwarzania danych.",
      "Zakłócenie działalności organizacji."
    ],
    controls: [
      "Regularne wykonywanie kopii zapasowych.",
      "Testowanie procesu odtwarzania danych.",
      "Kontrola dostępu do baz danych.",
      "Monitorowanie operacji na plikach."
    ],
    treatment: "Mitygacja"
  }
];


  let selectedRisk = null;

  function getRiskLevel(score) {
    if (score <= 3) return "Niski";
    if (score <= 6) return "Średni";
    if (score <= 12) return "Wysoki";
    return "Krytyczny";
  }

  function renderList() {
    const list = document.getElementById("risk-list");

    if (!list) return;

    list.innerHTML = "";

    risks.forEach(risk => {
      const button = document.createElement("button");

      button.className = "risk-item";
      button.textContent = risk.id + " – " + risk.name;

      button.addEventListener("click", () => {
        selectedRisk = risk;
        render();
      });

      list.appendChild(button);
    });
  }

  function renderMatrix() {
    const matrix = document.getElementById("risk-matrix");

    if (!matrix) return;

    matrix.innerHTML = "";
    matrix.classList.toggle("has-selection", selectedRisk !== null);

    const corner = document.createElement("div");
    corner.className = "matrix-cell axis";
    corner.textContent = "P / I";
    matrix.appendChild(corner);

    for (let impact = 1; impact <= 5; impact++) {
      const cell = document.createElement("div");

      cell.className = "matrix-cell axis";
      cell.textContent = impact;

      matrix.appendChild(cell);
    }

    for (let probability = 5; probability >= 1; probability--) {
      const label = document.createElement("div");

      label.className = "matrix-cell axis";
      label.textContent = probability;

      matrix.appendChild(label);

      for (let impact = 1; impact <= 5; impact++) {
        const score = probability * impact;
        const level = getRiskLevel(score);

        const cell = document.createElement("div");

        cell.className = "matrix-cell " + level.toLowerCase();
        cell.textContent = score;

        if (
          selectedRisk &&
          selectedRisk.probability === probability &&
          selectedRisk.impact === impact
        ) {
          cell.classList.add("selected");
        }

        matrix.appendChild(cell);
      }
    }
  }

  function renderInfo() {
    const info = document.getElementById("selected-info");

    if (!info) return;

    if (!selectedRisk) {
      info.textContent = "Wybierz ryzyko z listy.";
      return;
    }

    const score = selectedRisk.probability * selectedRisk.impact;
    const level = getRiskLevel(score);

    info.textContent =
      selectedRisk.id + " | " +
      selectedRisk.name +
      " | Prawdopodobieństwo: " + selectedRisk.probability +
      " | Konsekwencje: " + selectedRisk.impact +
      " | Ryzyko: " + score +
      " | Poziom ryzyka: " + level;
  }

function renderDetails() {
  const details = document.getElementById("risk-details");

  if (!details) return;

  if (!selectedRisk) {
    details.textContent = "Wybierz ryzyko z listy, aby zobaczyć jego szczegóły.";
    return;
  }

  details.innerHTML = "";

  function addSection(title, content) {
    const section = document.createElement("div");
    section.className = "risk-detail-section";

    const heading = document.createElement("h4");
    heading.textContent = title;
    section.appendChild(heading);

    const body = document.createElement("div");
    body.textContent = content;
    section.appendChild(body);

    details.appendChild(section);
  }

  function addList(title, items) {
    const section = document.createElement("div");
    section.className = "risk-detail-section";

    const heading = document.createElement("h4");
    heading.textContent = title;
    section.appendChild(heading);

    const list = document.createElement("ul");

    items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    section.appendChild(list);
    details.appendChild(section);
  }

  const score =
    selectedRisk.probability * selectedRisk.impact;

  const heading = document.createElement("h3");
  heading.textContent =
    "Szczegóły ryzyka " +
    selectedRisk.id + " – " + selectedRisk.name;

  details.appendChild(heading);

  const scoreInfo = document.createElement("p");
  scoreInfo.textContent =
    "Wynik: " + score + "/25 | " +
    "Prawdopodobieństwo: " + selectedRisk.probability +
    " | Konsekwencje: " + selectedRisk.impact;

  details.appendChild(scoreInfo);

  addSection(
    "Opis zagrożenia",
    selectedRisk.description
  );

  addList(
    "Możliwe konsekwencje",
    selectedRisk.consequences
  );

  addList(
    "Proponowane mechanizmy zabezpieczeń",
    selectedRisk.controls
  );

  addSection(
    "Sposób zarządzania ryzykiem",
    selectedRisk.treatment
  );
}


  function render() {
    document.querySelectorAll(".risk-item").forEach((button, index) => {
      button.classList.toggle("active", risks[index] === selectedRisk);
    });

    renderMatrix();
    renderInfo();
    renderDetails();
  }

  function init() {
    const list = document.getElementById("risk-list");
    const matrix = document.getElementById("risk-matrix");
    const info = document.getElementById("selected-info");
    const details = document.getElementById("risk-details");

    // Sprawdzenie wymaganych elementów HTML
    if (!list || !matrix || !info || !details) {
  console.error("Risk Register: Missing HTML elements.");
  return;
}

    // Listener dodawany tylko jeden raz
    matrix.addEventListener("click", () => {
      matrix.classList.remove("has-selection");
    });

    renderList();
    renderMatrix();
    renderInfo();
  }

  // Bezpieczna inicjalizacja DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
