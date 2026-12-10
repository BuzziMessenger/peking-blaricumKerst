export interface MenuItem {
  num: string;
  name: string;
  price: string;
  colSpan2?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'voor-en-bijgerechten',
    title: 'Voor- en Bijgerechten',
    items: [
      { num: '1', name: 'Kroepoek', price: '€ 3,50' },
      { num: '2', name: 'Casava kroepoek (gekruid)', price: '€ 4,20' },
      { num: '3', name: 'Grote loempia (ham)', price: '€ 5,20' },
      { num: '4', name: "Chun Kun (Chinese loempia's 2 stuks)", price: '€ 4,20' },
      { num: '5', name: "Kleine Loempia's (8 stuks)", price: '€ 6,90' },
      { num: '7', name: 'Sate Ajam (kip, 4 stokjes)', price: '€ 7,80' },
      { num: '8', name: 'Sate Oedang (chin. garnalen, 4 stokjes)', price: '€ 12,00' },
      { num: '9', name: "Chinese Hors d'Oeuvre", price: '€ 8,00' },
      { num: '10', name: 'Kai Kauw (gefrituurde kippasteitjes 4 stuks)', price: '€ 6,20' },
      { num: '11', name: 'Atjar', price: '€ 4,00' },
      { num: '12', name: 'Tja Tai Ha (4 stuks gefrituurde garnalen)', price: '€ 12,00' },
      { num: '13', name: 'Pisang Goreng (gefrituurde banaan 4 stuks)', price: '€ 4,20' },
      { num: '14', name: 'Pinda saus', price: '€ 3,30' },
      { num: '15', name: 'Witte rijst', price: '€ 3,70' },
      { num: '16', name: 'Patat', price: '€ 3,70' },
      { num: '17', name: 'Kroket', price: '€ 3,20' },
      { num: '18', name: 'Frikandel', price: '€ 3,20' },
    ],
  },
  {
    id: 'soepen',
    title: 'Soepen',
    items: [
      { num: '19', name: 'Kippensoep', price: '€ 4,50' },
      { num: '20', name: 'Tomatensoep', price: '€ 4,50' },
      { num: '21', name: 'Haaievinnensoep', price: '€ 4,50' },
      { num: '23', name: 'Wan Tan soep', price: '€ 6,50' },
      { num: '24', name: 'Peking soep', price: '€ 6,00' },
    ],
  },
  {
    id: 'nasi-gerechten',
    title: 'Nasi Gerechten',
    items: [
      { num: '25', name: 'Nasi Goreng (ei, vlees en ham)', price: '€ 7,50' },
      { num: '26', name: 'Kleine Nasi Goreng', price: '€ 4,20' },
      { num: '27', name: 'Nasi Goreng speciaal', price: '€ 11,00' },
      { num: '28', name: 'Nasi Goreng Peking', price: '€ 17,50' },
      { num: '29', name: 'Nasi Goreng Young Chow', price: '€ 16,50' },
      { num: '30', name: 'Nasi Goreng Tjap Wui', price: '€ 16,00' },
    ],
  },
  {
    id: 'bami-gerechten',
    title: 'Bami Gerechten',
    items: [
      { num: '31', name: 'Bami Goreng (ei, vlees, ham)', price: '€ 7,50' },
      { num: '32', name: 'Kleine Bami Goreng', price: '€ 4,20' },
      { num: '33', name: 'Bami Goreng speciaal', price: '€ 11,00' },
      { num: '34', name: 'Bami Goreng Peking', price: '€ 17,50' },
      { num: '35', name: 'Bami Goreng Tjap Wui', price: '€ 16,00' },
    ],
  },
  {
    id: 'groente-gerechten',
    title: 'Groente Gerechten (met witte rijst)',
    items: [
      { num: '37', name: 'Tjap Tjoy met kipfilet', price: '€ 13,50' },
      { num: '38', name: 'Tjap Tjoy met ossenhaasfilet', price: '€ 16,50' },
      { num: '39', name: 'Tjap Tjoy met chin. grote garnalen', price: '€ 20,50' },
      { num: '40', name: 'Tjap Tjoy Peking', price: '€ 16,50' },
      { num: '41', name: 'Tjap Tjoy zonder vlees', price: '€ 11,50' },
    ],
  },
  {
    id: 'eier-gerechten',
    title: 'Eier Gerechten (met witte rijst)',
    items: [
      { num: '42', name: 'Foe Yong Hai met Tja sieuw', price: '€ 13,50' },
      { num: '43', name: 'Foe Yong Hai met ossenhaasfilet', price: '€ 16,50' },
      { num: '44', name: 'Foe Yong Hai met kip', price: '€ 13,50' },
      { num: '45', name: 'Foe Yong Hai met chin. garnalen', price: '€ 20,50' },
      { num: '46', name: 'Foe Yong Hai Peking', price: '€ 16,50' },
      { num: '47', name: 'Foe Yong Hai zonder vlees', price: '€ 11,50' },
    ],
  },
  {
    id: 'mihoen-gerechten',
    title: 'Mihoen Gerechten',
    items: [
      { num: '48', name: 'Mihoen zonder vlees', price: '€ 12,00' },
      { num: '49', name: 'Mihoen Goreng met kipfilet', price: '€ 13,80' },
      { num: '50', name: 'Mihoen Goreng met chin. garnalen', price: '€ 19,50' },
      { num: '51', name: 'Mihoen Goreng speciaal', price: '€ 17,50' },
      { num: '52', name: 'Mihoen Goreng Peking', price: '€ 19,00' },
      { num: '53', name: 'Mihoen Goreng Singapore', price: '€ 16,80' },
      { num: '54', name: 'Mihoen Goreng klein', price: '€ 8,00' },
    ],
  },
  {
    id: 'vlees-gerechten',
    title: 'Vlees Gerechten (met witte rijst)',
    items: [
      { num: '55', name: 'Babi Pangang', price: '€ 15,50' },
      { num: '56', name: 'Szechuan Babi Pangang', price: '€ 17,50' },
      { num: '57', name: 'Babi Ketjap', price: '€ 15,50' },
      { num: '58', name: 'Koe Loe Yuk', price: '€ 14,50' },
    ],
  },
  {
    id: 'kip-gerechten',
    title: 'Kip Gerechten (met witte rijst)',
    items: [
      { num: '61', name: 'Gefileerde kip met cashewnoten', price: '€ 14,50' },
      { num: '62', name: 'Gefileerde kip met champignons', price: '€ 14,50' },
      { num: '63', name: 'Gefileerde kip met kerrysaus', price: '€ 14,50' },
      { num: '64', name: 'Gefileerde kip met babi pangang saus', price: '€ 14,50' },
      { num: '65', name: 'Gefileerde kip met ketjap saus', price: '€ 14,50' },
      { num: '66', name: 'Gefileerde kip met ananas', price: '€ 14,50' },
      { num: '67', name: 'Koe Loe Kai', price: '€ 14,50' },
    ],
  },
  {
    id: 'ossenhaasfilet',
    title: 'Ossenhaasfilet (met witte rijst)',
    items: [
      { num: '68', name: 'Ossenhaasfilet met champignons', price: '€ 17,90' },
      { num: '69', name: 'Ossenhaasfilet met kerrysaus', price: '€ 17,90' },
      { num: '70', name: 'Ossenhaasfilet met babi pangang saus', price: '€ 17,90' },
      { num: '71', name: 'Ossenhaasfilet met ketjap saus', price: '€ 17,90' },
    ],
  },
  {
    id: 'garnalen-gerechten',
    title: 'Garnalen Gerechten (met witte rijst)',
    items: [
      { num: '72', name: 'Garnalen met champignons', price: '€ 22,90' },
      { num: '73', name: 'Garnalen met kerrysaus', price: '€ 22,90' },
      { num: '74', name: 'Garnalen met babi pangang saus', price: '€ 22,90' },
      { num: '75', name: 'Garnalen met paprika', price: '€ 22,90' },
      { num: '76', name: 'Koe Loe Ha', price: '€ 22,90' },
    ],
  },
  {
    id: 'indische-gerechten',
    title: 'Indische Gerechten',
    items: [
      { num: '77', name: 'Nasi Rames Gewoon', price: '€ 13,00' },
      { num: '78', name: 'Nasi Rames speciaal', price: '€ 15,00' },
      { num: '79', name: 'Bami Rames gewoon', price: '€ 13,00' },
      { num: '80', name: 'Bami Rames speciaal', price: '€ 15,00' },
      { num: '81', name: 'Gado Gado met rijst (koud)', price: '€ 11,50' },
      { num: '82', name: 'Daging Smoor', price: '€ 16,00' },
      { num: '83', name: 'Daging Roedjak', price: '€ 16,00' },
      { num: '85', name: 'Ajam Pangang Bali', price: '€ 14,50' },
      { num: '86', name: 'Ajam Pangang Ketjap', price: '€ 14,50' },
      { num: '87', name: 'Ajam Pangang in babi pangang saus', price: '€ 14,50' },
    ],
  },
  {
    id: 'cantonese-garnalen',
    title: 'Cantonese Garnalen (met witte rijst)',
    items: [
      { num: '88', name: 'Tong Koe Ha', price: '€ 23,20' },
      { num: '89', name: 'Sin Jir Ha', price: '€ 23,20' },
      { num: '90', name: 'Tau Si Ha', price: '€ 23,20' },
    ],
  },
  {
    id: 'peking-eend',
    title: 'Peking Eend (met witte rijst)',
    items: [
      { num: '94', name: 'Peking Eend', price: '€ 20,00' },
      { num: '95', name: 'Tong Koe Eend', price: '€ 20,00' },
      { num: '96', name: 'Po Law Eend', price: '€ 19,50' },
      { num: '97', name: 'Them Shuen Eend', price: '€ 19,50' },
    ],
  },
  {
    id: 'cantonese-vlees',
    title: 'Cantonese Vlees (met witte rijst)',
    items: [
      { num: '98', name: 'Tja Sieuw', price: '€ 17,00' },
      { num: '99', name: 'Tong Koe Ngauw', price: '€ 18,90' },
      { num: '100', name: 'Tau Si Kai', price: '€ 17,30' },
      { num: '101', name: 'Tau Si Ngauw', price: '€ 18,90' },
      { num: '102', name: 'King Thong Ngauw', price: '€ 20,00' },
      { num: '103', name: 'Sin Jir Ngauw', price: '€ 18,90' },
    ],
  },
  {
    id: 'chinese-bami',
    title: 'Chinese Bami Gerechten',
    items: [
      { num: '104', name: 'Chinese bami zonder vlees', price: '€ 12,00' },
      { num: '105', name: 'Chinese bami met kipfilet', price: '€ 13,80' },
      { num: '106', name: 'Chinese bami met ossenhaasfilet', price: '€ 16,80' },
      { num: '107', name: 'Chinese bami met garnalen', price: '€ 19,50' },
      { num: '108', name: 'Chinese bami speciaal', price: '€ 17,50' },
      { num: '109', name: 'Chinese bami klein', price: '€ 8,00' },
    ],
  },
  {
    id: 'szechuan-gerechten',
    title: 'Szechuan Gerechten (met witte rijst)',
    items: [
      { num: '110', name: 'Szechuan Tja Sieuw', price: '€ 19,00' },
      { num: '112', name: 'Koen Po Kai', price: '€ 17,90' },
      { num: '113', name: 'Koen Po Ngauw', price: '€ 18,90' },
      { num: '114', name: 'Koen Po Ha', price: '€ 23,50' },
      { num: '116', name: 'Szechuan Laik Kai', price: '€ 17,90' },
      { num: '117', name: 'Szechuan Laik Ngauw', price: '€ 18,90' },
      { num: '118', name: 'Szechuan Laik Ha', price: '€ 23,50' },
      { num: '119', name: 'Szechuan Laik Ab', price: '€ 22,00' },
    ],
  },
  {
    id: 'combinatie-gerechten',
    title: 'Combinatie Gerechten (met witte rijst)',
    items: [
      { num: '120', name: '2 gerechten naar keuze', price: '€ 16,90', colSpan2: true },
    ],
  },
  {
    id: 'rijsttafels',
    title: 'Rijsttafels (met witte rijst)',
    items: [
      { num: '121', name: 'Indische Rijsttafel 1 persoon', price: '€ 20,90' },
      { num: '122', name: 'Indische Rijsttafel 2 personen', price: '€ 40,50' },
      { num: '123', name: 'Chinese Rijsttafel 2 personen', price: '€ 47,50' },
      { num: '124', name: 'Cantonese Rijsttafel 2 personen', price: '€ 50,00' },
    ],
  },
];

export const OPENING_HOURS = [
  { day: 'Maandag', hours: '16:00 - 21:00', closed: false },
  { day: 'Dinsdag', hours: 'Gesloten (behalve feestdagen)', closed: true },
  { day: 'Woensdag', hours: '16:00 - 21:00', closed: false },
  { day: 'Donderdag', hours: '16:00 - 21:00', closed: false },
  { day: 'Vrijdag', hours: '16:00 - 21:00', closed: false },
  { day: 'Zaterdag', hours: '16:00 - 21:00', closed: false },
  { day: 'Zondag', hours: '16:00 - 21:00', closed: false },
];
