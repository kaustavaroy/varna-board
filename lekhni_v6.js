
/*
File:   lekhni.js
Desc:   varna keys and board templates
Auth:   kaustava roy
Date:   June 21, 2021; international yoga day
Ver0:   2021.02.00; year.quarter.revision
*/


/*
Copyright (c) 2021 Kaustava Roy, Payal Roy & Sons. All Rights Reserved.
Permission to use, copy, modify, and distribute this software and its documentation
for educational, research, and not-for-profit purposes, without fee and without
a signed licencsing agreement is hereby granted provided the above copyright
notice, this paragraph, and following two paragraphs appear in all copies, modifications
and distributions. Contact kaustava.roy@gmail.com for commercial licencsing opportunities.

In no event shall the copyright holders be liable to any party for direct, indirect,
special, incidental, or consequential damages, including lost profits, arising out
of the use of this software and its documentation, even if the copyright owners have
been advised of the possibility of such damages.

The copyright holders specifically disclaims any warranties, including but not limited to,
the implied warranties of merchantability and fitness for a particular purpose. The software
and accompanying documentation, if any, provided hereunder is provided "as is". The copyright
holders have no obligation to provide maintenance, support, updates, enhancements, or
modifications.
*/

// 1. Create template for hexagonal varna key; use '$' prefix for template names
const $vkey = document.createElement('template');
$vkey.innerHTML = `
<div class="vwrap">
  <div class="vkey">
    <div class="caption n0"></div>
    <div class="caption n1"></div>
	<div class="caption nx"></div>
    <div class="caption n2"></div>
    <div class="caption n3"></div>
  </div>
  <div class="caption vball"></div>
</div>
<style>
  .vwrap {
    position: relative;
    height: var(--key-size, 48px);
    width: var(--key-size, 48px);
  }

  .vkey {
    position: relative;
    height: var(--key-size, 48px);
    width: var(--key-size, 48px);
    box-sizing: border-box;
    border: black 0px solid;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    background-color: rgba(250,0,100,0.8);
    /*background-image: linear-gradient(180deg, #C61657 0%, #A61657 74%);*/
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }
  .vkey:hover, .vball:hover {
    cursor: pointer;
  }
  .caption {
    font-size: calc(var(--key-size, 48px) * 0.2);
    font-weight: 300;
    font-family: 'Noto Sans', sans-serif;
  }

  .caption:not(.vball) {
    visibility: hidden;
    pointer-events: none;
  }

  .n0, .n1, .nx, .n2, .n3 {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 18%;
    color: white;
    line-height: 1;
    text-align: center;
    white-space: nowrap;
  }
  
  .n2 {
    font-size: calc(var(--key-size, 48px) * 0.2);
  }
  
  .n0, .n1 { top: 14%; width: 32%;}
  .n0 { left: 9%;}
  .n1 { right: 9%;}
  .nx, .n2, .n3 { bottom: 11%; width: 30%;}
  .nx { left: 0%;}
  .n2 { left: 35%;}
  .n3 { right: 0%;}

  .vball {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50%;
    height: 50%;
    box-sizing: border-box;
    background-color: rgba(0,0,0,0.2);
    border-radius: 50%;
    text-align: center;
    line-height: 1;
    color: white;
    font-size: calc(var(--key-size, 48px) * 0.4);
    font-weight: 400;
    transform: translate(-50%, -50%);
    z-index: 1;
  }
    
</style>
`;

//  ् - halanth allows creation of conjunct vyanjana (consonants)
const halanth = String.fromCharCode(parseInt("094d", 16));
const banglaHalanth = String.fromCharCode(parseInt("09cd", 16));
// ़ -  nukta changes vyanaja_alpaprana to vyanjana_mahaprana
const nukta = String.fromCharCode(parseInt("093c", 16));

// swara (vowels)
const swara = "अआइईउऊऋॠऌएऐऎऑओऔঅআইঈউঊঋঌএঐওঔ";
const arr_swara = [...swara];

let swara_matra = "";
// ऽ ा ि ी ु ू ृ ॄ ॅ ॆ े ै ॉ ॊ ो ौ
for ( let i = 0x93d; i < 0x94d; i++) {
   swara_matra += String.fromCharCode(i) + " ";
}
const arr_swara_matra = [...swara_matra];

const vyanjana = "कखगघचछजझटठडढतथदधपफबभमनणङञयरलवशषसहक्षत्रज्ञকখগঘচছজঝটঠডঢণতথদধনপফবভমহযরলশষসক্ষজ্ঞ";
const arr_vyanjana = [...vyanjana];

const vyanajana_alpaprana = "कगचजटडतदपब";
const arr_vyanjana_alpaprana = [... vyanajana_alpaprana];

const vyanajana_mahaprana = "खघछझठढथधफभ";
const arr_vyanjana_mahaprana = [... vyanajana_mahaprana];

const vowels = "aeiou";
const arr_vowels = [... vowels];

const sanskritKeyLabels = [
  "० .० १ .१", "२ .२ ३ .३", "४ .४ ५ .५", "+ * - /",
  "६ .६ ७ .७", "८ .८ ९ .९", "̂ ̀ ́ ँ",
  "च छ ज झ", "क ख ग घ", "य ह व ल", "त थ द ध", "ट ठ ड ढ",
  "प फ ब भ", "़ फ़ ̈ व़", "स स़ क्ष क्स्", "श ज्ञ ष ष",
  "र इ ए ऎ", "अ आ ओ औ", "उ ऊ इ ई", "म ं न ण", "ह ः ल ऌ",
  "् -- ✲ ++", "⎵ ✹ ? #", "⎵ ✹ , #", "⎵ । . ॥",
  "⎵ ✹ ; #", "⎵ ✹ = #", "⌫ ⌫ ⌫ ॆ"
];

const banglaKeyLabels = [
  "০ 0 ১ 1", "২ 2 ৩ 3", "৪ 4 ৫ 5", "হ অ ল অ",
  "৬ ৬ ৭ ৭", "৮ ৮ ৯ ৯", "+ * - =",
  "চ ছ জ ঝ", "ক খ গ ঘ", "য য় ব ল", "ট ঠ ড ঢ", "ত থ দ ধ",
  "প ফ ব ভ", "্ ্ ় ়", "ক্ষ ক্ষ জ্ঞ জ্ঞ", "শ ষ স ষ",
  "র ঋ এ ঐ", "অ আ ও ঔ", "উ ঊ ই ঈ", "ম ওঁ ন ওঁ", "ণ ণ ঞ ঞ",
  "✲ ↓ 🔍 ্", "⎵ ✹ ? #", "⎵ ✹ , #", "⎵ ✹ . #",
  "⎵ ✹ ; #", "-- ✹ / #", "⌫ ← -- 🔍"
];

const halantScriptConsonants = {
  sanskrit: new Set([..."कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहक़ख़ग़ज़ड़ढ़फ़य़"]),
  bangla: new Set([..."কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়"])
};
const halantCombiningMarks = new Set(["़", "়"]);
const halantModeByScript = {
  sanskrit: false,
  bangla: false
};

function isVyanjanaLabel(label, language) {
  const consonants = halantScriptConsonants[language];
  return Boolean(consonants) && [...label].some(function(character) {
    return consonants.has(character);
  });
}

function toHalantForm(label, language) {
  if (!isVyanjanaLabel(label, language)) {
    return label;
  }

  const halant = language === "sanskrit" ? halanth : banglaHalanth;
  const consonants = halantScriptConsonants[language];
  if (label.endsWith(halant)) {
    return label;
  }

  const characters = [...label];
  let lastBaseIndex = characters.length - 1;
  while (lastBaseIndex >= 0 && halantCombiningMarks.has(characters[lastBaseIndex])) {
    lastBaseIndex--;
  }
  return lastBaseIndex >= 0 && consonants.has(characters[lastBaseIndex]) ?
    label + halant : label;
}

function toInherentVowelForm(label, language) {
  const halant = language === "sanskrit" ? halanth : banglaHalanth;
  return isVyanjanaLabel(label, language) && label.endsWith(halant) ?
    label.slice(0, -halant.length) : label;
}

function getScriptLabelSet(language) {
  if (language === "sanskrit") {
    return sanskritKeyLabels;
  }
  if (language === "bangla") {
    return banglaKeyLabels;
  }
  return null;
}

function getDisplayedKeyboardLabel(language, keyIndex, labelIndex, keyElement) {
  const labels = getScriptLabelSet(language);
  const labelSource = labels ? labels[keyIndex] : keyElement.getAttribute('a');
  const label = labelSource.trim().split(/\s+/)[labelIndex];
  if (!labels) {
    return label;
  }
  return halantModeByScript[language] ?
    toHalantForm(label, language) : toInherentVowelForm(label, language);
}

function applyKeyboardLabels(language) {
  const labels = getScriptLabelSet(language);
  document.querySelectorAll('.keyboard-grid v-key').forEach(function(key, index) {
    if (!labels) {
      key.setLabels(key.getAttribute('a'));
      return;
    }

    const keyLabels = [0, 1, 2, 3].map(function(labelIndex) {
      return getDisplayedKeyboardLabel(language, index, labelIndex, key);
    });
    key.setLabels(keyLabels.join(" "));
  });
}

function toggleKeyboardHalantMode(language, keyIndex, labelIndex) {
  const labels = getScriptLabelSet(language);
  if (!labels) {
    return false;
  }

  const label = labels[keyIndex].trim().split(/\s+/)[labelIndex];
  const isHalanthKey = label === (language === "sanskrit" ? halanth : banglaHalanth);
  if (!isVyanjanaLabel(label, language) && !isHalanthKey) {
    return false;
  }

  halantModeByScript[language] = !halantModeByScript[language];
  applyKeyboardLabels(language);
  if (isHalanthKey) {
    return "";
  }
  return halantModeByScript[language] ?
    toHalantForm(label, language) : toInherentVowelForm(label, language);
}

const transliterationVowels = {
  "अ": "a", "आ": "ā", "इ": "i", "ई": "ī", "उ": "u", "ऊ": "ū",
  "ऋ": "ṛ", "ॠ": "ṝ", "ऌ": "ḷ", "ए": "e", "ऐ": "ai", "ऎ": "e",
  "ऑ": "o", "ओ": "o", "औ": "au",
  "অ": "a", "আ": "ā", "ই": "i", "ঈ": "ī", "উ": "u", "ঊ": "ū",
  "ঋ": "ṛ", "ঌ": "ḷ", "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou"
};

const transliterationConsonants = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "ṅ",
  "च": "c", "छ": "ch", "ज": "j", "झ": "jh", "ञ": "ñ",
  "ट": "ṭ", "ठ": "ṭh", "ड": "ḍ", "ढ": "ḍh", "ण": "ṇ",
  "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
  "य": "y", "र": "r", "ल": "l", "व": "v", "श": "ś",
  "ष": "ṣ", "स": "s", "ह": "h", "ळ": "ḷ",
  "क़": "q", "ख़": "x", "ग़": "ġ", "ज़": "z", "ड़": "ṛ",
  "ढ़": "ṛh", "फ़": "f", "य़": "y",
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ṅ",
  "চ": "c", "ছ": "ch", "জ": "j", "ঝ": "jh", "ঞ": "ñ",
  "ট": "ṭ", "ঠ": "ṭh", "ড": "ḍ", "ঢ": "ḍh", "ণ": "ṇ",
  "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "ph", "ব": "b", "ভ": "bh", "ম": "m",
  "য": "y", "র": "r", "ল": "l", "শ": "ś", "ষ": "ṣ",
  "স": "s", "হ": "h", "ড়": "ṛ", "ঢ়": "ṛh", "য়": "y"
};

const transliterationNuktaConsonants = {
  "क़": "q", "ख़": "x", "ग़": "ġ", "ज़": "z", "ड़": "ṛ",
  "ढ़": "ṛh", "फ़": "f", "य़": "y", "ড়": "ṛ", "ঢ়": "ṛh", "য়": "y"
};

const transliterationMatras = {
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "ṛ",
  "ॄ": "ṝ", "ॅ": "e", "ॆ": "e", "े": "e", "ै": "ai", "ॉ": "o",
  "ॊ": "o", "ो": "o", "ौ": "au",
  "া": "ā", "ি": "i", "ী": "ī", "ু": "u", "ূ": "ū", "ৃ": "ṛ",
  "ৄ": "ṝ", "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou"
};

const transliterationSigns = {
  "ँ": "ṃ", "ं": "ṃ", "ः": "ḥ", "ऽ": "'", "ॐ": "oṃ",
  "ঁ": "ṃ", "ং": "ṃ", "ঃ": "ḥ", "ৎ": "t",
  "।": "|", "॥": "||", "্": "", "्": "", "़": "", "়": "",
  "‍": "", "‌": ""
};

function transliterateLine(line) {
  const characters = Array.from(line);
  let transliteration = "";

  for (let index = 0; index < characters.length; index++) {
    const character = characters[index];
    if (transliterationConsonants[character]) {
      let consonant = transliterationConsonants[character];
      let markIndex = index + 1;
      const nuktaForm = character + (characters[markIndex] || "");
      if (transliterationNuktaConsonants[nuktaForm]) {
        consonant = transliterationNuktaConsonants[nuktaForm];
        markIndex++;
      }

      transliteration += consonant;
      if (characters[markIndex] === "्" || characters[markIndex] === "্") {
        index = markIndex;
        continue;
      }
      if (transliterationMatras[characters[markIndex]]) {
        transliteration += transliterationMatras[characters[markIndex]];
        index = markIndex;
        continue;
      }

      transliteration += "a";
      index = markIndex - 1;
      continue;
    }

    if (transliterationVowels[character]) {
      transliteration += transliterationVowels[character];
    } else if (transliterationMatras[character]) {
      transliteration += transliterationMatras[character];
    } else if (Object.prototype.hasOwnProperty.call(transliterationSigns, character)) {
      transliteration += transliterationSigns[character];
    } else if (/^[०-९]$/.test(character)) {
      transliteration += String("०१२३४५६७८९".indexOf(character));
    } else if (/^[০-৯]$/.test(character)) {
      transliteration += String("০১২৩৪৫৬৭৮৯".indexOf(character));
    } else {
      transliteration += character;
    }
  }

  return transliteration;
}

const physicalRomanConsonants = {
  sanskrit: {
    "ksh": "क्ष", "kh": "ख", "k": "क", "gh": "घ", "g": "ग", "ng": "ङ",
    "ch": "छ", "c": "च", "jh": "झ", "j": "ज", "ny": "ञ",
    "tth": "ठ", "tt": "ट", "th": "थ", "t": "त",
    "ddh": "ढ", "dd": "ड", "dh": "ध", "d": "द", "nn": "ण", "n": "न",
    "ph": "फ", "p": "प", "bh": "भ", "b": "ब", "m": "म",
    "y": "य", "r": "र", "l": "ल", "v": "व", "w": "व",
    "sh": "श", "ss": "ष", "s": "स", "h": "ह",
    "jn": "ज्ञ", "gy": "ज्ञ", "x": "क्ष", "q": "क़", "z": "ज़", "f": "फ़"
  },
  bangla: {
    "ksh": "ক্ষ", "kh": "খ", "k": "ক", "gh": "ঘ", "g": "গ", "ng": "ঙ",
    "ch": "ছ", "c": "চ", "jh": "ঝ", "j": "জ", "ny": "ঞ",
    "tth": "ঠ", "tt": "ট", "th": "থ", "t": "ত",
    "ddh": "ঢ", "dd": "ড", "dh": "ধ", "d": "দ", "nn": "ণ", "n": "ন",
    "ph": "ফ", "p": "প", "bh": "ভ", "b": "ব", "m": "ম",
    "y": "য", "r": "র", "l": "ল", "v": "ব", "w": "ব",
    "sh": "শ", "ss": "ষ", "s": "স", "h": "হ",
    "jn": "জ্ঞ", "gy": "জ্ঞ", "x": "ক্ষ", "q": "ক", "z": "জ", "f": "ফ"
  }
};

const physicalRomanVowels = {
  sanskrit: {
    "aa": ["आ", "ा"], "a": ["अ", ""],
    "ii": ["ई", "ी"], "ee": ["ई", "ी"], "i": ["इ", "ि"],
    "uu": ["ऊ", "ू"], "oo": ["ऊ", "ू"], "u": ["उ", "ु"],
    "ai": ["ऐ", "ै"], "e": ["ए", "े"], "au": ["औ", "ौ"], "o": ["ओ", "ो"]
  },
  bangla: {
    "aa": ["আ", "া"], "a": ["অ", ""],
    "ii": ["ঈ", "ী"], "ee": ["ঈ", "ী"], "i": ["ই", "ি"],
    "uu": ["ঊ", "ূ"], "oo": ["ঊ", "ূ"], "u": ["উ", "ু"],
    "ai": ["ঐ", "ৈ"], "oi": ["ঐ", "ৈ"], "e": ["এ", "ে"],
    "au": ["ঔ", "ৌ"], "ou": ["ঔ", "ৌ"], "o": ["ও", "ো"]
  }
};

const physicalRomanTokens = {};
Object.keys(physicalRomanConsonants).forEach(function(language) {
  physicalRomanTokens[language] = {
    consonants: Object.keys(physicalRomanConsonants[language])
      .sort(function(first, second) { return second.length - first.length; }),
    vowels: Object.keys(physicalRomanVowels[language])
      .sort(function(first, second) { return second.length - first.length; })
  };
});

function findPhysicalRomanToken(source, index, tokens) {
  return tokens.find(function(token) {
    return source.startsWith(token, index);
  });
}

function transliteratePhysicalRoman(source, language) {
  const consonants = physicalRomanConsonants[language];
  const vowels = physicalRomanVowels[language];
  const tokens = physicalRomanTokens[language];
  const halant = language === "sanskrit" ? halanth : banglaHalanth;
  let output = "";
  let pendingConsonant = "";

  for (let index = 0; index < source.length;) {
    const consonantToken = findPhysicalRomanToken(source, index, tokens.consonants);
    if (consonantToken) {
      if (pendingConsonant) {
        output += pendingConsonant + halant;
      }
      pendingConsonant = consonants[consonantToken];
      index += consonantToken.length;
      continue;
    }

    const vowelToken = findPhysicalRomanToken(source, index, tokens.vowels);
    if (vowelToken) {
      const vowel = vowels[vowelToken];
      if (pendingConsonant) {
        output += pendingConsonant + (vowelToken === "a" ? "" : vowel[1]);
        pendingConsonant = "";
      } else {
        output += vowel[0];
      }
      index += vowelToken.length;
      continue;
    }

    output += pendingConsonant + source[index];
    pendingConsonant = "";
    index++;
  }

  return output + pendingConsonant;
}

let physicalRomanSource = "";
let physicalRomanOutput = "";
let physicalRomanStart = 0;
let physicalRomanLanguage = "";
let physicalRomanInput = null;

function clearPhysicalRomanComposition() {
  physicalRomanSource = "";
  physicalRomanOutput = "";
  physicalRomanStart = 0;
  physicalRomanLanguage = "";
  physicalRomanInput = null;
}

let activeTranslationInput = null;
let activeKeyboardInput = null;
let activeNotesVerseId = null;

function syncActiveNoteValue(input) {
  if (input !== activeTranslationInput || !activeNotesVerseId) {
    return;
  }
  if (input.value) {
    shlokaNotes[activeNotesVerseId] = input.value;
  } else {
    delete shlokaNotes[activeNotesVerseId];
  }
}

class VKey extends HTMLElement {
  constructor() {
    super();
    this.showVarga = true;

    // mode opem so css can be seen in debugger
    this.attachShadow({mode: "open"});
    this.shadowRoot.appendChild($vkey.content.cloneNode(true));
    this.setLabels(this.getAttribute('a'));
    let _c = this.getAttribute('c').split(" ");
	this.shadowRoot.querySelector(".vkey").style.background = _c[0];
    this.shadowRoot.querySelector(".vkey").style.backgroundImage = "radial-gradient(circle, " + _c[0] + " 30%, " + _c[1] + ")";
    let _s = this.getAttribute('s');
    this.shadowRoot.querySelector(".caption.n0").style.fontWeight = _s;
    this.shadowRoot.querySelector(".caption.n1").style.fontWeight = _s;
    this.shadowRoot.querySelector(".caption.nx").style.fontWeight = _s;
	this.shadowRoot.querySelector(".caption.n2").style.fontWeight = _s;
    this.shadowRoot.querySelector(".caption.n3").style.fontWeight = _s;
  }

  setLabels(labels) {
    const [center, upper, lower, alternate] = labels.trim().split(/\s+/);
    this.shadowRoot.querySelector(".caption.n0").textContent = center;
    this.shadowRoot.querySelector(".caption.n1").textContent = upper;
    this.shadowRoot.querySelector(".caption.nx").textContent = lower;
    this.shadowRoot.querySelector(".caption.n2").textContent = lower;
    this.shadowRoot.querySelector(".caption.n3").textContent = alternate;
    this.shadowRoot.querySelector(".caption.vball").textContent = center;
  }

  toggleVarga() {
    this.showVarga = !this.showVarga;
    const varga = this.shadowRoot.querySelector(".caption");
    varga.style.display = this.showVarga ? "block" : "none";
  }

 put2_textarea(v) {
   const mainInput = document.all.keyinput;
   const input = document.activeElement === mainInput ?
     mainInput :
     activeKeyboardInput || activeTranslationInput || mainInput;
   const isMainInput = input === document.all.keyinput;
   if (input.readOnly && (input !== document.all.keyinput || filteredShlokaState)) {
     return;
   }
   clearPhysicalRomanComposition();
   const previousInputState = isMainInput ? captureKeyInputState() : null;
   if (v === halanth || v === banglaHalanth) {
     const start = input.selectionStart;
     const end = input.selectionEnd;
     const previousHalant = start === end ?
       [halanth, banglaHalanth].find(function(mark) {
         return input.value.slice(0, start).endsWith(mark);
       }) : null;
     const insertedValue = previousHalant ? '' : v;
     const nextValue = input.value.slice(0, start - (previousHalant ? previousHalant.length : 0)) +
       insertedValue + input.value.slice(end);
     const nextCaret = start - (previousHalant ? previousHalant.length : 0) +
       insertedValue.length;
     const recentKeys = document.all.vput.innerText;
     document.all.vput.innerText = previousHalant ?
       recentKeys.slice(0, -1) :
       (recentKeys.length >= 5 ? v : recentKeys + v);
     input.value = nextValue;
     syncActiveNoteValue(input);
     input.setSelectionRange(nextCaret, nextCaret);
     if (input === activeKeyboardInput) {
       input.dispatchEvent(new Event('input', { bubbles: true }));
     }
     if (isMainInput) {
       recordKeyInputChange(previousInputState);
       updateTransliteration();
     }
     input.focus();
     return;
   }
   let _V = input.value;
   let _V_lastchar = _V.slice(-1,);
   let _V_penulchar = _V.slice(-2,-1);	 
   let _start_pos = input.selectionStart;
   let _end_pos = input.selectionEnd;
   if ( !!_end_pos && _start_pos == _end_pos ) {
     _start_pos--;
   }
	 
   //let _vsel = document.all.vsel.innerText;
   let _vput = document.all.vput.innerText;
   if (_vput.length >= 5) {
     _vput = "";
   }
	 
   // remove previous halanth if swara (vowel) being added
   if (arr_swara.includes(v)) {
	   console.log("keyinput:",_V_lastchar, _V);	 
	   if (_V_lastchar == halanth || _V_lastchar == banglaHalanth) {
		   _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,);
	       _vput = _vput.slice(0,-1);
		   _V_lastchar = _V.slice(-1,);	  
	   }
   }

