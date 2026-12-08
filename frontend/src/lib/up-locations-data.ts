import { ALL_75_UP_DISTRICTS, UP_DIVISIONS_LIST } from "./locations";

export { ALL_75_UP_DISTRICTS, UP_DIVISIONS_LIST };

export interface PincodeRecord {
  pincode: string;
  district: string;
  division: string;
  tehsil: string;
  block: string;
  post_offices: string[];
}

export const ADMINISTRATIVE_DATA: Record<
  string,
  { tehsils: Record<string, { blocks: Record<string, string[]> }> }
> = {
  अयोध्या: {
    tehsils: {
      "सदर (Sadar)": {
        blocks: {
          "पूरा बाजार (Pura Bazar)": ["पूरा बाजार (Pura Bazar)", "दर्शननगर (Darshannagar)", "बिलहरघाट (Bilharghat)", "कुढ़ा (Kudha)"],
          "मया बाजार (Maya Bazar)": ["मया बाजार (Maya Bazar)", "गोसाईगंज (Gosainganj)", "महोली (Maholi)"],
          "मसौधा (Masodha)": ["मसौधा (Masodha)", "डाभासेमर (Dabhasemar)", "उदयनगर (Udaynagar)"],
        },
      },
      "सोहावल (Sohawal)": {
        blocks: {
          "सोहावल (Sohawal)": ["महमूदपुर (Mahmoodpur)", "रौनाही (Raunahi)", "देवकाली (Deokali)", "सुचित्तागंज (Suchittaganj)"],
          "मवई (Mawai)": ["मवई (Mawai)", "नेवरा (Newra)", "सैदपुर (Saidpur)"],
        },
      },
      "मिल्कीपुर (Milkipur)": {
        blocks: {
          "मिल्कीपुर (Milkipur)": ["कुमारगंज (Kumarganj)", "आचार्य नगर (Acharya Nagar)", "मिल्कीपुर (Milkipur)", "इनायतनगर (Inayatnagar)"],
          "अमानीगंज (Amaniganj)": ["अमानीगंज (Amaniganj)", "खन्डासा (Khandasa)", "तिन्दौली (Tindauli)"],
          "हरिंगटनगंज (Harringtonganj)": ["हरिंगटनगंज (Harringtonganj)", "पलिया लोहानी (Palia Lohani)"],
        },
      },
      "बीकापुर (Bikapur)": {
        blocks: {
          "बीकापुर (Bikapur)": ["बीकापुर (Bikapur)", "चौरे बाजार (Chaure Bazar)", "कोछा बाजार (Kocha Bazar)"],
          "तारुन (Tarun)": ["तारुन (Tarun)", "रमपुरवा (Rampurwa)", "नंदपुर (Nandpur)"],
        },
      },
      "रुदौली (Rudauli)": {
        blocks: {
          "रुदौली (Rudauli)": ["रुदौली (Rudauli)", "भेलसर (Bhelsar)", "रसूलपुर (Rasoolpur)"],
        },
      },
    },
  },
  "अम्बेडकर नगर": {
    tehsils: {
      "अकबरपुर (Akbarpur)": {
        blocks: {
          "अकबरपुर (Akbarpur)": ["अकबरपुर (Akbarpur)", "शहजादपुर (Shehzadpur)", "इल्तिफातगंज (Iltifatganj)", "MCAET कैम्पस"],
          "कटेहरी (Katehari)": ["कटेहरी (Katehari)", "मिझौड़ा (Mijhauda)", "श्रवणक्षेत्र (Shrawankshetra)"],
        },
      },
      "जलालपुर (Jalalpur)": {
        blocks: {
          "जलालपुर (Jalalpur)": ["जलालपुर (Jalalpur)", "भादी (Bhadi)", "उसराहा (Usraha)"],
          "भियांव (Bhiyanw)": ["भियांव (Bhiyanw)", "जलालपुर देहात (Jalalpur Dehat)"],
        },
      },
      "टांडा (Tanda)": {
        blocks: {
          "टांडा (Tanda)": ["टांडा (Tanda)", "मुबारकपुर (Mubarakpur)"],
          "बसखारी (Baskhari)": ["बसखारी (Baskhari)", "किछौछा (Kichhauchha)"],
        },
      },
    },
  },
  बाराबंकी: {
    tehsils: {
      "नवाबगंज (Nawabganj)": {
        blocks: {
          "बंकी (Banki)": ["बंकी (Banki)", "रसूलपुर (Rasoolpur)", "कोटवा (Kotwa)"],
          "देवा (Dewa)": ["देवा शरीफ (Dewa Sharif)", "महमूदपुर (Mahmoodpur)"],
        },
      },
      "रामसनेहीघाट (Ramsanehighat)": {
        blocks: {
          "बनीकोडर (Banikodar)": ["बनीकोडर (Banikodar)", "भिटरिया (Bhitariya)"],
          "दरियाबाद (Dariyabad)": ["दरियाबाद (Dariyabad)", "अलियाबाद (Aliyabad)"],
        },
      },
    },
  },
  लखनऊ: {
    tehsils: {
      "सदर (Sadar)": {
        blocks: {
          "चिनहट (Chinhat)": ["चिनहट (Chinhat)", "गोमती नगर (Gomti Nagar)"],
          "काकोरी (Kakori)": ["काकोरी (Kakori)", "दुबग्गा (Dubagga)"],
        },
      },
      "मलिहाबाद (Malihabad)": {
        blocks: {
          "मलिहाबाद (Malihabad)": ["मलिहाबाद (Malihabad)", "दशहरी (Dashahari)"],
          "माल (Maal)": ["माल (Maal)", "अटारी (Atari)"],
        },
      },
      "मोहनलालगंज (Mohanlalganj)": {
        blocks: {
          "मोहनलालगंज (Mohanlalganj)": ["मोहनलालगंज (Mohanlalganj)", "निगोहां (Nigohan)"],
          "गोसाईंगंज (Gosainganj)": ["गोसाईंगंज (Gosainganj)", "अमेठी (Amethi)"],
        },
      },
    },
  },
  प्रयागराज: {
    tehsils: {
      "सदर (Sadar)": {
        blocks: {
          "कौंधियारा (Kaundhiyara)": ["नैनी (Naini)", "कौंधियारा (Kaundhiyara)"],
        },
      },
      "फूलपुर (Phulpur)": {
        blocks: {
          "फूलपुर (Phulpur)": ["फूलपुर (Phulpur)", "इफको नगर (IFFCO Nagar)"],
          "बहादुरपुर (Bahadurpur)": ["झूंसी (Jhunsi)", "बहादुरपुर (Bahadurpur)"],
        },
      },
    },
  },
};

