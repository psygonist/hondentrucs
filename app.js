(() => {
  'use strict';

  const STORAGE_KEY = 'trucschool-local-v1';
  const today = new Date();
  const TODAY_ISO = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  const sizes = [
    { id: 'small', label: 'Klein', detail: 'tot ongeveer 10 kg' },
    { id: 'medium', label: 'Middelgroot', detail: 'ongeveer 10–25 kg' },
    { id: 'large', label: 'Groot', detail: 'ongeveer 25–40 kg' },
    { id: 'veryLarge', label: 'Zeer groot', detail: 'meer dan ongeveer 40 kg' },
  ];
  const avatarTypes = [
    ['terrier', 'Terriër'], ['shepherd', 'Herder'], ['retriever', 'Retriever'],
    ['spaniel', 'Spaniel'], ['sighthound', 'Windhond'], ['mastiff', 'Molosser'],
    ['dachshund', 'Teckel'], ['spitz', 'Spits'], ['hound', 'Speurhond'],
    ['companion', 'Gezelschapshond'], ['bully', 'Bully'], ['mixed', 'Kruising'],
    ['generic', 'Algemeen'],
  ];
  const colorOptions = [
    ['Red-Tri', '#a94b32', '#342c2b'], ['Black-Tri', '#353638', '#d2ad71'],
    ['Blue-Merle', '#7b8290', '#30343a'], ['Red-Merle', '#c1765d', '#56433d'],
    ['Zwart', '#363333', '#211f20'], ['Bruin', '#946143', '#49352d'],
    ['Goud', '#d5a26c', '#76523a'], ['Crème', '#e7d5b9', '#83674d'],
    ['Wit', '#f0e9dd', '#aa9277'], ['Grijs', '#999694', '#4b4a49'],
    ['Zwart-wit', '#f0e9dd', '#333336'], ['Rood', '#b86b4a', '#674032'],
  ];
  const seniorAdviceTricks = new Set(['Door een hoepel', 'Poten op een verhoging', 'Rol om', 'Op je rug zitten']);
  const femaleTextVariants = [
    ['zijn dagrantsoen', 'haar dagrantsoen'],
    ['zodra hij zijn naam hoort', 'zodra zij haar naam hoort'],
    ['zodra hij kijkt', 'zodra zij kijkt'], ['tot hij wegkijkt', 'tot zij wegkijkt'],
    ['hem gebruiken', 'haar gebruiken'], ['zijn achterkant', 'haar achterkant'],
    ['Lok hem onder', 'Lok haar onder'], ['tot jij hem vrijgeeft', 'tot jij haar vrijgeeft'],
    ['Staat hij op', 'Staat zij op'], ['zodra hij meekomt', 'zodra zij meekomt'],
    ['laat hem weer gaan', 'laat haar weer gaan'], ['Laat iemand hem even vasthouden', 'Laat iemand haar even vasthouden'],
    ['als hij niet komt', 'als zij niet komt'], ['ren van hem weg', 'ren van haar weg'],
    ['Laat hem pas los', 'Laat haar pas los'], ['Hem laten springen', 'Haar laten springen'], ['Zijn neus', 'Haar neus'],
    ['voor hem.', 'voor haar.'], ['zodat hij zijn gewicht verplaatst', 'zodat zij haar gewicht verplaatst'],
    ['Met zijn poot', 'Met haar poot'], ['om zijn as', 'om haar as'],
    ['dat hij zijn kop ertussen steekt', 'dat zij haar kop ertussen steekt'],
    ['voor zijn borst, zodat hij blijft staan', 'voor haar borst, zodat zij blijft staan'],
    ['lok hem van binnen', 'lok haar van binnen'], ['op hem gaan staan', 'op haar gaan staan'],
    ['terwijl hij staat', 'terwijl zij staat'], ['zodat hij niet achteruit loopt', 'zodat zij niet achteruit loopt'],
    ['laat hem opstaan', 'laat haar opstaan'], ['zodat hij niet beweegt', 'zodat zij niet beweegt'],
    ['Laat hem eerst', 'Laat haar eerst'], ['als hij iets vasthoudt', 'als zij iets vasthoudt'],
    ['Verdedigt hij spullen', 'Verdedigt zij spullen'], ['Laat hem het voorwerp', 'Laat haar het voorwerp'],
    ['Achter hem aan', 'Achter haar aan'], ['dat hij helemaal gaat liggen', 'dat zij helemaal gaat liggen'],
    ['Til hem niet', 'Til haar niet'], ['tot hij op een heup zakt', 'tot zij op een heup zakt'],
    ['Zijn poten vastpakken', 'Haar poten vastpakken'], ['Zijn kin in', 'Haar kin in'],
    ['Zijn kop vasthouden', 'Haar kop vasthouden'], ['Trekt hij terug', 'Trekt zij terug'],
    ['zijn mat', 'haar mat'], ['zijn neus', 'haar neus'], ['zijn bek', 'haar bek'],
    ['zijn rug', 'haar rug'], ['zijn poten', 'haar poten'], ['zijn borst', 'haar borst'],
    ['zijn poot', 'haar poot'], ['zijn as', 'haar as'], ['zijn kop', 'haar kop'],
    ['zijn kin', 'haar kin'], ['zijn naam', 'haar naam'], ['zijn gewicht', 'haar gewicht'],
  ];
  const dutchAliases = {
    'Australian Shepherd': 'Australische herder', 'Great Dane': 'Duitse Dog',
    'German Shepherd Dog': 'Duitse Herder', 'German Shepherd': 'Duitse Herder',
    'Labrador Retriever': 'Labrador', 'Golden Retriever': 'Golden Retriever',
    'French Bulldog': 'Franse Bulldog', 'English Bulldog': 'Engelse Bulldog',
    'Dachshund': 'Teckel', 'Poodle': 'Poedel', 'Standard Poodle': 'Koningspoedel',
    'Miniature Poodle': 'Dwergpoedel', 'Toy Poodle': 'Toypoedel',
    'Jack Russell Terrier': 'Jack Russellterriër', 'Border Collie': 'Bordercollie',
    'Shetland Sheepdog': 'Shetland Sheepdog', 'Belgian Shepherd Dog': 'Belgische Herder',
    'Rottweiler': 'Rottweiler', 'Cavalier King Charles Spaniel': 'Cavalier King Charles-spaniël',
    'West Highland White Terrier': 'West Highland White Terriër', 'Great Pyrenees': 'Pyreneese Berghond',
    'Siberian Husky': 'Siberische Husky', 'Bernese Mountain Dog': 'Berner Sennenhond',
    'Newfoundland': 'Newfoundlander', 'Boxer': 'Boxer', 'Beagle': 'Beagle',
    'Bichon Frise': 'Bichon Frisé', 'Shih Tzu': 'Shih Tzu', 'Pug': 'Mopshond',
    'Chihuahua': 'Chihuahua', 'Cocker Spaniel': 'Cocker Spaniël',
  };
  const sizeAliases = {
    'Australian Shepherd': 'medium', 'Great Dane': 'veryLarge', 'Dogue De Bordeaux': 'veryLarge',
    'Newfoundland': 'veryLarge', 'Saint Bernard': 'veryLarge', 'Irish Wolfhound': 'veryLarge',
    'Great Pyrenees': 'veryLarge', 'Bernese Mountain Dog': 'large', 'Rottweiler': 'large',
    'Labrador Retriever': 'large', 'Golden Retriever': 'large', 'German Shepherd Dog': 'large',
    'German Shepherd': 'large', 'Border Collie': 'medium', 'Siberian Husky': 'medium',
    'Boxer': 'medium', 'Beagle': 'small', 'Dachshund': 'small', 'Pug': 'small',
    'Chihuahua': 'small', 'Papillon': 'small', 'Yorkshire Terrier': 'small',
  };
  const fallbackBreeds = [
    'Affenpinscher', 'Afghan Hound', 'Airedale Terrier', 'Akita', 'Alaskan Malamute',
    'American Bulldog', 'American Cocker Spaniel', 'Australian Cattle Dog', 'Australian Shepherd',
    'Basenji', 'Basset Hound', 'Beagle', 'Belgian Shepherd Dog', 'Bernese Mountain Dog',
    'Bichon Frise', 'Border Collie', 'Boston Terrier', 'Boxer', 'Bull Terrier', 'Bulldog',
    'Cavalier King Charles Spaniel', 'Chihuahua', 'Chow Chow', 'Cocker Spaniel', 'Collie',
    'Corgi', 'Dachshund', 'Dalmatian', 'Doberman Pinscher', 'Dogue De Bordeaux', 'English Setter',
    'French Bulldog', 'German Shepherd Dog', 'Golden Retriever', 'Great Dane', 'Greyhound',
    'Havanese', 'Irish Setter', 'Irish Wolfhound', 'Italian Greyhound', 'Jack Russell Terrier',
    'Labrador Retriever', 'Maltese', 'Miniature Schnauzer', 'Newfoundland', 'Papillon',
    'Pekingese', 'Pomeranian', 'Poodle', 'Pug', 'Rhodesian Ridgeback', 'Rottweiler',
    'Samoyed', 'Shetland Sheepdog', 'Shiba Inu', 'Shih Tzu', 'Siberian Husky',
    'Staffordshire Bull Terrier', 'Vizsla', 'Weimaraner', 'West Highland White Terrier',
    'Whippet', 'Yorkshire Terrier', 'Labradoodle', 'Goldendoodle', 'Cockapoo', 'Cavapoo', 'Pomsky',
  ];

  const root = document.getElementById('app');
  let trickData;
  let tricks = [];
  let trickNumbers = new Map();
  let breeds = [];
  let breedListLoaded = false;
  let state = readState();
  if (!state.dogs.length && !state.onboarding) state.onboarding = newOnboarding();

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        dogs: Array.isArray(saved.dogs) ? saved.dogs : [],
        activeDogId: saved.activeDogId || null,
        view: saved.view || 'dashboard',
        onboarding: saved.onboarding || null,
        selectedTrickId: saved.selectedTrickId || null,
      };
    } catch (_error) {
      return { dogs: [], activeDogId: null, view: 'dashboard', onboarding: null, selectedTrickId: null };
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_error) {
      showToast('Opslaan lukt niet. Controleer of localStorage beschikbaar is in je browser.');
    }
  }

  function newOnboarding() {
    return {
      step: 0,
      mode: 'new',
      dogId: null,
      draft: {
        name: '', gender: '', birthMode: 'date', day: '', month: '', year: '',
        estimatedYears: '0', estimatedMonths: '4', breed: '', breedCategory: '',
        size: '', coat: '', selectedTricks: [], knownTricks: [],
      },
    };
  }

  function activeDog() {
    return state.dogs.find((dog) => dog.id === state.activeDogId) || state.dogs[0] || null;
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[char]);
  }

  function slug(value) {
    return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function normalizeBreed(raw) {
    return typeof raw === 'string' ? { naam: raw, categorie: 'FCI' } : raw;
  }

  function breedLabel(name) {
    return dutchAliases[name] || name;
  }

  function breedSearchText(breed) {
    const name = breed.naam;
    const aliases = Array.isArray(breed.zoeknamen) ? breed.zoeknamen.join(' ') : '';
    const translatedAliases = Object.entries(dutchAliases)
      .filter(([, translated]) => translated.toLocaleLowerCase('nl') === name.toLocaleLowerCase('nl'))
      .map(([english]) => english).join(' ');
    const greatDaneAlias = /^Duitse Dog/i.test(name) ? 'Great Dane' : '';
    return `${name} ${breedLabel(name)} ${aliases} ${translatedAliases} ${greatDaneAlias} ${breed.categorie || ''}`.toLocaleLowerCase('nl');
  }

  function isUnknownOrMixed(breed) {
    return ['Gemengd ras', 'Weet ik niet', 'Mijn ras staat er niet bij', 'Onbekend ras'].includes(breed);
  }

  function estimateAgeMonths(dog) {
    if (dog.birthMode === 'estimate') {
      return Math.max(0, (Number(dog.estimatedYears) || 0) * 12 + (Number(dog.estimatedMonths) || 0));
    }
    const birthDate = dog.birthDate || (dog.year && dog.month && dog.day
      ? `${String(dog.year).padStart(4, '0')}-${String(dog.month).padStart(2, '0')}-${String(dog.day).padStart(2, '0')}`
      : '');
    if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return 0;
    const [year, month, day] = birthDate.split('-').map(Number);
    let months = (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month);
    if (today.getDate() < day) months -= 1;
    return Math.max(0, months);
  }

  function ageRules(dog) {
    const months = estimateAgeMonths(dog);
    const size = dog.size || 'medium';
    const adultMonths = ['large', 'veryLarge'].includes(size) ? 18 : 12;
    const seniorMonths = ['large', 'veryLarge'].includes(size) ? 72 : 96;
    return { months, isAdult: months >= adultMonths, isSenior: months >= seniorMonths, adultMonths, seniorMonths };
  }

  function ageText(dog) {
    const { months } = ageRules(dog);
    if (dog.birthMode === 'estimate') {
      const years = Number(dog.estimatedYears) || 0;
      const remaining = Number(dog.estimatedMonths) || 0;
      if (years === 0) return `ongeveer ${remaining} ${remaining === 1 ? 'maand' : 'maanden'}`;
      return `ongeveer ${years} ${years === 1 ? 'jaar' : 'jaar'}${remaining ? ` en ${remaining} mnd` : ''}`;
    }
    if (months < 12) return `${months} ${months === 1 ? 'maand' : 'maanden'}`;
    const years = Math.floor(months / 12);
    const remaining = months % 12;
    return `${years} ${years === 1 ? 'jaar' : 'jaar'}${remaining ? ` en ${remaining} mnd` : ''}`;
  }

  function sizeName(size) {
    return sizes.find((item) => item.id === size)?.label || 'Middelgroot';
  }

  function sizeAdjective(size) {
    return ({ small: 'Kleine', medium: 'Middelgrote', large: 'Grote', veryLarge: 'Zeer grote' })[size] || 'Middelgrote';
  }

  function inferSize(breedName) {
    if (sizeAliases[breedName]) return sizeAliases[breedName];
    const name = (breedName || '').toLowerCase();
    if (/great dane|duitse dog|irish wolfhound|newfoundland|saint bernard|mastiff|leonberger|great pyrenees|tibetan mastiff/.test(name)) return 'veryLarge';
    if (/retriever|shepherd|herder|sheepdog|setter|rottweiler|ridgeback|weimaraner|doberman|boxer|husky|akita|pointer|collie/.test(name)) return 'large';
    if (/terrier|spaniel|beagle|corgi|shiba|whippet|basenji|poodle|bulldog/.test(name)) return 'medium';
    if (/toy|chihuahua|papillon|pomeranian|maltese|pekingese|pug|bichon|dachshund|pinscher/.test(name)) return 'small';
    return 'medium';
  }

  function inferBodyType(name) {
    const lower = (name || '').toLowerCase();
    if (/great dane|duitse dog|greyhound|whippet|borzoi|wolfhound|saluki|sighthound|afghan hound/.test(lower)) return 'sighthound';
    if (/dachshund|teckel/.test(lower)) return 'dachshund';
    if (/retriever|labrador|golden/.test(lower)) return 'retriever';
    if (/spaniel|cocker/.test(lower)) return 'spaniel';
    if (/shepherd|sheepdog|australian|herder/.test(lower)) return 'shepherd';
    if (/mastiff|newfoundland|saint bernard|dogue|leonberger/.test(lower)) return 'mastiff';
    if (/terrier/.test(lower)) return 'terrier';
    if (/spitz|husky|samoyed|pomeranian|akita|shiba/.test(lower)) return 'spitz';
    if (/hound|beagle|basset/.test(lower)) return 'hound';
    if (/bulldog|staffordshire|bully|pug|boxer/.test(lower)) return 'bully';
    if (/chihuahua|bichon|poodle|maltese|papillon|shih tzu|cavalier/.test(lower)) return 'companion';
    return 'generic';
  }

  function ageStage(dog) {
    const rules = ageRules(dog);
    if (!rules.isAdult) return 'puppy';
    return rules.isSenior ? 'senior' : 'adult';
  }

  function ageStageLabel(dog) {
    return ({ puppy: 'Pup', adult: 'Volwassen', senior: 'Senior' })[ageStage(dog)];
  }

  function avatarSvg(dog, extraClass = '') {
    const stage = ageStage(dog);
    const type = avatarTypes.some(([id]) => id === dog.bodyType) ? dog.bodyType : 'generic';
    const coat = colorOptions.find(([name]) => name === dog.coat) || colorOptions[0];
    const body = coat[1];
    const markings = coat[2];
    const compact = type === 'dachshund';
    const tall = ['sighthound', 'shepherd'].includes(type);
    const puppy = stage === 'puppy';
    const senior = stage === 'senior';
    const bodyRx = compact ? 56 : tall ? 47 : type === 'mastiff' ? 57 : 51;
    const bodyRy = compact ? 23 : type === 'mastiff' ? 37 : puppy ? 29 : 32;
    const bodyY = tall ? 69 : puppy ? 79 : 75;
    const legY = bodyY + bodyRy - 2;
    const legH = tall ? 38 : compact ? 22 : 32;
    const headR = type === 'mastiff' || type === 'bully' ? 24 : puppy ? 22 : 19;
    const ears = type === 'shepherd' || type === 'spitz'
      ? `<path d="M139 46l3-24 16 19m4 8 15-18 2 25" fill="${markings}" stroke="${markings}" stroke-width="4" stroke-linejoin="round"/>`
      : `<path d="M139 45q-9-24 4-25 16 8 13 27" fill="${markings}"/>`;
    const spots = dog.coat === 'Blue-Merle' || dog.coat === 'Red-Merle'
      ? `<circle cx="74" cy="69" r="8" fill="${markings}" opacity=".8"/><circle cx="104" cy="86" r="6" fill="${markings}" opacity=".75"/><circle cx="118" cy="63" r="5" fill="${markings}" opacity=".8"/>`
      : `<path d="M71 ${bodyY - 5}q16-15 33-3-7 12-23 13z" fill="${markings}" opacity=".9"/>`;
    const legs = [
      `<path d="M72 ${legY - 2}v${legH}q0 5 5 5h10v-5l-7-2 2-31z" fill="${body}"/>`,
      `<path d="M104 ${legY - 1}v${legH}q0 5 5 5h10v-5l-7-2 1-31z" fill="${markings}"/>`,
      `<path d="M136 ${legY - 2}v${legH}q0 5 5 5h9v-5l-6-2 2-28z" fill="${body}"/>`,
    ].join('');
    const tail = type === 'spitz' || type === 'hound'
      ? `<path d="M51 ${bodyY - 1}q-25-24-18-32 13-7 22 17" fill="none" stroke="${markings}" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M52 ${bodyY + 2}q-23 4-25-12" fill="none" stroke="${body}" stroke-width="8" stroke-linecap="round"/>`;
    const stageDetail = puppy
      ? `<circle cx="170" cy="113" r="5" fill="#d5a26c"/><circle cx="183" cy="118" r="3" fill="#d5a26c"/>`
      : senior ? `<path d="M170 112h20" stroke="#9b8b7b" stroke-width="3" stroke-linecap="round"/>` : '';
    return `<svg class="avatar ${extraClass}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 145" role="img" aria-label="Illustratie van ${esc(ageStageLabel(dog).toLowerCase())} ${esc(dog.name)}">
      <ellipse cx="109" cy="127" rx="77" ry="9" fill="#6e504033"/>
      ${tail}
      <ellipse cx="103" cy="${bodyY}" rx="${bodyRx}" ry="${bodyRy}" fill="${body}"/>
      ${spots}
      ${legs}
      <path d="M132 ${bodyY - 9}q15-24 28-14 12 9 2 26l-18 15-15-9z" fill="${body}"/>
      ${ears}
      <circle cx="153" cy="53" r="${headR}" fill="${body}"/>
      <ellipse cx="172" cy="61" rx="15" ry="10" fill="#e6d0b8"/>
      <circle cx="160" cy="50" r="2.5" fill="#282322"/>
      <ellipse cx="184" cy="59" rx="4" ry="3" fill="#302524"/>
      <path d="M160 73q8 6 16 0" fill="none" stroke="#69443b" stroke-width="2" stroke-linecap="round"/>
      ${stageDetail}
      <text x="109" y="141" text-anchor="middle" font-size="8" fill="#6f5a4a" font-family="sans-serif">${esc(ageStageLabel(dog))} · ${esc(avatarTypes.find(([id]) => id === type)?.[1] || 'Algemeen')}</text>
    </svg>`;
  }

  function personalized(text, dog) {
    let result = String(text || '');
    if (!dog) return result;
    result = result.replace(/\bJe hond\b/g, dog.name).replace(/\bje hond\b/g, dog.name);
    if (dog.gender === 'female') {
      femaleTextVariants.forEach(([from, to]) => { result = result.split(from).join(to); });
    }
    return result;
  }

  function pronouns(dog) {
    return dog?.gender === 'female' ? { subject: 'zij', object: 'haar', possessive: 'haar' }
      : { subject: 'hij', object: 'hem', possessive: 'zijn' };
  }

  function trickById(id) {
    return tricks.find((trick) => slug(trick.naam) === id);
  }

  function trickId(name) {
    return slug(name);
  }

  function trickNumber(trick) {
    return String(trickNumbers.get(trickId(trick.naam))).padStart(2, '0');
  }

  function blockedForDog(trick, dog) {
    if (!trick || !dog) return false;
    if (trick.naam === 'Op je rug zitten' && !ageRules(dog).isAdult) return true;
    return false;
  }

  function getPlan(dog) {
    const selected = new Set(dog?.selectedTricks || []);
    const byName = new Map(tricks.map((trick) => [trick.naam.toLocaleLowerCase('nl'), trick]));
    const expanded = new Set();
    function addPrerequisite(name) {
      if (!name) return;
      const parent = byName.get(name.toLocaleLowerCase('nl'));
      if (!parent) return;
      const id = trickId(parent.naam);
      if (expanded.has(id)) return;
      expanded.add(id);
      addPrerequisite(parent.eerstAanleren);
      selected.add(id);
    }
    (dog?.selectedTricks || []).forEach((id) => addPrerequisite(trickById(id)?.eerstAanleren));
    const plan = tricks.filter((trick) => selected.has(trickId(trick.naam)));
    const sourceOrder = new Map(tricks.map((trick, index) => [trickId(trick.naam), index]));
    const ordered = [];
    const added = new Set();
    const visiting = new Set();
    function addInLearningOrder(trick) {
      const id = trickId(trick.naam);
      if (added.has(id) || visiting.has(id)) return;
      visiting.add(id);
      const parent = byName.get(trick.eerstAanleren?.toLocaleLowerCase('nl'));
      if (parent && selected.has(trickId(parent.naam))) addInLearningOrder(parent);
      visiting.delete(id);
      added.add(id);
      ordered.push(trick);
    }
    plan.sort((first, second) => first.niveau - second.niveau
      || sourceOrder.get(trickId(first.naam)) - sourceOrder.get(trickId(second.naam)))
      .forEach(addInLearningOrder);
    return ordered;
  }

  function renderHeader(dog) {
    const dogOptions = state.dogs.map((item) => `<option value="${esc(item.id)}" ${item.id === dog.id ? 'selected' : ''}>${esc(item.name)}</option>`).join('');
    return `<header class="topbar"><div class="topbar-inner">
      <a class="brand" href="./" aria-label="hondentrucs.nl, startpagina">
        <span class="brand-mark" aria-hidden="true">H</span><span class="brand-copy"><strong>hondentrucs.nl</strong><span>samen leren, samen plezier</span></span>
      </a>
      <label class="visually-hidden" for="dog-switcher">Actieve hond</label>
      <select class="dog-switcher" id="dog-switcher" data-action="switch-dog">${dogOptions}</select>
      <button class="top-add-dog" data-action="add-dog">Hond +</button>
      <button class="top-link" data-action="go" data-view="guide">Trainingsuitleg</button>
      <button class="top-link" data-action="go" data-view="profile">Profiel</button>
    </div></header>`;
  }

  function renderNav() {
    const items = [['dashboard', '⌂', 'Vandaag'], ['plan', '☷', 'Leerplan'], ['guide', '♡', 'Uitleg'], ['profile', '⚙', 'Profiel']];
    return `<nav class="bottom-nav" aria-label="Hoofdnavigatie"><div class="bottom-nav-inner">${items.map(([view, icon, label]) =>
      `<button class="nav-item" data-action="go" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ''}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span></button>`).join('')}</div></nav>`;
  }

  function renderOnboarding() {
    const onboarding = state.onboarding || newOnboarding();
    state.onboarding = onboarding;
    const draft = onboarding.draft;
    const step = onboarding.step;
    const titles = ['Welkom', 'Naam', 'Geslacht', 'Leeftijd', 'Ras en formaat', 'Trucs kiezen'];
    const progress = step === 0 ? 0 : (step / 5) * 100;
    root.innerHTML = `<div class="onboarding-wrap">
      <div class="onboarding-top"><a class="brand" href="#" aria-label="hondentrucs.nl"><span class="brand-mark" aria-hidden="true">H</span><span class="brand-copy"><strong>hondentrucs.nl</strong><span>samen leren, samen plezier</span></span></a>${onboarding.mode !== 'new' ? '<button class="plain-link" data-action="cancel-onboarding">Annuleren</button>' : ''}</div>
      <p class="step-meta">Stap ${step + 1} van 6 · ${titles[step]}</p><div class="step-track" role="progressbar" aria-label="Voortgang kennismaking" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress)}"><span style="width:${progress}%"></span></div>
      <section class="step-panel" aria-labelledby="onboarding-title">${renderOnboardingStep(step, draft)}</section>
      <div class="onboarding-actions">${step > 0 ? '<button class="button ghost" data-action="onboarding-back">← Terug</button>' : '<span></span>'}<button class="button" data-action="onboarding-next">${step === 5 ? 'Maak mijn leerplan' : step === 0 ? 'Ik ken mijn hond, we beginnen' : 'Verder'} <span aria-hidden="true">→</span></button></div>
      <p class="help" style="text-align:center;margin-top:1.2rem">Je gegevens blijven alleen op dit apparaat.</p>
    </div>`;
    root.setAttribute('aria-busy', 'false');
  }

  function renderOnboardingStep(step, draft) {
    if (step === 0) return `<div class="notice warning" style="margin-bottom:1.5rem">We gaan ervan uit dat je jouw hond goed kent: zijn of haar gezondheid, karakter en grenzen. Twijfel je over wat je hond lichamelijk aankan? Vraag het eerst aan je dierenarts.</div>
      <span class="eyebrow">Een persoonlijk trucplan voor jullie</span><h1 id="onboarding-title">Samen leren, samen plezier.</h1><p>We maken een leerplan dat past bij jouw hond, zijn leeftijd en jullie tempo. Je kiest zelf wat je wilt oefenen.</p>${renderPrivacyNotice()}`;
    if (step === 1) return `<span class="eyebrow">Eerst even kennismaken</span><h1 id="onboarding-title">Wat is de naam van je hond?</h1><p>Dan maken we de uitleg persoonlijk voor jullie.</p><div class="field"><label for="draft-name">Naam van je hond</label><input id="draft-name" name="name" type="text" maxlength="40" autocomplete="off" placeholder="Bijvoorbeeld Mila" value="${esc(draft.name)}" required></div><div class="inline-alert" id="step-error" role="alert"></div>`;
    if (step === 2) return `<span class="eyebrow">Hoe spreken we over ${esc(draft.name)}?</span><h1 id="onboarding-title">Is het een jongen of een meisje?</h1><p>Dit past alleen de persoonlijke voornaamwoorden in de uitleg aan.</p><div class="choice-grid">
      <button class="choice ${draft.gender === 'male' ? 'selected' : ''}" data-action="set-gender" data-gender="male" aria-pressed="${draft.gender === 'male'}"><strong>Een jongen</strong><span>Hij · hem · zijn</span></button>
      <button class="choice ${draft.gender === 'female' ? 'selected' : ''}" data-action="set-gender" data-gender="female" aria-pressed="${draft.gender === 'female'}"><strong>Een meisje</strong><span>Zij · haar</span></button>
    </div><div class="inline-alert" id="step-error" role="alert"></div>`;
    if (step === 3) return renderAgeStep(draft);
    if (step === 4) return renderBreedStep(draft);
    return renderTrickPicker(draft);
  }

  function renderPrivacyNotice() {
    return `<div class="card" style="margin-top:1.5rem"><h3>Jouw gegevens blijven van jou</h3><p class="subtle">Geen account, geen tracking, geen database en geen serverfuncties. Profielen en voortgang staan uitsluitend in de localStorage van deze browser. Je kunt alles op elk moment wissen.</p></div>`;
  }

  function renderAgeStep(draft) {
    const dateSelected = draft.birthMode === 'date';
    const monthOptions = Array.from({ length: 12 }, (_, index) => `<option value="${index + 1}" ${String(index + 1) === String(draft.month) ? 'selected' : ''}>${new Date(2020, index, 1).toLocaleDateString('nl-NL', { month: 'long' })}</option>`).join('');
    const yearOptions = Array.from({ length: 26 }, (_, index) => today.getFullYear() - index).map((year) => `<option value="${year}" ${String(year) === String(draft.year) ? 'selected' : ''}>${year}</option>`).join('');
    const dayOptions = Array.from({ length: 31 }, (_, index) => index + 1).map((day) => `<option value="${day}" ${String(day) === String(draft.day) ? 'selected' : ''}>${day}</option>`).join('');
    const years = Array.from({ length: 26 }, (_, index) => index).map((year) => `<option value="${year}" ${String(year) === String(draft.estimatedYears) ? 'selected' : ''}>${year} ${year === 1 ? 'jaar' : 'jaar'}</option>`).join('');
    const months = Array.from({ length: 12 }, (_, index) => index).map((month) => `<option value="${month}" ${String(month) === String(draft.estimatedMonths) ? 'selected' : ''}>${month} ${month === 1 ? 'maand' : 'maanden'}</option>`).join('');
    return `<span class="eyebrow">Zodat we veilig kunnen opbouwen</span><h1 id="onboarding-title">Wanneer is ${esc(draft.name)} jarig?</h1><p>We gebruiken de leeftijd om passende adviezen te geven, niet om jouw hond ergens toe te dwingen.</p>
      <div class="segmented" role="group" aria-label="Leeftijd invoeren"><button data-action="birth-mode" data-mode="date" aria-pressed="${dateSelected}">Geboortedatum</button><button data-action="birth-mode" data-mode="estimate" aria-pressed="${!dateSelected}">Geschatte leeftijd</button></div>
      ${dateSelected ? `<div class="field"><span class="field-label">Geboortedatum</span><div class="date-row"><select id="draft-day" aria-label="Dag"><option value="">Dag</option>${dayOptions}</select><select id="draft-month" aria-label="Maand"><option value="">Maand</option>${monthOptions}</select><select id="draft-year" aria-label="Jaar"><option value="">Jaar</option>${yearOptions}</select></div><small>Je kunt dag, maand en jaar kiezen. We controleren onmogelijke en toekomstige datums.</small></div>`
        : `<div class="field"><span class="field-label">Hoe oud is ${esc(draft.name)} ongeveer?</span><div class="age-row"><select id="draft-estimated-years" aria-label="Geschat aantal jaren">${years}</select><select id="draft-estimated-months" aria-label="Geschat aantal maanden">${months}</select></div><small>Een schatting is helemaal goed; je kunt dit later bijwerken.</small></div>`}
      <div class="notice sage" id="age-preview" aria-live="polite">${dateSelected && !validateBirth(draft) ? 'Kies een geldige datum om de leeftijd te berekenen.' : `Geschatte leeftijd: ${esc(ageText(draft))}.`}</div>
      <div class="inline-alert" id="step-error" role="alert"></div>`;
  }

  function renderBreedStep(draft) {
    const selected = breeds.find((breed) => breed.naam === draft.breed);
    const breedEntries = breeds.map(normalizeBreed).filter((breed) => breed.naam !== 'Gemengd ras' && breed.naam !== 'Weet ik niet');
    return `<span class="eyebrow">Iedere hond is anders</span><h1 id="onboarding-title">Wat voor ras is ${esc(draft.name)}?</h1><p>Zoeken kan op een rasnaam. Is ${esc(draft.name)} een kruising of gemengd ras? Kies dat gerust; je hoeft het niet precies te weten.</p>
      ${!breedListLoaded ? '<div class="notice warning">De volledige offline rassenlijst is nog niet gegenereerd. Je kunt de basisrassen hieronder kiezen of de lijst lokaal genereren met de instructie in README.md.</div>' : '<p class="help">De FCI-rasnamen komen van de Raad van Beheer. De aanvullingen brengen de zoeklijst op 440 namen; dit is geen volledige stamboomregistratie.</p>'}
      <div class="choice-grid"><button class="choice ${draft.breed === 'Gemengd ras' ? 'selected' : ''}" data-action="pick-breed" data-breed="Gemengd ras" data-category="Kruising"><strong>Van gemengd ras</strong><span>We tonen het dichtstbijzijnde illustratietype.</span></button><button class="choice ${draft.breed === 'Mijn ras staat er niet bij' ? 'selected' : ''}" data-action="pick-breed" data-breed="Mijn ras staat er niet bij" data-category="Onbekend"><strong>Mijn ras staat er niet bij</strong><span>Kies daarna het formaat; we tonen een passend illustratietype.</span></button><button class="choice ${draft.breed === 'Weet ik niet' ? 'selected' : ''}" data-action="pick-breed" data-breed="Weet ik niet" data-category="Onbekend"><strong>Ik weet het niet</strong><span>Ook dan kiezen we een passend illustratietype.</span></button></div>
      ${draft.breed === 'Mijn ras staat er niet bij' ? `<div class="field"><label for="custom-breed">Naam van het ras (optioneel)</label><input id="custom-breed" maxlength="60" value="${esc(draft.customBreedName || '')}" placeholder="Typ de rasnaam"></div>` : ''}
      <div class="breed-picker"><div class="field"><label for="breed-search">Zoek een FCI- of aanvullend ras</label><input class="search-input" id="breed-search" type="search" placeholder="Typ bijvoorbeeld Australian Shepherd" autocomplete="off"></div><div class="breed-list" id="breed-results" role="listbox" aria-label="Rassen">${renderBreedOptions(breedEntries, draft.breed)}</div></div>
      <div class="field"><span class="field-label">Formaat van ${esc(draft.name)}</span><div class="size-options">${sizes.map((size) => `<button class="size-button ${draft.size === size.id ? 'selected' : ''}" data-action="set-size" data-size="${size.id}" aria-pressed="${draft.size === size.id}">${size.label}<br><small>${size.detail}</small></button>`).join('')}</div><small>Bij een ras wordt het formaat alvast geschat; je kunt het altijd aanpassen.</small></div>
      ${selected?.categorie === 'Kruising' || isUnknownOrMixed(draft.breed) ? '<div class="notice sage">Bij een kruising, gemengd of onbekend ras tonen we het dichtstbijzijnde illustratietype. Dat is alleen een illustratie, geen rasidentificatie.</div>' : ''}
      <div class="inline-alert" id="step-error" role="alert"></div>`;
  }

  function renderBreedOptions(entries, selectedName) {
    const selected = entries.find((breed) => breed.naam === selectedName);
    const orderedEntries = selected ? [selected, ...entries.filter((breed) => breed !== selected)] : entries;
    return orderedEntries.map((breed) => `<button class="breed-option ${selectedName === breed.naam ? 'selected' : ''}" role="option" aria-selected="${selectedName === breed.naam}" data-action="pick-breed" data-breed="${esc(breed.naam)}" data-category="${esc(breed.categorie || '')}"><span>${esc(breedLabel(breed.naam))}${breedLabel(breed.naam) !== breed.naam ? `<small> · ${esc(breed.naam)}</small>` : ''}</span><small>${selectedName === breed.naam ? 'Gekozen' : esc(breed.categorie || 'Ras')}</small></button>`).join('') || '<p class="subtle" style="padding:1rem">Geen ras gevonden. Kies gemengd ras, weet ik niet of mijn ras staat er niet bij.</p>';
  }

  function renderPrerequisiteChoices(draft) {
    const selected = new Set(draft.selectedTricks || []);
    const known = new Set(draft.knownTricks || []);
    const prerequisites = getPlan(draft).filter((trick) => !selected.has(trickId(trick.naam)));
    if (!prerequisites.length) {
      return '<p class="help">Kies hierboven een truc met voorkennis; de automatisch toegevoegde trucs verschijnen hier.</p>';
    }
    return prerequisites.map((trick) => {
      const id = trickId(trick.naam);
      return `<div class="trick-choice prerequisite-choice"><span><strong>${trickNumber(trick)} · ${esc(trick.naam)}</strong><small>Automatisch toegevoegd als voorkennis</small></span><label class="toggle-row"><input type="checkbox" data-action="onboarding-known" data-id="${id}" ${known.has(id) ? 'checked' : ''}><span>Kan al</span></label></div>`;
    }).join('');
  }

  function updatePrerequisiteChoices(draft) {
    const container = document.getElementById('prerequisite-tricks');
    if (container) container.innerHTML = renderPrerequisiteChoices(draft);
  }

  function renderTrickPicker(draft) {
    const plannedTricks = new Set(getPlan(draft).map((trick) => trickId(trick.naam)));
    const grouped = [1, 2, 3].map((level) => {
      const entries = tricks.filter((trick) => trick.niveau === level);
      return `<div class="trick-level">Niveau ${level}</div>${entries.map((trick) => {
        const id = trickId(trick.naam);
        const checked = plannedTricks.has(id);
        const blocked = blockedForDog(trick, draft);
        const precondition = trick.eerstAanleren ? `Eerst: ${trick.eerstAanleren} (wordt automatisch toegevoegd)` : 'Geen voorkennis nodig';
        return `<label class="trick-choice ${blocked ? 'is-blocked' : ''}"><input type="checkbox" data-action="select-trick" value="${id}" ${checked ? 'checked' : ''} ${blocked ? 'disabled' : ''}><span><strong>${trickNumber(trick)} · ${esc(trick.naam)}</strong><small>${esc(personalized(trick.doel, draft))}<br>${esc(precondition)}${blocked ? '<br>Deze truc is voorlopig geblokkeerd voor een pup.' : ''}</small></span><span class="badge">${checked ? 'Gekozen' : `Niv. ${trick.niveau}`}</span></label>`;
      }).join('')}`;
    }).join('');
    return `<span class="eyebrow">Jullie kiezen het tempo</span><h1 id="onboarding-title">Welke trucs lijken jullie leuk?</h1><p>Kies een paar favorieten. Voorkennis komt automatisch in de juiste volgorde in het plan. Je kunt later altijd meer kiezen.</p>
      ${!ageRules(draft).isAdult ? '<div class="notice warning">Voor een pup houden we fysieke trucs rustig. “Op je rug zitten” is geblokkeerd; de hoepel blijft op de grond en wordt niet opgetild.</div>' : ''}
      ${grouped}<section class="card prerequisite-knowledge" id="prerequisite-knowledge"><h2>Welke voorkennis heeft ${esc(draft.name)} al?</h2><p>De trucs hieronder zijn automatisch toegevoegd omdat ze nodig zijn voor jullie gekozen trucs. Vink “Kan al” aan als ${esc(draft.name)} ze al beheerst.</p><div id="prerequisite-tricks">${renderPrerequisiteChoices(draft)}</div></section><div class="inline-alert" id="step-error" role="alert"></div>`;
  }

  function renderDashboard(dog) {
    const plan = getPlan(dog);
    const eligible = plan.filter((trick) => !blockedForDog(trick, dog));
    const completed = new Set([...(dog.completedTricks || []), ...(dog.knownTricks || [])]);
    const doneCount = eligible.filter((trick) => completed.has(trickId(trick.naam))).length;
    const next = eligible.find((trick) => !completed.has(trickId(trick.naam)));
    const rules = ageRules(dog);
    const seniorNotice = rules.isSenior ? `<div class="notice sage"><strong>Senioradvies voor ${esc(dog.name)}.</strong> ${esc(sizeAdjective(dog.size))} honden gelden vanaf ${['large', 'veryLarge'].includes(dog.size) ? '6' : '8'} jaar als senior. Kies voor sprongen, rollen en steunen alleen rustige varianten; overleg bij twijfel met je dierenarts.</div>` : '';
    return `<div class="page">
      <section class="hero"><div><span class="eyebrow">Een vrolijke oefening per keer</span><h1>Hoi ${esc(dog.name)} en baasje.</h1><p>Een goed trucje begint met plezier, rust en kleine stapjes. We oefenen op jullie tempo.</p><div class="hero-actions"><button class="button light" data-action="go" data-view="plan">Bekijk jullie leerplan</button><button class="button light" data-action="open-next" ${next ? '' : 'disabled'}>Verder oefenen</button></div></div><div class="hero-avatar">${avatarSvg(dog)}</div></section>
      ${seniorNotice}
      <div class="section-heading"><div><h2>Jullie voortgang</h2><p>${doneCount} van ${eligible.length} trucs kunnen jullie al</p></div><span class="badge done">${eligible.length ? Math.round(doneCount / eligible.length * 100) : 0}%</span></div>
      <section class="card"><div class="progress-track" role="progressbar" aria-label="Trucvoortgang" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${eligible.length ? Math.round(doneCount / eligible.length * 100) : 0}"><div class="progress-fill" style="width:${eligible.length ? doneCount / eligible.length * 100 : 0}%"></div></div><div class="button-row"><button class="button small" data-action="go" data-view="plan">Naar leerplan</button><button class="button ghost small" data-action="add-trick">Meer trucs kiezen</button></div></section>
      ${next ? `<section class="card next-card"><div><span class="eyebrow">Volgende in jullie plan · truc ${trickNumber(next)} · niveau ${next.niveau}</span><h2>${esc(next.naam)}</h2><p>${esc(personalized(next.doel, dog))}</p>${next.eerstAanleren ? `<span class="help">Voorkennis: ${esc(next.eerstAanleren)} staat eerder in je plan.</span>` : ''}</div><button class="button" data-action="open-trick" data-id="${trickId(next.naam)}">Oefenen</button></section>` : `<section class="card empty-state"><h2>Wat een mooi begin!</h2><p class="subtle">Je hebt alle trucs in dit plan aangevinkt. Kies gerust iets nieuws of neem samen een pauze.</p><button class="button" data-action="add-trick">Meer trucs kiezen</button></section>`}
      <div class="section-heading"><div><h2>Goed om te weten</h2><p>Training die fijn blijft voor jullie allebei</p></div></div>
      <div class="grid"><article class="card stat"><span>Jouw hond</span><strong>${esc(ageText(dog))}</strong><span>${esc(sizeName(dog.size))} · ${esc(isUnknownOrMixed(dog.breed) || ['Kruising', 'Onbekend'].includes(dog.breedCategory) ? 'dichtstbijzijnde illustratietype' : breedLabel(dog.breed))}</span></article><article class="card stat"><span>Leeftijdsfase</span><strong>${esc(ageStageLabel(dog))}</strong><span>${rules.isAdult ? 'Volwassen volgens de gekozen leeftijdsgrens.' : `Rustig opbouwen tot ${rules.adultMonths} maanden.`}</span></article></div>
      ${renderPrivacyNotice()}
    </div>`;
  }

  function renderPlan(dog) {
    const plan = getPlan(dog);
    const completed = new Set(dog.completedTricks || []);
    const known = new Set(dog.knownTricks || []);
    const rows = plan.map((trick) => {
      const id = trickId(trick.naam);
      const isDone = completed.has(id) || known.has(id);
      const isBlocked = blockedForDog(trick, dog);
      const prerequisite = trick.eerstAanleren;
      const prerequisites = prerequisite
        ? `<p>Vooraf: <button class="plain-link" data-action="open-trick" data-id="${trickId(prerequisite)}">${esc(prerequisite)}</button></p>` : '';
      return `<li class="plan-row ${isDone ? 'completed' : ''} ${isBlocked ? 'blocked' : ''}" data-trick-id="${id}"><span class="plan-number">${trickNumber(trick)}</span><div><button data-action="open-trick" data-id="${id}">${esc(trick.naam)}</button><p>${esc(personalized(trick.doel, dog))}</p>${prerequisites}</div>
        ${isBlocked ? '<span class="badge blocked">Geblokkeerd</span>' : `<label class="toggle-row" style="margin:0;align-items:center"><input type="checkbox" data-action="mark-known" data-id="${id}" ${isDone ? 'checked' : ''}><span>Kan al</span></label>`}
      </li>`;
    }).join('');
    return `<div class="page"><span class="eyebrow">Op volgorde, zonder haast</span><h1>Het leerplan van ${esc(dog.name)}</h1><p class="subtle">Voorkennis is automatisch toegevoegd en staat vóór de truc waar je het voor nodig hebt. Vink “Kan al” aan als ${esc(dog.name)} een truc al beheerst.</p>
      ${plan.length ? `<ol class="plan-list">${rows}</ol>` : `<section class="card empty-state"><h2>Nog geen trucs gekozen</h2><p class="subtle">Kies samen een paar favorieten om een persoonlijk plan te maken.</p><button class="button" data-action="add-trick">Trucs kiezen</button></section>`}
      <div class="button-row"><button class="button" data-action="add-trick">Trucs toevoegen</button><button class="button ghost" data-action="go" data-view="dashboard">Terug naar vandaag</button></div>
    </div>`;
  }

  function renderTrick(dog) {
    const trick = trickById(state.selectedTrickId);
    if (!trick) return renderPlan(dog);
    const rules = ageRules(dog);
    const isBlocked = blockedForDog(trick, dog);
    const isSeniorTrick = rules.isSenior && seniorAdviceTricks.has(trick.naam);
    let steps = trick.stappen.slice();
    let extraNotice = '';
    const fullOnAllowed = trick.naam === 'Op je rug zitten' && rules.isAdult && dog.size === 'small' && dog.vetApproval;
    if (trick.naam === 'Door een hoepel' && !rules.isAdult) {
      steps = steps.slice(0, 3);
      extraNotice = `<div class="notice warning">De hoepel-lift is geblokkeerd: bij pups blijft de hoepel op de grond. Niet laten springen bij pups of gewrichtsklachten.</div>`;
    }
    if (trick.naam === 'Op je rug zitten') {
      if (!fullOnAllowed) {
        steps = steps.slice(0, 4);
        const reason = !rules.isAdult ? 'Deze truc is geblokkeerd voor pups.'
          : dog.size !== 'small' ? '“Volledig erop” is alleen beschikbaar voor een volwassen kleine hond na akkoord van de dierenarts. De brontekst waarschuwt ook expliciet tegen middelgrote en zware honden.'
            : '“Volledig erop” blijft verborgen totdat je bij het profiel bevestigt dat de dierenarts akkoord heeft gegeven.';
        extraNotice = `<div class="notice warning">${esc(reason)} De veilige eindstap is rustig met twee voorpoten steunen, of eerder stoppen.</div>`;
      }
    }
    const seniorNotice = isSeniorTrick ? `<div class="notice sage"><strong>Senioradvies voor ${esc(dog.name)}.</strong> Houd deze oefening rustig en laag-impact. Sla over bij stijfheid, pijn of twijfel en overleg met de dierenarts.</div>` : '';
    const fullOnApproval = trick.naam === 'Op je rug zitten' && rules.isAdult && dog.size === 'small'
      ? `<label class="toggle-row"><input type="checkbox" data-action="vet-approval" ${dog.vetApproval ? 'checked' : ''}><span>Mijn dierenarts heeft akkoord gegeven voor deze oefening. Alleen dan verschijnt de uitzonderingsstap “volledig erop”.</span></label>` : '';
    const known = new Set([...(dog.completedTricks || []), ...(dog.knownTricks || [])]);
    const id = trickId(trick.naam);
    const isKnown = known.has(id);
    return `<div class="page"><button class="plain-link" data-action="back-to-plan">← Naar leerplan</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<button class="plain-link" data-action="go" data-view="guide">Trainingsuitleg →</button><br><br>
      <span class="eyebrow">Truc ${trickNumber(trick)} · niveau ${trick.niveau} · ${isBlocked ? 'voorlopig geblokkeerd' : 'oefen samen'}</span><br><br><h1>${esc(trick.naam)}</h1><p class="subtle">${esc(personalized(trick.doel, dog))}</p>
      ${isBlocked ? `<div class="notice warning">Deze truc is voor ${esc(dog.name)} geblokkeerd zolang ${pronouns(dog).subject} een pup is. Je kunt de uitleg bewaren voor later; kies nu een rustige basisvaardigheid.</div>` : ''}
      ${seniorNotice}${extraNotice}
      <div class="training-layout"><div>
        <section class="card"><h2>Zo oefen je</h2><ol class="detail-list">${steps.map((step) => `<li>${esc(personalized(step, dog))}</li>`).join('')}</ol>${fullOnApproval}</section>
        <section class="card"><h3>Wat heb je nodig?</h3><p>${esc(personalized(trick.benodigd, dog))}</p><h3>Signaal</h3><p>${esc(personalized(trick.signaal, dog))}</p></section>
        ${trick.veelgemaakteFout ? `<section class="card"><h3>Veelgemaakte fout</h3><p>${esc(personalized(trick.veelgemaakteFout, dog))}</p><h3>Loopt het even vast?</h3><p>${esc(personalized(trick.alsHetVastloopt, dog))}</p></section>` : ''}
        ${trick.waarschuwing ? `<section class="notice warning"><strong>Let op</strong><br>${esc(personalized(trick.waarschuwing, dog))}</section>` : ''}
        <section class="card training-completion"><div><h3>Kunnen jullie dit al?</h3><p class="help">Laat het weten zodra ${esc(dog.name)} deze truc beheerst.</p></div><button class="button completion-button" data-action="complete-trick" data-id="${id}" aria-pressed="${isKnown}"><span aria-hidden="true">✓</span> Gelukt</button></section>
      </div><aside class="card"><h3>Markeer het goede moment</h3><p class="subtle">Tik op de grote klikker wanneer het precies goed gaat.</p>${renderClicker(dog)}<p class="help">Een klik is altijd een belofte van een beloning. Gebruik liever "Yes" als met geluid aan niet prettig is. Liefst werken met een echte training clicker.</p></aside></div>
    </div>`;
  }

  function renderClicker(dog) {
    return `<button class="clicker" data-action="clicker" aria-label="Klikker: markeer het goede moment, ${dog.clicks || 0} klikken"><span aria-hidden="true">●</span><span class="clicker-count">${Number(dog.clicks) || 0}</span><span class="clicker-label">TIK OM TE MARKEREN</span></button><div class="clicker-tools"><label class="toggle-row" style="margin:0;align-items:center"><input type="checkbox" data-action="clicker-toggle" ${dog.clickerEnabled === false ? '' : 'checked'}><span>Geluid</span></label><button class="plain-link" data-action="reset-clicker">Teller op nul</button></div>`;
  }

  function renderGuide(dog) {
    return `<div class="page"><span class="eyebrow">Fijn en veilig oefenen</span><h1>Zo houden jullie het leuk</h1><p class="subtle">Zes basisafspraken uit de trainingsbron. Je kunt ze bij elke truc terugvinden.</p>
      <ol class="plan-list">${trickData.trainingsuitleg.map((item, index) => `<li class="plan-row"><span class="plan-number">${index + 1}</span><div><strong>${esc(personalized(item, dog).split(':')[0])}</strong><p>${esc(personalized(item).split(':').slice(1).join(':').trim())}</p></div></li>`).join('')}</ol>
      <div class="notice warning">Training vervangt geen medisch advies. Stop bij ongemak en bespreek lichamelijke twijfel met je dierenarts.</div>
    </div>`;
  }

  function renderProfile(dog) {
    const rules = ageRules(dog);
    const todayDate = TODAY_ISO;
    const coatChoices = dog.breed === 'Australian Shepherd'
      ? colorOptions.slice(0, 4)
      : colorOptions.slice(0, 8);
    const selectedCoat = dog.coat || coatChoices[0][0];
    const breedEntries = breeds.map(normalizeBreed);
    const listedBreed = breedEntries.some((breed) => breed.naam === dog.breed);
    const customBreedOption = !listedBreed && !['Gemengd ras', 'Weet ik niet', 'Mijn ras staat er niet bij'].includes(dog.breed)
      ? `<option value="${esc(dog.breed)}" selected>${esc(dog.breed)} · dichtstbijzijnde illustratietype</option>` : '';
    return `<div class="page"><span class="eyebrow">Alles blijft op dit apparaat</span><h1>Profiel van ${esc(dog.name)}</h1><p class="subtle">Pas de gegevens of illustratie aan. Dit verandert alleen jouw lokale profiel.</p>
      <section class="card avatar-card"><div class="avatar-preview">${avatarSvg(dog)}</div><div><h2>${esc(dog.name)}</h2><p class="profile-summary">${esc(ageText(dog))} · ${esc(sizeName(dog.size))} · ${esc(isUnknownOrMixed(dog.breed) || ['Kruising', 'Onbekend'].includes(dog.breedCategory) ? 'dichtstbijzijnde illustratietype' : breedLabel(dog.breed))}</p><span class="badge">${esc(ageStageLabel(dog))}</span></div></section>
      ${!rules.isAdult ? `<div class="notice warning">${esc(dog.name)} is nog een pup. Grote en zeer grote honden gelden vanaf 18 maanden als volwassen; andere honden vanaf 12 maanden.</div>` : ''}
      ${rules.isSenior ? `<div class="notice sage">Senioradvies: ${esc(sizeAdjective(dog.size))} honden gelden vanaf ${['large', 'veryLarge'].includes(dog.size) ? '6' : '8'} jaar als senior.</div>` : ''}
      <section class="card"><h2>Gegevens</h2><div class="field"><label for="profile-name">Naam</label><input id="profile-name" maxlength="40" value="${esc(dog.name)}"></div>
        <div class="field"><label for="profile-gender">Geslacht</label><select id="profile-gender"><option value="male" ${dog.gender === 'male' ? 'selected' : ''}>Jongen — hij, hem, zijn</option><option value="female" ${dog.gender === 'female' ? 'selected' : ''}>Meisje — zij, haar</option></select></div>
        <div class="field"><label for="profile-breed">Ras</label><select id="profile-breed"><option value="Gemengd ras" ${dog.breed === 'Gemengd ras' ? 'selected' : ''}>Gemengd ras / kruising</option><option value="Weet ik niet" ${dog.breed === 'Weet ik niet' ? 'selected' : ''}>Ik weet het niet</option><option value="Mijn ras staat er niet bij" ${dog.breed === 'Mijn ras staat er niet bij' ? 'selected' : ''}>Mijn ras staat er niet bij</option>${customBreedOption}${breedEntries.map((breed) => `<option value="${esc(breed.naam)}" ${dog.breed === breed.naam ? 'selected' : ''}>${esc(breedLabel(breed.naam))}${breedLabel(breed.naam) !== breed.naam ? ` (${esc(breed.naam)})` : ''}</option>`).join('')}</select><small>Bij kruising of onbekend ras tonen we het dichtstbijzijnde illustratietype.</small></div>
        <div class="field"><label for="profile-size">Formaat</label><select id="profile-size">${sizes.map((item) => `<option value="${item.id}" ${dog.size === item.id ? 'selected' : ''}>${item.label}</option>`).join('')}</select><small>Volwassen vanaf 12 maanden; vanaf 18 maanden bij grote en zeer grote honden.</small></div>
        <div class="field"><label for="profile-birthday">Geboortedatum (optioneel)</label><input id="profile-birthday" type="date" max="${todayDate}" value="${dog.birthMode === 'date' ? esc(dog.birthDate || '') : ''}"><small>Is dit een schatting? Pas dan leeftijd hieronder aan.</small></div>
        <div class="field"><span class="field-label">Geschatte leeftijd</span><div class="age-row"><select id="profile-years">${Array.from({ length: 26 }, (_, years) => `<option value="${years}" ${dog.birthMode === 'estimate' && Number(dog.estimatedYears) === years ? 'selected' : ''}>${years} jaar</option>`).join('')}</select><select id="profile-months">${Array.from({ length: 12 }, (_, months) => `<option value="${months}" ${dog.birthMode === 'estimate' && Number(dog.estimatedMonths) === months ? 'selected' : ''}>${months} ${months === 1 ? 'maand' : 'maanden'}</option>`).join('')}</select></div></div>
        <div class="field"><label for="profile-type">Illustratietype · kies uit 13 lichaamstypes</label><select id="profile-type">${avatarTypes.map(([id, label]) => `<option value="${id}" ${dog.bodyType === id ? 'selected' : ''}>${label}</option>`).join('')}</select></div>
        <div class="field"><span class="field-label">Vachtkleur</span><div class="coat-swatches">${coatChoices.map(([name, base, mark]) => `<button class="coat-swatch ${selectedCoat === name ? 'selected' : ''}" data-action="set-coat" data-coat="${name}" aria-pressed="${selectedCoat === name}"><span class="swatch-dot" style="background:linear-gradient(135deg,${base} 0 60%,${mark} 60% 100%)"></span>${name}</button>`).join('')}</div>${dog.breed === 'Australian Shepherd' ? '<small>Australian Shepherd: Red-Tri, Black-Tri, Blue-Merle en Red-Merle.</small>' : ''}</div>
        <label class="toggle-row"><input id="profile-vet" type="checkbox" ${dog.vetApproval ? 'checked' : ''}><span>Dierenarts heeft akkoord gegeven voor “volledig erop” (alleen volwassen kleine hond)</span></label>
        <div class="button-row"><button class="button" data-action="save-profile">Profiel opslaan</button><button class="button ghost" data-action="go" data-view="dashboard">Annuleren</button></div>
      </section>
      ${renderPrivacyNotice()}
      <section class="card"><h2>Honden beheren</h2><div class="button-row"><button class="button ghost" data-action="add-dog">Hond toevoegen</button>${state.dogs.length > 1 ? `<button class="button ghost" data-action="delete-dog" data-id="${esc(dog.id)}">${esc(dog.name)} verwijderen</button>` : ''}<button class="button danger" data-action="clear-data">Alle gegevens wissen</button></div></section>
    </div>`;
  }

  function renderApp() {
    if (!trickData) return;
    const dog = activeDog();
    if (!dog || state.onboarding) {
      renderOnboarding();
      return;
    }
    if (!tricks.some((trick) => slug(trick.naam) === state.selectedTrickId)) state.selectedTrickId = null;
    const view = state.selectedTrickId ? 'trick' : state.view;
    let content;
    if (view === 'dashboard') content = renderDashboard(dog);
    else if (view === 'plan') content = renderPlan(dog);
    else if (view === 'guide') content = renderGuide(dog);
    else if (view === 'profile') content = renderProfile(dog);
    else content = renderTrick(dog);
    root.innerHTML = `<div class="app-shell">${renderHeader(dog)}<main id="main-content">${content}</main>${renderNav()}</div>`;
    root.setAttribute('aria-busy', 'false');
  }

  function showToast(message) {
    const existing = document.getElementById('toast-message');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'toast-message';
    toast.setAttribute('role', 'status');
    toast.style.cssText = 'position:fixed;z-index:30;left:1rem;right:1rem;bottom:5.7rem;margin:auto;max-width:560px;padding:.9rem 1rem;border-radius:12px;background:#322824;color:white;box-shadow:0 6px 24px #0003;text-align:center';
    toast.textContent = message;
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 3000);
  }

  function updateBreedResults(query) {
    const target = document.getElementById('breed-results');
    if (!target) return;
    const entries = breeds.map(normalizeBreed).filter((breed) => breed.naam !== 'Gemengd ras' && breed.naam !== 'Weet ik niet');
    const needle = query.trim().toLocaleLowerCase('nl');
    const filtered = needle ? entries.filter((breed) => breedSearchText(breed).includes(needle)) : entries;
    target.innerHTML = renderBreedOptions(filtered, state.onboarding?.draft.breed || '');
  }

  function validateBirth(draft) {
    if (draft.birthMode === 'estimate') {
      const years = Number(draft.estimatedYears);
      const months = Number(draft.estimatedMonths);
      return Number.isInteger(years) && years >= 0 && years <= 25 && Number.isInteger(months) && months >= 0 && months <= 11 && years * 12 + months > 0;
    }
    const year = Number(draft.year);
    const month = Number(draft.month);
    const day = Number(draft.day);
    if (!year || !month || !day) return false;
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
    return date <= new Date(`${TODAY_ISO}T23:59:59`);
  }

  function updateAgePreview(draft) {
    const preview = document.getElementById('age-preview');
    if (!preview) return;
    const error = document.getElementById('step-error');
    if (error) error.textContent = '';
    preview.textContent = validateBirth(draft)
      ? `Geschatte leeftijd: ${ageText(draft)}.`
      : 'Kies een geldige datum of leeftijd om de berekende leeftijd te zien.';
    save();
  }

  function birthDateFromDraft(draft) {
    return `${String(draft.year).padStart(4, '0')}-${String(draft.month).padStart(2, '0')}-${String(draft.day).padStart(2, '0')}`;
  }

  function finishOnboarding() {
    const { draft } = state.onboarding;
    const previousDog = state.dogs.find((item) => item.id === state.onboarding.dogId);
    const customBreed = draft.breed === 'Mijn ras staat er niet bij';
    const breedName = customBreed ? (draft.customBreedName || '').trim() || 'Onbekend ras' : draft.breed;
    const dog = {
      ...(previousDog || {}),
      id: state.onboarding.dogId || `dog-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: draft.name.trim(), gender: draft.gender,
      birthMode: draft.birthMode,
      birthDate: draft.birthMode === 'date' ? birthDateFromDraft(draft) : '',
      estimatedYears: Number(draft.estimatedYears) || 0,
      estimatedMonths: Number(draft.estimatedMonths) || 0,
      breed: breedName, breedCategory: customBreed ? 'Onbekend' : draft.breedCategory,
      size: draft.size || (!isUnknownOrMixed(draft.breed) ? inferSize(breedName) : 'medium'),
      coat: draft.coat || (breedName === 'Australian Shepherd' ? 'Red-Tri' : 'Goud'),
      bodyType: isUnknownOrMixed(draft.breed) ? 'mixed' : inferBodyType(breedName),
      selectedTricks: [...new Set(draft.selectedTricks)],
      knownTricks: [...new Set(draft.knownTricks)],
      completedTricks: (previousDog?.completedTricks || []).filter((id) => draft.knownTricks.includes(id)),
      clicks: previousDog?.clicks || 0,
      clickerEnabled: previousDog?.clickerEnabled !== false,
      vetApproval: Boolean(previousDog?.vetApproval),
    };
    const existingIndex = state.dogs.findIndex((item) => item.id === dog.id);
    if (existingIndex >= 0) state.dogs[existingIndex] = { ...state.dogs[existingIndex], ...dog };
    else state.dogs.push(dog);
    state.activeDogId = dog.id;
    state.onboarding = null;
    state.view = 'dashboard';
    save();
    renderApp();
    window.scrollTo(0, 0);
  }

  function startOnboarding(mode, dog) {
    const onboarding = newOnboarding();
    onboarding.mode = mode;
    if (dog) {
      onboarding.dogId = dog.id;
      onboarding.draft = {
        name: dog.name, gender: dog.gender,
        birthMode: dog.birthMode || 'estimate', day: '', month: '', year: '',
        estimatedYears: String(dog.estimatedYears || 0), estimatedMonths: String(dog.estimatedMonths || 4),
        breed: dog.breed, breedCategory: dog.breedCategory || '', size: dog.size,
        coat: dog.coat, selectedTricks: [...(dog.selectedTricks || [])], knownTricks: [...new Set([...(dog.knownTricks || []), ...(dog.completedTricks || [])])],
      };
      if (dog.birthMode === 'date' && dog.birthDate) {
        [onboarding.draft.year, onboarding.draft.month, onboarding.draft.day] = dog.birthDate.split('-');
      }
    }
    state.onboarding = onboarding;
    save();
    renderOnboarding();
  }

  function advanceOnboarding() {
    const onboarding = state.onboarding;
    const draft = onboarding.draft;
    const step = onboarding.step;
    const error = document.getElementById('step-error');
    const fail = (message) => { if (error) error.textContent = message; };
    if (step === 0) onboarding.step = 1;
    else if (step === 1) {
      const input = document.getElementById('draft-name');
      draft.name = input?.value.trim() || '';
      if (!draft.name) return fail('Vul de naam van je hond in om verder te gaan.');
      onboarding.step = 2;
    } else if (step === 2) {
      if (!draft.gender) return fail('Kies jongen of meisje, dan passen we de voornaamwoorden aan.');
      onboarding.step = 3;
    } else if (step === 3) {
      if (!validateBirth(draft)) return fail(draft.birthMode === 'date' ? 'Controleer de datum. Die bestaat niet of ligt in de toekomst.' : 'Vul een geldige geschatte leeftijd in.');
      onboarding.step = 4;
    } else if (step === 4) {
      if (!draft.breed) return fail('Kies een ras, gemengd ras of “Weet ik niet”.');
      if (!draft.size) return fail('Kies het formaat van je hond.');
      onboarding.step = 5;
    } else if (step === 5) {
      if (!draft.selectedTricks.length) return fail('Kies minstens één truc om het leerplan te maken.');
      finishOnboarding();
      return;
    }
    save();
    renderOnboarding();
    window.scrollTo(0, 0);
  }

  function toggleKnown(id, isKnown, advanceToNext = false) {
    const dog = activeDog();
    if (!dog) return;
    const set = new Set(dog.knownTricks || []);
    const completed = new Set(dog.completedTricks || []);
    if (isKnown) {
      set.add(id);
      completed.add(id);
    } else {
      set.delete(id);
      completed.delete(id);
    }
    dog.knownTricks = [...set];
    dog.completedTricks = [...completed];
    if (advanceToNext && isKnown) {
      const completedTricks = new Set([...dog.completedTricks, ...dog.knownTricks]);
      const next = getPlan(dog).find((trick) => !blockedForDog(trick, dog) && !completedTricks.has(trickId(trick.naam)));
      state.selectedTrickId = next ? trickId(next.naam) : null;
      if (!next) state.view = 'plan';
    }
    save();
    renderApp();
    if (advanceToNext && isKnown) {
      window.scrollTo(0, 0);
      if (!state.selectedTrickId) window.alert('Van harte gefeliciteerd, jullie hebben het leerplan voltooid!');
    }
  }

  function markStepChanged() {
    if (state.onboarding) save();
  }

  function playClicker(dog) {
    dog.clicks = (Number(dog.clicks) || 0) + 1;
    if (dog.clickerEnabled !== false) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          const context = new AudioContext();
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = 1850;
          gain.gain.setValueAtTime(0.13, context.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.045);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(context.currentTime);
          oscillator.stop(context.currentTime + 0.05);
          oscillator.onended = () => context.close();
        }
      } catch (_error) {
        // De visuele klikker en teller blijven ook zonder audio werken.
      }
    }
    save();
    renderApp();
    const button = root.querySelector('.clicker');
    button?.focus({ preventScroll: true });
  }

  function saveProfile() {
    const dog = activeDog();
    if (!dog) return;
    const name = document.getElementById('profile-name')?.value.trim();
    if (!name) return showToast('Vul een naam in.');
    const birthday = document.getElementById('profile-birthday')?.value || '';
    if (birthday && birthday > TODAY_ISO) return showToast('Een geboortedatum kan niet in de toekomst liggen.');
    dog.name = name;
    dog.gender = document.getElementById('profile-gender')?.value || dog.gender;
    dog.breed = document.getElementById('profile-breed')?.value || dog.breed;
    dog.size = document.getElementById('profile-size')?.value || dog.size;
    dog.bodyType = document.getElementById('profile-type')?.value || dog.bodyType;
    dog.vetApproval = Boolean(document.getElementById('profile-vet')?.checked);
    if (birthday) {
      const [year, month, day] = birthday.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return showToast('Controleer de geboortedatum.');
      dog.birthMode = 'date';
      dog.birthDate = birthday;
    } else {
      dog.birthMode = 'estimate';
      dog.birthDate = '';
      dog.estimatedYears = Number(document.getElementById('profile-years')?.value) || 0;
      dog.estimatedMonths = Number(document.getElementById('profile-months')?.value) || 0;
    }
    if (isUnknownOrMixed(dog.breed)) {
      dog.breedCategory = dog.breed === 'Gemengd ras' ? 'Kruising' : 'Onbekend';
      dog.bodyType = 'mixed';
    } else {
      const record = breeds.map(normalizeBreed).find((breed) => breed.naam === dog.breed);
      dog.breedCategory = record?.categorie || (dog.breedCategory === 'Onbekend' ? 'Onbekend' : 'FCI');
    }
    if (dog.breed === 'Mijn ras staat er niet bij') {
      dog.breed = 'Onbekend ras';
      dog.breedCategory = 'Onbekend';
      dog.bodyType = 'mixed';
    }
    if (dog.breed === 'Australian Shepherd' && !colorOptions.slice(0, 4).some(([coat]) => coat === dog.coat)) dog.coat = 'Red-Tri';
    save();
    showToast('Profiel opgeslagen op dit apparaat.');
    renderApp();
  }

  root.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'breed-search') updateBreedResults(target.value);
    if (state.onboarding?.step === 1 && target.id === 'draft-name') state.onboarding.draft.name = target.value;
    if (state.onboarding?.step === 4 && target.id === 'custom-breed') state.onboarding.draft.customBreedName = target.value;
    if (state.onboarding?.step === 3) {
      const draft = state.onboarding.draft;
      if (target.id === 'draft-day') draft.day = target.value;
      if (target.id === 'draft-month') draft.month = target.value;
      if (target.id === 'draft-year') draft.year = target.value;
      if (target.id === 'draft-estimated-years') draft.estimatedYears = target.value;
      if (target.id === 'draft-estimated-months') draft.estimatedMonths = target.value;
      updateAgePreview(draft);
    }
  });

  root.addEventListener('change', (event) => {
    const target = event.target;
    const draft = state.onboarding?.draft;
    if (draft && state.onboarding?.step === 3) {
      if (target.id === 'draft-day') draft.day = target.value;
      if (target.id === 'draft-month') draft.month = target.value;
      if (target.id === 'draft-year') draft.year = target.value;
      if (target.id === 'draft-estimated-years') draft.estimatedYears = target.value;
      if (target.id === 'draft-estimated-months') draft.estimatedMonths = target.value;
      updateAgePreview(draft);
    }
    if (draft && target.matches('[data-action="select-trick"]')) {
      const selected = new Set(draft.selectedTricks);
      if (target.checked) selected.add(target.value);
      else selected.delete(target.value);
      draft.selectedTricks = [...selected];
      updatePrerequisiteChoices(draft);
      markStepChanged();
      return;
    }
    if (draft && target.matches('[data-action="onboarding-known"]')) {
      const known = new Set(draft.knownTricks || []);
      if (target.checked) known.add(target.dataset.id);
      else known.delete(target.dataset.id);
      draft.knownTricks = [...known];
      markStepChanged();
      return;
    }
    if (target.matches('[data-action="switch-dog"]')) {
      state.activeDogId = target.value;
      state.view = 'dashboard';
      state.selectedTrickId = null;
      save();
      renderApp();
      return;
    }
    if (target.matches('[data-action="mark-known"]')) {
      toggleKnown(target.dataset.id, target.checked, target.checked && state.selectedTrickId === target.dataset.id);
      return;
    }
    if (target.matches('[data-action="clicker-toggle"]')) {
      const dog = activeDog();
      if (dog) { dog.clickerEnabled = target.checked; save(); }
      renderApp();
    }
  });

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const dog = activeDog();
    if (action === 'go') {
      state.view = button.dataset.view;
      state.selectedTrickId = null;
      save(); renderApp(); window.scrollTo(0, 0);
    } else if (action === 'onboarding-next') advanceOnboarding();
    else if (action === 'onboarding-back') {
      if (state.onboarding.step > 0) state.onboarding.step -= 1;
      save(); renderOnboarding();
    } else if (action === 'cancel-onboarding') {
      state.onboarding = null;
      state.view = 'dashboard';
      save(); renderApp();
    } else if (action === 'set-gender') {
      state.onboarding.draft.gender = button.dataset.gender;
      save(); renderOnboarding();
    } else if (action === 'birth-mode') {
      state.onboarding.draft.birthMode = button.dataset.mode;
      save(); renderOnboarding();
    } else if (action === 'pick-breed') {
      const draft = state.onboarding?.draft;
      if (!draft) return;
      draft.breed = button.dataset.breed;
      draft.breedCategory = button.dataset.category || '';
      draft.customBreedName = '';
      draft.coat = draft.breed === 'Australian Shepherd' ? 'Red-Tri' : draft.coat;
      if (draft.breed === 'Gemengd ras' || draft.breed === 'Weet ik niet' || draft.breed === 'Mijn ras staat er niet bij') draft.size = '';
      else draft.size = inferSize(draft.breed);
      save(); renderOnboarding();
    } else if (action === 'set-size') {
      if (state.onboarding?.draft) {
        state.onboarding.draft.size = button.dataset.size;
        save(); renderOnboarding();
      }
    } else if (action === 'set-coat') {
      if (dog) { dog.coat = button.dataset.coat; save(); renderApp(); }
    } else if (action === 'open-trick') {
      state.selectedTrickId = button.dataset.id;
      save(); renderApp(); window.scrollTo(0, 0);
    } else if (action === 'back-to-plan') {
      state.selectedTrickId = null; state.view = 'plan'; save(); renderApp();
    } else if (action === 'open-next') {
      const completed = new Set([...(dog.completedTricks || []), ...(dog.knownTricks || [])]);
      const next = getPlan(dog).find((trick) => !blockedForDog(trick, dog) && !completed.has(trickId(trick.naam)));
      if (next) { state.selectedTrickId = trickId(next.naam); save(); renderApp(); }
    } else if (action === 'complete-trick') {
      toggleKnown(button.dataset.id, true, true);
    } else if (action === 'add-trick') {
      if (state.onboarding) return;
      startOnboarding('edit-tricks', dog);
      state.onboarding.step = 5;
      renderOnboarding();
    } else if (action === 'add-dog') {
      startOnboarding('add');
    } else if (action === 'clicker' && dog) playClicker(dog);
    else if (action === 'reset-clicker' && dog) {
      dog.clicks = 0; save(); renderApp(); showToast('De klikker staat weer op nul.');
    } else if (action === 'vet-approval' && dog) {
      dog.vetApproval = !dog.vetApproval; save(); renderApp();
    } else if (action === 'save-profile') saveProfile();
    else if (action === 'delete-dog' && dog) {
      if (!window.confirm(`Wil je het profiel van ${dog.name} en de voortgang van deze hond verwijderen?`)) return;
      state.dogs = state.dogs.filter((item) => item.id !== dog.id);
      state.activeDogId = state.dogs[0]?.id || null;
      state.view = 'dashboard';
      save();
      if (!state.dogs.length) state.onboarding = newOnboarding();
      renderApp();
    } else if (action === 'clear-data') {
      if (!window.confirm('Weet je zeker dat je alle hondenprofielen en voortgang van deze browser wilt wissen?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = { dogs: [], activeDogId: null, view: 'dashboard', onboarding: newOnboarding(), selectedTrickId: null };
      renderOnboarding();
    }
  });

  async function load() {
    try {
      const [loadedTricks, loadedBreeds] = await Promise.all([
        fetch('./trucs.json').then((response) => { if (!response.ok) throw new Error('trucs.json ontbreekt'); return response.json(); }),
        fetch('./rassen.json').then((response) => { if (!response.ok) throw new Error('rassen.json ontbreekt'); return response.json(); }).catch(() => null),
      ]);
      trickData = loadedTricks;
      tricks = Array.isArray(loadedTricks.trucs)
        ? loadedTricks.trucs.slice().sort((first, second) => first.niveau - second.niveau)
        : [];
      trickNumbers = new Map(tricks.map((trick, index) => [trickId(trick.naam), index + 1]));
      breedListLoaded = Boolean(loadedBreeds && Array.isArray(loadedBreeds.rassen) && loadedBreeds.rassen.length === 440);
      breeds = breedListLoaded ? loadedBreeds.rassen : fallbackBreeds.map((naam) => ({ naam, categorie: 'FCI' }));
      if (!tricks.length) throw new Error('De trucdata is leeg.');
      renderApp();
    } catch (_error) {
      root.innerHTML = `<div class="onboarding-wrap"><span class="brand-mark" aria-hidden="true">H</span><h1>hondentrucs.nl is nog niet klaar</h1><p>De lokale trainingsdata kan niet worden geladen. Gebruik een statische server en controleer of <code>trucs.json</code> aanwezig is.</p><button class="button" onclick="window.location.reload()">Opnieuw proberen</button><p class="help">Er is geen serverfunctie nodig; de server levert alleen de lokale bestanden.</p></div>`;
    }
  }

  load();
})();