  // initialize	 
  let alpa_index = 0;
  let maha_v = arr_vyanjana_mahaprana[alpa_index];
		  	 
  // if nukta, change previous alpaprana consonant to mahaprana
  if ( v == nukta ) {
	  if ( arr_vyanjana_alpaprana.includes(_V_lastchar) ) {
		  alpa_index = arr_vyanjana_alpaprana.indexOf(_V_lastchar);
		  maha_v = arr_vyanjana_mahaprana[alpa_index];
		  console.log(alpa_index);
		  console.log(maha_v);
	  }
	  if ( _V_lastchar == halanth && arr_vyanjana_alpaprana.includes(_V_penulchar) ) {
		  alpa_index = arr_vyanjana_alpaprana.indexOf(_V_penulchar);
		  maha_v = arr_vyanjana_mahaprana[alpa_index];
		  console.log(alpa_index);
		  console.log(maha_v);
	  }
	  //_V = _V.slice(,-2) + _V_penulchar + _V_lastchar;   _vput+= _V.slice(-1,); 
   }

   
   // use matras if last char is vyanjana and new char is swara
   if ( arr_swara.includes(v) && arr_vyanjana.includes(_V_lastchar) ) {
		   switch (v) {
			// hindi	   
		     // const swara = "अआइईउऊॠऌएऐऍऑओऔ";
			 // const vyanjana = "कखगघचछजझटठडढतथदधपफबभमनणङञयरलवशषसहक्षत्रज्ञ";
             // const arr_vyanjana = [...vyanjana];
		     // https://www.unicode.org/charts/nameslist/n_0900.html
			 case "आ":  _V += String.fromCharCode(parseInt("93e", 16));  _vput+= _V.slice(-1,); break; 
			 case "इ":  _V += String.fromCharCode(parseInt("93f", 16)); _vput+= _V.slice(-1,); break;
			 case "ई":  _V += String.fromCharCode(parseInt("940", 16)); _vput+= _V.slice(-1,); break;
		     case "उ":  _V += String.fromCharCode(parseInt("941", 16));  _vput+= _V.slice(-1,); break;
			 case "ऊ":  _V += String.fromCharCode(parseInt("942", 16));  _vput+= _V.slice(-1,); break;
		     case "ऋ":  _V += String.fromCharCode(parseInt("943", 16));  _vput+= _V.slice(-1,); break;
		     case "ऌ":  _V += String.fromCharCode(parseInt("962", 16));  _vput+= _V.slice(-1,); break;  
		     case "ए":  _V += String.fromCharCode(parseInt("947", 16));  _vput+= _V.slice(-1,); break;
			 case "ऐ":  _V += String.fromCharCode(parseInt("948", 16));  _vput+= _V.slice(-1,); break;
			 case "ऎ": _V += String.fromCharCode(parseInt("946", 16));  _vput+= _V.slice(-1,); break;
		     case "ऑ": _V += String.fromCharCode(parseInt("949", 16));  _vput+= _V.slice(-1,); break;
		     case "ओ": _V += String.fromCharCode(parseInt("94b", 16));  _vput+= _V.slice(-1,); break;
     	     case "औ": _V += String.fromCharCode(parseInt("94c", 16));  _vput+= _V.slice(-1,); break;
			// bangla
			 case "আ": _V += String.fromCharCode(parseInt("9be", 16));  _vput+= _V.slice(-1,); break; 
			 case "ই":   _V += String.fromCharCode(parseInt("9bf", 16)); _vput+= _V.slice(-1,); break;
			 case "ঈ":   _V += String.fromCharCode(parseInt("9c0", 16)); _vput+= _V.slice(-1,); break;
		     case "উ":   _V += String.fromCharCode(parseInt("9c1", 16));  _vput+= _V.slice(-1,); break;
			 case "ঊ":  _V += String.fromCharCode(parseInt("9c2", 16));  _vput+= _V.slice(-1,); break;
		     case "ঋ":  _V += String.fromCharCode(parseInt("9c3", 16));  _vput+= _V.slice(-1,); break;
		     case "ঌ":  _V += String.fromCharCode(parseInt("9e2", 16));  _vput+= _V.slice(-1,); break;  
		     case "এ":  _V += String.fromCharCode(parseInt("9c7", 16));  _vput+= _V.slice(-1,); break;
			 case "ঐ":  _V += String.fromCharCode(parseInt("9c8", 16));  _vput+= _V.slice(-1,); break;
			 case "ও":  _V += String.fromCharCode(parseInt("9cb", 16));  _vput+= _V.slice(-1,); break;
     	     case "ঔ":  _V += String.fromCharCode(parseInt("9cc", 16));  _vput+= _V.slice(-1,); break;
			 case "अ":
			 case "অ": break;
			// default	   
        	default : _V += v; _vput+=v; break;
	   }
	   _V_lastchar = _V.slice(-1,);
   } else if  ( (arr_vowels.includes(v) && arr_vowels.includes(_V_lastchar)) || (arr_swara.includes(v) &&  ( arr_swara.includes(_V_lastchar) ||  arr_swara_matra.includes(_V_lastchar) )  ) ) {
	   // handling elongated english vowels and diphthongs
	    let vv = v + _V_lastchar;
	   console.log("last:",_V_lastchar);
	    switch (vv) {
		     // const vowels = "aeiou"
			case "aa":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "ā"; _vput+= _V.slice(-1,); break;
			case "ee":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "éi"; _vput+= _V.slice(-2,); break;
			case "ii":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "ē"; _vput+= _V.slice(-1,); break;
    		case "oa":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "ō"; _vput+= _V.slice(-1,); break;
			case "oo": 
			case "uu":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "û"; _vput+= _V.slice(-1,); break;
			case "iu":  _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + "ū"; _vput+= _V.slice(-2,); break;
			// hindi - अआइईउऊऋॠऌएऐऎऑओ 
			// ऽ ा ि ी ु ू ृ ॄ ॅ ॆ े ै ॉ ॊ ो ौ
			case "अअ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("93e", 16)); _vput+= _V.slice(-1,); break;
			case "इइ":
			case "िइ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("940", 16)); _vput+= _V.slice(-1,); break;
			case " ुउ":
			case "उउ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("942", 16)); _vput+= _V.slice(-1,); break;
			case " ेए":
			case "एए": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("948", 16)); _vput+= _V.slice(-1,); break;
			case "ोओ":
			case "ओओ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("94c", 16)); _vput+= _V.slice(-1,); break;
			//bangla
			case "অঅ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("9be", 16)); _vput+= _V.slice(-1,); break;
			case "ইই": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("9c0", 16)); _vput+= _V.slice(-1,); break;
			case "উউ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("9c2", 16)); _vput+= _V.slice(-1,); break;
			case "এএ": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("9c8", 16)); _vput+= _V.slice(-1,); break;
			case "ওও": _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + String.fromCharCode(parseInt("9cc", 16)); _vput+= _V.slice(-1,); break;
			// defaulta
			default : _V += v; _vput+=v; break;
		}
	   _V_lastchar = _V.slice(-1,);
   } else {	 
		   switch (v) {	   
		       case "⎵": _V += " "; _vput = ""; break;
		       // after delete, cursor automaticaaly moves to end
		       case "⌫":
		           _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,);
		           _vput=_vput.slice(0,-1);
		           break;
			   case nukta:  
				   if ( arr_vyanjana_alpaprana.includes(_V_lastchar) ) {
				  	   alpa_index = arr_vyanjana_alpaprana.indexOf(_V_lastchar);
                	   maha_v = arr_vyanjana_mahaprana[alpa_index];
					   // end_pos seems to be just start_pos+1 and is last char 
					   console.log("start_pos",_start_pos, _V.substring(0,_start_pos))
					   console.log("end_pos",_end_pos, _V.substring(_end_pos,))
 			           _V = _V.substring(0,_start_pos) + _V.substring(_end_pos,) + maha_v;
				       _vput = _vput.slice(0,-1) + maha_v;
					   _V_lastchar = maha_v;
					   console.log("start_pos",_start_pos, _V.substring(0,_start_pos))
					   console.log("end_pos",_end_pos, _V.substring(_end_pos,))
		               break;
				   } else if ( _V_lastchar == halanth && arr_vyanjana_alpaprana.includes(_V_penulchar) ) {
		              alpa_index = arr_vyanjana_alpaprana.indexOf(_V_penulchar);
		              maha_v = arr_vyanjana_mahaprana[alpa_index];
		 			  _V = _V.substring(0,_start_pos-1) + maha_v + halanth;
				      _vput = _vput.slice(0,-2) + maha_v + halanth;
					  break;  
				   } else {
					    // default behavior
					    _V += v; _vput+=v; break;
				   }
				case "अ": 
				   if ( arr_swara_matra.includes(_V_lastchar)) {
					   _V += String.fromCharCode(parseInt("93d", 16));  _vput+= _V.slice(-1,); break;
				   } 
		       // case "+": _V += "&#93e;"; break;
		       // case "+": _V += String.fromCharCode(2366); break;
				case "--" : break;  
		        default : _V += v; _vput+=v; break;
		   }
   }	   
   document.all.vput.innerText = _vput;
   input.value = _V;
   syncActiveNoteValue(input);
   input.setSelectionRange(_V.length, _V.length);
   if (input === activeKeyboardInput) {
     input.dispatchEvent(new Event('input', { bubbles: true }));
   }
   if (isMainInput) {
     recordKeyInputChange(previousInputState);
     updateTransliteration();
   }
   input.focus();
 }

  connectedCallback() {
    const keyElement = this;
    const keyWrap = this.shadowRoot.querySelector('.vwrap');
    const keyIndex = Array.from(document.querySelectorAll('.keyboard-grid v-key')).indexOf(this);
    let activePointerId = null;
    let lastSpaceClick = null;
    let deleteHoldTimer = null;
    let deleteRepeatTimer = null;
    let deleteTriggered = false;
    let spaceHoldTimer = null;
    let spaceRepeatTimer = null;
    let spaceTriggered = false;
    let letterHoldTimer = null;
    let letterLongPressTriggered = false;
    let letterLongPressOutput = null;
    let pointerDownCaption = null;
    let touchDownY = null;
    let touchPreviousY = null;
    let touchMovedDown = false;
    let touchSelectedLabelIndex = 0;
    let touchSelectedKey = null;
    let touchSelectedKeyIndex = keyIndex;
    let touchKeyCenters = [];

    const stopDeleteRepeat = function() {
      clearTimeout(deleteHoldTimer);
      clearInterval(deleteRepeatTimer);
      deleteHoldTimer = null;
      deleteRepeatTimer = null;
    };

    const stopSpaceRepeat = function() {
      clearTimeout(spaceHoldTimer);
      clearInterval(spaceRepeatTimer);
      spaceHoldTimer = null;
      spaceRepeatTimer = null;
    };

    const startDeleteRepeat = () => {
      stopDeleteRepeat();
      deleteHoldTimer = setTimeout(() => {
        if (activePointerId === null) {
          return;
        }
        deleteTriggered = true;
        this.put2_textarea("⌫");
        deleteRepeatTimer = setInterval(() => {
          if (activePointerId !== null) {
            this.put2_textarea("⌫");
          }
        }, 80);
      }, 450);
    };

    const startSpaceRepeat = () => {
      stopSpaceRepeat();
      spaceHoldTimer = setTimeout(() => {
        spaceHoldTimer = null;
        if (activePointerId === null) {
          return;
        }
        spaceTriggered = true;
        lastSpaceClick = null;
        this.put2_textarea("⎵");
        spaceRepeatTimer = setInterval(() => {
          if (activePointerId !== null) {
            this.put2_textarea("⎵");
          }
        }, 80);
      }, 450);
    };

    const stopLetterHold = function() {
      clearTimeout(letterHoldTimer);
      letterHoldTimer = null;
    };

    const startLetterHold = function(language, labelIndex, toggleOnly) {
      stopLetterHold();
      letterHoldTimer = setTimeout(() => {
        letterHoldTimer = null;
        if (activePointerId !== null) {
          letterLongPressOutput = toggleKeyboardHalantMode(language, keyIndex, labelIndex);
          letterLongPressTriggered = toggleOnly ?
            letterLongPressOutput !== false : Boolean(letterLongPressOutput);
          if (letterLongPressTriggered && letterLongPressOutput) {
            document.all.vsel.innerText = letterLongPressOutput;
          }
        }
      }, 1200);
    };

    const selectClosestCaption = function(event) {
      let closestCaption = null;
      let closestDistance = Infinity;

      this.shadowRoot.querySelectorAll('.caption').forEach(function(caption) {
        const rect = caption.getBoundingClientRect();
        const deltaX = event.clientX - (rect.left + rect.width / 2);
        const deltaY = event.clientY - (rect.top + rect.height / 2);
        const distance = deltaX * deltaX + deltaY * deltaY;
        if (distance < closestDistance) {
          closestCaption = caption;
          closestDistance = distance;
        }
      });

      document.all.vsel.innerText = closestCaption.textContent;
      document.all.valt.innerText = "...";
      const labelIndex = closestCaption.classList.contains('n1') ? 1 :
        closestCaption.classList.contains('n2') || closestCaption.classList.contains('nx') ? 2 :
        closestCaption.classList.contains('n3') ? 3 : 0;
      return { text: closestCaption.textContent, labelIndex: labelIndex, keyIndex: keyIndex };
    }.bind(this);

    const cacheTouchKeyCenters = function() {
      touchKeyCenters = Array.from(document.querySelectorAll('.keyboard-grid v-key')).map(function(key, index) {
        const rect = key.shadowRoot.querySelector('.caption.vball').getBoundingClientRect();
        return {
          key: key,
          keyIndex: index,
          centerX: rect.left + rect.width / 2,
          centerY: rect.top + rect.height / 2,
          centerRadius: Math.min(rect.width, rect.height) / 2
        };
      });
    };

    const updateTouchKey = function(event) {
      let closestKey = null;
      let closestDistance = Infinity;
      touchKeyCenters.forEach(function(target) {
        const deltaX = event.clientX - target.centerX;
        const deltaY = event.clientY - target.centerY;
        const distance = deltaX * deltaX + deltaY * deltaY;
        if (distance < closestDistance) {
          closestKey = target;
          closestDistance = distance;
        }
      });
      if (closestKey) {
        if (closestKey.key !== touchSelectedKey) {
          touchSelectedLabelIndex = 0;
          touchDownY = event.clientY;
          touchMovedDown = false;
        }
        touchSelectedKey = closestKey.key;
        touchSelectedKeyIndex = closestKey.keyIndex;
      }
    };

    const selectTouchCaption = function() {
      const selectedKey = touchSelectedKey || keyElement;
      const language = document.getElementById('keyboard-language').value;
      const text = getDisplayedKeyboardLabel(
        language,
        touchSelectedKeyIndex,
        touchSelectedLabelIndex,
        selectedKey
      );
      document.all.vsel.innerText = text;
      document.all.valt.innerText = "...";
      return {
        text: text,
        labelIndex: touchSelectedLabelIndex,
        keyIndex: touchSelectedKeyIndex
      };
    };

    const selectCaption = function(event) {
      return event.pointerType === 'touch' ?
        selectTouchCaption() : selectClosestCaption(event);
    };

    const updateTouchSelection = function(event) {
      if (event.pointerType === 'touch' && touchDownY !== null) {
        const downwardThreshold = Math.max(6, keyWrap.clientHeight * 0.15);
        let returnedToCenter = false;
        if (touchMovedDown && touchPreviousY !== null &&
          event.clientY < touchPreviousY) {
          const selectedKeyCenter = touchKeyCenters.find(function(target) {
            return target.key === touchSelectedKey;
          });
          if (selectedKeyCenter) {
            const deltaX = event.clientX - selectedKeyCenter.centerX;
            const deltaY = event.clientY - selectedKeyCenter.centerY;
            if (
              deltaX * deltaX + deltaY * deltaY <=
              selectedKeyCenter.centerRadius * selectedKeyCenter.centerRadius
            ) {
              touchSelectedLabelIndex = 3;
              returnedToCenter = true;
            }
          }
        }
        if (!returnedToCenter &&
          event.clientY - touchDownY >= downwardThreshold) {
          touchSelectedLabelIndex = 2;
          touchMovedDown = true;
        } else if (!touchMovedDown &&
          touchDownY - event.clientY >= downwardThreshold) {
          touchSelectedLabelIndex = 1;
        }
        touchPreviousY = event.clientY;
      }
    };

    keyWrap.addEventListener('pointerdown', function(event) {
      event.preventDefault();
      clearPhysicalRomanComposition();
      stopDeleteRepeat();
      stopSpaceRepeat();
      stopLetterHold();
      deleteTriggered = false;
      spaceTriggered = false;
      letterLongPressTriggered = false;
      letterLongPressOutput = null;
      activePointerId = event.pointerId;
      touchDownY = event.pointerType === 'touch' ? event.clientY : null;
      touchPreviousY = event.pointerType === 'touch' ? event.clientY : null;
      touchMovedDown = false;
      touchSelectedLabelIndex = 0;
      touchSelectedKey = event.pointerType === 'touch' ? keyElement : null;
      touchSelectedKeyIndex = keyIndex;
      if (event.pointerType === 'touch') {
        cacheTouchKeyCenters();
      }
      keyWrap.setPointerCapture(activePointerId);
      pointerDownCaption = selectCaption(event);
      if (pointerDownCaption.text === "⌫") {
        startDeleteRepeat();
      } else {
        const language = document.getElementById('keyboard-language').value;
        const halant = language === 'sanskrit' ? halanth :
          language === 'bangla' ? banglaHalanth : '';
        const isHalanthKey = pointerDownCaption.text === halant;
        if (isVyanjanaLabel(pointerDownCaption.text, language) || isHalanthKey) {
          startLetterHold(language, pointerDownCaption.labelIndex, isHalanthKey);
        }
      }
    });

    keyWrap.addEventListener('pointermove', function(event) {
      if (activePointerId === null && event.pointerType !== 'touch') {
        selectClosestCaption(event);
      } else if (event.pointerId === activePointerId) {
        event.preventDefault();
        updateTouchKey(event);
        updateTouchSelection(event);
        const selectedCaption = selectCaption(event);
        if (
          !pointerDownCaption ||
          selectedCaption.text !== pointerDownCaption.text ||
          selectedCaption.labelIndex !== pointerDownCaption.labelIndex ||
          selectedCaption.keyIndex !== pointerDownCaption.keyIndex
        ) {
          stopLetterHold();
        }
        if (selectedCaption.text === "⌫") {
          if (!deleteTriggered && deleteHoldTimer === null && deleteRepeatTimer === null) {
            startDeleteRepeat();
          }
        } else {
          stopDeleteRepeat();
        }
        if (selectedCaption.text === "⎵") {
          if (!spaceTriggered && spaceHoldTimer === null && spaceRepeatTimer === null) {
            startSpaceRepeat();
          }
        } else {
          stopSpaceRepeat();
        }
      }
    });

    keyWrap.addEventListener('pointerleave', function(event) {
      if (activePointerId === null && event.pointerType !== 'touch') {
        document.all.vsel.innerText = "";
      }
    });

    keyWrap.addEventListener('pointerup', function(event) {
      if (event.pointerId !== activePointerId) {
        return;
      }
      updateTouchKey(event);
      updateTouchSelection(event);
      const selectedCaption = selectCaption(event);
      const selectedText = selectedCaption.text;
      stopDeleteRepeat();
      stopSpaceRepeat();
      stopLetterHold();
      const wasDeleteTriggered = deleteTriggered;
      const wasSpaceTriggered = spaceTriggered;
      const wasLetterLongPressTriggered = letterLongPressTriggered;
      const longPressOutput = letterLongPressOutput;
      deleteTriggered = false;
      spaceTriggered = false;
      letterLongPressTriggered = false;
      letterLongPressOutput = null;
      pointerDownCaption = null;
      activePointerId = null;
      touchDownY = null;
      touchPreviousY = null;
      touchMovedDown = false;
      touchSelectedLabelIndex = 0;
      touchSelectedKey = null;
      touchKeyCenters = [];

      if (wasDeleteTriggered) {
        lastSpaceClick = null;
        return;
      }

      if (wasSpaceTriggered) {
        lastSpaceClick = null;
        return;
      }

      if (wasLetterLongPressTriggered) {
        lastSpaceClick = null;
        if (longPressOutput) {
          document.all.vsel.innerText = longPressOutput;
          this.put2_textarea(longPressOutput);
        }
        return;
      }

      if (selectedText === "⎵") {
        const input = activeTranslationInput || document.all.keyinput;
        const now = Date.now();
        if (
          input === document.all.keyinput &&
          lastSpaceClick &&
          now - lastSpaceClick.time <= 500 &&
          input.value === lastSpaceClick.valueBefore + " "
        ) {
          const previousInputState = captureKeyInputState();
          input.value = lastSpaceClick.valueBefore + "\n";
          input.setSelectionRange(input.value.length, input.value.length);
          recordKeyInputChange(previousInputState);
          document.all.vput.innerText = "";
          updateTransliteration();
          input.focus();
          lastSpaceClick = null;
          return;
        }
        lastSpaceClick = { time: now, valueBefore: input.value };
      } else {
        lastSpaceClick = null;
      }

      this.put2_textarea(selectedText);
    }.bind(this));

    keyWrap.addEventListener('pointercancel', function(event) {
      if (event.pointerId === activePointerId) {
        stopDeleteRepeat();
        stopSpaceRepeat();
        stopLetterHold();
        deleteTriggered = false;
        spaceTriggered = false;
        letterLongPressTriggered = false;
        letterLongPressOutput = null;
        pointerDownCaption = null;
        activePointerId = null;
        touchDownY = null;
        touchPreviousY = null;
        touchMovedDown = false;
        touchSelectedLabelIndex = 0;
        touchSelectedKey = null;
        touchKeyCenters = [];
        document.all.vsel.innerText = "";
      }
    });

    keyWrap.addEventListener('lostpointercapture', function(event) {
      if (event.pointerId === activePointerId) {
        stopDeleteRepeat();
        stopSpaceRepeat();
        stopLetterHold();
        deleteTriggered = false;
        spaceTriggered = false;
        letterLongPressTriggered = false;
        letterLongPressOutput = null;
        pointerDownCaption = null;
        activePointerId = null;
        touchDownY = null;
        touchPreviousY = null;
        touchMovedDown = false;
        touchSelectedLabelIndex = 0;
        touchSelectedKey = null;
        touchKeyCenters = [];
        document.all.vsel.innerText = "";
      }
    });
  }

  disconnectedCallback() {
    this.shadowRoot.querySelector('.caption').removeEventListener();
  }

// end class Vkey	
}


