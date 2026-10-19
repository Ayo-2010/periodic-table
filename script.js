const CATEGORIES = {
  alkali: 'Alkali metal',
  alkaline: 'Alkaline earth metal',
  transition: 'Transition metal',
  post: 'Post-transition metal',
  metalloid: 'Metalloid',
  nonmetal: 'Nonmetal',
  halogen: 'Halogen',
  noble: 'Noble gas',
  lanthanide: 'Lanthanide',
  actinide: 'Actinide',
};

const ELEMENTS = [
  { z: 1, sym: 'H', name: 'Hydrogen', mass: '1.008', cat: 'nonmetal' },
  { z: 2, sym: 'He', name: 'Helium', mass: '4.0026', cat: 'noble' },
  { z: 3, sym: 'Li', name: 'Lithium', mass: '6.94', cat: 'alkali' },
  { z: 4, sym: 'Be', name: 'Beryllium', mass: '9.0122', cat: 'alkaline' },
  { z: 5, sym: 'B', name: 'Boron', mass: '10.81', cat: 'metalloid' },
  { z: 6, sym: 'C', name: 'Carbon', mass: '12.011', cat: 'nonmetal' },
  { z: 7, sym: 'N', name: 'Nitrogen', mass: '14.007', cat: 'nonmetal' },
  { z: 8, sym: 'O', name: 'Oxygen', mass: '15.999', cat: 'nonmetal' },
  { z: 9, sym: 'F', name: 'Fluorine', mass: '18.998', cat: 'halogen' },
  { z: 10, sym: 'Ne', name: 'Neon', mass: '20.180', cat: 'noble' },
  { z: 11, sym: 'Na', name: 'Sodium', mass: '22.990', cat: 'alkali' },
  { z: 12, sym: 'Mg', name: 'Magnesium', mass: '24.305', cat: 'alkaline' },
  { z: 13, sym: 'Al', name: 'Aluminium', mass: '26.982', cat: 'post' },
  { z: 14, sym: 'Si', name: 'Silicon', mass: '28.085', cat: 'metalloid' },
  { z: 15, sym: 'P', name: 'Phosphorus', mass: '30.974', cat: 'nonmetal' },
  { z: 16, sym: 'S', name: 'Sulfur', mass: '32.06', cat: 'nonmetal' },
  { z: 17, sym: 'Cl', name: 'Chlorine', mass: '35.45', cat: 'halogen' },
  { z: 18, sym: 'Ar', name: 'Argon', mass: '39.948', cat: 'noble' },
  { z: 19, sym: 'K', name: 'Potassium', mass: '39.098', cat: 'alkali' },
  { z: 20, sym: 'Ca', name: 'Calcium', mass: '40.078', cat: 'alkaline' },
  { z: 21, sym: 'Sc', name: 'Scandium', mass: '44.956', cat: 'transition' },
  { z: 22, sym: 'Ti', name: 'Titanium', mass: '47.867', cat: 'transition' },
  { z: 23, sym: 'V', name: 'Vanadium', mass: '50.942', cat: 'transition' },
  { z: 24, sym: 'Cr', name: 'Chromium', mass: '51.996', cat: 'transition' },
  { z: 25, sym: 'Mn', name: 'Manganese', mass: '54.938', cat: 'transition' },
  { z: 26, sym: 'Fe', name: 'Iron', mass: '55.845', cat: 'transition' },
  { z: 27, sym: 'Co', name: 'Cobalt', mass: '58.933', cat: 'transition' },
  { z: 28, sym: 'Ni', name: 'Nickel', mass: '58.693', cat: 'transition' },
  { z: 29, sym: 'Cu', name: 'Copper', mass: '63.546', cat: 'transition' },
  { z: 30, sym: 'Zn', name: 'Zinc', mass: '65.38', cat: 'transition' },
  { z: 31, sym: 'Ga', name: 'Gallium', mass: '69.723', cat: 'post' },
  { z: 32, sym: 'Ge', name: 'Germanium', mass: '72.630', cat: 'metalloid' },
  { z: 33, sym: 'As', name: 'Arsenic', mass: '74.922', cat: 'metalloid' },
  { z: 34, sym: 'Se', name: 'Selenium', mass: '78.971', cat: 'nonmetal' },
  { z: 35, sym: 'Br', name: 'Bromine', mass: '79.904', cat: 'halogen' },
  { z: 36, sym: 'Kr', name: 'Krypton', mass: '83.798', cat: 'noble' },
  { z: 37, sym: 'Rb', name: 'Rubidium', mass: '85.468', cat: 'alkali' },
  { z: 38, sym: 'Sr', name: 'Strontium', mass: '87.62', cat: 'alkaline' },
  { z: 39, sym: 'Y', name: 'Yttrium', mass: '88.906', cat: 'transition' },
  { z: 40, sym: 'Zr', name: 'Zirconium', mass: '91.224', cat: 'transition' },
  { z: 41, sym: 'Nb', name: 'Niobium', mass: '92.906', cat: 'transition' },
  { z: 42, sym: 'Mo', name: 'Molybdenum', mass: '95.95', cat: 'transition' },
  { z: 43, sym: 'Tc', name: 'Technetium', mass: '98', cat: 'transition' },
  { z: 44, sym: 'Ru', name: 'Ruthenium', mass: '101.07', cat: 'transition' },
  { z: 45, sym: 'Rh', name: 'Rhodium', mass: '102.91', cat: 'transition' },
  { z: 46, sym: 'Pd', name: 'Palladium', mass: '106.42', cat: 'transition' },
  { z: 47, sym: 'Ag', name: 'Silver', mass: '107.87', cat: 'transition' },
  { z: 48, sym: 'Cd', name: 'Cadmium', mass: '112.41', cat: 'transition' },
  { z: 49, sym: 'In', name: 'Indium', mass: '114.82', cat: 'post' },
  { z: 50, sym: 'Sn', name: 'Tin', mass: '118.71', cat: 'post' },
  { z: 51, sym: 'Sb', name: 'Antimony', mass: '121.76', cat: 'metalloid' },
  { z: 52, sym: 'Te', name: 'Tellurium', mass: '127.60', cat: 'metalloid' },
  { z: 53, sym: 'I', name: 'Iodine', mass: '126.90', cat: 'halogen' },
  { z: 54, sym: 'Xe', name: 'Xenon', mass: '131.29', cat: 'noble' },
  { z: 55, sym: 'Cs', name: 'Caesium', mass: '132.91', cat: 'alkali' },
  { z: 56, sym: 'Ba', name: 'Barium', mass: '137.33', cat: 'alkaline' },
  { z: 57, sym: 'La', name: 'Lanthanum', mass: '138.91', cat: 'lanthanide' },
  { z: 58, sym: 'Ce', name: 'Cerium', mass: '140.12', cat: 'lanthanide' },
  { z: 59, sym: 'Pr', name: 'Praseodymium', mass: '140.91', cat: 'lanthanide' },
  { z: 60, sym: 'Nd', name: 'Neodymium', mass: '144.24', cat: 'lanthanide' },
  { z: 61, sym: 'Pm', name: 'Promethium', mass: '145', cat: 'lanthanide' },
  { z: 62, sym: 'Sm', name: 'Samarium', mass: '150.36', cat: 'lanthanide' },
  { z: 63, sym: 'Eu', name: 'Europium', mass: '151.96', cat: 'lanthanide' },
  { z: 64, sym: 'Gd', name: 'Gadolinium', mass: '157.25', cat: 'lanthanide' },
  { z: 65, sym: 'Tb', name: 'Terbium', mass: '158.93', cat: 'lanthanide' },
  { z: 66, sym: 'Dy', name: 'Dysprosium', mass: '162.50', cat: 'lanthanide' },
  { z: 67, sym: 'Ho', name: 'Holmium', mass: '164.93', cat: 'lanthanide' },
  { z: 68, sym: 'Er', name: 'Erbium', mass: '167.26', cat: 'lanthanide' },
  { z: 69, sym: 'Tm', name: 'Thulium', mass: '168.93', cat: 'lanthanide' },
  { z: 70, sym: 'Yb', name: 'Ytterbium', mass: '173.05', cat: 'lanthanide' },
  { z: 71, sym: 'Lu', name: 'Lutetium', mass: '174.97', cat: 'lanthanide' },
  { z: 72, sym: 'Hf', name: 'Hafnium', mass: '178.49', cat: 'transition' },
  { z: 73, sym: 'Ta', name: 'Tantalum', mass: '180.95', cat: 'transition' },
  { z: 74, sym: 'W', name: 'Tungsten', mass: '183.84', cat: 'transition' },
  { z: 75, sym: 'Re', name: 'Rhenium', mass: '186.21', cat: 'transition' },
  { z: 76, sym: 'Os', name: 'Osmium', mass: '190.23', cat: 'transition' },
  { z: 77, sym: 'Ir', name: 'Iridium', mass: '192.22', cat: 'transition' },
  { z: 78, sym: 'Pt', name: 'Platinum', mass: '195.08', cat: 'transition' },
  { z: 79, sym: 'Au', name: 'Gold', mass: '196.97', cat: 'transition' },
  { z: 80, sym: 'Hg', name: 'Mercury', mass: '200.59', cat: 'transition' },
  { z: 81, sym: 'Tl', name: 'Thallium', mass: '204.38', cat: 'post' },
  { z: 82, sym: 'Pb', name: 'Lead', mass: '207.2', cat: 'post' },
  { z: 83, sym: 'Bi', name: 'Bismuth', mass: '208.98', cat: 'post' },
  { z: 84, sym: 'Po', name: 'Polonium', mass: '209', cat: 'post' },
  { z: 85, sym: 'At', name: 'Astatine', mass: '210', cat: 'halogen' },
  { z: 86, sym: 'Rn', name: 'Radon', mass: '222', cat: 'noble' },
  { z: 87, sym: 'Fr', name: 'Francium', mass: '223', cat: 'alkali' },
  { z: 88, sym: 'Ra', name: 'Radium', mass: '226', cat: 'alkaline' },
  { z: 89, sym: 'Ac', name: 'Actinium', mass: '227', cat: 'actinide' },
  { z: 90, sym: 'Th', name: 'Thorium', mass: '232.04', cat: 'actinide' },
  { z: 91, sym: 'Pa', name: 'Protactinium', mass: '231.04', cat: 'actinide' },
  { z: 92, sym: 'U', name: 'Uranium', mass: '238.03', cat: 'actinide' },
  { z: 93, sym: 'Np', name: 'Neptunium', mass: '237', cat: 'actinide' },
  { z: 94, sym: 'Pu', name: 'Plutonium', mass: '244', cat: 'actinide' },
  { z: 95, sym: 'Am', name: 'Americium', mass: '243', cat: 'actinide' },
  { z: 96, sym: 'Cm', name: 'Curium', mass: '247', cat: 'actinide' },
  { z: 97, sym: 'Bk', name: 'Berkelium', mass: '247', cat: 'actinide' },
  { z: 98, sym: 'Cf', name: 'Californium', mass: '251', cat: 'actinide' },
  { z: 99, sym: 'Es', name: 'Einsteinium', mass: '252', cat: 'actinide' },
  { z: 100, sym: 'Fm', name: 'Fermium', mass: '257', cat: 'actinide' },
  { z: 101, sym: 'Md', name: 'Mendelevium', mass: '258', cat: 'actinide' },
  { z: 102, sym: 'No', name: 'Nobelium', mass: '259', cat: 'actinide' },
  { z: 103, sym: 'Lr', name: 'Lawrencium', mass: '266', cat: 'actinide' },
  { z: 104, sym: 'Rf', name: 'Rutherfordium', mass: '267', cat: 'transition' },
  { z: 105, sym: 'Db', name: 'Dubnium', mass: '268', cat: 'transition' },
  { z: 106, sym: 'Sg', name: 'Seaborgium', mass: '269', cat: 'transition' },
  { z: 107, sym: 'Bh', name: 'Bohrium', mass: '270', cat: 'transition' },
  { z: 108, sym: 'Hs', name: 'Hassium', mass: '269', cat: 'transition' },
  { z: 109, sym: 'Mt', name: 'Meitnerium', mass: '278', cat: 'transition' },
  { z: 110, sym: 'Ds', name: 'Darmstadtium', mass: '281', cat: 'transition' },
  { z: 111, sym: 'Rg', name: 'Roentgenium', mass: '282', cat: 'transition' },
  { z: 112, sym: 'Cn', name: 'Copernicium', mass: '285', cat: 'transition' },
  { z: 113, sym: 'Nh', name: 'Nihonium', mass: '286', cat: 'post' },
  { z: 114, sym: 'Fl', name: 'Flerovium', mass: '289', cat: 'post' },
  { z: 115, sym: 'Mc', name: 'Moscovium', mass: '290', cat: 'post' },
  { z: 116, sym: 'Lv', name: 'Livermorium', mass: '293', cat: 'post' },
  { z: 117, sym: 'Ts', name: 'Tennessine', mass: '294', cat: 'halogen' },
  { z: 118, sym: 'Og', name: 'Oganesson', mass: '294', cat: 'noble' },
];

