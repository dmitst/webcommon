let deck = [];
let thesaurus = new Map();

function serialize(map) {
  let r = "";
  map.forEach((value, key) => r += (r ? '\n' : '') + `${key}:${value}`);
  return r;
}

function saveDictionary() {
  let blob = new Blob([serialize(thesaurus)], {type: 'text/plain'})
  document.getElementById("saveLink").href = URL.createObjectURL(blob);
  document.getElementById("saveLink").download = "dictionary.txt"
}

function clearDictionary() {
  deck = [];
  thesaurus.clear();
  storeDictionary();
  showSize();
}

function copyDeck() {
  deck = shuffle(Array.from(thesaurus.keys()));
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // swap a[i] and a[j]
  }
  return array;
}

function recycleDictionary() {
  copyDeck();
  storeDictionary();
  showSize();
}

function showGame() {
  window.dispatchEvent(new Event("webcommon:showGame"));
  document.querySelector('.menu').style.display = 'none';
  document.querySelector('.gameTile').style.display = 'grid';
}

function showSize() {
  document.getElementById("dictionarySize").innerHTML = `${deck.length}/${thesaurus.size}`;
}

function showMenu() {
  showSize();
  document.querySelector('.menu').style.display = 'grid';
  document.querySelector('.gameTile').style.display = 'none';
}

function loadDictionary(e) {
  let fileName = e.target.files[0];
  if (fileName) {
    const fr = new FileReader();
    fr.onload = function () {
      parseDictionary(fr.result);
    }
    fr.readAsText(fileName);
  }
}

//Flashcards format is
//Noun: [der|die|das] noun/plural:translation
//Verb: verb/other forms for stark verbs:translation
//Expression: @expression:translation
//Comment: #comment
function parseDictionary(text) {
  const parseKey = resolveKeyParser();
  const lines = text.split(/\r\n|\n/);
  for (let i = 0; i !== lines.length; i++) {
    const line = lines[i].split(/\s*:\s*/, 2);
    const key = line[0].trim();
    if (key.startsWith('#')) {
      console.log(`comment: "${lines[i]}"`);
    } else if (line.length === 2) {
      const val = line[1].trim();
      const newKey = parseKey(key);
      if (newKey !== "") {
        thesaurus.set(newKey, val); // we prefer to override value from the new dictionary
      }
    } else if (key) {
      console.log(`error parsing line "${key}"`);
    }
  }
  copyDeck();
  storeDictionary();
  showSize();
}

function resolveKeyParser() {
  if (typeof keyParser === "undefined") {
    console.log("keyParser is not defined, using parseAsFlashcard");
    return parseAsFlashcard;
  }

  const parser = typeof keyParser === "string" ? globalThis[keyParser] : keyParser;
  if (typeof parser !== "function") {
    throw new Error(`keyParser "${keyParser}" does not resolve to a function.`);
  }
  console.log(`using keyParser ${keyParser}`);
  return parser;
}

function parseAsFlashcard(key) {
  if (key.startsWith('@')) {
    key = key.substring(1);
  }
  return key;
}

const pattern = /(?:der |die |das )?\s*([^\/( ]+)/;

function parseAsWord(key) {
  if (key.startsWith('@')) {
    console.log(`skipping expression <${key}>`);
    return ""
  } else {
    const k = key.toLowerCase().match(pattern);
    if (k) {
      return k[1];
    } else {
      console.log(`skipping broken expression <${key}>`);
      return "";
    }
  }
}

function readDictionary(name) {
  thesaurus = new Map(JSON.parse(localStorage.getItem(name + ".thesaurus")));
  deck = JSON.parse(localStorage.getItem(name + ".deck"));
  if (!thesaurus) {
    thesaurus = new Map();
    deck = [];
  }
  if (!deck) {
    copyDeck();
  }
}

function storeDictionary(name) {
  localStorage.setItem(name + ".deck", JSON.stringify(deck));
  localStorage.setItem(name + ".thesaurus", JSON.stringify(Array.from(thesaurus.entries())));
}

function httpGet(url) {
  const r = new XMLHttpRequest();
  r.open("GET", url, false);
  r.send(null);
  return r.responseText;
}

function loadSuppliedDictionary() {
  let d = document.getElementById("selectDictionary").value;
  console.log(`loading supplied dictionary ${d}`);
  document.getElementById("selectDictionary").value = "";
  let str = httpGet(`https://dmitst.github.io/webcommon/dictionaries/${d}`);
  parseDictionary(str);
}

function createKeyboard({parent, force=false, id="keyboard", keyHandler}) {
  const popup = document.createElement('div');
  popup.className = "keyboard-popup" + (force ? " keyboard-popup-force" : "");
  popup.id = id;

  const layout = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
    [ 'è', 'ö', 'ü', 'ä', 'ß']
  ];

  layout.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'row';

    row.forEach(key => {
      const button = document.createElement('button');
      button.id = `${id}-${key}`;
      button.textContent = key;
      button.onclick = () => keyHandler(key);
      rowDiv.appendChild(button);
    });

    popup.appendChild(rowDiv);
  });

  const lastRow = document.createElement('div');
  lastRow.className = 'row';
  parent.appendChild(popup);
  return lastRow;
}

window.onload = function () {
  document.getElementById('selectDictionary').addEventListener("change", loadSuppliedDictionary);
  document.getElementById('buttonUpload').addEventListener("change", loadDictionary);
  document.getElementById('linkSaveFile').addEventListener("click", saveDictionary);
  document.getElementById('buttonClean').addEventListener("click", clearDictionary);
  document.getElementById('buttonRecycle').addEventListener("click", recycleDictionary);
  document.getElementById('buttonBackToGame').addEventListener("click", showGame);
  readDictionary();
  showMenu();
}