class CKey extends VKey {
  constructor() {
    super();
    this.style.background = "#B6A657";
    //document.body.vkey.background-color = green;
  }
}


// Add Event Handler to viewrow to cancel (unset) vsel
// ---------------------------------------------------
// Define the event handler function
function handlePointerEnter(event) {
  console.log('Pointer entered the div!', event.target);
  // You can add any desired actions here, e.g., change background color
  // event.target.style.backgroundColor = 'lightgreen';
  document.all.vsel.innerText = "";	
}
// Get a reference to the div element
const vrowDiv = document.getElementById('vrow');
// Attach the pointerenter event listener to the div
vrowDiv.addEventListener('pointerenter', handlePointerEnter);
vrowDiv.addEventListener('touchmove', handlePointerEnter);


// works in chrome, not in firefox; custom elements must be hypenated
window.customElements.define('v-key', VKey);
window.customElements.define('c-key', CKey);

const languagePicker = document.getElementById('keyboard-language');
const keyboardScriptLabel = document.getElementById('keyboard-script-label');
const keyboardOptionsDialog = document.getElementById('keyboard-options-dialog');
const keyboardMinimizeButton = document.getElementById('keyboard-minimize-button');
const viewRow = document.getElementById('vrow');
const keyboardControls = document.querySelector('.keyboard-controls');
const viewSettingsToggle = document.getElementById('valt');

function setKeyboardMinimized(minimized) {
  if (minimized) {
    keyboardControls.insertBefore(viewSettingsToggle, keyboardMinimizeButton);
  } else {
    viewRow.appendChild(viewSettingsToggle);
  }
  document.body.classList.toggle('keyboard-minimized', minimized);
  keyboardMinimizeButton.setAttribute('aria-expanded', String(!minimized));
  keyboardMinimizeButton.setAttribute(
    'aria-label',
    minimized ? 'Show keyboard' : 'Minimize keyboard'
  );
  keyboardMinimizeButton.title = minimized ? 'Show keyboard' : 'Minimize keyboard';
  window.requestAnimationFrame(function() {
    syncTextPaneDisplayScroll();
    updateRenderedCaret();
    scrollRenderedCaretIntoView();
  });
}

keyboardMinimizeButton.addEventListener('click', function() {
  setKeyboardMinimized(!document.body.classList.contains('keyboard-minimized'));
});

let keyboardScriptSwipeStart = null;
let keyboardScriptSwipeClickTimeout = 0;
let suppressKeyboardScriptClick = false;
const keyboardScriptSwipeThreshold = 40;

keyboardScriptLabel.addEventListener('pointerdown', function(event) {
  keyboardScriptSwipeStart = event.pointerType === 'touch' || event.pointerType === 'pen' ?
    { pointerId: event.pointerId, x: event.clientX, y: event.clientY } : null;
});

keyboardScriptLabel.addEventListener('pointerup', function(event) {
  const start = keyboardScriptSwipeStart;
  keyboardScriptSwipeStart = null;
  if (!start || start.pointerId !== event.pointerId) {
    return;
  }

  const deltaX = event.clientX - start.x;
  const deltaY = event.clientY - start.y;
  if (
    Math.abs(deltaX) < keyboardScriptSwipeThreshold ||
    Math.abs(deltaX) <= Math.abs(deltaY)
  ) {
    return;
  }

  const scripts = Array.from(languagePicker.options)
    .filter(function(option) { return !option.disabled; })
    .map(function(option) { return option.value; });
  const currentIndex = scripts.indexOf(languagePicker.value);
  if (currentIndex === -1 || scripts.length < 2) {
    return;
  }

  const direction = deltaX < 0 ? 1 : -1;
  const nextIndex = (currentIndex + direction + scripts.length) % scripts.length;
  suppressKeyboardScriptClick = true;
  window.clearTimeout(keyboardScriptSwipeClickTimeout);
  keyboardScriptSwipeClickTimeout = window.setTimeout(function() {
    suppressKeyboardScriptClick = false;
  }, 500);
  setKeyboardScript(scripts[nextIndex]);
  event.preventDefault();
});

keyboardScriptLabel.addEventListener('pointercancel', function() {
  keyboardScriptSwipeStart = null;
});

keyboardScriptLabel.addEventListener('click', function() {
  if (suppressKeyboardScriptClick) {
    suppressKeyboardScriptClick = false;
    window.clearTimeout(keyboardScriptSwipeClickTimeout);
    return;
  }
  keyboardOptionsDialog.showModal();
});
document.querySelectorAll('.dialog-close-button').forEach(function(button) {
  button.addEventListener('click', function() {
    button.closest('dialog').close();
  });
});

languagePicker.addEventListener('change', function() {
  clearPhysicalRomanComposition();
  const scriptNames = {
    english: { text: 'varnamala', lang: 'en' },
    sanskrit: { text: 'वर्णमाला', lang: 'sa' },
    bangla: { text: 'বর্ণমালা', lang: 'bn' }
  };
  const scriptName = scriptNames[languagePicker.value];

  applyKeyboardLabels(languagePicker.value);
  keyboardScriptLabel.textContent = scriptName.text;
  keyboardScriptLabel.lang = scriptName.lang;
  document.documentElement.lang = languagePicker.value === 'sanskrit' ? 'sa' :
    languagePicker.value === 'bangla' ? 'bn' : 'en';
  document.all.vsel.innerText = "";
  syncTextPaneDisplayScroll();
});

