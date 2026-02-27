export const CAR_BRANDS = [
  'BMW', 'Audi', 'Mercedes-Benz', 'Volkswagen', 'Porsche', 'Ford', 'Toyota', 'Honda', 'Nissan', 'Opel', 'Range Rover', 'Volvo', 'Hyundai', 'Kia', 'Skoda'
];

export const CAR_MODELS = {
  'BMW': ['1 Series', '3 Series', '4 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X6', 'M3', 'M4', 'M5'],
  'Audi': ['A1', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'RS6', 'TT'],
  'Mercedes-Benz': ['A-Class', 'B-Class', 'C-Class', 'E-Class', 'S-Class', 'CLA', 'CLS', 'GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'G-Class'],
  'Volkswagen': ['Polo', 'Golf 4', 'Golf 5', 'Golf 6', 'Golf 7', 'Golf 8', 'Passat B6', 'Passat B7', 'Passat B8', 'Tiguan', 'Touareg', 'Arteon'],
  'Skoda': ['Fabia', 'Octavia', 'Superb', 'Karoq', 'Kodiaq', 'Scala'],
};

export const PART_CATEGORIES = [
  { id: 'te_tjera', name: 'Një pjesë tjetër', icon: 'MessageSquare' },
  { id: 'motorri', name: 'Motorri & Transmisioni', icon: 'Zap' },
  { id: 'dritat', name: 'Dritat & Elektronika', icon: 'Lightbulb' },
  { id: 'karroceria', name: 'Karroceria & Jashtë', icon: 'Car' },
  { id: 'suspensioni', name: 'Shasia & Suspensioni', icon: 'Wrench' },
  { id: 'frenat', name: 'Sistemi i Frenimit', icon: 'Disc' },
  { id: 'interiori', name: 'Interiori & Komforti', icon: 'Layout' },
  { id: 'ftohja', name: 'Sistemi i Ftohjes', icon: 'Thermometer' },
  { id: 'konsumabile', name: 'Filtra & Vajra', icon: 'Droplet' },
  { id: 'sensorat', name: 'Sensorë & Rele', icon: 'Cpu' },
  { id: 'guarnicione', name: 'Guarnicione & Gominat', icon: 'Layers' },
  { id: 'pjese_vogla', name: 'Vida, Bulona & Pajisje', icon: 'Scissors' },
];

const generateTemplates = () => {
  const parts = [];

  // Motorri
  const motorri = [
    'Motorr Komplet', 'Koka e Motorrit', 'Blloku i Motorrit', 'Karteri i Vajit', 'Turbombushësi (Turbo)',
    'Pompa e Naftës (Injection)', 'Pistona (Set)', 'Boshti i Kamave', 'Vllat e Motorrit', 'Kolektori i Thithjes',
    'Kolektori i Shkarkimit', 'EGR Ventil', 'Injektorët (Set)', 'Bobinat e Ndezjes', 'Kandele', 'Kambiot (Manual/Automatik)',
    'Seti i Kuplungut (Fricionit)', 'Zamajaca (Dual Mass)', 'Boshti Kardani', 'Diferenciali'
  ];
  motorri.forEach(p => parts.push({ name: p, category: 'motorri', condition: 'Ri / Përdorur', description: `${p} origjinale me garancion.` }));

  // Dritat
  const dritat = [
    'Fari i Përparmë i Majtë (LED)', 'Fari i Përparmë i Djathtë (LED)', 'Stopat e Pasmë (Set)', 'Dritat e Mjegullës',
    'Kllinjtat e Drejtimit (Zhiganët)', 'Alternatori', 'Starteri (Anllaser)', 'Bateria (Akumulatori)',
    'Moduli i Dritave', 'Sensorët e Parkimit', 'Kamera e Prapme', 'Ekrani Multimedia'
  ];
  dritat.forEach(p => parts.push({ name: p, category: 'dritat', condition: 'Ri / Përdorur', description: `${p} elektrike dhe optike.` }));

  // Karroceria
  const karroceria = [
    'Pritësi i Përparmë (Bumper)', 'Pritësi i Prapmë', 'Maska e Përparme (Grill)', 'Kapaku i Motorrit (Hauba)',
    'Krahu i Majtë i Përparmë', 'Krahu i Djathtë i Përparmë', 'Dera e Majtë', 'Dera e Djathtë', 'Xhami i Përparmë',
    'Pasqyra e Majtë', 'Pasqyra e Djathtë', 'Mekanizmi i Xhamit', 'Parafango', 'Tavani (Siberi)'
  ];
  karroceria.forEach(p => parts.push({ name: p, category: 'karroceria', condition: 'Ri / Përdorur', description: `${p} sipas kodit të ngjyrës.` }));

  // Suspensioni
  const susp = [
    'Amortizatori i Përparmë', 'Amortizatori i Prapmë', 'Susta (Sustem)', 'Krahu i Suspensionit (Suporti)',
    'Gominat e Stabilizatorit', 'Boshti i Rrotës (Hub)', 'Kushineta e Rrotës', 'Lëkundësi (Arm)', 'Rrotulluesi i Timonit'
  ];
  susp.forEach(p => parts.push({ name: p, category: 'suspensioni', condition: 'Ri', description: `${p} për stabilitet maksimal.` }));

  // Frenat
  const frenat = [
    'Disku i Frenave i Përparmë', 'Disku i Frenave i Prapmë', 'Gurët e Frenave (Set)', 'Kalliperi i Frenave',
    'Cilindri i Frenave', 'Gypat e Frenave', 'Sistemi ABS (Moduli)', 'Sensori i ABS'
  ];
  frenat.forEach(p => parts.push({ name: p, category: 'frenat', condition: 'Ri', description: `${p} për siguri absolute.` }));

  // Interiori
  const inter = [
    'Ulëse (Set)', 'Tapiceria e Dyerve', 'Timoni (Lëkurë)', 'Airbag i Timonit', 'Airbag i Bordit',
    'Shtresat e Dyshemesë', 'Centrallka e Klimës', 'Kompjuteri i Bordit'
  ];
  inter.forEach(p => parts.push({ name: p, category: 'interiori', condition: 'Përdorur', description: `${p} në gjendje perfekte.` }));

  // Vida & Pajisje
  const vidat = [
    'Set Vidash për Motorr', 'Bulona Rrotash (Set)', 'Mbajtese Plastike', 'Kritat e Karrierës',
    'Vida Torx', 'Bulona për Kambio', 'Pritëse Metalike', 'Gomina Izoluese'
  ];
  vidat.forEach(p => parts.push({ name: p, category: 'pjese_vogla', condition: 'Re', description: `${p} sipas specifikave origjinale.` }));

  return parts;
};

export const MASTER_PART_TEMPLATES = generateTemplates();
