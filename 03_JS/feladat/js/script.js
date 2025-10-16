/* ===== 1. Páros-e? ===== */
function isOdd(num) {
  if (num % 2 ===0) 
    return false;
  else 
    return true;
}

/* ===== 2. Nagybetűk száma ===== */
function countLowerCaseLetters(text) {
    let ujSzoveg = "";
    for (let i = 0; i < szoveg.length; i++) {
        if (text[i].toLowerCase() == "e" || text[i].toLowerCase() == "é") {
            ujSzoveg += "3";
        }
        else if (text[i].toLowerCase() == "o" || text[i].toLowerCase() == "ó" || text[i].toLowerCase() == "ö" || text[i].toLowerCase() == "ő") {
            ujSzoveg += "0";
        }
        else if (text[i].toLowerCase() == "a" || text[i].toLowerCase() == "á") {
            ujSzoveg += "4";
        }
        else if (text[i].toLowerCase() == "i" || txt[i].toLowerCase() == "í") {
            ujSzoveg += "1";
        }
        else {
            ujSzoveg += text[i];
        }
    }
    return ujSzoveg;
}


/* ===== 3. Aktuális hónap ===== */
function getCurrentMonth() {
  const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const d = new Date();
let name = month[d.getMonth()];
document.getElementById("now").innerHTML = name;
}

/* ----- Eredmények megjelenítése ----- */
window.addEventListener('DOMContentLoaded', () => {
  const ul = document.getElementById('results');
  const examples = [
    [`isOdd(7) → ${isOdd(7)}`],
    [`isOdd(12) → ${isOdd(12)}`],
    [`countLowerCaseLetters("Ez Egy Teszt") → ${countLowerCaseLetters("Ez Egy Teszt")}`],
    [`getCurrentYear() → ${getCurrentYear()}`],
  ];

  examples.forEach(([txt]) => {
    const li = document.createElement('li');
    li.textContent = txt;
    ul.appendChild(li);
  });
});