function setKeyboardScript(language) {
  if (languagePicker.value !== language) {
    languagePicker.value = language;
    languagePicker.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

const transliterationPicker = document.getElementById('transliteration-script');
const translationLanguagePicker = document.getElementById('translation-language');
const secondaryTranslationLanguagePicker =
  document.getElementById('translation-language-secondary');
const translationEditorEntries = document.getElementById('translation-editor-entries');
const saveViewSettingsDefaultsButton = document.getElementById('save-view-settings-defaults');
const resetViewSettingsDefaultsButton = document.getElementById('reset-view-settings-defaults');
const viewSettingsDefaultsStatus = document.getElementById('view-settings-defaults-status');
const keyboardOptionsTitle = document.getElementById('keyboard-options-title');
const settingsDefaultsCogIcon = document.getElementById('settings-defaults-cog-icon');
const settingsDefaultsAcceptIcon = document.getElementById('settings-defaults-accept-icon');
const viewSettingsDefaultsStorageKey =
  `varna-board-view-settings-v1:${window.location.pathname}`;
const builtInViewSettingsDefaults = {
  transliteration: 'iast',
  translations: ['en', 'none']
};
let viewSettingsEnabled = true;
let translationLanguage = translationLanguagePicker.value;
let translationLanguages = [translationLanguage].filter(function(language) {
  return language !== 'none';
});
let editingKeyboardDefaults = false;
const translationLanguageNames = { en: 'English', hi: 'Hindi', bn: 'Bengali' };

function updateTranslationLanguageState() {
  if (
    translationLanguagePicker.value !== 'none' &&
    translationLanguagePicker.value === secondaryTranslationLanguagePicker.value
  ) {
    secondaryTranslationLanguagePicker.value = 'none';
  }

  Array.from(translationLanguagePicker.options).forEach(function(option) {
    option.disabled =
      option.value !== 'none' &&
      option.value === secondaryTranslationLanguagePicker.value;
  });
  Array.from(secondaryTranslationLanguagePicker.options).forEach(function(option) {
    option.disabled =
      option.value !== 'none' &&
      option.value === translationLanguagePicker.value;
  });

  translationLanguages = [
    translationLanguagePicker.value,
    secondaryTranslationLanguagePicker.value
  ].filter(function(language) {
    return language !== 'none';
  });
  translationLanguage = translationLanguages[0] || 'none';

  const keyboardScriptByLanguage = {
    en: 'english',
    hi: 'sanskrit',
    bn: 'bangla'
  };
  if (keyboardScriptByLanguage[translationLanguage]) {
    setKeyboardScript(keyboardScriptByLanguage[translationLanguage]);
  }
  updateTransliteration();
}

function applyViewSettings(defaults) {
  transliterationPicker.value = defaults.transliteration;
  const translations = defaults.translations || [defaults.translation, 'none'];
  translationLanguagePicker.value = translations[0];
  secondaryTranslationLanguagePicker.value = translations[1];
  updateTranslationLanguageState();
  transliterationPicker.dispatchEvent(new Event('change', { bubbles: true }));
}

function applySavedViewSettingsDefaults() {
  let serializedDefaults;
  try {
    serializedDefaults = window.localStorage.getItem(viewSettingsDefaultsStorageKey);
  } catch (error) {
    viewSettingsDefaultsStatus.textContent =
      `Could not load view defaults: ${error.message}`;
    return;
  }
  if (!serializedDefaults) {
    return;
  }

  let defaults;
  try {
    defaults = JSON.parse(serializedDefaults);
    const translations = Array.isArray(defaults && defaults.translations) ?
      defaults.translations :
      [defaults && defaults.translation, 'none'];
    if (
      !defaults ||
      !['none', 'iast'].includes(defaults.transliteration) ||
      translations.length !== 2 ||
      !translations.every(function(language) {
        return ['none', 'en', 'hi', 'bn'].includes(language);
      }) ||
      (translations[0] !== 'none' && translations[0] === translations[1])
    ) {
      throw new Error('Saved view defaults contain unsupported values.');
    }
    defaults.translations = translations;
  } catch (error) {
    viewSettingsDefaultsStatus.textContent =
      `Could not read view defaults: ${error.message}`;
    return;
  }

  applyViewSettings(defaults);
}

function setKeyboardDefaultsMode(editing) {
  editingKeyboardDefaults = editing;
  keyboardOptionsTitle.textContent = editing ? 'Keyboard defaults' : 'Keyboard options';
  resetViewSettingsDefaultsButton.hidden = !editing;
  settingsDefaultsCogIcon.toggleAttribute('hidden', editing);
  settingsDefaultsAcceptIcon.toggleAttribute('hidden', !editing);
  saveViewSettingsDefaultsButton.setAttribute(
    'aria-label',
    editing ? 'Save defaults and return to keyboard options' : 'Edit keyboard defaults'
  );
  saveViewSettingsDefaultsButton.title =
    editing ? 'Save defaults and return to keyboard options' : 'Edit keyboard defaults';
}

function saveCurrentViewSettingsDefaults() {
  const defaults = {
    transliteration: transliterationPicker.value,
    translations: [
      translationLanguagePicker.value,
      secondaryTranslationLanguagePicker.value
    ]
  };
  viewSettingsDefaultsStatus.textContent = '';
  try {
    window.localStorage.setItem(
      viewSettingsDefaultsStorageKey,
      JSON.stringify(defaults)
    );
  } catch (error) {
    viewSettingsDefaultsStatus.textContent =
      `Could not save view defaults: ${error.message}`;
    return false;
  }
  return true;
}

function handleKeyboardDefaultsAction() {
  if (!editingKeyboardDefaults) {
    viewSettingsDefaultsStatus.textContent = '';
    setKeyboardDefaultsMode(true);
    return;
  }
  if (saveCurrentViewSettingsDefaults()) {
    setKeyboardDefaultsMode(false);
  }
}

function resetKeyboardDefaults() {
  applyViewSettings(builtInViewSettingsDefaults);
  if (saveCurrentViewSettingsDefaults()) {
    setKeyboardDefaultsMode(false);
  }
}

saveViewSettingsDefaultsButton.addEventListener('click', handleKeyboardDefaultsAction);
resetViewSettingsDefaultsButton.addEventListener('click', resetKeyboardDefaults);
let translationGlossary = {
  en: Object.create(null),
  hi: Object.create(null),
  bn: Object.create(null)
};
let favoriteLists = [];
let shlokaNotes = Object.create(null);
let relatedShlokas = Object.create(null);
let appDataFileHandle = null;
let appDataDirectoryHandle = null;
let appDataFileName = 'shloka-glossary.json';
let appDataSavePickerCompleted = false;
let appDataSaveTimeout = 0;
let pendingShlokaHtmlExport = null;
const appDataBrowserStoragePrefix =
  `varna-board-app-data-v1:${window.location.pathname}:`;
const savedShlokaBackupKey = `${appDataBrowserStoragePrefix}saved-shloka-export`;
const textPane = document.querySelector('.text-pane');
const textPaneDisplay = document.getElementById('text-pane-display');
const shlokaScrollProgress = document.getElementById('shloka-scroll-progress');
const shlokaChapterPosition = document.getElementById('shloka-chapter-position');
const shlokaScrollPercentage = document.getElementById('shloka-scroll-percentage');
const shlokaFontSize = document.getElementById('shloka-font-size');
const decreaseShlokaFontButton = document.getElementById('decrease-shloka-font');
const increaseShlokaFontButton = document.getElementById('increase-shloka-font');
const fitShlokaButton = document.getElementById('fit-shloka-button');
const keyInput = document.all.keyinput;
const undoHistory = [];
const redoHistory = [];
let chapterLineIndexes = [];
let chapterNumbersByIndex = [];
let shlokaFitEnabled = false;
let fitShlokaTimer = 0;
const minimumShlokaFontSize = 12;
const maximumShlokaFontSize = 48;
const shlokaFontSizeStep = 2;

function captureKeyInputState() {
  return {
    value: keyInput.value,
    selectionStart: keyInput.selectionStart,
    selectionEnd: keyInput.selectionEnd
  };
}

let lastKeyInputState = captureKeyInputState();

function recordKeyInputChange(previousState) {
  const currentState = captureKeyInputState();
  if (previousState.value !== currentState.value) {
    undoHistory.push(previousState);
    redoHistory.length = 0;
  }
  lastKeyInputState = currentState;
}

function replacePhysicalRomanComposition(source, language, start, end, input) {
  const isMainInput = input === keyInput;
  const previousState = isMainInput ? captureKeyInputState() : null;
  const output = source ? transliteratePhysicalRoman(source, language) : "";
  input.value = input.value.slice(0, start) + output + input.value.slice(end);
  syncActiveNoteValue(input);
  const caret = start + output.length;
  input.setSelectionRange(caret, caret);

  if (source) {
    physicalRomanSource = source;
    physicalRomanOutput = output;
    physicalRomanStart = start;
    physicalRomanLanguage = language;
    physicalRomanInput = input;
  } else {
    clearPhysicalRomanComposition();
  }

  if (isMainInput) {
    recordKeyInputChange(previousState);
    updateTransliteration();
  }
  input.focus();
}

function insertPhysicalRomanLetter(letter, language, input) {
  const selectionStart = input.selectionStart;
  const selectionEnd = input.selectionEnd;
  const compositionEnd = physicalRomanStart + physicalRomanOutput.length;
  const canContinue = physicalRomanSource &&
    physicalRomanInput === input &&
    physicalRomanLanguage === language &&
    selectionStart === selectionEnd &&
    selectionStart === compositionEnd &&
    input.value.slice(physicalRomanStart, compositionEnd) === physicalRomanOutput;
  const start = canContinue ? physicalRomanStart : selectionStart;
  const end = canContinue ? compositionEnd : selectionEnd;
  const source = canContinue ? physicalRomanSource + letter : letter;
  replacePhysicalRomanComposition(source, language, start, end, input);
}

function deletePhysicalRomanLetter(input) {
  if (!physicalRomanSource) {
    return false;
  }

  const compositionEnd = physicalRomanStart + physicalRomanOutput.length;
  if (
    physicalRomanInput !== input ||
    input.selectionStart !== compositionEnd ||
    input.selectionEnd !== compositionEnd ||
    input.value.slice(physicalRomanStart, compositionEnd) !== physicalRomanOutput
  ) {
    clearPhysicalRomanComposition();
    return false;
  }

  replacePhysicalRomanComposition(
    physicalRomanSource.slice(0, -1),
    physicalRomanLanguage,
    physicalRomanStart,
    compositionEnd,
    input
  );
  return true;
}

function getTextPaneDisplayMaximumScroll() {
  return Math.max(
    0,
    textPaneDisplay.scrollHeight - textPaneDisplay.clientHeight
  );
}

function syncTextPaneDisplayScroll() {
  const maximumScroll = getTextPaneDisplayMaximumScroll();
  if (keyInput.scrollTop > maximumScroll) {
    keyInput.scrollTop = maximumScroll;
  }
  textPaneDisplay.style.transform = `translateY(${-keyInput.scrollTop}px)`;
  const percentage = maximumScroll === 0 ?
    0 : Math.round((keyInput.scrollTop / maximumScroll) * 100);
  shlokaScrollProgress.disabled = maximumScroll === 0;
  shlokaScrollProgress.value = String(percentage);
  shlokaScrollProgress.style.setProperty('--scroll-progress', `${percentage}%`);
  shlokaScrollProgress.setAttribute('aria-valuetext', `${percentage}% scrolled`);
  const currentChapter = getVisibleChapterNumber();
  const chapterTotal = filteredShlokaState && chapterLineIndexes.length ?
    filteredChapterTotal :
    chapterLineIndexes.length;
  const chapterLabels = {
    english: { text: 'Chapter', lang: 'en', digits: '0123456789' },
    sanskrit: { text: 'अध्याय', lang: 'sa', digits: '०१२३४५६७८९' },
    bangla: { text: 'অধ্যায়', lang: 'bn', digits: '০১২৩৪৫৬৭৮৯' }
  };
  const chapterLanguage = chapterLabels[languagePicker.value];
  const toChapterDigits = function(value) {
    return String(value).replace(/\d/g, function(digit) {
      return chapterLanguage.digits[Number(digit)];
    });
  };
  const chapterLabel = chapterTotal === 0 ? `${chapterLanguage.text} —` :
    `${chapterLanguage.text} ${currentChapter ? toChapterDigits(currentChapter) : '—'}/${toChapterDigits(chapterTotal)}`;
  shlokaChapterPosition.value = chapterLabel;
  shlokaChapterPosition.textContent = chapterLabel;
  shlokaChapterPosition.lang = chapterLanguage.lang;
  shlokaScrollPercentage.value = `${percentage}%`;
  shlokaScrollPercentage.textContent = `${percentage}%`;
}

function getVisibleChapterNumber() {
  const inputTop = keyInput.getBoundingClientRect().top;
  const chapterViewportTop = keyInput.scrollTop + 8;
  let currentChapter = 0;
  chapterLineIndexes.forEach(function(lineIndex, chapterIndex) {
    const chapterLine = textPaneDisplay.children[lineIndex];
    if (
      chapterLine &&
      chapterLine.getBoundingClientRect().top - inputTop + keyInput.scrollTop <= chapterViewportTop
    ) {
      currentChapter = chapterNumbersByIndex[chapterIndex] || 0;
    }
  });
  return currentChapter;
}

function getVisibleChapterHeading() {
  const inputTop = keyInput.getBoundingClientRect().top;
  const chapterViewportTop = keyInput.scrollTop + 8;
  let visibleHeading = '';
  chapterLineIndexes.forEach(function(lineIndex) {
    const chapterLine = textPaneDisplay.children[lineIndex];
    if (
      chapterLine &&
      chapterLine.getBoundingClientRect().top - inputTop + keyInput.scrollTop <= chapterViewportTop
    ) {
      const sourceLine = chapterLine.querySelector('.source-line');
      visibleHeading = sourceLine ? sourceLine.textContent : '';
    }
  });
  return visibleHeading;
}

function getCurrentShlokaFontSize() {
  return Number.parseFloat(window.getComputedStyle(textPane).fontSize);
}

function updateShlokaFontControls() {
  const fontSize = Math.round(getCurrentShlokaFontSize());
  shlokaFontSize.value = `${fontSize}px`;
  shlokaFontSize.textContent = `${fontSize}px`;
  decreaseShlokaFontButton.disabled = fontSize <= minimumShlokaFontSize;
  increaseShlokaFontButton.disabled = fontSize >= maximumShlokaFontSize;
  fitShlokaButton.setAttribute('aria-pressed', String(shlokaFitEnabled));
}

function setShlokaFontSize(fontSize) {
  const boundedSize = Math.max(
    minimumShlokaFontSize,
    Math.min(maximumShlokaFontSize, Math.round(fontSize))
  );
  textPane.style.setProperty('--shloka-font-size', `${boundedSize}px`);
  updateShlokaFontControls();
  syncTextPaneDisplayScroll();
  updateRenderedCaret();
}

function fitTextToWidth() {
  if (!keyInput.value.trim()) {
    textPane.style.removeProperty('--shloka-font-size');
    updateShlokaFontControls();
    syncTextPaneDisplayScroll();
    updateRenderedCaret();
    return;
  }

  const context = document.createElement('canvas').getContext('2d');
  if (!context) {
    throw new Error('Unable to measure text for width fitting.');
  }
  const style = window.getComputedStyle(textPane);
  const fontFamily = style.fontFamily;
  const fontWeight = style.fontWeight;
  const availableWidth = Math.max(1, textPane.clientWidth - 20);
  const sourceLines = keyInput.value.split(/\r?\n/);
  let low = minimumShlokaFontSize;
  let high = maximumShlokaFontSize;
  let fittingSize = minimumShlokaFontSize;

  while (low <= high) {
    const candidateSize = Math.floor((low + high) / 2);
    context.font = `${fontWeight} ${candidateSize}px ${fontFamily}`;
    const widestLine = sourceLines.reduce(function(width, line) {
      return Math.max(width, context.measureText(line).width);
    }, 0);

    if (widestLine <= availableWidth) {
      fittingSize = candidateSize;
      low = candidateSize + 1;
    } else {
      high = candidateSize - 1;
    }
  }

  setShlokaFontSize(fittingSize);
}

function scheduleTextFit() {
  if (!shlokaFitEnabled) {
    return;
  }
  window.clearTimeout(fitShlokaTimer);
  fitShlokaTimer = window.setTimeout(fitTextToWidth, 120);
}

function restoreKeyInputState(state) {
  keyInput.value = state.value;
  keyInput.setSelectionRange(state.selectionStart, state.selectionEnd);
  lastKeyInputState = captureKeyInputState();
  updateTransliteration();
  keyInput.focus();
}

const sourceTextNodeOffsets = new WeakMap();
let sourceLineStartOffsets = [];
let activeSearchQuery = '';
let searchMatchMarks = [];
let activeSearchMatchIndex = -1;

function appendSourceText(parent, text, startIndex, caretPosition, showCaret) {
  const appendTextNode = function(target, content, offset) {
    if (!content) {
      return;
    }
    const textNode = document.createTextNode(content);
    sourceTextNodeOffsets.set(textNode, offset);
    target.appendChild(textNode);
  };
  const caretInText = showCaret &&
    caretPosition >= startIndex &&
    caretPosition <= startIndex + text.length;
  const caretOffset = caretInText ? caretPosition - startIndex : -1;
  let caretInserted = false;
  const appendCaret = function(target) {
    const caret = document.createElement('span');
    caret.className = 'text-caret';
    caret.setAttribute('aria-hidden', 'true');
    target.appendChild(caret);
    caretInserted = true;
  };
  const appendTextRange = function(target, rangeStart, rangeEnd) {
    if (
      caretInText &&
      !caretInserted &&
      caretOffset >= rangeStart &&
      caretOffset <= rangeEnd
    ) {
      appendTextNode(
        target,
        text.slice(rangeStart, caretOffset),
        startIndex + rangeStart
      );
      appendCaret(target);
      appendTextNode(
        target,
        text.slice(caretOffset, rangeEnd),
        startIndex + caretOffset
      );
      return;
    }
    appendTextNode(
      target,
      text.slice(rangeStart, rangeEnd),
      startIndex + rangeStart
    );
  };

  const escapedQuery = activeSearchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const searchExpression = activeSearchQuery ?
    new RegExp(escapedQuery, 'giu') :
    null;
  let textIndex = 0;
  let match = searchExpression && searchExpression.exec(text);
  while (match) {
    appendTextRange(parent, textIndex, match.index);
    const mark = document.createElement('mark');
    mark.className = 'shloka-search-match';
    searchMatchMarks.push(mark);
    appendTextRange(mark, match.index, match.index + match[0].length);
    parent.appendChild(mark);
    textIndex = match.index + match[0].length;
    match = searchExpression.exec(text);
  }
  appendTextRange(parent, textIndex, text.length);
  return caretInserted;
}

function renderSearchHighlights() {
  const escapedQuery = activeSearchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const searchExpression = activeSearchQuery ?
    new RegExp(escapedQuery, 'iu') :
    null;
  if (searchExpression) {
    const walker = document.createTreeWalker(textPaneDisplay, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        const parent = node.parentElement;
        const sourceLine = parent && parent.closest('.source-line');
        if (
          !parent ||
          parent.closest('[hidden], .text-caret') ||
          (sourceLine && !parent.closest('.shloka-number-circle')) ||
          !searchExpression.test(node.textContent)
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(function(textNode) {
      const text = textNode.textContent;
      const matchExpression = new RegExp(escapedQuery, 'giu');
      const sourceStart = sourceTextNodeOffsets.get(textNode);
      const fragment = document.createDocumentFragment();
      let textIndex = 0;
      let match = matchExpression.exec(text);
      while (match) {
        const matchIndex = match.index;
        if (matchIndex > textIndex) {
          const plainText = document.createTextNode(text.slice(textIndex, matchIndex));
          if (typeof sourceStart === 'number') {
            sourceTextNodeOffsets.set(plainText, sourceStart + textIndex);
          }
          fragment.appendChild(plainText);
        }

        const mark = document.createElement('mark');
        mark.className = 'shloka-search-match';
        const matchText = document.createTextNode(match[0]);
        if (typeof sourceStart === 'number') {
          sourceTextNodeOffsets.set(matchText, sourceStart + matchIndex);
        }
        mark.appendChild(matchText);
        fragment.appendChild(mark);
        searchMatchMarks.push(mark);
        textIndex = matchIndex + match[0].length;
        match = matchExpression.exec(text);
      }

      if (textIndex < text.length) {
        const plainText = document.createTextNode(text.slice(textIndex));
        if (typeof sourceStart === 'number') {
          sourceTextNodeOffsets.set(plainText, sourceStart + textIndex);
        }
        fragment.appendChild(plainText);
      }
      textNode.parentNode.replaceChild(fragment, textNode);
    });
  }

  searchMatchMarks.sort(function(left, right) {
    const position = left.compareDocumentPosition(right);
    if (position & Node.DOCUMENT_POSITION_FOLLOWING) {
      return -1;
    }
    if (position & Node.DOCUMENT_POSITION_PRECEDING) {
      return 1;
    }
    return 0;
  });
  if (searchMatchMarks.length === 0) {
    activeSearchMatchIndex = -1;
  } else if (
    activeSearchMatchIndex < 0 ||
    activeSearchMatchIndex >= searchMatchMarks.length
  ) {
    activeSearchMatchIndex = 0;
  }
  updateSearchMatchNavigation();
}

function updateSearchMatchNavigation() {
  const previousButton = document.getElementById('previous-shloka-match');
  const nextButton = document.getElementById('next-shloka-match');
  const matchCount = searchMatchMarks.length;
  const hasMatches = matchCount > 0;
  if (previousButton) {
    previousButton.disabled = !hasMatches;
  }
  if (nextButton) {
    nextButton.disabled = !hasMatches;
  }
  searchMatchMarks.forEach(function(mark, index) {
    mark.classList.toggle('current-search-match', index === activeSearchMatchIndex);
  });

  const status = document.getElementById('shloka-search-status');
  if (!status) {
    return;
  }
  const currentMatch = hasMatches ? activeSearchMatchIndex + 1 : 0;
  status.textContent = `${currentMatch}/${matchCount}`;
  status.setAttribute('aria-label', `${currentMatch} of ${matchCount} matches`);
}

function navigateSearchMatches(direction) {
  if (!searchMatchMarks.length) {
    return;
  }
  activeSearchMatchIndex =
    (activeSearchMatchIndex + direction + searchMatchMarks.length) %
    searchMatchMarks.length;
  updateSearchMatchNavigation();

  const match = searchMatchMarks[activeSearchMatchIndex];
  const paneBounds = textPane.getBoundingClientRect();
  const toolbarTop = textPane.querySelector('.shloka-toolbar').getBoundingClientRect().top;
  const visibleTop = paneBounds.top + 6;
  const visibleBottom = toolbarTop - 4;
  const matchBounds = match.getBoundingClientRect();
  if (matchBounds.top < visibleTop) {
    keyInput.scrollTop = Math.max(0, keyInput.scrollTop + matchBounds.top - visibleTop);
  } else if (matchBounds.bottom > visibleBottom) {
    keyInput.scrollTop += matchBounds.bottom - visibleBottom;
  }
  syncTextPaneDisplayScroll();
}

function getRenderedCircleKey(marker) {
  return circleKeyOverrides.get(marker.markerLineIndex) || marker.circleKey;
}

function createVerseId(chapterNumber, number) {
  const chapter = Math.max(1, Number(chapterNumber) || 1);
  const verse = normalizeShlokaNumber(String(number)).replace(/^0+(?=\d)/, '');
  return `${chapter}.${verse}`;
}

function appendNumberCircle(parent, sourceText, marker, caretPosition, showCaret) {
  const circle = document.createElement('span');
  const numberText = sourceText.slice(marker.numberStart, marker.numberEnd);
  const circleKey = getRenderedCircleKey(marker);
  const circleColor = circleColors.get(circleKey);
  circle.className = 'shloka-number-circle';
  circle.dataset.circleKey = circleKey;
  circle.dataset.number = numberText;
  circle.dataset.verseId = createVerseId(marker.chapterNumber, marker.number);
  circle.dataset.startLineIndex = String(marker.startLineIndex);
  circle.style.setProperty(
    '--circle-diameter',
    `${Math.max(1.15, 0.45 + numberText.length * 0.7)}em`
  );
  circle.setAttribute('role', 'button');
  circle.tabIndex = 0;
  circle.setAttribute(
    'aria-label',
    `Shloka ${toDevanagariDigits(marker.number)}; click to open notes and favorites`
  );
  if (circleColor) {
    const circleStyle = getCircleDisplayStyle(circleColor);
    circle.style.setProperty('--circle-color', circleColor);
    circle.style.setProperty('--circle-fill', circleStyle.fill);
    circle.style.setProperty('--circle-text', circleStyle.text);
  }

  appendSourceText(
    circle,
    numberText,
    marker.numberStart,
    caretPosition,
    showCaret
  );
  parent.appendChild(circle);
  return showCaret &&
    caretPosition >= marker.numberStart &&
    caretPosition <= marker.numberEnd;
}

function normalizeGlossaryWord(word) {
  return word.normalize('NFC');
}

function normalizeTranslationList(value) {
  return value.split(';').map(function(entry) {
    return entry.trim();
  }).filter(Boolean).join('; ');
}

function renderTranslationLine(parent, sourceText, language) {
  const wordPattern = /[\p{L}\p{M}]+(?:[-‐‑][\p{L}\p{M}]+)*/gu;
  const languageName = translationLanguageNames[language];
  let sourceIndex = 0;
  let match;
  while ((match = wordPattern.exec(sourceText))) {
    parent.appendChild(document.createTextNode(sourceText.slice(sourceIndex, match.index)));
    const word = normalizeGlossaryWord(match[0]);
    const translationList = translationGlossary[language][word] || '';
    const translation = translationList.split(';', 1)[0].trim();
    const translatedWord = document.createElement('button');
    translatedWord.type = 'button';
    translatedWord.className = `translation-word${translation ? '' : ' translation-placeholder'}`;
    translatedWord.dataset.translationWord = word;
    translatedWord.lang = language;
    translatedWord.textContent = translation || '***';
    translatedWord.setAttribute(
      'aria-label',
      `${translation ? 'Edit' : 'Add'} ${languageName} translation for ${word}; double-click or press Enter to edit this shloka`
    );
    parent.appendChild(translatedWord);
    sourceIndex = match.index + match[0].length;
  }
  parent.appendChild(document.createTextNode(sourceText.slice(sourceIndex)));
}

function updateRenderedCaret() {
  const previousCaret = textPaneDisplay.querySelector('.text-caret');
  if (previousCaret) {
    previousCaret.remove();
  }
  if (
    document.activeElement !== keyInput ||
    keyInput.selectionStart !== keyInput.selectionEnd
  ) {
    return;
  }

  const caretPosition = keyInput.selectionStart;
  let low = 0;
  let high = sourceLineStartOffsets.length;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (sourceLineStartOffsets[middle] <= caretPosition) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }
  const lineIndex = Math.max(0, low - 1);
  const line = textPaneDisplay.children[lineIndex];
  const sourceLine = line && line.querySelector('.source-line');
  if (!sourceLine) {
    return;
  }

  let caretRange = null;
  const textWalker = document.createTreeWalker(sourceLine, NodeFilter.SHOW_TEXT);
  let textNode = textWalker.nextNode();
  while (textNode) {
    const textStart = sourceTextNodeOffsets.get(textNode);
    if (
      typeof textStart === 'number' &&
      caretPosition >= textStart &&
      caretPosition <= textStart + textNode.textContent.length
    ) {
      caretRange = document.createRange();
      caretRange.setStart(
        textNode,
        Math.min(caretPosition - textStart, textNode.textContent.length)
      );
      caretRange.collapse(true);
      break;
    }
    textNode = textWalker.nextNode();
  }

  const lineBounds = sourceLine.getBoundingClientRect();
  const caretBounds = caretRange && caretRange.getBoundingClientRect();
  const displayBounds = textPaneDisplay.getBoundingClientRect();
  const caret = document.createElement('span');
  caret.className = 'text-caret';
  caret.setAttribute('aria-hidden', 'true');
  caret.style.left =
    `${(caretBounds && caretBounds.height ? caretBounds.left : lineBounds.left) -
      displayBounds.left}px`;
  caret.style.top =
    `${(caretBounds && caretBounds.height ? caretBounds.top : lineBounds.top) -
      displayBounds.top}px`;
  if (caretBounds && caretBounds.height) {
    caret.style.height = `${caretBounds.height}px`;
  }
  textPaneDisplay.appendChild(caret);
}

function scrollRenderedCaretIntoView() {
  if (
    document.activeElement !== keyInput ||
    keyInput.selectionStart !== keyInput.selectionEnd
  ) {
    return;
  }
  const caret = textPaneDisplay.querySelector('.text-caret');
  if (!caret) {
    return;
  }

  const caretBounds = caret.getBoundingClientRect();
  const paneBounds = textPane.getBoundingClientRect();
  const visibleTop = paneBounds.top + 6;
  const visibleBottom = textPane.classList.contains('notes-open') ?
    paneBounds.bottom - 6 :
    textPane.querySelector('.shloka-toolbar').getBoundingClientRect().top;
  let scrollDelta = 0;
  if (caretBounds.top < visibleTop) {
    scrollDelta = caretBounds.top - visibleTop;
  } else if (caretBounds.bottom > visibleBottom) {
    scrollDelta = caretBounds.bottom - visibleBottom;
  }
  if (scrollDelta === 0) {
    return;
  }

  const maximumScroll = getTextPaneDisplayMaximumScroll();
  keyInput.scrollTop = Math.max(
    0,
    Math.min(maximumScroll, keyInput.scrollTop + scrollDelta)
  );
  syncTextPaneDisplayScroll();
  updateRenderedCaret();
}

function updateTransliteration() {
  searchMatchMarks = [];
  const showTransliteration =
    viewSettingsEnabled && transliterationPicker.value === "iast";
  const showTranslation = viewSettingsEnabled && translationLanguages.length > 0;
  const visibleSupplementalLineCount =
    (showTransliteration ? 1 : 0) +
    (showTranslation ? translationLanguages.length : 0);
  const viewSettingsVisible = showTransliteration || showTranslation;
  const toggleLabel = viewSettingsVisible ?
    'Hide transliteration and translation' :
    'Show transliteration and translation';
  viewSettingsToggle.setAttribute('aria-pressed', String(viewSettingsVisible));
  viewSettingsToggle.setAttribute('aria-label', toggleLabel);
  viewSettingsToggle.title = toggleLabel;
  const renderedLines = document.createDocumentFragment();

  if (!filteredShlokaState) {
    circleKeyOverrides.clear();
  }
  const sourceLines = keyInput.value.split(/\r?\n/);
  const numberedShlokas = new Map(findNumberedShlokas(keyInput.value).map(function(shloka) {
    return [shloka.markerLineIndex, shloka];
  }));
  if (
    activeShlokaCircleKey &&
    !Array.from(numberedShlokas.values()).some(function(shloka) {
      return getRenderedCircleKey(shloka) === activeShlokaCircleKey;
    })
  ) {
    if (activeShlokaEdit) {
      finishShlokaEdit(false);
      return;
    }
    activeShlokaCircleKey = null;
    if (activeNotesVerseId) {
      activeTranslationInput = null;
      activeNotesVerseId = null;
    }
  }
  const caretPosition = keyInput.selectionStart;
  const showCaret = false;
  let lineStart = 0;
  sourceLineStartOffsets = [];
  chapterLineIndexes = [];
  sourceLines.forEach(function(sourceText, lineIndex) {
    if (isChapterPositionLine(sourceText)) {
      chapterLineIndexes.push(lineIndex);
    }
  });
  chapterNumbersByIndex = filteredShlokaState && filteredChapterNumbers ?
    filteredChapterNumbers.slice() :
    chapterLineIndexes.map(function(lineIndex, chapterIndex) {
      return chapterIndex + 1;
    });
  const chapterSpacingLineIndexes = new Set();
  chapterLineIndexes.slice(1).forEach(function(chapterLineIndex) {
    for (
      let blankLineIndex = chapterLineIndex - 1;
      blankLineIndex >= 0 && !sourceLines[blankLineIndex].trim();
      blankLineIndex--
    ) {
      chapterSpacingLineIndexes.add(blankLineIndex);
    }
  });
  sourceLines.forEach(function(sourceText, lineIndex) {
    sourceLineStartOffsets.push(lineStart);
    const isChapterLine = isChapterPositionLine(sourceText);
    const isSpeakerLine = isUvaachaLine(sourceText);

    const line = document.createElement('div');
    line.className = "text-line";
    line.dataset.lineIndex = String(lineIndex);
    if (chapterSpacingLineIndexes.has(lineIndex)) {
      line.classList.add('chapter-spacing-line');
    }
    if (isChapterLine) {
      line.classList.add('chapter-line');
    }
    if (isSpeakerLine) {
      line.classList.add('speaker-line');
    }
    if (isChapterLine && chapterLineIndexes.length > 1) {
      const chapterSeparator = document.createElement('span');
      chapterSeparator.className = 'chapter-separator';
      chapterSeparator.setAttribute('aria-hidden', 'true');
      line.appendChild(chapterSeparator);
    }

    const source = document.createElement('span');
    source.className = "source-line";
    source.dataset.sourceStartIndex = String(lineStart);
    const marker = numberedShlokas.get(lineIndex);
    if (marker) {
      const markerStart = marker.numberStart;
      const markerEnd = marker.numberEnd;
      let caretInserted = appendSourceText(
        source,
        sourceText.slice(0, markerStart),
        lineStart,
        caretPosition,
        showCaret
      );
      caretInserted = appendNumberCircle(
        source,
        sourceText,
        marker,
        caretPosition - lineStart,
        showCaret && !caretInserted
      ) || caretInserted;
      appendSourceText(
        source,
        sourceText.slice(markerEnd),
        lineStart + markerEnd,
        caretPosition,
        showCaret && !caretInserted
      );
    } else {
      appendSourceText(source, sourceText, lineStart, caretPosition, showCaret);
    }
    line.appendChild(source);

    const transliteration = document.createElement('span');
    transliteration.className = "transliteration-line";
    transliteration.textContent = transliterateLine(sourceText);
    transliteration.hidden = !showTransliteration;
    line.appendChild(transliteration);

    translationLanguages.forEach(function(language) {
      const translation = document.createElement('span');
      translation.className = 'translation-line';
      translation.lang = language;
      translation.hidden = !showTranslation;
      if (translationLanguages.length > 1) {
        translation.classList.add('translation-line-with-language');
        translation.dataset.languageName = translationLanguageNames[language];
      }
      if (showTranslation) {
        renderTranslationLine(translation, sourceText, language);
      }
      line.appendChild(translation);
    });

    if (marker && getRenderedCircleKey(marker) === activeShlokaCircleKey) {
      appendShlokaNotesPanel(line, marker, getRenderedCircleKey(marker));
    }

    renderedLines.appendChild(line);
    lineStart += sourceText.length + 1;
  });

  textPaneDisplay.replaceChildren(renderedLines);
  renderSearchHighlights();
  const firstLine = textPaneDisplay.querySelector('.text-line');
  const sourceLine = firstLine && firstLine.querySelector('.source-line');
  const supplementalLine = firstLine &&
    firstLine.querySelector('.transliteration-line, .translation-line');
  if (sourceLine && supplementalLine) {
    const sourceLineHeight =
      Number.parseFloat(window.getComputedStyle(sourceLine).lineHeight);
    const supplementalStyle = window.getComputedStyle(supplementalLine);
    const supplementalHeight =
      Number.parseFloat(supplementalStyle.lineHeight) +
      Number.parseFloat(supplementalStyle.marginTop);
    keyInput.style.lineHeight =
      `${sourceLineHeight + visibleSupplementalLineCount * supplementalHeight}px`;
  } else if (sourceLine) {
    keyInput.style.lineHeight = window.getComputedStyle(sourceLine).lineHeight;
  }
  const notesPanel = textPaneDisplay.querySelector('.shloka-notes-panel');
  textPane.classList.toggle('notes-open', Boolean(notesPanel));
  keyInput.style.paddingBottom = notesPanel ?
    `${6 + notesPanel.offsetHeight}px` : '';
  syncTextPaneDisplayScroll();
  scheduleTextFit();
  updateRenderedCaret();
}

function createFavoriteListId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `favorites-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function appendShlokaNotesPanel(line, marker, circleKey) {
  const verseId = createVerseId(marker.chapterNumber, marker.number);
  const panel = document.createElement('section');
  panel.className = 'shloka-notes-panel';
  panel.setAttribute('aria-label', `Notes and favorites for shloka ${verseId}`);

  const header = document.createElement('div');
  header.className = 'shloka-notes-header';
  const heading = document.createElement('h3');
  heading.textContent = `Notes and favorites — ${verseId}`;
  const headerActions = document.createElement('div');
  headerActions.className = 'shloka-notes-header-actions';
  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.className = 'shloka-notes-icon-button';
  saveButton.setAttribute('aria-label', 'Save changes and close notes and favorites');
  saveButton.title = 'Save and close';
  saveButton.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>';
  saveButton.addEventListener('click', function() {
    if (!commitRelatedShlokaInput()) {
      return;
    }
    finishShlokaEdit(true);
  });
  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.className = 'shloka-notes-icon-button';
  cancelButton.setAttribute('aria-label', 'Discard changes and close notes and favorites');
  cancelButton.title = 'Close without saving';
  cancelButton.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>';
  cancelButton.addEventListener('click', function() {
    finishShlokaEdit(false);
  });
  headerActions.append(saveButton, cancelButton);
  header.append(heading, headerActions);
  panel.appendChild(header);

  const notesGroup = document.createElement('div');
  notesGroup.className = 'shloka-notes-group';
  const notesLabel = document.createElement('label');
  notesLabel.textContent = 'Notes';
  const notesInput = document.createElement('textarea');
  notesInput.id = 'active-shloka-note-input';
  notesInput.className = 'shloka-note-input';
  notesInput.setAttribute('aria-label', `Notes for shloka ${verseId}`);
  notesInput.setAttribute('inputmode', 'none');
  notesInput.value = shlokaNotes[verseId] || '';
  notesLabel.htmlFor = notesInput.id;
  if (activeNotesVerseId === verseId) {
    activeTranslationInput = notesInput;
  }
  notesInput.addEventListener('focus', function() {
    activeTranslationInput = notesInput;
    activeNotesVerseId = verseId;
  });
  notesInput.addEventListener('keydown', function(event) {
    if (event.isComposing) {
      clearPhysicalRomanComposition();
      return;
    }
    const language = languagePicker.value;
    if (
      language !== 'english' &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      /^[a-z]$/i.test(event.key)
    ) {
      event.preventDefault();
      insertPhysicalRomanLetter(event.key.toLowerCase(), language, notesInput);
      return;
    }
    clearPhysicalRomanComposition();
  });
  notesInput.addEventListener('input', function() {
    clearPhysicalRomanComposition();
    if (notesInput.value) {
      shlokaNotes[verseId] = notesInput.value;
    } else {
      delete shlokaNotes[verseId];
    }
    scheduleAppDataAfterChange();
  });
  notesInput.addEventListener('change', function() {
    void saveAppDataAfterChange();
  });
  notesGroup.append(notesLabel, notesInput);
  panel.appendChild(notesGroup);

  const relatedGroup = document.createElement('div');
  relatedGroup.className = 'shloka-notes-group';
  const relatedLabel = document.createElement('div');
  relatedLabel.className = 'shloka-notes-group-label';
  relatedLabel.textContent = 'Related shlokas';
  const relatedField = document.createElement('div');
  relatedField.className = 'notes-related-field';
  const relatedInput = document.createElement('textarea');
  relatedInput.className = 'shloka-note-input';
  relatedInput.setAttribute('aria-label', `Related shlokas for ${verseId}`);
  relatedInput.setAttribute('placeholder', '2.47, 3.16');
  const copyRelatedButton = document.createElement('button');
  copyRelatedButton.type = 'button';
  copyRelatedButton.className = 'shloka-notes-icon-button';
  copyRelatedButton.setAttribute('aria-label', `Copy related shlokas for ${verseId}`);
  copyRelatedButton.title = 'Copy related shlokas';
  copyRelatedButton.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8h11v13H8z"></path><path d="M16 8V3H4v13h4"></path></svg>';
  relatedField.append(relatedInput, copyRelatedButton);
  const relatedHelp = document.createElement('p');
  relatedHelp.className = 'notes-related-help';
  relatedHelp.textContent = 'Up to 5 related shlokas. Separate numbers with commas.';
  const relatedStatus = document.createElement('p');
  relatedStatus.className = 'notes-related-status';
  relatedStatus.setAttribute('role', 'status');
  relatedStatus.setAttribute('aria-live', 'polite');
  relatedInput.value = activeShlokaEdit && activeShlokaEdit.verseId === verseId ?
    activeShlokaEdit.relatedInputValue : (relatedShlokas[verseId] || []).join(', ');
  relatedInput.addEventListener('input', function() {
    if (activeShlokaEdit && activeShlokaEdit.verseId === verseId) {
      activeShlokaEdit.relatedInputValue = relatedInput.value;
    }
  });

  function commitRelatedShlokaInput() {
    const rawValue = relatedInput.value.trim();
    if (!rawValue) {
      relatedShlokas[verseId] = [];
      if (activeShlokaEdit && activeShlokaEdit.verseId === verseId) {
        activeShlokaEdit.relatedInputValue = '';
      }
      relatedStatus.textContent = '';
      return true;
    }

    const rawVerseIds = rawValue.split(',').map(function(value) {
      return value.trim();
    });
    if (rawVerseIds.some(function(value) { return !value; })) {
      relatedStatus.textContent =
        'Separate shloka numbers with commas, for example 2.47, 3.16.';
      relatedInput.focus();
      return false;
    }

    let enteredVerseIds;
    try {
      enteredVerseIds = Array.from(new Set(rawVerseIds.map(normalizeFavoriteVerseId)));
    } catch (error) {
      relatedStatus.textContent =
        'Use chapter.number format for every shloka, for example 2.47, 3.16.';
      relatedInput.focus();
      return false;
    }
    if (enteredVerseIds.includes(verseId)) {
      relatedStatus.textContent = 'A shloka cannot be related to itself.';
      relatedInput.focus();
      return false;
    }

    if (enteredVerseIds.length > 5) {
      relatedStatus.textContent = 'A maximum of 5 related shlokas can be added.';
      relatedInput.focus();
      return false;
    }
    relatedShlokas[verseId] = enteredVerseIds;
    if (activeShlokaEdit && activeShlokaEdit.verseId === verseId) {
      activeShlokaEdit.relatedInputValue = relatedInput.value;
    }
    relatedStatus.textContent = '';
    return true;
  }

  copyRelatedButton.addEventListener('click', async function() {
    const value = relatedInput.value.trim();
    if (!value) {
      relatedStatus.textContent = 'Enter related shlokas before copying the list.';
      return;
    }
    let clipboardError = null;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
        relatedStatus.textContent = 'Related shlokas copied.';
        return;
      }
    } catch (error) {
      clipboardError = error;
    }

    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = value;
    temporaryInput.setAttribute('readonly', '');
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.appendChild(temporaryInput);
    try {
      temporaryInput.select();
      if (!document.execCommand('copy')) {
        throw new Error('Clipboard access is unavailable.');
      }
      relatedStatus.textContent = 'Related shlokas copied.';
    } catch (error) {
      relatedStatus.textContent = clipboardError ?
        `Could not copy related shlokas: ${clipboardError.message} ${error.message}` :
        `Could not copy related shlokas: ${error.message}`;
    } finally {
      temporaryInput.remove();
    }
  });
  relatedGroup.append(relatedLabel, relatedField, relatedHelp, relatedStatus);
  panel.appendChild(relatedGroup);

  const colorGroup = document.createElement('div');
  colorGroup.className = 'shloka-notes-group';
  const colorLabel = document.createElement('div');
  colorLabel.className = 'shloka-notes-group-label';
  colorLabel.textContent = 'Shloka number color';
  const colorOptions = document.createElement('div');
  colorOptions.className = 'notes-color-options';
  colorOptions.setAttribute('role', 'group');
  colorOptions.setAttribute('aria-label', 'Shloka number color');
  circleColorOptions.forEach(function(option) {
    const colorButton = document.createElement('button');
    colorButton.type = 'button';
    colorButton.className = 'notes-color-swatch';
    colorButton.dataset.notesColor = option.color;
    colorButton.style.setProperty('--swatch-color', option.color);
    colorButton.setAttribute('aria-label', option.name);
    colorButton.title = option.name;
    colorButton.setAttribute(
      'aria-pressed',
      String(circleColors.get(circleKey) === option.color)
    );
    colorButton.addEventListener('click', function() {
      circleColors.set(circleKey, option.color);
      updateTransliteration();
      const selectedButton = textPaneDisplay.querySelector(
        `.notes-color-swatch[data-notes-color="${option.color}"]`
      );
      if (selectedButton) {
        selectedButton.focus({ preventScroll: true });
      }
    });
    colorOptions.appendChild(colorButton);
  });
  const clearColorButton = document.createElement('button');
  clearColorButton.type = 'button';
  clearColorButton.className = 'notes-color-clear';
  clearColorButton.textContent = 'Clear';
  clearColorButton.setAttribute('aria-label', 'Reset shloka number color');
  clearColorButton.addEventListener('click', function() {
    circleColors.delete(circleKey);
    updateTransliteration();
    const selectedButton = textPaneDisplay.querySelector('.notes-color-clear');
    if (selectedButton) {
      selectedButton.focus({ preventScroll: true });
    }
  });
  colorOptions.appendChild(clearColorButton);
  colorGroup.append(colorLabel, colorOptions);
  panel.appendChild(colorGroup);

  const favoritesGroup = document.createElement('div');
  favoritesGroup.className = 'shloka-notes-group';
  const favoritesLabel = document.createElement('div');
  favoritesLabel.className = 'shloka-notes-group-label';
  favoritesLabel.textContent = 'Favorite lists';
  const favoriteItems = document.createElement('div');
  favoriteItems.className = 'notes-favorite-lists';
  if (favoriteLists.length === 0) {
    const emptyMessage = document.createElement('span');
    emptyMessage.textContent = 'No lists yet. Create one below.';
    favoriteItems.appendChild(emptyMessage);
  }
  favoriteLists.forEach(function(list) {
    const label = document.createElement('label');
    label.className = 'notes-favorite-item';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = list.verses.includes(verseId);
    checkbox.addEventListener('change', function() {
      if (checkbox.checked && !list.verses.includes(verseId)) {
        list.verses.push(verseId);
      } else if (!checkbox.checked) {
        list.verses = list.verses.filter(function(verse) {
          return verse !== verseId;
        });
      }
      void saveAppDataAfterChange();
    });
    const name = document.createElement('span');
    name.textContent = list.name;
    label.append(checkbox, name);
    favoriteItems.appendChild(label);
  });
  favoritesGroup.append(favoritesLabel, favoriteItems);
  panel.appendChild(favoritesGroup);

  const createGroup = document.createElement('div');
  createGroup.className = 'shloka-notes-group';
  const createLabel = document.createElement('div');
  createLabel.className = 'shloka-notes-group-label';
  createLabel.textContent = 'Create a favorite list';
  const createForm = document.createElement('form');
  createForm.className = 'notes-list-create';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.maxLength = 80;
  nameInput.placeholder = 'List name';
  nameInput.setAttribute('aria-label', 'New favorite list name');
  const sourceSelect = document.createElement('select');
  sourceSelect.setAttribute('aria-label', 'Create an empty list or a snapshot subset');
  const emptyOption = document.createElement('option');
  emptyOption.value = '';
  emptyOption.textContent = 'New empty list';
  sourceSelect.appendChild(emptyOption);
  favoriteLists.forEach(function(list) {
    const option = document.createElement('option');
    option.value = list.id;
    option.textContent = `Snapshot subset of ${list.name}`;
    sourceSelect.appendChild(option);
  });
  const subsetHint = document.createElement('span');
  subsetHint.textContent =
    'Subset lists copy the checked shloka numbers now; later changes are independent.';
  const subsetMembers = document.createElement('div');
  subsetMembers.className = 'notes-subset-members';
  subsetMembers.hidden = true;
  const listStatus = document.createElement('p');
  listStatus.className = 'notes-list-status';
  listStatus.setAttribute('role', 'status');
  const createButton = document.createElement('button');
  createButton.type = 'submit';
  createButton.textContent = 'Create list';

  function renderSubsetMembers() {
    subsetMembers.replaceChildren();
    const sourceList = favoriteLists.find(function(list) {
      return list.id === sourceSelect.value;
    });
    subsetMembers.hidden = !sourceList;
    if (!sourceList) {
      return;
    }
    if (sourceList.verses.length === 0) {
      const emptyMessage = document.createElement('span');
      emptyMessage.textContent = 'The source list has no shlokas yet.';
      subsetMembers.appendChild(emptyMessage);
      return;
    }
    sourceList.verses.forEach(function(verse) {
      const label = document.createElement('label');
      label.className = 'notes-subset-item';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = verse;
      checkbox.checked = true;
      const text = document.createElement('span');
      text.textContent = verse;
      label.append(checkbox, text);
      subsetMembers.appendChild(label);
    });
  }

  sourceSelect.addEventListener('change', renderSubsetMembers);
  createForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      listStatus.textContent = 'Enter a name for the favorite list.';
      nameInput.focus();
      return;
    }
    if (favoriteLists.some(function(list) {
      return list.name.toLocaleLowerCase() === name.toLocaleLowerCase();
    })) {
      listStatus.textContent = 'A favorite list with that name already exists.';
      nameInput.focus();
      return;
    }
    const parentId = sourceSelect.value || null;
    const verses = parentId ?
      Array.from(subsetMembers.querySelectorAll('input:checked'))
        .map(function(checkbox) { return checkbox.value; }) :
      [verseId];
    favoriteLists.push({
      id: createFavoriteListId(),
      name: name,
      parentId: parentId,
      verses: Array.from(new Set(verses))
    });
    updateTransliteration();
    void saveAppDataAfterChange();
  });
  createForm.append(nameInput, sourceSelect, subsetHint, subsetMembers, createButton);
  createGroup.append(createLabel, createForm, listStatus);
  panel.appendChild(createGroup);

  line.appendChild(panel);
}

decreaseShlokaFontButton.addEventListener('click', function() {
  shlokaFitEnabled = false;
  window.clearTimeout(fitShlokaTimer);
  setShlokaFontSize(getCurrentShlokaFontSize() - shlokaFontSizeStep);
});
increaseShlokaFontButton.addEventListener('click', function() {
  shlokaFitEnabled = false;
  window.clearTimeout(fitShlokaTimer);
  setShlokaFontSize(getCurrentShlokaFontSize() + shlokaFontSizeStep);
});
fitShlokaButton.addEventListener('click', function() {
  shlokaFitEnabled = true;
  fitTextToWidth();
});
updateShlokaFontControls();

viewSettingsToggle.addEventListener('click', function() {
  viewSettingsEnabled = !viewSettingsEnabled;
  updateTransliteration();
});
transliterationPicker.addEventListener('change', updateTransliteration);
translationLanguagePicker.addEventListener('change', updateTranslationLanguageState);
secondaryTranslationLanguagePicker.addEventListener(
  'change',
  updateTranslationLanguageState
);

let readOnlyArrowColumn = null;
let readOnlyArrowAxis = '';

function moveReadOnlyCaret(event) {
  const text = keyInput.value;
  const start = keyInput.selectionStart;
  const end = keyInput.selectionEnd;
  const isVertical = event.key === 'ArrowUp' || event.key === 'ArrowDown';
  const axis = isVertical ? 'vertical' : 'horizontal';
  const isBackwardSelection = keyInput.selectionDirection === 'backward';
  const anchor = start === end ? start :
    (isBackwardSelection ? end : start);
  let position = start === end ? start :
    (isBackwardSelection ? start : end);

  if (!event.shiftKey && start !== end) {
    position = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ?
      start : end;
  } else if (event.shiftKey && start !== end) {
    position = isBackwardSelection ? start : end;
  }

  let nextPosition = position;
  if (event.key === 'ArrowLeft') {
    if (position > 0) {
      const current = text.charCodeAt(position - 1);
      const previous = position > 1 ? text.charCodeAt(position - 2) : 0;
      nextPosition = current >= 0xDC00 && current <= 0xDFFF &&
        previous >= 0xD800 && previous <= 0xDBFF ? position - 2 : position - 1;
    }
  } else if (event.key === 'ArrowRight') {
    if (position < text.length) {
      const current = text.charCodeAt(position);
      const next = text.charCodeAt(position + 1);
      nextPosition = current >= 0xD800 && current <= 0xDBFF &&
        next >= 0xDC00 && next <= 0xDFFF ? position + 2 : position + 1;
    }
  } else {
    let lineStart = text.lastIndexOf('\n', position - 1) + 1;
    const lineEnd = text.indexOf('\n', position);
    const currentColumn = position - lineStart;
    if (readOnlyArrowAxis !== axis || readOnlyArrowColumn === null) {
      readOnlyArrowColumn = currentColumn;
    }
    readOnlyArrowAxis = axis;

    if (event.key === 'ArrowUp' && lineStart > 0) {
      const previousEnd = lineStart - 1;
      lineStart = text.lastIndexOf('\n', previousEnd - 1) + 1;
      nextPosition = lineStart + Math.min(
        readOnlyArrowColumn,
        previousEnd - lineStart
      );
    } else if (event.key === 'ArrowDown' && lineEnd >= 0) {
      lineStart = lineEnd + 1;
      const nextEnd = text.indexOf('\n', lineStart);
      const boundedEnd = nextEnd < 0 ? text.length : nextEnd;
      nextPosition = lineStart + Math.min(
        readOnlyArrowColumn,
        boundedEnd - lineStart
      );
    }
  }

  if (!isVertical) {
    readOnlyArrowColumn = null;
    readOnlyArrowAxis = '';
  }

  const selectionStart = event.shiftKey ? Math.min(anchor, nextPosition) : nextPosition;
  const selectionEnd = event.shiftKey ? Math.max(anchor, nextPosition) : nextPosition;
  const direction = event.shiftKey && nextPosition < anchor ? 'backward' : 'forward';
  keyInput.setSelectionRange(selectionStart, selectionEnd, direction);
  lastKeyInputState = captureKeyInputState();
  updateRenderedCaret();
  scrollRenderedCaretIntoView();
}

keyInput.addEventListener('input', function() {
  clearPhysicalRomanComposition();
  readOnlyArrowColumn = null;
  readOnlyArrowAxis = '';
  recordKeyInputChange(lastKeyInputState);
  updateTransliteration();
});
keyInput.addEventListener('pointerdown', function() {
  readOnlyArrowColumn = null;
  readOnlyArrowAxis = '';
});
keyInput.addEventListener('scroll', syncTextPaneDisplayScroll);
shlokaScrollProgress.addEventListener('input', function() {
  const maximumScroll = getTextPaneDisplayMaximumScroll();
  keyInput.scrollTop = maximumScroll * Number(shlokaScrollProgress.value) / 100;
  syncTextPaneDisplayScroll();
});
keyInput.addEventListener('select', function() {
  lastKeyInputState = captureKeyInputState();
  updateRenderedCaret();
});
keyInput.addEventListener('keyup', function(event) {
  lastKeyInputState = captureKeyInputState();
  updateRenderedCaret();
});
keyInput.addEventListener('mouseup', function() {
  readOnlyArrowColumn = null;
  readOnlyArrowAxis = '';
  lastKeyInputState = captureKeyInputState();
  updateRenderedCaret();
});
keyInput.addEventListener('focus', function() {
  updateRenderedCaret();
  scrollRenderedCaretIntoView();
});
keyInput.addEventListener('blur', function() {
  readOnlyArrowColumn = null;
  readOnlyArrowAxis = '';
  updateRenderedCaret();
});
keyInput.addEventListener('keydown', function(event) {
  if (keyInput.readOnly) {
    if (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)
    ) {
      event.preventDefault();
      clearPhysicalRomanComposition();
      moveReadOnlyCaret(event);
    }
    return;
  }

  if (event.ctrlKey || event.metaKey) {
    const key = event.key.toLowerCase();
    const undo = key === 'z' && !event.shiftKey;
    const redo = key === 'y' || (key === 'z' && event.shiftKey);
    if (!undo && !redo) {
      return;
    }

    clearPhysicalRomanComposition();
    event.preventDefault();
    const source = undo ? undoHistory : redoHistory;
    if (source.length === 0) {
      return;
    }

    const destination = undo ? redoHistory : undoHistory;
    destination.push(captureKeyInputState());
    restoreKeyInputState(source.pop());
    return;
  }

  if (event.isComposing) {
    clearPhysicalRomanComposition();
    return;
  }

  if (
    ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)
  ) {
    readOnlyArrowColumn = null;
    readOnlyArrowAxis = '';
    clearPhysicalRomanComposition();
    return;
  }

  const language = languagePicker.value;
  if (language !== 'english' && !event.altKey && /^[a-z]$/i.test(event.key)) {
    event.preventDefault();
    insertPhysicalRomanLetter(event.key.toLowerCase(), language, keyInput);
    return;
  }

  if (
    language !== 'english' &&
    event.key === 'Backspace' &&
    !event.altKey &&
    deletePhysicalRomanLetter(keyInput)
  ) {
    event.preventDefault();
    return;
  }

  if (!['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(event.key)) {
    clearPhysicalRomanComposition();
  }
});

translationEditorEntries.addEventListener('focusin', function(event) {
  if (event.target instanceof HTMLInputElement) {
    activeTranslationInput = event.target;
  }
});
translationEditorEntries.addEventListener('keydown', function(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) {
    return;
  }
  if (event.isComposing) {
    clearPhysicalRomanComposition();
    return;
  }

  const language = languagePicker.value;
  if (language !== 'english' && !event.altKey && /^[a-z]$/i.test(event.key)) {
    event.preventDefault();
    insertPhysicalRomanLetter(event.key.toLowerCase(), language, input);
    return;
  }

  if (
    language !== 'english' &&
    event.key === 'Backspace' &&
    !event.altKey &&
    deletePhysicalRomanLetter(input)
  ) {
    event.preventDefault();
    return;
  }

  if (!['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(event.key)) {
    clearPhysicalRomanComposition();
  }
});
translationEditorEntries.addEventListener('focusout', clearPhysicalRomanComposition);

let filteredShlokaState = null;
let filteredChapterNumbers = null;
let filteredChapterTotal = 0;
let filteredShlokaScrollTop = 0;
const editTextButton = document.getElementById('edit-text-button');
function updateDirectTextEditingState() {
  keyInput.readOnly = true;
  editTextButton.disabled = true;
  editTextButton.classList.remove('edit-active');
  editTextButton.setAttribute('aria-pressed', 'false');
  editTextButton.setAttribute('aria-label', 'Direct text editing temporarily disabled');
  editTextButton.title = 'Direct text editing temporarily disabled';
}
updateDirectTextEditingState();
const circleColors = new Map();
const circleKeyOverrides = new Map();
const circleColorOptions = [
  { color: '#8f00ff', name: 'Violet' },
  { color: '#4b0082', name: 'Indigo' },
  { color: '#0000ff', name: 'Blue' },
  { color: '#008000', name: 'Green' },
  { color: '#ffd700', name: 'Yellow' },
  { color: '#ff7f00', name: 'Orange' },
  { color: '#ff0000', name: 'Red' }
];
const circlePaletteColors = new Set(circleColorOptions.map(function(option) {
  return option.color;
}));
let activeShlokaCircleKey = null;
let activeShlokaEdit = null;

function beginShlokaEdit(verseId) {
  void saveAppDataAfterChange();
  activeShlokaEdit = {
    verseId: verseId,
    notes: Object.assign(Object.create(null), shlokaNotes),
    relatedShlokas: Object.keys(relatedShlokas).reduce(function(copy, key) {
      copy[key] = relatedShlokas[key].slice();
      return copy;
    }, Object.create(null)),
    favoriteLists: favoriteLists.map(function(list) {
      return { ...list, verses: list.verses.slice() };
    }),
    circleColors: new Map(circleColors),
    relatedInputValue: (relatedShlokas[verseId] || []).join(', ')
  };
}

function finishShlokaEdit(saveChanges) {
  if (!activeShlokaEdit) {
    return;
  }
  if (!saveChanges) {
    shlokaNotes = activeShlokaEdit.notes;
    relatedShlokas = activeShlokaEdit.relatedShlokas;
    favoriteLists = activeShlokaEdit.favoriteLists;
    circleColors.clear();
    activeShlokaEdit.circleColors.forEach(function(color, circleKey) {
      circleColors.set(circleKey, color);
    });
  }
  activeShlokaEdit = null;
  activeShlokaCircleKey = null;
  activeTranslationInput = null;
  activeNotesVerseId = null;
  clearPhysicalRomanComposition();
  updateTransliteration();
  if (saveChanges) {
    void saveAppDataAfterChange();
  }
}

const loadShlokasDialog = document.getElementById('shloka-load-dialog');
const searchShlokasDialog = document.getElementById('shloka-search-dialog');
const filterShlokasDialog = document.getElementById('shloka-filter-dialog');
const searchShlokasButton = document.getElementById('search-shlokas-button');
const filterShlokasButton = document.getElementById('filter-shlokas-button');
const loadShlokasStatus = document.getElementById('shloka-load-status');
const closeTextButton = document.getElementById('close-text-button');
const loadFilesButton = document.getElementById('load-files-button');
const associatedGlossaryFileInput = document.getElementById('associated-glossary-file-input');
const filterShlokasStatus = document.getElementById('shloka-filter-status');
const shlokaFilterNumberInput = document.getElementById('shloka-filter-number');
const shlokaFilterColorSelect = document.getElementById('shloka-filter-color');
const shlokaFilterListInput = document.getElementById('shloka-filter-list');
const shlokaFilterListSuggestions = document.getElementById('shloka-filter-list-suggestions');
const shlokaSearchQueryInput = document.getElementById('shloka-search-query');
let selectedFilterFavoriteListId = null;
let activeFilterFavoriteListSuggestion = -1;
shlokaFilterColorSelect.addEventListener('change', function() {
  shlokaFilterColorSelect.classList.toggle(
    'shloka-filter-color-placeholder',
    !shlokaFilterColorSelect.value
  );
});
[
  shlokaSearchQueryInput,
  shlokaFilterNumberInput,
  shlokaFilterListInput
].forEach(function(input) {
  input.addEventListener('focus', function() {
    activeKeyboardInput = input;
  });
});
[searchShlokasDialog, filterShlokasDialog].forEach(function(dialog) {
  dialog.addEventListener('close', function() {
    if (dialog.contains(activeKeyboardInput)) {
      activeKeyboardInput = null;
    }
  });
});
const translationEditorDialog = document.getElementById('translation-editor-dialog');
const translationEditorShloka = document.getElementById('translation-editor-shloka');
const translationEditorStatus = document.getElementById('translation-editor-status');
const glossaryStatus = document.getElementById('glossary-status');
const shlokaSaveStatus = document.getElementById('shloka-save-status');
let editingTranslationLanguage = '';

function positionTranslationEditorDialog() {
  const viewerRowElement = document.getElementById('vrow');
  const viewerRow = viewerRowElement.getBoundingClientRect();
  const keyboard = document.querySelector('.keyboard-grid').getBoundingClientRect();
  const keyboardControls = document.querySelector('.keyboard-controls').getBoundingClientRect();
  const keyboardWidth = Math.max(keyboard.width, keyboardControls.width);
  const popupWidth = Math.min(420, window.innerWidth - 24, keyboardWidth);
  const exclusionTop = viewerRowElement.getClientRects().length ?
    viewerRow.top : keyboardControls.top;

  translationEditorDialog.style.width = `${Math.max(1, popupWidth)}px`;
  translationEditorDialog.style.maxHeight = `${Math.max(0, exclusionTop - 14)}px`;
  translationEditorDialog.style.top = '8px';
  const popupHeight = translationEditorDialog.getBoundingClientRect().height;
  translationEditorDialog.style.top =
    `${Math.max(8, exclusionTop - popupHeight - 6)}px`;
}

function getGlossaryWords(text) {
  const wordPattern = /[\p{L}\p{M}]+(?:[-‐‑][\p{L}\p{M}]+)*/gu;
  const words = new Set();
  let match;
  while ((match = wordPattern.exec(text))) {
    words.add(normalizeGlossaryWord(match[0]));
  }
  return Array.from(words);
}

function openWordTranslationEditor(word, lineIndex, requestedLanguage) {
  const language = requestedLanguage || translationLanguage;
  if (
    translationEditorDialog.open ||
    !Object.prototype.hasOwnProperty.call(translationLanguageNames, language)
  ) {
    return;
  }

  const shloka = findNumberedShlokas(keyInput.value).find(function(candidate) {
    return lineIndex >= candidate.startLineIndex && lineIndex <= candidate.markerLineIndex;
  });
  if (!shloka) {
    return;
  }

  editingTranslationLanguage = language;
  const languageName = translationLanguageNames[language];
  translationEditorShloka.textContent =
    `Shloka ${createVerseId(shloka.chapterNumber, shloka.number)} — ${languageName} translations`;
  translationEditorStatus.textContent = '';
  const entries = document.createDocumentFragment();
  getGlossaryWords(shloka.text).forEach(function(shlokaWord) {
    const row = document.createElement('label');
    row.className = 'translation-editor-entry';
    const wordLabel = document.createElement('span');
    wordLabel.textContent = shlokaWord;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'translation-editor-input';
    input.dataset.translationWord = shlokaWord;
    input.lang = language;
    input.setAttribute('inputmode', 'none');
    input.autocomplete = 'off';
    input.setAttribute('aria-label', `${languageName} translation for ${shlokaWord}`);
    input.value = translationGlossary[language][shlokaWord] || '';
    row.append(wordLabel, input);
    entries.appendChild(row);
  });
  translationEditorEntries.replaceChildren(entries);
  setKeyboardScript(
    language === 'en' ? 'english' :
      language === 'hi' ? 'sanskrit' : 'bangla'
  );
  activeNotesVerseId = null;
  activeTranslationInput =
    Array.from(translationEditorEntries.querySelectorAll('.translation-editor-input'))
      .find(function(input) {
        return input.dataset.translationWord === normalizeGlossaryWord(word);
      }) ||
    translationEditorEntries.querySelector('.translation-editor-input');
  translationEditorDialog.show();
  positionTranslationEditorDialog();
  if (activeTranslationInput) {
    activeTranslationInput.focus();
  }
}

window.addEventListener('resize', function() {
  syncTextPaneDisplayScroll();
  updateRenderedCaret();
  scrollRenderedCaretIntoView();
  if (translationEditorDialog.open) {
    positionTranslationEditorDialog();
  }
});

function normalizeFavoriteVerseId(value) {
  if (typeof value !== 'string') {
    throw new Error('Favorite shloka numbers must be strings in chapter.verse form.');
  }
  const match = /^(\d+)\.(\d+)$/.exec(value);
  if (!match || Number(match[1]) < 1 || Number(match[2]) < 1) {
    throw new Error(`Invalid favorite shloka number "${value}". Expected chapter.verse.`);
  }
  return `${Number(match[1])}.${Number(match[2])}`;
}

function parseAppData(data) {
  if (
    !data ||
    data.version !== 1 ||
    !data.translations ||
    typeof data.translations !== 'object' ||
    Array.isArray(data.translations)
  ) {
    throw new Error('Expected version 1 JSON data with translations.');
  }

  const translations = {
    en: Object.create(null),
    hi: Object.create(null),
    bn: Object.create(null)
  };
  Object.keys(translationLanguageNames).forEach(function(language) {
    const entries = data.translations[language];
    if (entries === undefined) {
      return;
    }
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
      throw new Error(`The ${language} glossary must be an object of word translations.`);
    }
    Object.keys(entries).forEach(function(word) {
      const translation = entries[word];
      const normalizedWord = normalizeGlossaryWord(word);
      if (!normalizedWord || typeof translation !== 'string') {
        throw new Error(`Invalid ${language} glossary entry for "${word}".`);
      }
      const normalizedTranslation = normalizeTranslationList(translation);
      if (!normalizedTranslation) {
        throw new Error(`Invalid ${language} glossary entry for "${word}".`);
      }
      translations[language][normalizedWord] = normalizedTranslation;
    });
  });

  const favorites = data.favorites === undefined ? {} : data.favorites;
  if (!favorites || typeof favorites !== 'object' || Array.isArray(favorites)) {
    throw new Error('The favorites data must be an object.');
  }
  const rawLists = favorites.lists === undefined ? [] : favorites.lists;
  if (!Array.isArray(rawLists)) {
    throw new Error('Favorite lists must be an array.');
  }
  const parsedLists = rawLists.map(function(list) {
    if (
      !list ||
      typeof list !== 'object' ||
      typeof list.id !== 'string' ||
      !list.id ||
      typeof list.name !== 'string' ||
      !list.name.trim() ||
      (list.parentId !== null && list.parentId !== undefined &&
        typeof list.parentId !== 'string') ||
      !Array.isArray(list.verses)
    ) {
      throw new Error('Each favorite list needs an id, name, optional parent, and verse array.');
    }
    return {
      id: list.id,
      name: list.name.trim(),
      parentId: list.parentId || null,
      verses: Array.from(new Set(list.verses.map(normalizeFavoriteVerseId)))
    };
  });
  const listIds = new Set();
  parsedLists.forEach(function(list) {
    if (listIds.has(list.id)) {
      throw new Error(`Duplicate favorite list id "${list.id}".`);
    }
    listIds.add(list.id);
  });
  parsedLists.forEach(function(list) {
    if (list.parentId && !listIds.has(list.parentId)) {
      throw new Error(`Favorite list "${list.name}" refers to a missing parent list.`);
    }
  });

  const rawNotes = favorites.notes === undefined ? {} : favorites.notes;
  if (!rawNotes || typeof rawNotes !== 'object' || Array.isArray(rawNotes)) {
    throw new Error('Favorite notes must be an object keyed by chapter.verse.');
  }
  const parsedNotes = Object.create(null);
  Object.keys(rawNotes).forEach(function(verseId) {
    const normalizedVerseId = normalizeFavoriteVerseId(verseId);
    if (typeof rawNotes[verseId] !== 'string') {
      throw new Error(`Notes for ${verseId} must be text.`);
    }
    if (rawNotes[verseId]) {
      parsedNotes[normalizedVerseId] = rawNotes[verseId];
    }
  });
  const rawRelatedShlokas = favorites.relatedShlokas === undefined ?
    {} : favorites.relatedShlokas;
  if (
    !rawRelatedShlokas ||
    typeof rawRelatedShlokas !== 'object' ||
    Array.isArray(rawRelatedShlokas)
  ) {
    throw new Error('Related shlokas must be an object keyed by chapter.number.');
  }
  const parsedRelatedShlokas = Object.create(null);
  Object.keys(rawRelatedShlokas).forEach(function(verseId) {
    const normalizedVerseId = normalizeFavoriteVerseId(verseId);
    const related = rawRelatedShlokas[verseId];
    if (!Array.isArray(related)) {
      throw new Error(`Related shlokas for ${verseId} must be an array.`);
    }
    const relatedVerseIds = Array.from(new Set(related.map(normalizeFavoriteVerseId)));
    if (relatedVerseIds.includes(normalizedVerseId)) {
      throw new Error(`Related shlokas for ${verseId} cannot include itself.`);
    }
    parsedRelatedShlokas[normalizedVerseId] = relatedVerseIds;
  });
  return {
    translations: translations,
    favoriteLists: parsedLists,
    shlokaNotes: parsedNotes,
    relatedShlokas: parsedRelatedShlokas
  };
}

function mergeAppData(existing, updates) {
  const translations = Object.create(null);
  Object.keys(translationLanguageNames).forEach(function(language) {
    translations[language] = Object.assign(
      Object.create(null),
      existing.translations[language],
      updates.translations[language]
    );
  });

  const listsById = new Map();
  existing.favoriteLists.concat(updates.favoriteLists).forEach(function(list) {
    const previous = listsById.get(list.id);
    listsById.set(list.id, previous ? {
      ...previous,
      ...list,
      verses: Array.from(new Set(previous.verses.concat(list.verses)))
    } : {
      ...list,
      verses: list.verses.slice()
    });
  });

  return {
    translations: translations,
    favoriteLists: Array.from(listsById.values()),
    shlokaNotes: Object.assign(
      Object.create(null),
      existing.shlokaNotes,
      updates.shlokaNotes
    ),
    relatedShlokas: Object.assign(
      Object.create(null),
      existing.relatedShlokas,
      updates.relatedShlokas
    )
  };
}

function getAppDataBrowserStorageKey(fileName) {
  return `${appDataBrowserStoragePrefix}${encodeURIComponent(fileName)}`;
}

function saveBrowserAppDataBackup() {
  try {
    window.localStorage.setItem(
      getAppDataBrowserStorageKey(appDataFileName),
      createAppDataJson()
    );
    return null;
  } catch (error) {
    return error;
  }
}

function saveShlokaToBrowserStorage(content) {
  try {
    window.localStorage.setItem(savedShlokaBackupKey, JSON.stringify({
      version: 1,
      content: content,
      appData: JSON.parse(createAppDataJson())
    }));
    return true;
  } catch (error) {
    console.error('Could not save the shloka backup to browser storage.', error);
    return false;
  }
}

function restoreShlokaFromBrowserStorage(currentData) {
  try {
    const serializedBackup = window.localStorage.getItem(savedShlokaBackupKey);
    if (!serializedBackup) {
      return { data: currentData, content: '' };
    }

    const backup = JSON.parse(serializedBackup);
    if (
      !backup ||
      backup.version !== 1 ||
      typeof backup.content !== 'string' ||
      !backup.appData ||
      typeof backup.appData !== 'object'
    ) {
      throw new Error('The saved browser shloka backup has an invalid format.');
    }
    return {
      data: mergeAppData(currentData, parseAppData(backup.appData)),
      content: backup.content
    };
  } catch (error) {
    console.error('Could not restore the shloka backup from browser storage.', error);
    return { data: currentData, content: '' };
  }
}

function refreshShlokaBrowserBackupData() {
  try {
    const serializedBackup = window.localStorage.getItem(savedShlokaBackupKey);
    if (!serializedBackup) {
      return;
    }
    const backup = JSON.parse(serializedBackup);
    if (!backup || typeof backup.content !== 'string') {
      throw new Error('The saved browser shloka backup has an invalid format.');
    }
    if (!saveShlokaToBrowserStorage(backup.content)) {
      console.error('Could not refresh the associated data in browser storage.');
    }
  } catch (error) {
    console.error('Could not refresh the shloka backup in browser storage.', error);
  }
}

function clearShlokaBrowserBackup() {
  try {
    window.localStorage.removeItem(savedShlokaBackupKey);
  } catch (error) {
    console.error('Could not clear the shloka backup from browser storage.', error);
  }
}

function restoreBrowserAppDataBackup(fileName, currentData) {
  try {
    const storedData = window.localStorage.getItem(getAppDataBrowserStorageKey(fileName));
    return {
      data: storedData ?
        mergeAppData(currentData, parseAppData(JSON.parse(storedData))) :
        currentData,
      error: null
    };
  } catch (error) {
    return { data: currentData, error: error };
  }
}

function createAppDataJson() {
  return JSON.stringify({
    version: 1,
    translations: translationGlossary,
    favorites: {
      lists: favoriteLists,
      notes: shlokaNotes,
      relatedShlokas: relatedShlokas
    }
  }, null, 2);
}

function setAppDataStatus(message) {
  const displayedMessage = pendingShlokaHtmlExport ?
    pendingShlokaHtmlExport.status : message;
  glossaryStatus.textContent = displayedMessage;
  shlokaSaveStatus.textContent = displayedMessage;
  const notesStatus = textPaneDisplay.querySelector('.notes-list-status');
  if (notesStatus) {
    notesStatus.textContent = displayedMessage;
  }
}

async function writeAppDataFile(handle) {
  const serializedData = createAppDataJson();
  const writable = await handle.createWritable();
  await writable.write(serializedData);
  await writable.close();
}

function createVersionedFileName(fileName) {
  const extensionIndex = fileName.lastIndexOf('.');
  const baseName = extensionIndex > 0 ? fileName.slice(0, extensionIndex) : fileName;
  const extension = extensionIndex > 0 ? fileName.slice(extensionIndex) : '';
  const baseWithoutTimestamp = baseName.replace(/-\d{8}T\d{9}Z$/, '');
  const timestamp = new Date().toISOString().replace(/[-:.]/g, '');
  return `${baseWithoutTimestamp}-${timestamp}${extension}`;
}

function downloadAppDataFile() {
  appDataFileName = createVersionedFileName(appDataFileName);
  const backupError = saveBrowserAppDataBackup();
  const blob = new Blob([createAppDataJson()], { type: 'application/json;charset=utf-8' });
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.createElement('a');
  downloadLink.href = downloadUrl;
  downloadLink.download = appDataFileName;
  downloadLink.click();
  setTimeout(function() {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);
  return backupError;
}

async function saveAppDataFile() {
  if (appDataSaveTimeout) {
    clearTimeout(appDataSaveTimeout);
    appDataSaveTimeout = 0;
  }
  if (typeof window.showSaveFilePicker !== 'function') {
    appDataSavePickerCompleted = true;
    appDataFileHandle = null;
    const backupError = downloadAppDataFile();
    if (backupError) {
      console.error('Could not save the JSON backup to browser storage.', backupError);
    }
    setAppDataStatus('');
    return '';
  }

  const handle = await window.showSaveFilePicker({
    id: 'shloka-export',
    suggestedName: createVersionedFileName(appDataFileName),
    types: [{ description: 'JSON glossary', accept: { 'application/json': ['.json'] } }]
  });
  await writeAppDataFile(handle);
  appDataFileHandle = handle;
  appDataFileName = handle.name;
  appDataSavePickerCompleted = true;
  appDataDirectoryHandle = null;
  const backupError = saveBrowserAppDataBackup();
  if (backupError) {
    console.error('Could not save the JSON backup to browser storage.', backupError);
  }
  setAppDataStatus('');
  return '';
}

function scheduleAppDataAfterChange() {
  clearTimeout(appDataSaveTimeout);
  if (activeShlokaEdit) {
    appDataSaveTimeout = 0;
    return;
  }
  appDataSaveTimeout = setTimeout(function() {
    appDataSaveTimeout = 0;
    void saveAppDataAfterChange();
  }, 300);
}

async function saveAppDataAfterChange() {
  if (appDataSaveTimeout) {
    clearTimeout(appDataSaveTimeout);
    appDataSaveTimeout = 0;
  }
  if (activeShlokaEdit) {
    return;
  }
  const backupError = saveBrowserAppDataBackup();
  refreshShlokaBrowserBackupData();
  if (!appDataFileHandle) {
    if (backupError) {
      console.error('Could not save the JSON backup to browser storage.', backupError);
    }
    return;
  }
  try {
    await writeAppDataFile(appDataFileHandle);
    if (backupError) {
      console.error('Could not save the JSON backup to browser storage.', backupError);
    }
    setAppDataStatus('');
  } catch (error) {
    appDataFileHandle = null;
    appDataSavePickerCompleted = true;
    console.error('JSON file auto-save was blocked.', error);
    if (backupError) {
      console.error('Could not save the JSON backup to browser storage.', backupError);
    }
    setAppDataStatus('');
  }
}

async function saveGlossaryAfterEdit() {
  await saveAppDataAfterChange();
}

async function commitWordTranslation() {
  if (!editingTranslationLanguage) {
    return;
  }
  const inputs = Array.from(
    translationEditorEntries.querySelectorAll('.translation-editor-input')
  );
  const updates = inputs.map(function(input) {
    return {
      word: input.dataset.translationWord,
      translation: normalizeTranslationList(input.value)
    };
  }).filter(function(entry) {
    return entry.translation;
  });
  if (!updates.length) {
    translationEditorStatus.textContent = 'Enter at least one translation.';
    return;
  }

  updates.forEach(function(entry) {
    translationGlossary[editingTranslationLanguage][entry.word] = entry.translation;
  });
  updateTransliteration();
  await saveGlossaryAfterEdit();
  translationEditorDialog.close();
}

function openShlokaDialog(dialog) {
  if (!dialog.open) {
    if (dialog === searchShlokasDialog || dialog === filterShlokasDialog) {
      setKeyboardMinimized(false);
      const viewerRowTop = document.getElementById('vrow')
        .getBoundingClientRect().top;
      dialog.style.maxHeight = `${Math.max(0, viewerRowTop - 14)}px`;
      dialog.show();
      const dialogHeight = dialog.getBoundingClientRect().height;
      dialog.style.top = `${Math.max(8, viewerRowTop - dialogHeight - 6)}px`;
    } else {
      dialog.showModal();
    }
  }
}

function openShlokaNotes(circle) {
  setKeyboardMinimized(true);
  const circleKey = circle.dataset.circleKey;
  if (activeShlokaCircleKey === circleKey) {
    finishShlokaEdit(false);
    return;
  }

  if (activeShlokaEdit) {
    finishShlokaEdit(false);
  }
  if (activeNotesVerseId && activeNotesVerseId !== circle.dataset.verseId) {
    clearPhysicalRomanComposition();
    activeTranslationInput = null;
    activeNotesVerseId = null;
  }
  beginShlokaEdit(circle.dataset.verseId);
  activeShlokaCircleKey = circleKey;
  updateTransliteration();
  const startLineIndex = Number(circle.dataset.startLineIndex);
  const shlokaStart = textPaneDisplay.children[startLineIndex];
  if (shlokaStart) {
    const paneTop = textPane.getBoundingClientRect().top + 6;
    const lineTop = shlokaStart.getBoundingClientRect().top;
    keyInput.scrollTop = Math.max(0, keyInput.scrollTop + lineTop - paneTop);
    syncTextPaneDisplayScroll();
  }
}

function getSourceIndexAtPoint(x, y, sourceLine) {
  let node = null;
  let offset = 0;
  if (typeof document.caretPositionFromPoint === 'function') {
    const position = document.caretPositionFromPoint(x, y);
    if (position) {
      node = position.offsetNode;
      offset = position.offset;
    }
  } else if (typeof document.caretRangeFromPoint === 'function') {
    const range = document.caretRangeFromPoint(x, y);
    if (range) {
      node = range.startContainer;
      offset = range.startOffset;
    }
  }

  if (node && node.nodeType === Node.TEXT_NODE) {
    const textStart = sourceTextNodeOffsets.get(node);
    if (typeof textStart === 'number') {
      return textStart + Math.min(offset, node.textContent.length);
    }
  }
  const lineStart = Number(sourceLine.dataset.sourceStartIndex);
  return Number.isFinite(lineStart) ? lineStart : null;
}

let activeSourcePointer = null;
textPaneDisplay.addEventListener('pointerdown', function(event) {
  const target = event.target instanceof Element ? event.target : null;
  const sourceLine = target && target.closest('.source-line');
  if (!sourceLine || target.closest('.shloka-number-circle')) {
    return;
  }

  readOnlyArrowColumn = null;
  readOnlyArrowAxis = '';
  const sourceIndex = getSourceIndexAtPoint(
    event.clientX,
    event.clientY,
    sourceLine
  );
  if (sourceIndex === null) {
    return;
  }

  event.preventDefault();
  activeSourcePointer = {
    pointerId: event.pointerId,
    anchorIndex: sourceIndex,
    focusIndex: sourceIndex,
    sourceLine: sourceLine
  };
  if (typeof sourceLine.setPointerCapture === 'function') {
    sourceLine.setPointerCapture(event.pointerId);
  }
});

textPaneDisplay.addEventListener('pointermove', function(event) {
  if (!activeSourcePointer || event.pointerId !== activeSourcePointer.pointerId) {
    return;
  }
  const target = document.elementFromPoint(event.clientX, event.clientY);
  const sourceLine = target instanceof Element ?
    target.closest('.source-line') : null;
  if (!sourceLine) {
    return;
  }
  const sourceIndex = getSourceIndexAtPoint(
    event.clientX,
    event.clientY,
    sourceLine
  );
  if (sourceIndex !== null) {
    activeSourcePointer.focusIndex = sourceIndex;
  }
});

textPaneDisplay.addEventListener('pointerup', function(event) {
  if (!activeSourcePointer || event.pointerId !== activeSourcePointer.pointerId) {
    return;
  }
  const target = document.elementFromPoint(event.clientX, event.clientY);
  const sourceLine = target instanceof Element ?
    target.closest('.source-line') : activeSourcePointer.sourceLine;
  const sourceIndex = sourceLine ? getSourceIndexAtPoint(
    event.clientX,
    event.clientY,
    sourceLine
  ) : null;
  if (sourceIndex !== null) {
    activeSourcePointer.focusIndex = sourceIndex;
  }
  const selectionStart = Math.min(
    activeSourcePointer.anchorIndex,
    activeSourcePointer.focusIndex
  );
  const selectionEnd = Math.max(
    activeSourcePointer.anchorIndex,
    activeSourcePointer.focusIndex
  );
  const selectionDirection = activeSourcePointer.focusIndex <
    activeSourcePointer.anchorIndex ? 'backward' : 'forward';
  activeSourcePointer = null;
  keyInput.setSelectionRange(selectionStart, selectionEnd, selectionDirection);
  if (document.activeElement !== keyInput) {
    keyInput.focus({ preventScroll: true });
  } else {
    updateRenderedCaret();
  }
  lastKeyInputState = captureKeyInputState();
});

textPaneDisplay.addEventListener('pointercancel', function(event) {
  if (activeSourcePointer && event.pointerId === activeSourcePointer.pointerId) {
    activeSourcePointer = null;
  }
});

textPaneDisplay.addEventListener('dblclick', function(event) {
  const translationWord = event.target instanceof Element ?
    event.target.closest('.translation-word') : null;
  if (translationWord) {
    event.preventDefault();
    const line = translationWord.closest('.text-line');
    openWordTranslationEditor(
      translationWord.dataset.translationWord,
      Number(line && line.dataset.lineIndex),
      translationWord.lang
    );
    return;
  }
});

let lastTranslationTouch = null;
textPaneDisplay.addEventListener('pointerup', function(event) {
  if (event.pointerType !== 'touch') {
    return;
  }
  const translationWord = event.target instanceof Element ?
    event.target.closest('.translation-word') : null;
  if (!translationWord) {
    lastTranslationTouch = null;
    return;
  }

  const now = Date.now();
  if (
    lastTranslationTouch &&
    lastTranslationTouch.word === translationWord &&
    now - lastTranslationTouch.time <= 500
  ) {
    lastTranslationTouch = null;
    const line = translationWord.closest('.text-line');
    openWordTranslationEditor(
      translationWord.dataset.translationWord,
      Number(line && line.dataset.lineIndex),
      translationWord.lang
    );
    return;
  }
  lastTranslationTouch = { word: translationWord, time: now };
});

textPaneDisplay.addEventListener('click', function(event) {
  const circle = event.target instanceof Element ?
    event.target.closest('.shloka-number-circle') : null;
  if (!circle) {
    return;
  }
  event.preventDefault();
  openShlokaNotes(circle);
});
textPaneDisplay.addEventListener('keydown', function(event) {
  const translationWord = event.target instanceof Element ?
    event.target.closest('.translation-word') : null;
  if (
    translationWord &&
    (event.key === 'Enter' || event.key === ' ')
  ) {
    event.preventDefault();
    const line = translationWord.closest('.text-line');
    openWordTranslationEditor(
      translationWord.dataset.translationWord,
      Number(line && line.dataset.lineIndex),
      translationWord.lang
    );
    return;
  }

  const circle = event.target instanceof Element ?
    event.target.closest('.shloka-number-circle') : null;
  if (circle && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openShlokaNotes(circle);
  }
});

translationEditorDialog.addEventListener('close', function() {
  activeTranslationInput = null;
  activeNotesVerseId = null;
  editingTranslationLanguage = '';
  clearPhysicalRomanComposition();
});
document.getElementById('save-word-translation').addEventListener('click', function() {
  void commitWordTranslation();
});
function extractJsonShlokaText(data) {
  if (typeof data === 'string') {
    return data;
  }

  if (data && typeof data.text === 'string') {
    return data.text;
  }
  if (data && typeof data.content === 'string') {
    return data.content;
  }

  const entries = Array.isArray(data) ? data :
    data && [data.shlokas, data.verses, data.data].find(Array.isArray);
  if (!Array.isArray(entries)) {
    throw new Error('JSON must contain text or an array of shlokas.');
  }

  return entries.map(function(entry) {
    if (typeof entry === 'string') {
      return entry;
    }
    if (entry && typeof entry.text === 'string') {
      return entry.text;
    }
    if (entry && typeof entry.shloka === 'string') {
      return entry.shloka;
    }
    throw new Error('Each JSON shloka must be a string or have a text field.');
  }).join('\n\n');
}

function extractHtmlCircleColors(parsedDocument, importedCircleColors) {
  const metadata = parsedDocument.querySelector('meta[name="shloka-circle-colors"]');
  if (!metadata) {
    return;
  }

  let entries;
  try {
    entries = JSON.parse(decodeURIComponent(metadata.content));
  } catch (error) {
    throw new Error(`Saved circle colors could not be read: ${error.message}`);
  }
  if (!Array.isArray(entries)) {
    throw new Error('Saved circle-color metadata must be an array.');
  }
  entries.forEach(function(entry) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== 'string' ||
      typeof entry[1] !== 'string' ||
      !circlePaletteColors.has(entry[1].toLowerCase())
    ) {
      throw new Error('Saved circle-color metadata contains an invalid entry.');
    }
    importedCircleColors.set(entry[0], entry[1].toLowerCase());
  });
}

function getSavedHtmlGlossaryFileName(source) {
  const parsedDocument = new DOMParser().parseFromString(source, 'text/html');
  const metadata = parsedDocument.querySelector('meta[name="shloka-glossary-file"]');
  if (!metadata) {
    return null;
  }

  const fileName = metadata.content.trim();
  if (
    !fileName ||
    /[\\/]/.test(fileName) ||
    !/\.json$/i.test(fileName)
  ) {
    throw new Error('Saved HTML contains an invalid glossary JSON filename.');
  }
  return fileName;
}

function extractShlokaText(source, contentType, nameHint, importedCircleColors) {
  const sourceType = `${contentType} ${nameHint}`.toLowerCase();
  if (sourceType.includes('json') || /\.json(?:$|[?#])/i.test(nameHint)) {
    return extractJsonShlokaText(JSON.parse(source));
  }

  if (
    sourceType.includes('html') ||
    /^\s*<!doctype\s+html|^\s*<html[\s>]/i.test(source)
  ) {
    const parsedDocument = new DOMParser().parseFromString(source, 'text/html');
    if (importedCircleColors) {
      extractHtmlCircleColors(parsedDocument, importedCircleColors);
    }
    parsedDocument.querySelectorAll('script, style, noscript, svg').forEach(function(node) {
      node.remove();
    });
    parsedDocument.querySelectorAll('br').forEach(function(node) {
      node.replaceWith('\n');
    });
    parsedDocument.querySelectorAll(
      'address, article, aside, blockquote, dd, div, dl, dt, figcaption, figure, footer, ' +
      'h1, h2, h3, h4, h5, h6, header, li, main, nav, ol, p, pre, section, td, th, tr, ul'
    ).forEach(function(node) {
      node.appendChild(parsedDocument.createTextNode('\n'));
    });
    return parsedDocument.body.textContent
      .replace(/\r/g, '')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  return source.replace(/^\uFEFF/, '').trim();
}

function clearShlokaFilter() {
  shlokaFilterNumberInput.value = '';
  shlokaFilterColorSelect.value = '';
  shlokaFilterColorSelect.classList.add('shloka-filter-color-placeholder');
  shlokaFilterListInput.value = '';
  selectedFilterFavoriteListId = null;
  hideFavoriteListSuggestions();
  if (!filteredShlokaState) {
    filterShlokasStatus.textContent = 'No active filter.';
    return;
  }

  const originalState = filteredShlokaState;
  const originalScrollTop = filteredShlokaScrollTop;
  filteredShlokaState = null;
  filteredChapterNumbers = null;
  filteredChapterTotal = 0;
  filteredShlokaScrollTop = 0;
  restoreKeyInputState(originalState);
  keyInput.scrollTop = originalScrollTop;
  syncTextPaneDisplayScroll();
  updateDirectTextEditingState();
  filterShlokasButton.classList.remove('filter-active');
  filterShlokasButton.setAttribute(
    'aria-label',
    'Filter shlokas by number, color, or favorite list; double-click to clear'
  );
  filterShlokasButton.title = 'Filter; double-click to clear';
  filterShlokasStatus.textContent = 'Filter cleared. Full text restored.';
}

function closeShlokaText() {
  if (activeShlokaEdit) {
    finishShlokaEdit(false);
  }
  clearShlokaBrowserBackup();
  clearShlokaFilter();
  clearPhysicalRomanComposition();
  activeShlokaCircleKey = null;
  activeTranslationInput = null;
  activeNotesVerseId = null;
  keyInput.value = '';
  keyInput.setSelectionRange(0, 0);
  keyInput.scrollTop = 0;
  updateDirectTextEditingState();
  keyInput.style.paddingBottom = '';
  textPane.classList.remove('notes-open');
  circleColors.clear();
  circleKeyOverrides.clear();
  undoHistory.length = 0;
  redoHistory.length = 0;
  lastKeyInputState = captureKeyInputState();
  window.clearTimeout(fitShlokaTimer);
  fitShlokaTimer = 0;
  updateTransliteration();
  if (shlokaFitEnabled) {
    fitTextToWidth();
  }
  syncTextPaneDisplayScroll();
}

function getChapterLines(source) {
  const lines = source.split(/\r?\n/);
  const chapterLines = [];
  lines.forEach(function(line, index) {
    if (line.trim() && isChapterPositionLine(line)) {
      chapterLines.push({ lineIndex: index, text: line.trim() });
    }
  });
  return chapterLines;
}

function isChapterPositionLine(line) {
  const headingIndex = line.search(/(?:अध्यायः|ऽध्यायः)/u);
  if (headingIndex < 0) {
    return false;
  }
  return /(?:^|[^\u0900-\u097F])अथ(?=$|[^\u0900-\u097F])/u
    .test(line.slice(0, headingIndex));
}

function isChapterColophonLine(line) {
  const headingIndex = line.search(/(?:अध्यायः|ऽध्यायः)/u);
  return headingIndex >= 0 &&
    /(?:^|[^\u0900-\u097F])नाम(?=$|[^\u0900-\u097F])/u
      .test(line.slice(0, headingIndex));
}

function toDevanagariDigits(value) {
  const devanagariDigits = '०१२३४५६७८९';
  return String(value).replace(/\d/g, function(digit) {
    return devanagariDigits[Number(digit)];
  });
}

function formatImportedShlokas(source, shlokas) {
  const events = getChapterLines(source).map(function(chapter) {
    return { lineIndex: chapter.lineIndex, priority: 0, text: chapter.text };
  });
  const lines = source.split(/\r?\n/);
  lines.forEach(function(line, lineIndex) {
    const isIncludedInShloka = shlokas.some(function(shloka) {
      return lineIndex >= shloka.startLineIndex && lineIndex <= shloka.markerLineIndex;
    });
    if (
      !isIncludedInShloka &&
      (isOmPrefixLine(line) || isChapterColophonLine(line))
    ) {
      events.push({ lineIndex: lineIndex, priority: 0, text: line.trim() });
    }
  });
  shlokas.forEach(function(shloka) {
    events.push({ lineIndex: shloka.startLineIndex, priority: 1, text: shloka.text });
  });
  events.sort(function(first, second) {
    return first.lineIndex - second.lineIndex || first.priority - second.priority;
  });
  return events.map(function(event) { return event.text; }).join('\n\n');
}

function formatFilteredShlokas(source, shlokas) {
  const chapterLines = getChapterLines(source)
    .filter(function(chapter) { return isChapterPositionLine(chapter.text); });
  const blocks = [];
  let chapterCursor = 0;
  let currentChapter = null;
  let lastIncludedChapterIndex = -1;

  shlokas.forEach(function(shloka) {
    while (
      chapterCursor < chapterLines.length &&
      chapterLines[chapterCursor].lineIndex <= shloka.startLineIndex
    ) {
      currentChapter = chapterLines[chapterCursor];
      chapterCursor++;
    }

    if (currentChapter && currentChapter.lineIndex !== lastIncludedChapterIndex) {
      blocks.push(currentChapter.text);
      lastIncludedChapterIndex = currentChapter.lineIndex;
    }
    blocks.push(shloka.text);
  });

  return blocks.join('\n\n');
}

function appendShlokaText(source, importedCircleColors) {
  const shlokas = findNumberedShlokas(source);
  if (shlokas.length === 0) {
    throw new Error('No numbered two-line shlokas were found.');
  }
  const importedText = formatImportedShlokas(source, shlokas);

  clearShlokaFilter();
  clearPhysicalRomanComposition();
  const previousValue = keyInput.value;
  const existingShlokas = findNumberedShlokas(previousValue);
  const previousState = captureKeyInputState();
  const separator = previousValue ? (previousValue.endsWith('\n') ? '\n' : '\n\n') : '';
  const combinedValue = previousValue + separator + importedText;
  const combinedShlokas = findNumberedShlokas(combinedValue);
  if (combinedShlokas.length !== existingShlokas.length + shlokas.length) {
    throw new Error('Could not match imported circle colors to the appended shlokas.');
  }
  keyInput.value = combinedValue;
  shlokas.forEach(function(shloka, index) {
    const appendedShloka = combinedShlokas[existingShlokas.length + index];
    const color = importedCircleColors && importedCircleColors.get(shloka.circleKey);
    if (color) {
      circleColors.set(appendedShloka.circleKey, color);
    }
  });
  keyInput.setSelectionRange(keyInput.value.length, keyInput.value.length);
  recordKeyInputChange(previousState);
  shlokaFitEnabled = false;
  window.clearTimeout(fitShlokaTimer);
  fitShlokaTimer = 0;
  setShlokaFontSize(16);
  updateTransliteration();
}

async function loadShlokaFile(file) {
  try {
    const source = await file.text();
    const importedCircleColors = new Map();
    const content = extractShlokaText(source, file.type, file.name, importedCircleColors);
    appendShlokaText(content, importedCircleColors);
    loadShlokasStatus.textContent = `Loaded ${file.name} and appended it to the text area.`;
  } catch (error) {
    loadShlokasStatus.textContent = `Could not load file: ${error.message}`;
  }
}

function chooseAssociatedGlossaryFile(expectedName) {
  const chooseFromInput = function() {
    return new Promise(function(resolve) {
      function finish(file) {
        associatedGlossaryFileInput.removeEventListener('change', onChange);
        associatedGlossaryFileInput.removeEventListener('cancel', onCancel);
        associatedGlossaryFileInput.value = '';
        resolve(file ? { file: file, handle: null } : null);
      }
      function onChange() {
        finish(associatedGlossaryFileInput.files[0] || null);
      }
      function onCancel() {
        finish(null);
      }
      associatedGlossaryFileInput.value = '';
      associatedGlossaryFileInput.addEventListener('change', onChange);
      associatedGlossaryFileInput.addEventListener('cancel', onCancel);
      associatedGlossaryFileInput.click();
    });
  };
  const validateSelection = function(selection) {
    if (selection && selection.file.name !== expectedName) {
      throw new Error(`Select the associated JSON file named ${expectedName}.`);
    }
    return selection;
  };
  return chooseFromInput().then(validateSelection);
}

async function loadSelectedFiles(fileEntries) {
  if (fileEntries.length === 0) {
    return;
  }

  const htmlEntries = fileEntries.filter(function(entry) {
    return /\.html?$/i.test(entry.file.name);
  });
  const jsonEntries = fileEntries.filter(function(entry) {
    return /\.json$/i.test(entry.file.name);
  });
  if (htmlEntries.length > 1 || jsonEntries.length > 1) {
    loadShlokasStatus.textContent = 'Select one HTML file and at most one JSON file.';
    return;
  }

  if (htmlEntries.length === 0) {
    if (fileEntries.length > 1) {
      loadShlokasStatus.textContent =
        'Select one HTML file with an optional JSON file, or one standalone text file.';
      return;
    }
    await loadShlokaFile(fileEntries[0].file);
    return;
  }

  try {
    const htmlFile = htmlEntries[0].file;
    const htmlSource = await htmlFile.text();
    const expectedGlossaryName = getSavedHtmlGlossaryFileName(htmlSource);
    let glossaryEntry = null;
    let glossaryWarning = '';
    if (jsonEntries.length > 0) {
      glossaryEntry = jsonEntries[0];
    } else if (expectedGlossaryName) {
      loadShlokasStatus.textContent = `Choose associated file ${expectedGlossaryName}.`;
      let selection;
      try {
        selection = await chooseAssociatedGlossaryFile(expectedGlossaryName);
      } catch (error) {
        glossaryWarning = error.name === 'AbortError' ?
          'Associated JSON selection was canceled.' :
          `Associated JSON could not be selected: ${error.message}`;
      }
      if (selection && selection.file.name === expectedGlossaryName) {
        glossaryEntry = selection;
      } else if (selection) {
        glossaryWarning =
          `Selected ${selection.file.name}, not ${expectedGlossaryName}; JSON was not loaded.`;
      } else if (!glossaryWarning) {
        glossaryWarning = 'Associated JSON was not selected.';
      }
    }

    let loadedData = null;
    if (glossaryEntry) {
      try {
        loadedData = parseAppData(JSON.parse(await glossaryEntry.file.text()));
      } catch (error) {
        glossaryWarning = `Could not load ${glossaryEntry.file.name}: ${error.message}`;
      }
    }
    const importedCircleColors = new Map();
    const content = extractShlokaText(
      htmlSource,
      htmlFile.type || 'text/html',
      htmlFile.name,
      importedCircleColors
    );

    appendShlokaText(content, importedCircleColors);
    if (loadedData) {
      const currentData = {
        translations: translationGlossary,
        favoriteLists: favoriteLists,
        shlokaNotes: shlokaNotes,
        relatedShlokas: relatedShlokas
      };
      const mergedData = mergeAppData(currentData, loadedData);
      const browserBackup = restoreBrowserAppDataBackup(
        glossaryEntry.file.name,
        mergedData
      );
      translationGlossary = browserBackup.data.translations;
      favoriteLists = browserBackup.data.favoriteLists;
      shlokaNotes = browserBackup.data.shlokaNotes;
      relatedShlokas = browserBackup.data.relatedShlokas;
      appDataFileHandle = glossaryEntry.handle || null;
      appDataFileName = glossaryEntry.file.name;
      appDataDirectoryHandle = null;
      appDataSavePickerCompleted = false;
      const backupWriteError = saveBrowserAppDataBackup();
      updateTransliteration();
      if (backupWriteError) {
        console.error('Could not save the JSON backup to browser storage.', backupWriteError);
      }
      setAppDataStatus(browserBackup.error ?
        `Warning: browser JSON backup could not be restored: ${browserBackup.error.message}` :
        '');
    }
    loadShlokasStatus.textContent = loadedData ?
      `Loaded ${htmlFile.name} and ${glossaryEntry.file.name}.` :
      `Loaded ${htmlFile.name} only; ${glossaryWarning || 'no associated JSON was specified.'} Current data was kept.`;
  } catch (error) {
    loadShlokasStatus.textContent = `Could not load files: ${error.message}`;
  }
}

loadFilesButton.addEventListener('click', function() {
  loadShlokasStatus.textContent = '';
  loadShlokasDialog.close();
  document.getElementById('shloka-file').click();
});

document.getElementById('load-shlokas-button').addEventListener('click', function() {
  loadShlokasStatus.textContent = '';
  openShlokaDialog(loadShlokasDialog);
});

document.getElementById('load-shlokas-url').addEventListener('click', async function() {
  loadShlokasDialog.close();
  const urlInput = document.getElementById('shloka-url');
  let url;
  try {
    url = new URL(urlInput.value.trim());
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('Only HTTP and HTTPS URLs are supported.');
    }
  } catch (error) {
    loadShlokasStatus.textContent = `Enter a valid website URL. ${error.message}`;
    return;
  }

  loadShlokasStatus.textContent = 'Loading…';
  let response;
  try {
    response = await fetch(url.href);
  } catch (error) {
    loadShlokasStatus.textContent =
      `Could not load that website. Network or browser CORS restrictions may block it. ${error.message}`;
    return;
  }

  if (!response.ok) {
    loadShlokasStatus.textContent = `The website returned HTTP ${response.status}.`;
    return;
  }

  try {
    const source = await response.text();
    const associatedGlossaryName = getSavedHtmlGlossaryFileName(source);
    if (associatedGlossaryName) {
      loadShlokasStatus.textContent =
        `This HTML is linked to ${associatedGlossaryName}. Download both files into one folder, then use the folder loader.`;
      return;
    }
    const importedCircleColors = new Map();
    const content = extractShlokaText(
      source,
      response.headers.get('content-type') || '',
      url.pathname,
      importedCircleColors
    );
    appendShlokaText(content, importedCircleColors);
    loadShlokasStatus.textContent = `Loaded and appended content from ${url.href}.`;
  } catch (error) {
    loadShlokasStatus.textContent = `Could not load numbered shlokas: ${error.message}`;
  }
});

document.getElementById('shloka-file').addEventListener('change', function(event) {
  const fileInput = event.target;
  const fileEntries = Array.from(fileInput.files || []).map(function(file) {
    return { file: file, handle: null };
  });
  fileInput.value = '';
  void loadSelectedFiles(fileEntries);
});

function registerSingleDoubleClick(button, singleClickAction, doubleClickAction) {
  let singleClickTimer = 0;
  button.addEventListener('click', function(event) {
    if (event.detail === 0) {
      singleClickAction();
      return;
    }

    if (singleClickTimer || event.detail > 1) {
      window.clearTimeout(singleClickTimer);
      singleClickTimer = 0;
      doubleClickAction();
      return;
    }

    singleClickTimer = window.setTimeout(function() {
      singleClickTimer = 0;
      singleClickAction();
    }, 350);
  });
}

function clearShlokaSearch() {
  shlokaSearchQueryInput.value = '';
  activeSearchQuery = '';
  activeSearchMatchIndex = -1;
  updateTransliteration();
}

registerSingleDoubleClick(
  searchShlokasButton,
  function() {
    activeSearchQuery = shlokaSearchQueryInput.value.trim();
    activeSearchMatchIndex = 0;
    openShlokaDialog(searchShlokasDialog);
    updateTransliteration();
    shlokaSearchQueryInput.focus();
  },
  clearShlokaSearch
);

shlokaSearchQueryInput.addEventListener('input', function() {
  activeSearchQuery = shlokaSearchQueryInput.value.trim();
  activeSearchMatchIndex = 0;
  updateTransliteration();
});

document.getElementById('previous-shloka-match').addEventListener('click', function() {
  navigateSearchMatches(-1);
});

document.getElementById('next-shloka-match').addEventListener('click', function() {
  navigateSearchMatches(1);
});

registerSingleDoubleClick(
  filterShlokasButton,
  function() {
    filterShlokasStatus.textContent = '';
    openShlokaDialog(filterShlokasDialog);
    shlokaFilterNumberInput.focus();
  },
  clearShlokaFilter
);

function hideFavoriteListSuggestions() {
  shlokaFilterListSuggestions.hidden = true;
  shlokaFilterListInput.setAttribute('aria-expanded', 'false');
  shlokaFilterListInput.removeAttribute('aria-activedescendant');
  activeFilterFavoriteListSuggestion = -1;
}

function setActiveFavoriteListSuggestion(index) {
  const options = Array.from(
    shlokaFilterListSuggestions.querySelectorAll('[role="option"]')
  );
  activeFilterFavoriteListSuggestion = index;
  options.forEach(function(option, optionIndex) {
    option.setAttribute('aria-selected', String(optionIndex === index));
  });
  if (options[index]) {
    shlokaFilterListInput.setAttribute('aria-activedescendant', options[index].id);
    options[index].scrollIntoView({ block: 'nearest' });
  } else {
    shlokaFilterListInput.removeAttribute('aria-activedescendant');
  }
}

function selectFilterFavoriteList(list) {
  shlokaFilterListInput.value = list.name;
  selectedFilterFavoriteListId = list.id;
  hideFavoriteListSuggestions();
  filterShlokasStatus.textContent = '';
}

function renderFavoriteListSuggestions() {
  const selectedList = favoriteLists.find(function(list) {
    return list.id === selectedFilterFavoriteListId;
  });
  if (selectedList && shlokaFilterListInput.value === selectedList.name) {
    hideFavoriteListSuggestions();
    return;
  }

  const query = shlokaFilterListInput.value.trim().toLocaleLowerCase();
  const matches = favoriteLists.filter(function(list) {
    return list.name.toLocaleLowerCase().startsWith(query);
  });
  shlokaFilterListSuggestions.replaceChildren();
  matches.forEach(function(list, index) {
    const option = document.createElement('div');
    option.id = `shloka-filter-list-option-${index}`;
    option.className = 'shloka-filter-list-option';
    option.dataset.listId = list.id;
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');
    option.textContent = list.name;
    option.addEventListener('pointerdown', function(event) {
      event.preventDefault();
    });
    option.addEventListener('pointermove', function() {
      setActiveFavoriteListSuggestion(index);
    });
    option.addEventListener('click', function() {
      selectFilterFavoriteList(list);
    });
    shlokaFilterListSuggestions.appendChild(option);
  });
  activeFilterFavoriteListSuggestion = -1;
  shlokaFilterListSuggestions.hidden = matches.length === 0;
  shlokaFilterListInput.setAttribute('aria-expanded', String(matches.length > 0));
  shlokaFilterListInput.removeAttribute('aria-activedescendant');
}

shlokaFilterListInput.addEventListener('focus', renderFavoriteListSuggestions);
shlokaFilterListInput.addEventListener('input', function() {
  selectedFilterFavoriteListId = null;
  renderFavoriteListSuggestions();
  filterShlokasStatus.textContent = '';
});
shlokaFilterListInput.addEventListener('blur', hideFavoriteListSuggestions);
shlokaFilterListInput.addEventListener('keydown', function(event) {
  const options = shlokaFilterListSuggestions.querySelectorAll('[role="option"]');
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    if (shlokaFilterListSuggestions.hidden || options.length === 0) {
      return;
    }
    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const startIndex = activeFilterFavoriteListSuggestion < 0 ?
      (direction > 0 ? -1 : options.length) :
      activeFilterFavoriteListSuggestion;
    const nextIndex = (startIndex + direction + options.length) % options.length;
    setActiveFavoriteListSuggestion(nextIndex);
    return;
  }
  if (event.key === 'Enter' && !shlokaFilterListSuggestions.hidden) {
    const option = options[activeFilterFavoriteListSuggestion] ||
      (options.length === 1 ? options[0] : null);
    if (option) {
      event.preventDefault();
      const selectedList = favoriteLists.find(function(list) {
        return list.id === option.dataset.listId;
      });
      if (selectedList) {
        selectFilterFavoriteList(selectedList);
      }
    }
    return;
  }
  if (event.key === 'Escape' && !shlokaFilterListSuggestions.hidden) {
    event.preventDefault();
    hideFavoriteListSuggestions();
  }
});

function findPreviousVerseLine(lines, startIndex) {
  for (let index = startIndex; index >= 0; index--) {
    const line = lines[index].trim();
    if (
      !line ||
      hasShlokaNumberMarker(line) ||
      /^(?:\|\|\s*[0-9०-९০-৯]+\s*\|\||॥\s*[0-9०-৯]+\s*॥)$/u.test(line) ||
      isSpeakerLine(line) ||
      line.includes('अध्यायः')
    ) {
      continue;
    }
    return index;
  }
  return -1;
}

function isUvaachaLine(line) {
  return line.includes('उवाच') ||
    /(?:^|[^a-z])uv(?:ā|aa|a)ca(?:$|[^a-z])/i.test(line) ||
    /(?:^|[^a-z])uvacha(?:$|[^a-z])/i.test(line);
}

function hasShlokaNumberMarker(line) {
  return /(?:\|\|\s*[0-9०-९০-৯]+\s*\|\||॥\s*[0-9०-९০-৯]+\s*॥)\s*$/u
    .test(line.trim());
}

function isSpeakerLine(line) {
  return isUvaachaLine(line) && !hasShlokaNumberMarker(line);
}

function isOmPrefixLine(line) {
  return /^(?:ॐ|हरि\s+ऊँ)/u.test(line.trim()) &&
    !hasShlokaNumberMarker(line) &&
    !isChapterPositionLine(line);
}

function findSpeakerLinesBefore(lines, startIndex) {
  const speakerLines = [];
  for (let index = startIndex; index >= 0; index--) {
    const line = lines[index].trim();
    if (!line) {
      continue;
    }
    if (/^(?:\|\|\s*[0-9०-९০-৯]+\s*\|\||॥\s*[0-9०-৯]+\s*॥)$/u.test(line)) {
      break;
    }
    if (!isSpeakerLine(line) && !isOmPrefixLine(line)) {
      break;
    }
    speakerLines.push(index);
  }
  return speakerLines.reverse();
}

function normalizeShlokaNumber(number) {
  const devanagariDigits = '०१२३४५६७८९';
  const bengaliDigits = '০১২৩৪৫৬৭৮৯';
  return number.replace(/[०-९০-৯]/g, function(digit) {
    const devanagariDigit = devanagariDigits.indexOf(digit);
    const bengaliDigit = bengaliDigits.indexOf(digit);
    return String(devanagariDigit === -1 ? bengaliDigit : devanagariDigit);
  });
}

function parseShlokaNumberSegment(segment) {
  const normalized = normalizeShlokaNumber(segment).replace(/\s/g, '');
  if (normalized.includes('-')) {
    const range = /^(\d+)-(\d+)$/.exec(normalized);
    if (!range) {
      throw new Error('Ranges must use two whole numbers, such as 3-7.');
    }
    const start = Number(range[1]);
    const end = Number(range[2]);
    if (start > end) {
      throw new Error('Range start must not be greater than its end.');
    }
    return { type: 'range', start: start, end: end };
  }
  if (!/^[0-9?*]+$/.test(normalized)) {
    throw new Error('Use digits, ? or * in number patterns.');
  }

  const expression = normalized
    .replace(/\?/g, '\\d')
    .replace(/\*/g, '\\d*');
  return { type: 'pattern', expression: new RegExp(`^${expression}$`) };
}

function parseShlokaNumberFilter(value) {
  if (!value.trim()) {
    return [];
  }
  return value.split(',').map(function(rawTerm) {
    const term = rawTerm.trim();
    const stepParts = term.split(':');
    if (
      !term ||
      stepParts.length > 2 ||
      stepParts.some(function(part) { return !part.trim(); })
    ) {
      throw new Error('Use at most one colon and provide a pattern and step size, such as *:2.');
    }
    let step = 1;
    if (stepParts.length === 2) {
      const stepText = normalizeShlokaNumber(stepParts[1]).replace(/\s/g, '');
      const stepValue = Number(stepText);
      if (
        !/^\d+$/.test(stepText) ||
        !Number.isSafeInteger(stepValue) ||
        stepValue < 1
      ) {
        throw new Error('Step sizes must be positive whole numbers, such as *:2.');
      }
      step = stepValue;
    }

    const parts = stepParts[0].split('.');
    if (
      parts.length > 2 ||
      parts.some(function(part) { return !part.trim(); })
    ) {
      throw new Error('Separate values with commas and use at most one chapter.verse dot per value.');
    }
    if (parts.length === 1) {
      return {
        chapter: null,
        verse: parseShlokaNumberSegment(parts[0]),
        step: step
      };
    }
    return {
      chapter: parseShlokaNumberSegment(parts[0]),
      verse: parseShlokaNumberSegment(parts[1]),
      step: step
    };
  });
}

function numberMatchesSegment(number, pattern) {
  const normalized = normalizeShlokaNumber(String(number)).replace(/^0+(?=\d)/, '');
  if (pattern.type === 'range') {
    const value = Number(normalized);
    return value >= pattern.start && value <= pattern.end;
  }
  return pattern.expression.test(normalized);
}

function shlokaMatchesNumberFilter(shloka, patterns, currentChapterHeading, matchCounts) {
  let matches = false;
  patterns.forEach(function(pattern, index) {
    const chapterMatches = pattern.chapter === null ?
      (chapterLineIndexes.length === 0 ||
        (currentChapterHeading && shloka.chapterText === currentChapterHeading)) :
      numberMatchesSegment(shloka.chapterNumber, pattern.chapter);
    if (chapterMatches && numberMatchesSegment(shloka.number, pattern.verse)) {
      matchCounts[index] += 1;
      if ((matchCounts[index] - 1) % pattern.step === 0) {
        matches = true;
      }
    }
  });
  return matches;
}

function findNumberedShlokas(text) {
  const lines = text.split(/\r?\n/);
  const chapterLines = getChapterLines(text);
  const shlokas = [];
  const circleKeyOccurrences = new Map();
  let chapterLineCursor = 0;
  let currentChapterNumber = 0;
  let currentChapterText = '';
  lines.forEach(function(line, index) {
    while (
      chapterLineCursor < chapterLines.length &&
      chapterLines[chapterLineCursor].lineIndex <= index
    ) {
      currentChapterNumber++;
      currentChapterText = chapterLines[chapterLineCursor].text;
      chapterLineCursor++;
    }

    const marker = /(?:\|\|\s*([0-9०-९০-৯]+)\s*\|\||॥\s*([0-9०-৯]+)\s*॥)\s*$/u.exec(line);
    if (!marker) {
      return;
    }

    const secondLineIndex = line.slice(0, marker.index).trim() ?
      index : findPreviousVerseLine(lines, index - 1);
    const firstLineIndex = findPreviousVerseLine(lines, secondLineIndex - 1);
    if (
      firstLineIndex < 0 ||
      secondLineIndex < 0 ||
      firstLineIndex === secondLineIndex
    ) {
      return;
    }

    const speakerLineIndexes = findSpeakerLinesBefore(lines, firstLineIndex - 1);
    const verseLines = speakerLineIndexes
      .map(function(speakerIndex) { return lines[speakerIndex].trim(); });
    verseLines.push(lines[firstLineIndex].trim());
    for (let verseIndex = firstLineIndex + 1; verseIndex <= index; verseIndex++) {
      if (
        verseIndex === secondLineIndex ||
        verseIndex === index ||
        isSpeakerLine(lines[verseIndex])
      ) {
        verseLines.push(lines[verseIndex].trim());
      }
    }

    const rawNumber = marker[1] || marker[2];
    const number = normalizeShlokaNumber(rawNumber);
    const circleKeyBase = JSON.stringify([
      currentChapterText,
      number,
      verseLines.join('\n')
    ]);
    const occurrence = (circleKeyOccurrences.get(circleKeyBase) || 0) + 1;
    circleKeyOccurrences.set(circleKeyBase, occurrence);
    const circleKey = JSON.stringify([circleKeyBase, occurrence]);
    const numberStart = marker.index + marker[0].indexOf(rawNumber);
    shlokas.push({
      number: number,
      chapterNumber: currentChapterNumber,
      chapterText: currentChapterText,
      circleKey: circleKey,
      startLineIndex: speakerLineIndexes.length ? speakerLineIndexes[0] : firstLineIndex,
      markerLineIndex: index,
      numberStart: numberStart,
      numberEnd: numberStart + rawNumber.length,
      text: verseLines.join('\n')
    });
  });
  return shlokas;
}

document.getElementById('apply-shloka-filter').addEventListener('click', function() {
  let numberPatterns;
  try {
    numberPatterns = parseShlokaNumberFilter(shlokaFilterNumberInput.value);
  } catch (error) {
    filterShlokasStatus.textContent = error.message;
    return;
  }

  const favoriteListName = shlokaFilterListInput.value.trim();
  const selectedFavoriteList = selectedFilterFavoriteListId ?
    favoriteLists.find(function(list) {
      return list.id === selectedFilterFavoriteListId;
    }) :
    null;
  if (
    favoriteListName &&
    (!selectedFavoriteList || selectedFavoriteList.name !== favoriteListName)
  ) {
    filterShlokasStatus.textContent =
      'Choose a favorite list from the suggestions or clear its name.';
    return;
  }

  const selectedColor = shlokaFilterColorSelect.value;
  if (!numberPatterns.length && !selectedColor && !selectedFavoriteList) {
    filterShlokasStatus.textContent =
      'Enter a number pattern, choose a circle color or favorite list, or combine filters.';
    return;
  }
  if (
    selectedColor &&
    selectedColor !== 'uncolored' &&
    !circlePaletteColors.has(selectedColor)
  ) {
    filterShlokasStatus.textContent = 'Choose a valid circle color.';
    return;
  }

  const originalState = filteredShlokaState || captureKeyInputState();
  const currentChapterHeading = getVisibleChapterHeading();
  const favoriteListVerses = selectedFavoriteList ?
    new Set(selectedFavoriteList.verses) :
    null;
  const numberPatternMatchCounts = numberPatterns.map(function() { return 0; });
  const matches = findNumberedShlokas(originalState.value).filter(function(shloka) {
    const numberMatches = !numberPatterns.length ||
      shlokaMatchesNumberFilter(
        shloka,
        numberPatterns,
        currentChapterHeading,
        numberPatternMatchCounts
      );
    const color = circleColors.get(shloka.circleKey);
    const colorMatches = !selectedColor ||
      (selectedColor === 'uncolored' ? !color : color === selectedColor);
    const listMatches = !favoriteListVerses ||
      favoriteListVerses.has(createVerseId(shloka.chapterNumber, shloka.number));
    return numberMatches && colorMatches && listMatches;
  });
  if (matches.length === 0) {
    filterShlokasStatus.textContent = 'No shlokas match those filters.';
    return;
  }

  const filteredText = formatFilteredShlokas(originalState.value, matches);
  const filteredShlokas = findNumberedShlokas(filteredText);
  if (filteredShlokas.length !== matches.length) {
    filterShlokasStatus.textContent = 'Could not prepare the matching shlokas.';
    return;
  }
  if (!filteredShlokaState) {
    filteredShlokaState = originalState;
    filteredShlokaScrollTop = keyInput.scrollTop;
  }
  filteredChapterNumbers = [];
  let previousChapterNumber = null;
  matches.forEach(function(shloka) {
    if (
      shloka.chapterNumber > 0 &&
      shloka.chapterNumber !== previousChapterNumber
    ) {
      filteredChapterNumbers.push(shloka.chapterNumber);
      previousChapterNumber = shloka.chapterNumber;
    }
  });
  filteredChapterTotal = getChapterLines(originalState.value).length;
  clearPhysicalRomanComposition();
  keyInput.value = filteredText;
  keyInput.scrollTop = 0;
  circleKeyOverrides.clear();
  filteredShlokas.forEach(function(shloka, index) {
    circleKeyOverrides.set(shloka.markerLineIndex, matches[index].circleKey);
  });
  keyInput.setSelectionRange(0, 0);
  updateDirectTextEditingState();
  lastKeyInputState = captureKeyInputState();
  updateTransliteration();
  filterShlokasButton.classList.add('filter-active');
  filterShlokasButton.setAttribute(
    'aria-label',
    'Manage active shloka filters; double-click to clear'
  );
  filterShlokasButton.title =
    'Only matching shlokas are shown; double-click to clear filters.';
  filterShlokasStatus.textContent =
    `Showing ${matches.length} matching shloka${matches.length === 1 ? '' : 's'}. Editing is disabled until the filter is cleared.`;
  filterShlokasDialog.close();
});

document.getElementById('clear-shloka-filter').addEventListener('click', clearShlokaFilter);

function escapeHtml(text) {
  const entities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return text.replace(/[&<>"']/g, function(character) {
    return entities[character];
  });
}

function getCircleDisplayStyle(color) {
  const rgb = color.match(/^#([0-9a-f]{6})$/i);
  if (!rgb) {
    throw new Error(`Unsupported shloka color "${color}".`);
  }
  const channels = rgb[1].match(/.{2}/g).map(function(channel) {
    return parseInt(channel, 16);
  });
  const pastelFill = `#${channels.map(function(channel) {
    return Math.round(channel * 0.14 + 255 * 0.86)
      .toString(16)
      .padStart(2, '0');
  }).join('')}`;
  const textColors = {
    '#8f00ff': '#5b00a3',
    '#4b0082': '#35105b',
    '#0000ff': '#0000a8',
    '#008000': '#006400',
    '#ffd700': '#ad5b00',
    '#ff7f00': '#a64b00',
    '#ff0000': '#a00000'
  };
  return {
    fill: pastelFill,
    text: textColors[color.toLowerCase()] || color
  };
}

function createSavedShlokaHtml(content) {
  const shlokas = findNumberedShlokas(content);
  const shlokasByLine = new Map(shlokas.map(function(shloka) {
    return [shloka.markerLineIndex, shloka];
  }));
  const colorMetadata = encodeURIComponent(JSON.stringify(
    shlokas.map(function(shloka) {
      return [shloka.circleKey, circleColors.get(shloka.circleKey)];
    }).filter(function(entry) {
      return Boolean(entry[1]);
    })
  ));
  const renderedLines = content.split(/\r?\n/).map(function(line, index) {
    const classes = [];
    if (isChapterPositionLine(line)) {
      classes.push('chapter-heading');
    }
    if (isUvaachaLine(line)) {
      classes.push('speaker-line');
    }

    const marker = shlokasByLine.get(index);
    let renderedLine = escapeHtml(line);
    if (marker) {
      const numberText = line.slice(marker.numberStart, marker.numberEnd);
      const color = circleColors.get(marker.circleKey) || '#000000';
      const circleStyle = color === '#000000' ?
        { fill: '#ffffff', text: '#000000' } :
        getCircleDisplayStyle(color);
      renderedLine =
        `${escapeHtml(line.slice(0, marker.numberStart))}` +
        `<span class="shloka-circle" style="--circle-color:${color};` +
        `--circle-fill:${circleStyle.fill};--circle-text:${circleStyle.text}">` +
        `${escapeHtml(numberText)}</span>` +
        `${escapeHtml(line.slice(marker.numberEnd))}`;
    }
    return `<span class="${classes.join(' ')}">${renderedLine}</span>`;
  }).join('\n');

  return '<!doctype html><html lang="sa"><head><meta charset="utf-8">' +
    `<meta name="shloka-circle-colors" content="${colorMetadata}">` +
    `<meta name="shloka-glossary-file" content="${escapeHtml(appDataFileName)}">` +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>Shlokas</title><style>' +
    'body{margin:24px;color:#000;font-family:serif}' +
    'pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:1.1rem;line-height:1.6}' +
    '.chapter-heading{font-weight:700}' +
    '.speaker-line{color:#0f3cf0}' +
    '.shloka-circle{display:inline-grid;width:1.25em;height:1.25em;place-items:center;' +
    'border:1.5px solid var(--circle-color);border-radius:50%;' +
    'background:var(--circle-fill,#fff);color:var(--circle-text,var(--circle-color));' +
    'font-size:.75em;font-weight:600;line-height:1;vertical-align:middle}' +
    '</style></head><body><pre>' + renderedLines + '</pre></body></html>';
}

