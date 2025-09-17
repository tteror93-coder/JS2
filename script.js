const output = document.getElementById("output");

// Funksjon for å skrive ut tekst
function skriv(tekst) {
  output.textContent += tekst + "\n";
}

// ====================== Oppgave 1: Array-operasjoner ======================
const tall = [12, 5, 8, 130, 44, 8, 5, 130];

skriv("Oppgave 1:");
skriv("a) Elementene i rekkefølge:");
for (let i = 0; i < tall.length; i++) skriv(tall[i]);

skriv("\nb) Elementene fra siste til første:");
for (let i = tall.length - 1; i >= 0; i--) skriv(tall[i]);

skriv("\nc) Indeksert utskrift:");
for (let i = 0; i < tall.length; i++) skriv(`${i}: ${tall[i]}`);

let sum = 0;
for (let i = 0; i < tall.length; i++) sum += tall[i];
let snitt = sum / tall.length;
skriv("\nd) Sum og gjennomsnitt:");
skriv("Sum: " + sum);
skriv("Snitt: " + snitt);

// ====================== Oppgave 2: Funksjoner med array ======================
skriv("\nOppgave 2:");

function minVerdi(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) if (arr[i] < min) min = arr[i];
  return min;
}

function maxVerdi(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i];
  return max;
}

function kvadrater(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) res.push(arr[i] * arr[i]);
  return res;
}

function partall(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) if (arr[i] % 2 === 0) res.push(arr[i]);
  return res;
}

function finnIndeks(arr, verdi) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === verdi) return i;
  return -1;
}

function utenDuplikater(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let finnes = false;
    for (let j = 0; j < res.length; j++) {
      if (arr[i] === res[j]) { finnes = true; break; }
    }
    if (!finnes) res.push(arr[i]);
  }
  return res;
}

skriv("a) Min: " + minVerdi(tall) + ", Max: " + maxVerdi(tall));
skriv("b) Kvadrater: " + kvadrater(tall));
skriv("c) Partall: " + partall(tall));
skriv("d) Første indeks av 130: " + finnIndeks(tall, 130));
skriv("e) Uten duplikater: " + utenDuplikater(tall));

// ====================== Oppgave 3: Karakterer ======================
skriv("\nOppgave 3:");

const karakterer = [72, 88, 95, 40, 67, 88, 100, 53, 79, 95];

function gjennomsnitt(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  return sum / arr.length;
}

function tellUnder(arr, grense) {
  let teller = 0;
  for (let i = 0; i < arr.length; i++) if (arr[i] < grense) teller++;
  return teller;
}

function tellOverEllerLik(arr, grense) {
  let teller = 0;
  for (let i = 0; i < arr.length; i++) if (arr[i] >= grense) teller++;
  return teller;
}

function tilBokstav(karakter) {
  if (karakter >= 90) return "A";
  else if (karakter >= 80) return "B";
  else if (karakter >= 70) return "C";
  else if (karakter >= 60) return "D";
  else return "F";
}

function bokstavArray(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) res.push(tilBokstav(arr[i]));
  return res;
}

function treHoyeste(arr) {
  let kopi = [...arr];
  let res = [];
  for (let i = 0; i < 3; i++) {
    let maks = maxVerdi(kopi);
    res.push(maks);
    kopi = kopi.filter(x => x !== maks);
  }
  return res;
}

skriv("a) Gjennomsnitt: " + gjennomsnitt(karakterer));
skriv("   Min: " + minVerdi(karakterer));
skriv("   Max: " + maxVerdi(karakterer));

skriv("b) Under 50: " + tellUnder(karakterer, 50));
skriv("   ≥ 80: " + tellOverEllerLik(karakterer, 80));

skriv("c ii) Bokstavkarakterer: " + bokstavArray(karakterer));
skriv("c iii) Tre høyeste poengsummer: " + treHoyeste(karakterer));