const FACTS = [
  'The most abundant element in the universe and the fuel of stars.',
  'The second most abundant element; used in balloons and cryogenics.',
  'The lightest metal and a key ingredient in rechargeable batteries.',
  'A light, stiff metal used in aerospace and X-ray windows.',
  'Used in borosilicate glass, detergents and semiconductors.',
  'The basis of all known life; forms diamond and graphite.',
  'Makes up about 78 percent of the air we breathe.',
  'Essential for respiration and about 21 percent of the atmosphere.',
  'The most reactive halogen; added to toothpaste as fluoride.',
  'Glows orange-red in low-pressure discharge tubes.',
  'A soft metal that forms half of ordinary table salt.',
  'Burns with a brilliant white flame; used in light alloys.',
  'The most abundant metal in the crust; light and corrosion resistant.',
  'The backbone of computer chips and solar cells.',
  'Essential to DNA and bones; widely used in fertilisers.',
  'A yellow nonmetal used to make sulfuric acid.',
  'Disinfects drinking water and forms part of table salt.',
  'The most common noble gas in air; used in welding.',
  'Vital for nerve and muscle function; found in bananas.',
  'The main mineral in bones and teeth.',
  'A light alloying metal used in aerospace components.',
  'Strong, light and corrosion resistant; used in implants.',
  'Strengthens steel for tools, springs and engines.',
  'Gives stainless steel its shine and rust resistance.',
  'Essential in steelmaking and in many battery chemistries.',
  'The core of steel and the most used metal by mass.',
  'Used in rechargeable batteries and deep blue pigments.',
  'Resists corrosion; used in coins, magnets and alloys.',
  'An excellent conductor used in wiring and plumbing.',
  'Protects steel from rust and supports the immune system.',
  'Melts in your hand; used in LEDs and semiconductors.',
  'An early transistor material, now used in fibre optics.',
  'A toxic metalloid used in semiconductors and alloys.',
  'An essential trace element used in photocopiers and glass.',
  'A red-brown liquid halogen used in flame retardants.',
  'A noble gas used in high-performance lighting.',
  'A soft, reactive metal used in atomic clocks.',
  'Gives fireworks and flares their bright red colour.',
  'Used in LEDs, lasers and high-temperature superconductors.',
  'Corrosion resistant and used in nuclear reactor cladding.',
  'Used in superconducting magnets and jet engines.',
  'A high-temperature metal and an essential plant nutrient.',
  'The first synthetic element; used in medical imaging.',
  'Hardens platinum and is used in electronics and catalysts.',
  'A rare, reflective metal used in catalytic converters.',
  'Absorbs hydrogen readily; used in catalysts and electronics.',
  'The best electrical conductor; used in jewellery and contacts.',
  'A toxic metal once common in batteries and pigments.',
  'Used in touchscreens, solders and thin-film coatings.',
  'Alloyed with copper to make bronze.',
  'Used in flame retardants, alloys and lead-acid batteries.',
  'A rare metalloid used in solar panels and alloys.',
  'Essential for the thyroid and used as an antiseptic.',
  'Used in powerful lamps and ion propulsion systems.',
  'The most reactive stable metal; used in atomic clocks.',
  'Used in medical imaging and green fireworks.',
  'Used in camera lenses and nickel-metal hydride batteries.',
  'The most abundant rare earth; used in polishing and catalysts.',
  'Gives glass a yellow-green tint and strengthens magnets.',
  'Used to make the strongest permanent magnets.',
  'A radioactive rare earth once used in luminous paint.',
  'Used in heat-resistant magnets and nuclear reactors.',
  'Provides the red phosphor in many screens and lamps.',
  'Used as a contrast agent in MRI scans.',
  'Used in green phosphors and magnetostrictive alloys.',
  'Keeps magnets strong at high temperatures in electric motors.',
  'Has the strongest magnetic moment of any element.',
  'Amplifies light in fibre-optic communication cables.',
  'A rare earth used in portable X-ray sources.',
  'Used in atomic clocks, lasers and stress gauges.',
  'Used in PET scanners and petroleum cracking catalysts.',
  'Absorbs neutrons; used in reactor control rods.',
  'Used in capacitors and surgical implants.',
  'Has the highest melting point of any metal.',
  'Used in jet engine alloys and high-temperature catalysts.',
  'The densest naturally occurring element.',
  'Extremely corrosion resistant; found in meteorites.',
  'A precious catalyst metal used in jewellery and converters.',
  'Highly malleable and unreactive; used in jewellery and electronics.',
  'The only metal that is liquid at room temperature.',
  'Highly toxic; once used as a rat poison.',
  'A dense, soft metal used in batteries and radiation shielding.',
  'Forms striking rainbow crystals and is used in medicine.',
  'A highly radioactive element discovered by Marie Curie.',
  'The rarest naturally occurring element on Earth.',
  'A radioactive gas that can collect in basements.',
  'The most unstable of the first 101 elements.',
  'Glows faintly; once used in luminous paint.',
  'A radioactive metal that glows blue in the dark.',
  'A potential nuclear fuel named after Thor.',
  'A rare and highly radioactive actinide.',
  'Fuel for nuclear reactors and the basis of nuclear weapons.',
  'The first transuranium element, named after Neptune.',
  'Used in nuclear weapons and early pacemakers.',
  'A radioactive metal found in smoke detectors.',
  'Named after the Curies and used in space probe power sources.',
  'Named after Berkeley, California, where it was discovered.',
  'Used as a neutron source and in cancer treatment.',
  'Named after Albert Einstein; used only in research.',
  'Named after Enrico Fermi; produced in nuclear reactors.',
  'Named after Dmitri Mendeleev, creator of the periodic table.',
  'Named after Alfred Nobel, inventor of dynamite.',
  'Named after Ernest Lawrence, inventor of the cyclotron.',
  'Named after Ernest Rutherford, pioneer of nuclear physics.',
  'Named after Dubna, Russia, home of its discovery.',
  'Named after Glenn Seaborg, who helped discover ten elements.',
  'Named after Niels Bohr, a founder of quantum theory.',
  'Named after Hesse, the German state where it was found.',
  'Named after Lise Meitner, co-discoverer of nuclear fission.',
  'Named after Darmstadt, Germany, where it was discovered.',
  'Named after Wilhelm Röntgen, discoverer of X-rays.',
  'Named after Nicolaus Copernicus, the astronomer.',
  'Named after Japan, known as Nihon in Japanese.',
  'Named after the Flerov Laboratory of Nuclear Reactions.',
  'Named after Moscow, the Russian capital.',
  'Named after Livermore, California, home of its discovery.',
  'Named after the US state of Tennessee.',
  'Named after Yuri Oganessian, a pioneer of superheavy elements.',
];

