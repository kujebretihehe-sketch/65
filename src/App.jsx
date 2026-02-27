import React, { useState, useEffect } from 'react';
import { Search, Car, Menu, X, Phone, ShoppingCart, ChevronRight, MapPin, Globe, ShieldCheck, Zap, Lightbulb, Wrench, Disc, Layout, Scissors, Thermometer, Wind, Fingerprint, Cpu, Layers, Droplet, MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAR_BRANDS, CAR_MODELS, PART_CATEGORIES, MASTER_PART_TEMPLATES } from './mockData';

const Navbar = () => {
  const WHATSAPP_NUMBER = "37744893234";
  const message = encodeURIComponent("Pershendetje Auto Pjese Express! Kam nevoje per mbeshtetje.");
  return (
    <nav className="glass-morphism nav-desktop" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.5rem',
          display: 'flex', alignItems: 'center'
        }}>
          <Zap size={24} color="white" />
        </div>
        <span style={{ fontSize: '1.4rem', fontWeight: '900', letterSpacing: '-0.025em' }}>
          AUTO PJESË <span style={{ color: 'var(--primary)' }}>EXPRESS</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>Pjesët</a>
        <button className="primary-button" style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.9rem',
          background: 'var(--whatsapp-green)', borderColor: 'var(--whatsapp-green)'
        }} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')}>
          <MessageSquare size={16} />
          <span>Mbështetja</span>
        </button>
      </div>
    </nav>
  );
};