export const UP_PINCODE_MAP: Record<string, PincodeRecord> = {
  "224001": { pincode: "224001", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "सदर (Sadar)", block: "पूरा बाजार (Pura Bazar)", post_offices: ["Faizabad H.O", "Ayodhya City", "Rikabganj"] },
  "224123": { pincode: "224123", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "सदर (Sadar)", block: "मसौधा (Masodha)", post_offices: ["Ayodhya S.O", "Hanumangarhi", "Ramkot"] },
  "224229": { pincode: "224229", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "मिल्कीपुर (Milkipur)", block: "मिल्कीपुर (Milkipur)", post_offices: ["NDUAT Kumarganj S.O", "Kumarganj Market", "Acharya Nagar", "Inayatnagar"] },
  "224188": { pincode: "224188", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "सोहावल (Sohawal)", block: "सोहावल (Sohawal)", post_offices: ["Sohawal S.O", "Raunahi", "Suchittaganj", "Mahmoodpur"] },
  "224204": { pincode: "224204", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "बीकापुर (Bikapur)", block: "बीकापुर (Bikapur)", post_offices: ["Bikapur S.O", "Chaure Bazar", "Motinagar"] },
  "224116": { pincode: "224116", district: "अयोध्या", division: "अयोध्या मण्डल", tehsil: "रुदौली (Rudauli)", block: "रुदौली (Rudauli)", post_offices: ["Rudauli S.O", "Bhelsar", "Mawai"] },
  "224122": { pincode: "224122", district: "अम्बेडकर नगर", division: "अयोध्या मण्डल", tehsil: "अकबरपुर (Akbarpur)", block: "अकबरपुर (Akbarpur)", post_offices: ["Akbarpur H.O", "MCAET Campus", "Shezadpur", "Civil Lines"] },
  "225001": { pincode: "225001", district: "बाराबंकी", division: "अयोध्या मण्डल", tehsil: "नवाबगंज (Nawabganj)", block: "बंकी (Banki)", post_offices: ["Barabanki H.O", "Civil Lines"] },
  "226001": { pincode: "226001", district: "लखनऊ", division: "लखनऊ मण्डल", tehsil: "सदर (Sadar)", block: "चिनहट (Chinhat)", post_offices: ["Lucknow G.P.O.", "Hazratganj", "Vidhan Sabha"] },
  "226010": { pincode: "226010", district: "लखनऊ", division: "लखनऊ मण्डल", tehsil: "सदर (Sadar)", block: "चिनहट (Chinhat)", post_offices: ["Gomti Nagar S.O", "Vibhuti Khand"] },
  "208001": { pincode: "208001", district: "कानपुर नगर", division: "कानपुर मण्डल", tehsil: "कानपुर सदर (Kanpur Sadar)", block: "कल्याणपुर (Kalyanpur)", post_offices: ["Kanpur H.O", "Mall Road"] },
  "221001": { pincode: "221001", district: "वाराणसी", division: "वाराणसी मण्डल", tehsil: "सदर (Sadar)", block: "काशी विद्यापीठ (Kashi Vidyapeeth)", post_offices: ["Varanasi H.O", "Cantonment"] },
  "273001": { pincode: "273001", district: "गोरखपुर", division: "गोरखपुर मण्डल", tehsil: "सदर (Sadar)", block: "चरगांवा (Chargawan)", post_offices: ["Gorakhpur H.O", "Golghar"] },
  "211001": { pincode: "211001", district: "प्रयागराज", division: "प्रयागराज मण्डल", tehsil: "सदर (Sadar)", block: "कौंधियारा (Kaundhiyara)", post_offices: ["Prayagraj H.O", "Civil Lines"] },
  "282001": { pincode: "282001", district: "आगरा", division: "आगरा मण्डल", tehsil: "आगरा (Agra)", block: "आगरा (Agra)", post_offices: ["Agra Fort H.O", "Tajganj"] },
  "228001": { pincode: "228001", district: "सुल्तानपुर", division: "अयोध्या मण्डल", tehsil: "सदर (Sadar)", block: "कुड़वार (Kurwar)", post_offices: ["Sultanpur H.O", "Civil Lines"] },
  "227405": { pincode: "227405", district: "अमेठी", division: "अयोध्या मण्डल", tehsil: "गौरीगंज (Gauriganj)", block: "गौरीगंज (Gauriganj)", post_offices: ["Gauriganj S.O", "Amethi Market"] },
  "271001": { pincode: "271001", district: "गोंडा", division: "देवीपाटन मण्डल", tehsil: "सदर (Sadar)", block: "पंडरी कृपाल (Pandri Kripal)", post_offices: ["Gonda H.O", "Civil Lines"] },
  "271801": { pincode: "271801", district: "बहराइच", division: "देवीपाटन मण्डल", tehsil: "सदर (Sadar)", block: "चित्तौरा (Chittaura)", post_offices: ["Bahraich H.O", "Chhawani"] },
  "272001": { pincode: "272001", district: "बस्ती", division: "बस्ती मण्डल", tehsil: "सदर (Sadar)", block: "बस्ती सदर (Basti Sadar)", post_offices: ["Basti H.O", "Gandhi Nagar"] },
};