const tableEl = document.getElementById('table');
const legendEl = document.getElementById('legend');
const searchEl = document.getElementById('search');
const detailSymbol = document.getElementById('detailSymbol');
const detailName = document.getElementById('detailName');
const detailMeta = document.getElementById('detailMeta');
const detailCategory = document.getElementById('detailCategory');

const modal = document.getElementById('modal');
const dialog = document.getElementById('dialog');
const modalClose = document.getElementById('modalClose');
const modalSymbol = document.getElementById('modalSymbol');
const modalKicker = document.getElementById('modalKicker');
const modalName = document.getElementById('modalName');
const modalCategory = document.getElementById('modalCategory');
const modalMass = document.getElementById('modalMass');
const modalGroup = document.getElementById('modalGroup');
const modalPeriod = document.getElementById('modalPeriod');
const modalBlock = document.getElementById('modalBlock');
const modalPhase = document.getElementById('modalPhase');
const modalCategoryValue = document.getElementById('modalCategoryValue');
const modalFact = document.getElementById('modalFact');

const CATEGORY_COLORS = {
  alkali: '#f97316',
  alkaline: '#facc15',
  transition: '#38bdf8',
  post: '#a78bfa',
  metalloid: '#34d399',
  nonmetal: '#4ade80',
  halogen: '#22d3ee',
  noble: '#f472b6',
  lanthanide: '#fb7185',
  actinide: '#c084fc',
};