const Hero = ({ onSearch, isLoading }) => {
  const [searchMode, setSearchMode] = useState('dropdown');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [vin, setVin] = useState('');

  const years = Array.from({ length: 30 }, (_, i) => 2026 - i);

  const triggerSearch = async () => {
    if (searchMode === 'vin') {
      if (vin.length === 17) {
        onSearch({ mode: 'vin', vin });
      } else {
        alert("Ju lutem shkruani një numër VIN të plotë (17 karaktere)!");
      }
    } else {
      if (!make || !model) return alert("Zgjidhni Markën dhe Modelin!");
      onSearch({ mode: 'dropdown', make, model, year });
    }
  };

  return (
    <section style={{
      padding: '7rem 1.5rem 2rem', textAlign: 'center',
      background: 'radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.08) 0%, transparent 70%)'
    }}>
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-gradient hero-title" style={{ fontSize: '3.5rem', fontWeight: '900', margin: '0 0 0.5rem', lineHeight: '1.1' }}>
          Gjeni Pjesën Ekzakte
        </h1>
        <p className="hero-subtitle" style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem', marginBottom: '2rem' }}>
          Mbi 230,000 Produkte - Identifikim Prefekt me VIN!
        </p>

        <div className="glass-morphism" style={{ maxWidth: '960px', margin: '0 auto', padding: '1.5rem', borderRadius: '1.25rem', textAlign: 'left' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
            <button onClick={() => setSearchMode('dropdown')} style={{ background: 'none', border: 'none', color: searchMode === 'dropdown' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: '700', cursor: 'pointer', padding: '0.5rem 1rem', borderBottom: searchMode === 'dropdown' ? '2px solid var(--primary)' : 'none', transition: '0.3s' }}>Kërko me Automjet</button>
            <button onClick={() => setSearchMode('vin')} style={{ background: 'none', border: 'none', color: searchMode === 'vin' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: '700', cursor: 'pointer', padding: '0.5rem 1rem', borderBottom: searchMode === 'vin' ? '2px solid var(--primary)' : 'none', transition: '0.3s' }}>Kërko me VIN (Shasi)</button>
          </div>

          <AnimatePresence mode="wait">
            {searchMode === 'dropdown' ? (
              <motion.div key="dropdown" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                <div style={{ flex: 1, minWidth: '180px' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontWeight: 'bold' }}>MARKA</label>
                  <select value={make} onChange={(e) => { setMake(e.target.value); setModel(''); }} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', padding: '0.8rem', borderRadius: '0.5rem', color: 'white' }}>
                    <option value="">Zgjidh Markën</option>
                    {CAR_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div style={{ flex: 1, minWidth: '180px' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontWeight: 'bold' }}>MODELI</label>
                  <select value={model} onChange={(e) => setModel(e.target.value)} disabled={!make} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', padding: '0.8rem', borderRadius: '0.5rem', color: 'white' }}>
                    <option value="">Zgjidh Modelin</option>
                    {make && CAR_MODELS[make]?.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div style={{ flex: 0.5, minWidth: '110px' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontWeight: 'bold' }}>VITI</label>
                  <select value={year} onChange={(e) => setYear(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', padding: '0.8rem', borderRadius: '0.5rem', color: 'white' }}>
                    <option value="">Çdo vit</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <button className="primary-button" style={{ height: '46px', padding: '0 1.5rem', flexShrink: 0 }} onClick={triggerSearch} disabled={isLoading}>
                  {isLoading ? 'Duke kërkuar...' : 'Gjej Pjesët'}
                </button>
              </motion.div>
            ) : (
              <motion.div key="vin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontWeight: 'bold' }}>NUMRI I SHASISË (VIN)</label>
                  <div style={{ position: 'relative' }}>
                    <Fingerprint size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                    <input type="text" placeholder="Shkruani 17 karakteret..." value={vin} maxLength={17} onChange={(e) => setVin(e.target.value.toUpperCase())} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', padding: '0.8rem 0.8rem 0.8rem 3rem', borderRadius: '0.5rem', color: 'white' }} />
                  </div>
                </div>
                <button className="primary-button" style={{ height: '46px', padding: '0 1.5rem', flexShrink: 0 }} onClick={triggerSearch} disabled={isLoading}>
                  {isLoading ? 'Duke dekoduar...' : 'Identifiko'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

const CategoryIcon = ({ id, size = 18 }) => {
  const props = { size };
  switch (id) {
    case 'motorri': return <Zap {...props} />;
    case 'dritat': return <Lightbulb {...props} />;
    case 'karroceria': return <Car {...props} />;
    case 'suspensioni': return <Wrench {...props} />;
    case 'frenat': return <Disc {...props} />;
    case 'interiori': return <Layout {...props} />;
    case 'pjese_vogla': return <Scissors {...props} />;
    case 'ftohja': return <Thermometer {...props} />;
    case 'sensorat': return <Cpu {...props} />;
    case 'guarnicione': return <Layers {...props} />;
    case 'konsumabile': return <Droplet {...props} />;
    case 'modifikimi': return <Zap {...props} />;
    case 'te_tjera': return <MessageSquare {...props} />;
    default: return <Wrench {...props} />;
  }
};

const ProductListItem = ({ part, carInfo }) => {
  const WHATSAPP_NUMBER = "37744893234";
  const message = encodeURIComponent(`Pershendetje Auto Pjese Express! Po kerkoj pjesen: ${part.name} per ${carInfo.make} ${carInfo.model} ${carInfo.year ? `viti ${carInfo.year}` : ''}. ${carInfo.vin ? `VIN: ${carInfo.vin}` : ''}`);
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="glass-morphism" style={{
      padding: '1rem 1.5rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '1.5rem',
      marginBottom: '0.75rem', border: '1px solid var(--border-glass)', transition: '0.3s'
    }}>
      <div style={{ color: 'var(--primary)', background: 'rgba(220, 38, 38, 0.1)', padding: '0.75rem', borderRadius: '0.5rem' }}>
        <CategoryIcon id={part.category} size={24} />
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
          <h3 style={{ fontSize: '1rem', margin: 0, fontWeight: '700', color: 'white' }}>{part.name}</h3>
          <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '0.3rem', color: 'var(--text-muted)' }}>{part.condition}</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{part.description}</p>
      </div>

      <button className="primary-button" style={{
        padding: '0.6rem 1.25rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
        background: 'var(--whatsapp-green)', borderColor: 'var(--whatsapp-green)'
      }} onClick={() => window.open(whatsappLink, '_blank')}>
        <Phone size={16} />
        <span>Kontakto</span>
      </button>
    </motion.div>
  );
};

const BottomNav = ({ activeTab, onTabChange }) => {
  const WHATSAPP_NUMBER = "37744893234";
  const message = encodeURIComponent("Pershendetje Auto Pjese Express! Kam nevoje per mbeshtetje.");

  return (
    <div className="bottom-nav">
      <button
        className={`bottom-nav-item ${activeTab === 'pjeset' ? 'active' : ''}`}
        onClick={() => onTabChange('pjeset')}
      >
        <Car size={24} />
        <span>Pjesët</span>
      </button>
      <button
        className={`bottom-nav-item ${activeTab === 'tuning' ? 'active' : ''}`}
        onClick={() => onTabChange('tuning')}
      >
        <Zap size={24} />
        <span>Modifikimi</span>
      </button>
      <button
        className="bottom-nav-item"
        onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')}
      >
        <MessageSquare size={24} />
        <span>Kontakto</span>
      </button>
    </div>
  );
};

const TuningView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '7rem 1.5rem 4rem' }}>
    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
      <h2 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '900', margin: '0 0 0.5rem' }}>Eksploro Modifikimin</h2>
      <p style={{ color: 'var(--text-muted)' }}>Konfiguro makinën tënde në 3D direkt këtu.</p>
    </div>
    <div className="iframe-container glass-morphism">
      <iframe
        src="https://www.3dtuning.com/en-US/tuner"
        style={{ width: '100%', height: '100%', border: 'none' }}
        title="3DTuning"
      />
    </div>
  </motion.div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('pjeset'); // 'pjeset', 'tuning', 'kontakto'
  const [hasSearched, setHasSearched] = useState(false);
  const [carInfo, setCarInfo] = useState({ make: '', model: '', year: '', vin: '', engine: '', fuel: '' });
  const [activeCategory, setActiveCategory] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customPart, setCustomPart] = useState('');

  const decodeVinYear = (vin) => {
    if (vin.length < 10) return '';
    const code = vin[9];
    const yearMap = {
      '1': 2001, '2': 2002, '3': 2003, '4': 2004, '5': 2005, '6': 2006, '7': 2007, '8': 2008, '9': 2009,
      'A': 2010, 'B': 2011, 'C': 2012, 'D': 2013, 'E': 2014, 'F': 2015, 'G': 2016, 'H': 2017, 'J': 2018, 'K': 2019,
      'L': 2020, 'M': 2021, 'N': 2022, 'P': 2023, 'R': 2024, 'S': 2025, 'T': 2026
    };
    return yearMap[code] || '';
  };

  const decodeGlobalVin = (vin) => {
    const wmi = vin.substring(0, 3);
    const vds = vin.substring(3, 9);
    const year = decodeVinYear(vin);

    const wmiToMake = {
      'WBA': 'BMW', 'WBS': 'BMW', 'WMW': 'MINI',
      'WAU': 'Audi', 'WA1': 'Audi', 'WUA': 'Audi', 'TRU': 'Audi',
      'WDB': 'Mercedes-Benz', 'WDC': 'Mercedes-Benz', 'WDD': 'Mercedes-Benz', 'WDF': 'Mercedes-Benz', 'VSA': 'Mercedes-Benz',
      'WVW': 'Volkswagen', 'WV1': 'Volkswagen', 'WV2': 'Volkswagen', 'WVG': 'Volkswagen', 'VWV': 'Volkswagen',
      'WP0': 'Porsche', 'WP1': 'Porsche',
      'TMB': 'Skoda',
      'LR5': 'Range Rover', 'SAL': 'Land Rover',
      'YV1': 'Volvo', 'YV2': 'Volvo',
      'VF1': 'Renault', 'VF3': 'Peugeot', 'VF7': 'Citroen',
      'ZFA': 'Fiat', 'ZAR': 'Alfa Romeo',
      'W0L': 'Opel', 'W0V': 'Opel', 'W0P': 'Opel',
      'WF0': 'Ford', 'VS6': 'Ford', '1FA': 'Ford',
      'VNK': 'Toyota', 'SB1': 'Toyota', 'JT1': 'Toyota', 'JTD': 'Toyota',
      'KNA': 'Kia', 'KNC': 'Kia', 'KND': 'Kia', 'U6Y': 'Kia',
      'KMH': 'Hyundai', 'KM8': 'Hyundai', 'KMY': 'Hyundai', 'TMA': 'Hyundai',
      'VSS': 'Seat',
      'JM1': 'Mazda', 'JMZ': 'Mazda',
      'SJN': 'Nissan', 'JN1': 'Nissan',
      'SHH': 'Honda', 'JHM': 'Honda'
    };

    const identifiedMake = wmiToMake[wmi];
    if (!identifiedMake) return null;

    let identifiedModel = '';

    // Precise Mercedes-Benz Mapping (WXXX XXX)
    const mercedesModels = {
      '168031': 'A 140', '168032': 'A 160', '168033': 'A 160 CDI', '168035': 'A 190', '168133': 'A 170 CDI',
      '169031': 'A 150', '169032': 'A 170', '169033': 'A 200', '169034': 'A 200 Turbo', '169006': 'A 160 CDI', '169007': 'A 180 CDI', '169008': 'A 200 CDI',
      '176042': 'A 180', '176043': 'A 200', '176044': 'A 250', '176000': 'A 180 CDI', '176001': 'A 200 CDI', '176003': 'A 220 CDI',
      '204041': 'C 180', '204048': 'C 200', '204001': 'C 200 CDI', '204007': 'C 220 CDI', '204008': 'C 250 CDI', '204054': 'C 300',
      '211004': 'E 200 CDI', '211006': 'E 220 CDI', '211008': 'E 280 CDI', '211016': 'E 320 CDI', '211042': 'E 200', '211061': 'E 240',
      '212001': 'E 200 CDI', '212005': 'E 220 CDI', '212003': 'E 250 CDI', '212034': 'E 350 CDI', '212048': 'E 200', '212054': 'E 300'
    };

    // Model detection based on VDS patterns
    if (identifiedMake === 'Mercedes-Benz') {
      const fullVds = vds.substring(0, 6);
      identifiedModel = mercedesModels[fullVds];

      if (!identifiedModel) {
        // Fallback to Class-only if specific model not in dictionary
        if (vds.startsWith('168') || vds.startsWith('169') || vds.startsWith('176') || vds.startsWith('177')) identifiedModel = 'A-Class';
        else if (vds.startsWith('202') || vds.startsWith('203') || vds.startsWith('204') || vds.startsWith('205')) identifiedModel = 'C-Class';
        else if (vds.startsWith('210') || vds.startsWith('211') || vds.startsWith('212') || vds.startsWith('213')) identifiedModel = 'E-Class';
        else if (vds.startsWith('220') || vds.startsWith('221') || vds.startsWith('222')) identifiedModel = 'S-Class';
        else if (vds.startsWith('163') || vds.startsWith('164') || vds.startsWith('166')) identifiedModel = 'GLE / ML';
        else if (vds.startsWith('245') || vds.startsWith('246') || vds.startsWith('247')) identifiedModel = 'B-Class';
        else if (vds.startsWith('117') || vds.startsWith('118')) identifiedModel = 'CLA';
        else if (vds.startsWith('156')) identifiedModel = 'GLA';
      }
    } else if (identifiedMake === 'BMW') {
      const bcode = vds.substring(0, 4);
      // BMW Series + Chassis detection
      if (bcode.startsWith('1')) identifiedModel = '1 Series';
      else if (bcode.startsWith('3')) identifiedModel = '3 Series';
      else if (bcode.startsWith('5')) identifiedModel = '5 Series';
      else if (bcode.startsWith('7')) identifiedModel = '7 Series';
      else if (vds.includes('X1')) identifiedModel = 'X1';
      else if (vds.includes('X3')) identifiedModel = 'X3';
      else if (vds.includes('X5')) identifiedModel = 'X5';
      else if (vds.startsWith('X')) identifiedModel = 'X Series';

      // Attempt exact chassis identification if possible
      if (vds.includes('E46')) identifiedModel += ' (E46)';
      else if (vds.includes('E90')) identifiedModel += ' (E90)';
      else if (vds.includes('F10')) identifiedModel += ' (F10)';
      else if (vds.includes('F30')) identifiedModel += ' (F30)';
    } else if (identifiedMake === 'Audi') {
      // Audi A-series and Q-series codes (Pos 7-8 of VIN usually)
      const audiCode = vin.substring(7, 9);
      const audiMap = {
        '8L': 'A3', '8P': 'A3', '8V': 'A3',
        '8D': 'A4', '8E': 'A4', '8K': 'A4', '8W': 'A4',
        '4B': 'A6', '4F': 'A6', '4G': 'A6', '4K': 'A6',
        '8U': 'Q3', 'F3': 'Q3', '8R': 'Q5', 'FY': 'Q5', '4L': 'Q7', '4M': 'Q7'
      };
      identifiedModel = audiMap[audiCode] || 'Audi';
    } else if (identifiedMake === 'Volkswagen') {
      if (vds.includes('1K') || vds.includes('5G') || vds.includes('CD')) identifiedModel = 'Golf';
      else if (vds.includes('3C') || vds.includes('3G')) identifiedModel = 'Passat';
      else if (vds.includes('6R') || vds.includes('AW')) identifiedModel = 'Polo';
      else if (vds.includes('5N')) identifiedModel = 'Tiguan';
    } else if (identifiedMake === 'Skoda') {
      if (vds.includes('1Z') || vds.includes('5E') || vds.includes('NX')) identifiedModel = 'Octavia';
      else if (vds.includes('3V')) identifiedModel = 'Superb';
      else if (vds.includes('5J')) identifiedModel = 'Fabia';
    } else if (identifiedMake === 'Peugeot') {
      if (vds.includes('208')) identifiedModel = '208';
      else if (vds.includes('308')) identifiedModel = '308';
      else if (vds.includes('2008')) identifiedModel = '2008';
      else if (vds.includes('3008')) identifiedModel = '3008';
    } else if (identifiedMake === 'Renault') {
      if (vds.includes('CL')) identifiedModel = 'Clio';
      else if (vds.includes('ME')) identifiedModel = 'Megane';
      else if (vds.includes('CA')) identifiedModel = 'Captur';
    } else if (identifiedMake === 'Ford') {
      if (vds.includes('FOC')) identifiedModel = 'Focus';
      else if (vds.includes('FIE')) identifiedModel = 'Fiesta';
      else if (vds.includes('KUG')) identifiedModel = 'Kuga';
    } else if (identifiedMake === 'Kia') {
      if (vds.includes('S')) identifiedModel = 'Sportage';
      else if (vds.includes('C')) identifiedModel = 'Ceed';
      else if (vds.includes('B')) identifiedModel = 'Rio';
      else identifiedModel = 'Kia';
    } else if (identifiedMake === 'Opel') {
      if (vds.startsWith('A')) identifiedModel = 'Astra';
      else if (vds.startsWith('S')) identifiedModel = 'Corsa';
      else if (vds.startsWith('G')) identifiedModel = 'Insignia';
      else identifiedModel = 'Opel';
    }

    return { make: identifiedMake, model: identifiedModel, year, vin };
  };

  const handleSearch = async (searchData) => {
    setIsLoading(true);
    let identifiedCar = {};

    try {
      if (searchData.mode === 'vin') {
        const euroInfo = decodeGlobalVin(searchData.vin);

        const options = {
          method: 'GET',
          headers: {
            'x-rapidapi-key': '1991676ca8msh203ac5fc0f8a2d6p1e06e6jsna6b45554e6aa',
            'x-rapidapi-host': 'vin-decoder19.p.rapidapi.com'
          }
        };

        const res = await fetch(`https://vin-decoder19.p.rapidapi.com/decode?vin=${searchData.vin}`, options);
        const data = await res.json();

        console.log("VIN Data received:", data);

        // Aggressive property extractor for OEM-level details
        const getV = (obj, keys) => {
          if (!obj) return '';
          for (let key of keys) {
            if (obj[key] && typeof obj[key] === 'string' && obj[key].length > 1) return obj[key];
            if (obj[key] && typeof obj[key] === 'number') return obj[key].toString();
          }
          // Recursively search in nested objects (common in RapidAPI)
          for (let key in obj) {
            if (obj[key] && typeof obj[key] === 'object') {
              const found = getV(obj[key], keys);
              if (found) return found;
            }
          }
          return '';
        };

        const make = getV(data, ['make', 'Make', 'brand', 'Brand', 'manufacturer']);
        // Look for very specific model/trim names first
        const model = getV(data, ['model', 'Model', 'model_name', 'commercial_name', 'sales_designation', 'description']);
        const trim = getV(data, ['trim', 'Trim', 'trim_level', 'series', 'Series', 'edition']);
        const engine = getV(data, ['engine', 'Engine', 'displacement', 'displacement_l', 'displacement_cc', 'engine_size']);
        const year = getV(data, ['year', 'Year', 'model_year', 'prod_year', 'production_year']);
        const fuel = getV(data, ['fuel_type', 'FuelType', 'fuel']);

        // Build a robust, exact model name
        let finalModel = model;

        // Reject generic model names that just repeat the Make
        if (finalModel && make && finalModel.toLowerCase() === make.toLowerCase()) finalModel = '';

        // Priority: If manual decoder found a very specific model (like "A 140") and API only gave "Mercedes-Benz" or generic, use manual.
        if (euroInfo?.model && (!finalModel || finalModel.length < euroInfo.model.length)) {
          finalModel = euroInfo.model;
        }

        // Add more precision if available
        if (trim && !finalModel.includes(trim)) finalModel = finalModel ? `${finalModel} ${trim}` : trim;
        if (engine && !finalModel.includes(engine)) finalModel = finalModel ? `${finalModel} ${engine}` : engine;
        if (fuel && !finalModel.includes(fuel)) finalModel = finalModel ? `${finalModel} ${fuel}` : fuel;

        if (make || euroInfo) {
          identifiedCar = {
            make: make || euroInfo?.make || '',
            model: finalModel || euroInfo?.model || '',
            year: year || euroInfo?.year || '',
            vin: searchData.vin
          };
        } else {
          alert("Numri VIN nuk dha rezultate profesionale. Provoni përsëri ose zgjidhni me dore.");
          setIsLoading(false);
          return;
        }
      } else {
        identifiedCar = { make: searchData.make, model: searchData.model, year: searchData.year, vin: '' };
      }

      setCarInfo(identifiedCar);
      setHasSearched(true);
      setActiveCategory('');

      const generated = MASTER_PART_TEMPLATES.map((tpl, index) => ({
        ...tpl,
        id: `${identifiedCar.make}-${identifiedCar.model}-${index}`,
      }));
      setResults(generated);
    } catch (error) {
      console.error("Error fetching VIN:", error);
      alert("Gabim gjatë lidhjes me sistemin. Provoni përsëri.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomRequest = () => {
    if (!customPart) return alert("Ju lutem shkruani emrin e pjesës!");
    const WHATSAPP_NUMBER = "37744893234";
    const message = encodeURIComponent(`Pershendetje Auto Pjese Express! Po kerkoj kete pjese: ${customPart}. Per automjetin: ${carInfo.make} ${carInfo.model} ${carInfo.year ? `viti ${carInfo.year}` : ''}. ${carInfo.vin ? `VIN: ${carInfo.vin}` : ''}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const filteredResults = activeCategory ? results.filter(r => r.category === activeCategory) : results;

  return (
    <div style={{ color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main className="main-container" style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {activeTab === 'pjeset' ? (
          <>
            <Hero onSearch={handleSearch} isLoading={isLoading} />

            <AnimatePresence>
              {hasSearched && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <section style={{ padding: '0 1rem 2.5rem' }}>
                    <div className="glass-morphism" style={{
                      display: 'flex', flexDirection: 'column', gap: '1rem',
                      marginBottom: '2rem', padding: '1.25rem', borderRadius: '1.25rem',
                      background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(0,0,0,0.4) 100%)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                          <Car size={24} color="white" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <span style={{ color: 'var(--primary)', fontSize: '0.65rem', fontWeight: '900', letterSpacing: '0.1em' }}>DETAJET</span>
                          <h3 style={{ margin: '0', color: 'white', fontSize: '1.25rem', fontWeight: '900' }}>
                            {carInfo.make} {carInfo.model}
                          </h3>
                        </div>
                        <button className="secondary-button" style={{ fontSize: '0.7rem', padding: '0.5rem 0.75rem' }} onClick={() => setHasSearched(false)}>X</button>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--border-glass)', paddingTop: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          <Fingerprint size={12} color="var(--primary)" />
                          <span>VIN: <strong style={{ color: 'white' }}>{carInfo.vin || 'Manuale'}</strong></span>
                        </div>
                        {carInfo.year && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            <Zap size={12} color="var(--primary)" />
                            <span>Viti: <strong style={{ color: 'white' }}>{carInfo.year}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }}>
                      <button onClick={() => setActiveCategory('')} className="glass-morphism" style={{ padding: '0.6rem 1rem', borderRadius: '0.75rem', border: activeCategory === '' ? '1px solid var(--primary)' : '1px solid var(--border-glass)', cursor: 'pointer', background: activeCategory === '' ? 'var(--primary)' : 'rgba(255,255,255,0.03)', fontSize: '0.75rem', fontWeight: 'bold', color: activeCategory === '' ? 'white' : 'var(--text-muted)' }}>TË GJITHA</button>
                      {PART_CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className="glass-morphism"
                          style={{
                            padding: '0.6rem 1rem',
                            borderRadius: '0.75rem',
                            border: activeCategory === cat.id ? '1px solid var(--primary)' : (cat.id === 'te_tjera' ? '1px solid var(--whatsapp-green)' : '1px solid var(--border-glass)'),
                            display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', cursor: 'pointer',
                            background: activeCategory === cat.id ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                            fontSize: '0.75rem', fontWeight: 'bold',
                            color: activeCategory === cat.id ? 'white' : (cat.id === 'te_tjera' ? 'var(--whatsapp-green)' : 'var(--text-muted)')
                          }}
                        >
                          <CategoryIcon id={cat.id} size={14} />
                          <span>{cat.name.toUpperCase()}</span>
                        </button>
                      ))}
                      <button
                        onClick={() => setActiveTab('tuning')}
                        className="glass-morphism"
                        style={{
                          padding: '0.6rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--primary)',
                          display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', cursor: 'pointer',
                          background: 'rgba(220, 38, 38, 0.1)', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)'
                        }}
                      >
                        <Zap size={14} />
                        <span>MODIFIKO 3D</span>
                      </button>
                    </div>
                  </section>

                  <section style={{ padding: '0 1rem 5rem' }}>
                    {activeCategory === 'te_tjera' ? (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-morphism" style={{ padding: '2rem 1.5rem', borderRadius: '1.25rem', textAlign: 'center' }}>
                        <MessageSquare size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '900', marginBottom: '0.5rem' }}>Nuk po e gjeni pjesën?</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Përshkruani pjesën dhe ne do ta gjejmë për ju.</p>
                        <div style={{ position: 'relative' }}>
                          <input
                            type="text" placeholder="Psh: Sensor temperature..." value={customPart}
                            onChange={(e) => setCustomPart(e.target.value)}
                            style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', borderRadius: '0.75rem', color: 'white' }}
                          />
                          <button onClick={handleCustomRequest} style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', background: 'var(--whatsapp-green)', border: 'none', padding: '0.5rem', borderRadius: '0.5rem' }}>
                            <Send size={18} color="white" />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {filteredResults.length > 0 ? (
                          filteredResults.map(part => <ProductListItem key={part.id} part={part} carInfo={carInfo} />)
                        ) : (
                          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Nuk u gjetën pjesë.</div>
                        )}
                      </div>
                    )}
                  </section>
                </motion.div>
              )}
            </AnimatePresence>

            {!hasSearched && (
              <section style={{ padding: '1rem 1.5rem 5rem', textAlign: 'center' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                  <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
                    <ShieldCheck size={28} color="var(--primary)" />
                    <div>
                      <h4 style={{ margin: '0', fontWeight: '800', fontSize: '0.9rem' }}>Cilësi e Lartë</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>Pjesë të certifikuara.</p>
                    </div>
                  </div>
                  <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
                    <Fingerprint size={28} color="var(--primary)" />
                    <div>
                      <h4 style={{ margin: '0', fontWeight: '800', fontSize: '0.9rem' }}>Gjetje e Sigurtë</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>Identifikim me VIN.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </>
        ) : (
          <TuningView />
        )}
      </main>

      <footer className="nav-desktop" style={{ padding: '4rem 2rem', background: 'rgba(0,0,0,0.8)', borderTop: '1px solid var(--border-glass)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Zap size={24} color="var(--primary)" />
              <span style={{ fontSize: '1.3rem', fontWeight: '900' }}>AUTO PJESË <span style={{ color: 'var(--primary)' }}>EXPRESS</span></span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lider në treg për pjesë këmbimi origjinale të reja dhe të përdorura në Kosovë.</p>
          </div>
          <div>
            <h5 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', fontWeight: '900' }}>KATALOGU</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span>Motorri & Transmisioni</span>
              <span>Dritat & Elektronika</span>
              <span>Shasia & Suspensioni</span>
              <span>Vida & Pajisje</span>
            </div>
          </div>
          <div>
            <h5 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', fontWeight: '900' }}>MBËSHTETJA</h5>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Na kontaktoni direkt në WhatsApp për çdo kërkesë ose asistencë teknike.</p>
            <button className="primary-button" style={{
              background: 'var(--whatsapp-green)', borderColor: 'var(--whatsapp-green)',
              padding: '0.6rem 1.25rem', fontSize: '0.8rem', marginTop: '1rem'
            }} onClick={() => {
              const WHATSAPP_NUMBER = "37744893234";
              const message = encodeURIComponent("Pershendetje Auto Pjese Express! Kam nevoje per mbeshtetje.");
              window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
            }}>
              <MessageSquare size={16} />
              <span>Dërgo Mesazh</span>
            </button>
          </div>
        </div>
        <div style={{ maxWidth: '1200px', margin: '3rem auto 0', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          &copy; 2026 Auto Pjese Express. Të gjitha të drejtat e rezervuara.
        </div>
      </footer>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