const PIN_PREFIX_TO_CODE: Record<string, string> = {
  "224": "AYO", "282": "AGR", "202": "ALI", "211": "PRY", "227": "AME",
  "244": "MOR", "206": "ETW", "276": "AZA", "250": "MEE", "271": "GON",
  "277": "BAL", "210": "BAN", "225": "BAR", "243": "BER", "272": "BAS",
  "221": "VAR", "246": "BIJ", "203": "BUL", "232": "CHA", "274": "DEO",
  "207": "ETA", "209": "KNN", "212": "FAT", "283": "FIR", "201": "GHA",
  "233": "GHZ", "273": "GOR", "245": "HAP", "241": "HAR", "204": "HAT",
  "285": "JAL", "222": "JAU", "284": "JHA", "208": "KNN", "262": "LAK",
  "226": "LUC", "205": "MAI", "281": "MAT", "275": "MAU", "231": "MIR",
  "251": "MUZ", "230": "PRA", "229": "RAE", "247": "SAH", "242": "SHA",
  "261": "SIT", "228": "SUL",
};

export function cleanDistrictName(district: string): string {
  const idx = district.indexOf("(");
  return (idx >= 0 ? district.slice(0, idx) : district).trim();
}

export function getTehsilsForDistrict(district: string): string[] {
  const clean = cleanDistrictName(district);
  if (ADMINISTRATIVE_DATA[clean]) {
    return Object.keys(ADMINISTRATIVE_DATA[clean].tehsils);
  }
  return [
    `${clean} सदर (Sadar)`,
    `${clean} उत्तर (North)`,
    `${clean} दक्षिण (South)`,
    `${clean} पूर्व (East)`,
    `${clean} पश्चिम (West)`,
  ];
}