const GASES = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86]);
const LIQUIDS = new Set([35, 80]);

let activeCategory = null;
let selected = 1;
let lastFocused = null;

function position(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [1, 18];
  if (z <= 4) return [2, z - 2];
  if (z <= 10) return [2, z + 8];
  if (z <= 12) return [3, z - 10];
  if (z <= 18) return [3, z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  if (z <= 71) return [9, z - 54];
  if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 86];
  return [7, z - 100];
}

function groupOf(z) {
  if (z >= 57 && z <= 71) return 3;
  if (z >= 89 && z <= 103) return 3;
  return position(z)[1];
}

function periodOf(z) {
  if (z >= 57 && z <= 71) return 6;
  if (z >= 89 && z <= 103) return 7;
  return position(z)[0];
}

function blockOf(element) {
  if (element.cat === 'lanthanide' || element.cat === 'actinide') return 'f';
  if (element.sym === 'He') return 's';

  const group = groupOf(element.z);
  if (group <= 2) return 's';
  if (group >= 13) return 'p';
  return 'd';
}

function phaseOf(z) {
  if (GASES.has(z)) return 'Gas';
  if (LIQUIDS.has(z)) return 'Liquid';
  return 'Solid';
}

function openModal(z) {
  const element = ELEMENTS[z - 1];
  const category = CATEGORIES[element.cat];

  modalSymbol.textContent = element.sym;
  modalSymbol.className = `modal-symbol cat-${element.cat}`;
  modalKicker.textContent = `Atomic number ${element.z}`;
  modalName.textContent = element.name;
  modalCategory.textContent = category;
  modalMass.textContent = `${element.mass} u`;
  modalGroup.textContent = String(groupOf(element.z));
  modalPeriod.textContent = String(periodOf(element.z));
  modalBlock.textContent = blockOf(element);
  modalPhase.textContent = phaseOf(element.z);
  modalCategoryValue.textContent = category;
  modalFact.textContent = FACTS[element.z - 1];

  dialog.style.setProperty('--accent', CATEGORY_COLORS[element.cat]);
  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalClose.focus();
}