function downloadSavedShlokaHtml(savedHtml) {
  const fileName = createVersionedFileName(
    appDataFileName.replace(/\.json$/i, '.html')
  );
  const blob = new Blob([savedHtml], { type: 'text/html;charset=utf-8' });
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.createElement('a');
  downloadLink.href = downloadUrl;
  downloadLink.download = fileName;
  downloadLink.click();
  setTimeout(function() {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);
  return fileName;
}

function updatePendingShlokaHtmlButton() {
  const saveButton = document.getElementById('save-text-button');
  saveButton.setAttribute(
    'aria-label',
    pendingShlokaHtmlExport ?
      'Save HTML file after saving glossary, notes, and favorites JSON' :
      'Save shlokas HTML and associated glossary, notes, and favorites JSON'
  );
  saveButton.title = pendingShlokaHtmlExport ?
    'Save HTML file; JSON is already saved' :
    'Save shlokas HTML and associated JSON';
}

async function savePendingShlokaHtml() {
  const pendingExport = pendingShlokaHtmlExport;
  try {
    const handle = await window.showSaveFilePicker({
      id: 'shloka-export',
      suggestedName: pendingExport.jsonFileName.replace(/\.json$/i, '.html'),
      types: [{
        description: 'Saved shlokas HTML',
        accept: { 'text/html': ['.html', '.htm'] }
      }]
    });
    const writable = await handle.createWritable();
    await writable.write(pendingExport.html);
    await writable.close();
    pendingShlokaHtmlExport = null;
    updatePendingShlokaHtmlButton();
    clearShlokaBrowserBackup();
    setAppDataStatus(
      `Saved ${pendingExport.jsonFileName} and ${handle.name}. Keep both files in the same folder for automatic loading.`
    );
  } catch (error) {
    saveShlokaToBrowserStorage(pendingExport.sourceText);
    pendingShlokaHtmlExport = null;
    updatePendingShlokaHtmlButton();
    setAppDataStatus('');
  }
}

document.getElementById('save-text-button').addEventListener('click', async function() {
  if (pendingShlokaHtmlExport) {
    await savePendingShlokaHtml();
    return;
  }

  const content = filteredShlokaState ? filteredShlokaState.value : keyInput.value;
  if (typeof content !== 'string' || !content.trim()) {
    setAppDataStatus('No shloka text to save. Load or enter shlokas first.');
    return;
  }

  try {
    await saveAppDataFile();
  } catch (error) {
    const savedLocally = saveShlokaToBrowserStorage(content);
    if (!savedLocally) {
      console.error('Could not save shloka data to a file or browser storage.', error);
    }
    setAppDataStatus('');
    return;
  }

  const savedHtml = createSavedShlokaHtml(content);
  if (typeof window.showSaveFilePicker === 'function') {
    saveShlokaToBrowserStorage(content);
    pendingShlokaHtmlExport = {
      html: savedHtml,
      sourceText: content,
      jsonFileName: appDataFileName,
      status: `Saved JSON ${appDataFileName}. Click the save button again to choose a location for the HTML file.`
    };
    updatePendingShlokaHtmlButton();
    setAppDataStatus(pendingShlokaHtmlExport.status);
    return;
  }

  saveShlokaToBrowserStorage(content);
  const htmlFileName = downloadSavedShlokaHtml(savedHtml);
  setAppDataStatus(`Downloaded ${appDataFileName} and ${htmlFileName}.`);
});

const initialBrowserBackup = restoreBrowserAppDataBackup(appDataFileName, {
  translations: translationGlossary,
  favoriteLists: favoriteLists,
  shlokaNotes: shlokaNotes,
  relatedShlokas: relatedShlokas
});
const initialShlokaBackup = restoreShlokaFromBrowserStorage(initialBrowserBackup.data);
translationGlossary = initialShlokaBackup.data.translations;
favoriteLists = initialShlokaBackup.data.favoriteLists;
shlokaNotes = initialShlokaBackup.data.shlokaNotes;
relatedShlokas = initialShlokaBackup.data.relatedShlokas;
if (initialShlokaBackup.content) {
  keyInput.value = initialShlokaBackup.content;
  keyInput.setSelectionRange(keyInput.value.length, keyInput.value.length);
  lastKeyInputState = captureKeyInputState();
}
if (initialBrowserBackup.error) {
  console.error('Could not restore the browser JSON backup.', initialBrowserBackup.error);
}
applySavedViewSettingsDefaults();
updateTransliteration();

window.addEventListener("contextmenu", function(event) {
  if (event.target instanceof Element && event.target.closest('.keyboard-grid')) {
    event.preventDefault();
  }
});

closeTextButton.addEventListener('click', closeShlokaText);

function fitKeyboardToViewport() {
  const keyboardGrid = document.querySelector('.keyboard-grid');
  const keySize = Math.max(1, Math.min(
    48,
    keyboardGrid.parentElement.getBoundingClientRect().width / 8.375,
    window.innerHeight / 9
  ));
  document.documentElement.style.setProperty('--key-size', `${keySize}px`);

  document.querySelectorAll('v-key[style]').forEach(function(key) {
    if (key.style.marginLeft) {
      key.style.marginLeft = `${-keySize / 2}px`;
    }
  });
  syncTextPaneDisplayScroll();
  scheduleTextFit();
}

fitKeyboardToViewport();
window.addEventListener('resize', fitKeyboardToViewport, { passive: true });
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fitKeyboardToViewport, { passive: true });
}