export function getBlocksForTehsil(district: string, tehsil: string): string[] {
  const cleanD = cleanDistrictName(district);
  const cleanT = tehsil.trim();
  const distData = ADMINISTRATIVE_DATA[cleanD];
  if (distData) {
    for (const [tName, tData] of Object.entries(distData.tehsils)) {
      if (tName === cleanT || tName.includes(cleanT.split("(")[0].trim())) {
        return Object.keys(tData.blocks);
      }
    }
    const allBlocks: string[] = [];
    for (const tData of Object.values(distData.tehsils)) {
      allBlocks.push(...Object.keys(tData.blocks));
    }
    if (allBlocks.length > 0) return allBlocks;
  }
  return [
    `${cleanD} सदर ब्लॉक`,
    `${cleanD} ग्रामीण ब्लॉक`,
    `${cleanD} विकास खंड-1`,
    `${cleanD} विकास खंड-2`,
  ];
}

export function getVillagesForBlock(district: string, block: string): string[] {
  const cleanD = cleanDistrictName(district);
  const cleanB = block.trim();
  const distData = ADMINISTRATIVE_DATA[cleanD];
  if (distData) {
    for (const tData of Object.values(distData.tehsils)) {
      for (const [bName, villages] of Object.entries(tData.blocks)) {
        if (bName === cleanB || bName.includes(cleanB.split("(")[0].trim())) {
          return villages;
        }
      }
    }
  }
  return [
    `${cleanB} मुख्य ग्राम`,
    `${cleanB} ग्राम सभा-1`,
    `${cleanB} ग्राम सभा-2`,
    `${cleanB} न्याय पंचायत`,
  ];
}

export function lookupPincode(rawPin: string) {
  const cleanPin = rawPin.trim();
  if (UP_PINCODE_MAP[cleanPin]) {
    const info = UP_PINCODE_MAP[cleanPin];
    return { ...info, is_valid: true, state: "Uttar Pradesh", is_verified: true };
  }
  const code = PIN_PREFIX_TO_CODE[cleanPin.slice(0, 3)];
  const matched = ALL_75_UP_DISTRICTS.find((d) => d.code === code);
  const distName = matched ? matched.name_hi : "अयोध्या";
  const divName = matched ? matched.division_hi : "अयोध्या मण्डल";
  return {
    pincode: cleanPin,
    is_valid: true,
    state: "Uttar Pradesh",
    district: distName,
    division: divName,
    tehsil: `${distName} सदर (Sadar)`,
    block: `${distName} ब्लॉक`,
    post_offices: [`Post Office (${cleanPin})`],
    is_verified: Boolean(matched),
  };
}