function closeModal() {
  if (modal.hidden) return;

  modal.hidden = true;
  document.body.classList.remove('modal-open');

  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

function buildTable() {
  const fragment = document.createDocumentFragment();

  ELEMENTS.forEach((element) => {
    const [row, col] = position(element.z);
    const button = document.createElement('button');

    button.type = 'button';
    button.className = `element cat-${element.cat}`;
    button.style.gridRow = String(row);
    button.style.gridColumn = String(col);
    button.dataset.z = String(element.z);
    button.title = `${element.name} (${element.sym})`;
    button.setAttribute('aria-label', `${element.name}, atomic number ${element.z}`);

    const number = document.createElement('span');
    number.className = 'z';
    number.textContent = element.z;

    const symbol = document.createElement('strong');
    symbol.textContent = element.sym;

    button.append(number, symbol);
    button.addEventListener('click', () => {
      select(element.z);
      openModal(element.z);
    });
    fragment.appendChild(button);
  });

  tableEl.appendChild(fragment);
}

function buildLegend() {
  Object.entries(CATEGORIES).forEach(([key, label]) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip cat-${key}`;
    chip.dataset.cat = key;
    chip.textContent = label;

    chip.addEventListener('click', () => {
      activeCategory = activeCategory === key ? null : key;
      applyFilter();
    });

    legendEl.appendChild(chip);
  });
}

function select(z) {
  selected = z;
  const element = ELEMENTS[z - 1];

  detailSymbol.textContent = element.sym;
  detailName.textContent = element.name;
  detailMeta.textContent = `Atomic number ${element.z} · ${element.mass} u`;
  detailCategory.textContent = CATEGORIES[element.cat];

  applyFilter();
}

function applyFilter() {
  const term = searchEl.value.trim().toLowerCase();

  tableEl.querySelectorAll('.element').forEach((button) => {
    const element = ELEMENTS[Number(button.dataset.z) - 1];
    const matchesSearch = !term
      || element.name.toLowerCase().includes(term)
      || element.sym.toLowerCase().includes(term);
    const matchesCategory = !activeCategory || element.cat === activeCategory;

    button.classList.toggle('dim', !(matchesSearch && matchesCategory));
    button.classList.toggle('selected', element.z === selected);
  });

  legendEl.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.cat === activeCategory);
  });
}

searchEl.addEventListener('input', applyFilter);

modalClose.addEventListener('click', closeModal);
modal.querySelector('[data-close]').addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

buildTable();
buildLegend();
select(1);
