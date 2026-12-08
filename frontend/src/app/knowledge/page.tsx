"use client";

import React, { useState } from "react";
import {
  Search,
  ChevronRight,
  CheckCircle2,
  X,
  MapPin,
  BookOpen,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { EngineeringDepartments } from "@/components/knowledge/EngineeringDepartments";
import { useI18n } from "@/lib/i18n";

interface KnowledgeDomain {
  id: string;
  chapterRef: string;
  title_hi: string;
  title_en: string;
  image: string;
  desc_hi: string;
  desc_en: string;
  articlesCount_hi: string;
  articlesCount_en: string;
  tag_hi: string;
  tag_en: string;
  guidePoints_en: string[];
  guidePoints_hi: string[];
}

const UP_AGRO_ZONES = [
  { id: 1, name_en: "Tarai & Bhabar Zone", name_hi: "भावर एवं तराई क्षेत्र", districts: "Saharanpur, Bijnor, Rampur, Moradabad, Pilibhit, Bareilly, Lakhimpur Kheri, Bahraich, Shravasti" },
  { id: 2, name_en: "Western Plain Zone", name_hi: "पश्चिमी मैदानी क्षेत्र", districts: "Saharanpur, Muzaffarnagar, Shamli, Meerut, Baghpat, Ghaziabad, Hapur, Gautam Buddha Nagar, Bulandshahr" },
  { id: 3, name_en: "Mid-Western Plain Zone", name_hi: "मध्य पश्चिमी मैदानी क्षेत्र", districts: "Bijnor, Amroha, Sambhal, Moradabad, Rampur, Bareilly, Pilibhit, Shahjahanpur, Budaun" },
  { id: 4, name_en: "South-Western Semi-Arid Zone", name_hi: "दक्षिणी-पश्चिमी अर्द्धशुष्क क्षेत्र", districts: "Aligarh, Hathras, Mathura, Kasganj, Etah, Agra, Firozabad, Mainpuri" },
  { id: 5, name_en: "Central Plain Zone", name_hi: "मध्य मैदानी क्षेत्र", districts: "Farrukhabad, Kannauj, Etawah, Auraiya, Kanpur Nagar, Kanpur Dehat, Fatehpur, Kaushambi, Prayagraj, Lucknow, Unnao, Raebareli, Sitapur, Hardoi" },
  { id: 6, name_en: "Bundelkhand Zone", name_hi: "बुन्देलखण्ड क्षेत्र", districts: "Jhansi, Jalaun, Hamirpur, Mahoba, Lalitpur, Banda, Chitrakoot" },
  { id: 7, name_en: "North-Eastern Plain Zone", name_hi: "उत्तर-पूर्वी मैदानी क्षेत्र", districts: "Bahraich, Shravasti, Balrampur, Gonda, Siddharthnagar, Basti, Sant Kabir Nagar, Maharajganj, Gorakhpur, Kushinagar, Deoria" },
  { id: 8, name_en: "Eastern Plain Zone", name_hi: "पूर्वी मैदानी क्षेत्र", districts: "Barabanki, Ayodhya, Amethi, Sultanpur, Pratapgarh, Jaunpur, Ambedkar Nagar, Azamgarh, Bhadohi, Varanasi, Chandauli, Ghazipur, Mau, Ballia" },
  { id: 9, name_en: "Vindhyan Zone", name_hi: "विन्ध्य क्षेत्र", districts: "Mirzapur, Sonbhadra, Chandauli (southern belt), Prayagraj (Meja-Koraon)" },
];

export default function KnowledgePage() {
  const { lang } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeGuide, setActiveGuide] = useState<KnowledgeDomain | null>(null);
  const [showZones, setShowZones] = useState(false);

  const domains: KnowledgeDomain[] = [
    {
      id: "natural-farming",
      chapterRef: "Manjusha Part II — Ch. 96, 98 & 99",
      title_hi: "गौ आधारित प्राकृतिक खेती एवं वर्मी कम्पोस्ट",
      title_en: "Cow-Based Natural Farming & Vermicompost",
      image: "/manjusha/natural-farming-cow.jpg",
      desc_hi: "जीवामृत, नीमास्त्र, ब्रह्मास्त्र, अग्न्यास्त्र निर्माण एवं 5-6 टन/हे. वर्मी कम्पोस्ट प्रयोग की प्रामाणिक विधि।",
      desc_en: "Indigenous cow-based Jeevamrit, Neemastra, Brahmastra, Agniastra recipes and 5–6 t/ha vermicompost application protocols.",
      articlesCount_hi: "अध्याय 96, 98, 99",
      articlesCount_en: "Ch. 96, 98 & 99",
      tag_hi: "प्राकृतिक खेती",
      tag_en: "Natural Farming",
      guidePoints_en: [
        "Jeevamrit Recipe (1 Acre): Mix 10 L indigenous cow urine + 10 kg fresh cow dung + 2 kg jaggery + 2 kg pulse flour (besan) + 100 g living soil in 200 L water inside a plastic drum (never copper/brass). Ferment in shade for 48 hours, stirring clockwise morning and evening; apply within 7 days.",
        "Jeevamrit Spray Schedule: 1st spray (1 month after sowing): 5 L Jeevamrit in 100 L water/acre. 2nd spray (+21 days): 10 L in 150 L water. 3rd–4th spray (+21 days): 20 L in 200 L water. At grain milk stage, spray 5–10 L sour buttermilk in 200 L water/acre.",
        "Neemastra (Sucking pests & small larvae): Crush 5 kg neem leaves/fruits + 5 L cow urine + 1 kg cow dung in 100 L water. Keep shaded 48 hours, strain, and spray.",
        "Brahmastra (Large pod borers/caterpillars): Boil 10 L cow urine + 5 kg neem leaves + 2 kg each of guava, papaya, mango, and castor leaf paste for 4 boils; cool 48 hrs. Spray 5 L in 100 L water/acre (valid up to 6 months).",
        "Vermicompost (Ch. 96): Contains 1.0–1.5% N, 1.5% P, 1.5% K. Apply 5.0–6.0 tonnes/ha before sowing for cereals, oilseeds, and vegetables; 200 g/plant for fruit orchards.",
      ],
      guidePoints_hi: [
        "जीवामृत निर्माण (1 एकड़): प्लास्टिक ड्रम में 200 ली. पानी + 10 ली. गौमूत्र + 10 किग्रा गोबर + 2 किग्रा गुड़ + 2 किग्रा बेसन + 100 ग्राम जीवाणुयुक्त मिट्टी मिलाएं। 48 घंटे छाया में रखकर 7 दिन के भीतर प्रयोग करें।",
        "जीवामृत छिड़काव: बुवाई के 1 माह बाद 5 ली./100 ली. पानी, 21 दिन बाद 10 ली./150 ली. पानी, तीसरी-चौथी बार 20 ली./200 ली. पानी में छिड़कें।",
        "नीमास्त्र: 5 किग्रा नीम पत्ती + 5 ली. गौमूत्र + 1 किग्रा गोबर + 100 ली. पानी, 48 घंटे बाद छानकर रस चूसक कीटों पर छिड़कें।",
        "ब्रह्मास्त्र: 10 ली. गौमूत्र में 5 किग्रा नीम पत्ती व 2-2 किग्रा अमरूद, पपीता, आम, अरंडी चटनी उबालकर 48 घंटे ठंडा करें; 5 ली./100 ली. पानी में प्रयोग करें।",
        "वर्मी कम्पोस्ट (अध्याय 96): इसमें 1–1.5% नत्रजन, 1.5% फॉस्फोरस व 1.5% पोटाश होता है। धान्य, तिलहन व सब्जियों में 5–6 टन/हे. तथा फल वृक्षों में 200 ग्राम/पौधा डालें।",
      ],
    },
    {
      id: "horticulture",
      chapterRef: "Manjusha Part I & II — Ch. 40–54, 76–82",
      title_hi: "उद्यानिकी, ड्रैगन फ्रूट, स्ट्रॉबेरी व अनार",
      title_en: "High-Value Horticulture & Drip Farming",
      image: "/manjusha/horticulture-strawberry.jpg",
      desc_hi: "स्ट्रॉबेरी मल्चिंग, ड्रैगन फ्रूट (1700 पौधे/एकड़), अनार बागवानी तथा ड्रिप सूक्ष्म सिंचाई प्रबंधन।",
      desc_en: "Commercial Strawberry mulching, Dragon Fruit (1,700 plants/acre, pH 5.5–7.0), Pomegranate orchards, and precision drip systems.",
      articlesCount_hi: "अध्याय 50–54, 76–82",
      articlesCount_en: "Ch. 50–54 & 76–82",
      tag_hi: "बागवानी",
      tag_en: "Horticulture",
      guidePoints_en: [
        "Dragon Fruit (Ch. 76): Best suited to sandy loam soils (pH 5.5–7.0), 20–30°C temperature, and ~50 cm annual rainfall. Propagate from 20 cm stem cuttings; transplant into 60×60 cm pits filled with soil:sand:FYM (1:1:2) + 100 g SSP at 2 m spacing (max 1,700 plants/acre on concrete/wooden trellises).",
        "Strawberry & Protected Mulching (Ch. 78): Raised beds covered with black plastic mulch conserve soil moisture, suppress weeds, keep fruits clean from soil rot, and pair directly with drip laterals.",
        "Core UP Fruit Crops (Ch. 50–54): Scientific canopy management, basin irrigation, and nutrient scheduling for Mango, Guava, Banana, Aonla (Pratapgarh belt), and Papaya.",
        "Drip & Fertigation (Ch. 107–108): Micro-irrigation cuts evaporation loss and supplies water-soluble nutrients directly to the root zone.",
      ],
      guidePoints_hi: [
        "ड्रैगन फ्रूट (अध्याय 76): 50 सेमी वर्षा, 20–30°C तापमान व 5.5–7 pH वाली बलुई दोमट मिट्टी उपयुक्त। 20 सेमी कलम से 60×60 सेमी गड्ढे में 1:1:2 मिट्टी-बालू-गोबर व 100 ग्राम सुपर फास्फेट के साथ 2 मी. दूरी पर अधिकतम 1700 पौधे/एकड़ लगाएं।",
        "स्ट्रॉबेरी एवं प्लास्टिक मल्चिंग (अध्याय 78): काली प्लास्टिक मल्च व ड्रिप सिंचाई से नमी सुरक्षित रहती है और फल मिट्टी के संपर्क से खराब नहीं होते।",
        "प्रदेश के मुख्य फल (अध्याय 50–54): आम, अमरूद, केला, आँवला एवं पपीता की सघन बागवानी व पोषण प्रबंधन।",
      ],
    },
    {
      id: "hydroponics-intercropping",
      chapterRef: "Manjusha Part II — Ch. 100 & 109",
      title_hi: "हाइड्रोपोनिक तकनीक एवं सहफसली खेती",
      title_en: "Hydroponics & Sahfasli Intercropping",
      image: "/manjusha/hydroponics.jpg",
      desc_hi: "मृदा-रहित हाइड्रोपोनिक खेती तथा गन्ना-दलहन/तिलहन सहफसली मॉडल से आय एवं भूमि उत्पादकता में वृद्धि।",
      desc_en: "Soil-less hydroponic nutrient-film setups for clean leafy/vegetable produce alongside UP sugarcane-pulse intercropping systems.",
      articlesCount_hi: "अध्याय 100 व 109",
      articlesCount_en: "Ch. 100 & 109",
      tag_hi: "नवोन्मेषी कृषि",
      tag_en: "Protected & Intercrop",
      guidePoints_en: [
        "Hydroponic Cultivation (Ch. 109): Soil-less water-channel culture using coco-peat or perlite support. Eliminates soil-borne diseases and yields clean, high-value vegetables even on rooftops or non-arable spaces.",
        "Hydroponic Input Tip: Maintain continuous oxygenated nutrient circulation and monitor pH/EC closely; certified nutrient solutions or home-prepared organic liquid manures keep running costs viable.",
        "Sahfasli Intercropping (Ch. 100): Pairing autumn-planted sugarcane with short-duration mustard, potato, or lentil utilizes inter-row space during slow early cane growth without sacrificing cane tonnage.",
      ],
      guidePoints_hi: [
        "हाइड्रोपोनिक तकनीक (अध्याय 109): कोको-पिट, परलाइट व पाइप चैनल में बिना मिट्टी के पोषक घोल द्वारा स्वच्छ एवं रोगमुक्त सब्जी उत्पादन।",
        "पौधों की जड़ों को निरंतर ऑक्सीजन व संतुलित तरल पोषण उपलब्ध कराना आवश्यक होता है।",
        "सहफसली खेती (अध्याय 100): शरदकालीन गन्ने के साथ मसूर, सरसों या आलू की अंतःखेती से अतिरिक्त आय और खरपतवार नियंत्रण मिलता है।",
      ],
    },
    {
      id: "fisheries",
      chapterRef: "Manjusha Part I — Ch. 66, 67 & 74",
      title_hi: "मत्स्य पालन एवं आर.ए.एस. (RAS) जलकृषि",
      title_en: "Fisheries & RAS Aquaculture",
      image: "/manjusha/aquaculture-ras.jpg",
      desc_hi: "तालाब प्रबंधन, मिश्रित मत्स्य पालन, रिसर्कुलेशन एक्वाकल्चर सिस्टम (RAS) तथा मीठे जल में महाझींगा पालन।",
      desc_en: "Composite carp culture (Rohu, Catla, Mrigal), high-density Recirculating Aquaculture Systems (RAS), and freshwater prawn farming.",
      articlesCount_hi: "अध्याय 66, 67 व 74",
      articlesCount_en: "Ch. 66, 67 & 74",
      tag_hi: "मत्स्य पालन",
      tag_en: "Aquaculture",
      guidePoints_en: [
        "Composite Carp Culture (Ch. 66): Balanced pond stocking across surface (Catla/Silver Carp), column (Rohu), and bottom feeders (Mrigal/Common Carp) maximizes pond biomass.",
        "Recirculating Aquaculture System — RAS (Ch. 67): Controlled indoor/shaded tanks continuously filter, bio-treat, and oxygenate water, allowing high-density fish production with minimal land and water footprint.",
        "Freshwater Prawn Farming (Ch. 74): Profitable polyculture integration with carps under proper dissolved oxygen and water quality management.",
      ],
      guidePoints_hi: [
        "मिश्रित मत्स्य पालन (अध्याय 66): ऊपरी (कतला), मध्य (रोहू) व निचली सतह (नैन) की मछलियों का संतुलित संचयन।",
        "आर.ए.एस. तकनीक (अध्याय 67): रिसर्कुलेशन एक्वाकल्चर टैंकों में पानी को शुद्ध व ऑक्सीजनयुक्त कर कम स्थान व पानी में सघन मत्स्य उत्पादन।",
        "महाझींगा पालन (अध्याय 74): मीठे जल के तालाबों में वैज्ञानिक जल गुणवत्ता प्रबंधन के साथ उच्च लाभकारी झींगा उत्पादन।",
      ],
    },
    {
      id: "beekeeping",
      chapterRef: "Manjusha Part I — Ch. 68",
      title_hi: "वैज्ञानिक मधुमक्खी पालन (मौन पालन)",
      title_en: "Scientific Beekeeping & Apiculture",
      image: "/manjusha/beekeeping-apiary.jpg",
      desc_hi: "मौन पेटिका प्रबंधन, शहद निष्कासन तथा सरसों, सूरजमुखी व बागवानी फसलों में परागण से उपज वृद्धि।",
      desc_en: "Modern box-hive management, hygienic honey harvesting, and boosting oilseed/orchard yields through cross-pollination.",
      articlesCount_hi: "अध्याय 68",
      articlesCount_en: "Ch. 68",
      tag_hi: "मौन पालन",
      tag_en: "Apiculture",
      guidePoints_en: [
        "Cross-Pollination Benefit (Ch. 68): Placing bee boxes near Mustard, Toria, Sunflower, and orchard crops directly increases seed setting and fruit quality alongside honey production.",
        "Seasonal Flora Planning: Relocate colonies across Mustard (Nov–Feb), Eucalyptus/Lychee/Berseem (Mar–May), and Maize/Pigeonpea belts for year-round nectar flow.",
        "Value-Added Hive Products: Pure extracted honey, beeswax, pollen, and propolis give landless and smallholder families steady supplementary income.",
      ],
      guidePoints_hi: [
        "परागण से उपज लाभ (अध्याय 68): सरसों, तोरिया, सूरजमुखी व फलोद्यान के पास मौन पेटिका रखने से शहद के साथ फसल उपज में भी उल्लेखनीय वृद्धि होती है।",
        "मौसमी स्थानांतरण: नवंबर-फरवरी में सरसों व मार्च-मई में लीची/बरसीम/यूकेलिप्टस क्षेत्रों में पेटिकाओं का प्रबंधन।",
      ],
    },
    {
      id: "mushroom",
      chapterRef: "Manjusha Part II — Ch. 85 & Part I — Agroforestry",
      title_hi: "मशरूम उत्पादन एवं कृषि वानिकी",
      title_en: "Mushroom Cultivation & Agroforestry",
      image: "/manjusha/mushroom-cultivation.jpg",
      desc_hi: "बटन, ढींगरी (ओएस्टर) मशरूम कम्पोस्ट तकनीक तथा खेत की मेड़ों पर पॉपलर, सागौन, नीम व बाँस वानिकी।",
      desc_en: "Indoor Button & Oyster mushroom production using paddy/wheat straw plus agroforestry timber models (Poplar, Teak, Bamboo, Neem).",
      articlesCount_hi: "अध्याय 85, 87–92",
      articlesCount_en: "Ch. 85 & 87–92",
      tag_hi: "मशरूम व वानिकी",
      tag_en: "Mushrooms & Forestry",
      guidePoints_en: [
        "Button & Oyster Mushroom (Ch. 85): Converts wheat and paddy straw (otherwise wasted/burned) into high-protein food inside low-cost shaded racks, ideal for rural SHGs and small farmers.",
        "Crop Residue Valorization (Ch. 93 & 112): Even Parthenium weed biomass can be safely composted into 37–45 kg clean compost per 100 kg green biomass in 4–5 months (before flowering).",
        "Agroforestry Integration (Ch. 87–92): Boundary or block plantations of Poplar, Teak (Sagwan), Shisham, Neem, and Bamboo hedge climate risk and provide medium-term timber income.",
      ],
      guidePoints_hi: [
        "मशरूम उत्पादन (अध्याय 85): गेहूँ/धान के भूसे व पराली के उपयोग से कम लागत में बटन व ढींगरी मशरूम उत्पादन — ग्रामीण महिलाओं व लघु कृषकों हेतु उत्तम।",
        "पार्थेनियम से कम्पोस्ट (अध्याय 112): 100 किग्रा हरी गाजर घास से 4–5 माह में 37–45 किग्रा उत्तम कम्पोस्ट तैयार किया जा सकता है।",
        "कृषि वानिकी (अध्याय 87–92): खेत की मेड़ों पर पॉपलर, सागौन, शीशम, नीम व बाँस लगाने से अतिरिक्त काष्ठ आय प्राप्त होती है।",
      ],
    },
  ];

  const filtered = domains.filter((d) => {
    const q = searchTerm.toLowerCase();
    const title = lang === "hi" ? d.title_hi : d.title_en;
    const desc = lang === "hi" ? d.desc_hi : d.desc_en;
    return title.toLowerCase().includes(q) || desc.toLowerCase().includes(q) || d.chapterRef.toLowerCase().includes(q);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "कृषि ज्ञान केंद्र" : "Knowledge Center" }]}
      />

      <div>
        <SectionHeader
          title={lang === "hi" ? "डिजिटल कृषि ज्ञान एवं अनुसंधान केंद्र" : "Agricultural Knowledge Hub"}
          subtitle={
            lang === "hi"
              ? "कृषि ज्ञान मंजूषा (उ.प्र. कृषि विभाग) एवं एनडीयूएटी से संकलित प्रामाणिक वैज्ञानिक मार्गदर्शिकाएँ"
              : "Authentic technical manuals translated from UP Agriculture Department's Krishi Gyan Manjusha (Parts I & II) and NDUAT research"
          }
        />
      </div>

      {/* Search & Agro-Climatic Zones Toggle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-2.5 size-4 text-[#9ca3af]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={lang === "hi" ? "विषय या अध्याय खोजें (जैसे जीवामृत, मशरूम, मत्स्य)..." : "Search topics or chapters (e.g., Jeevamrit, Mushroom, RAS)..."}
            className="w-full pl-9 pr-4 py-2 border border-[#d1d5db] rounded-xl text-xs sm:text-sm bg-white outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d]"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowZones((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#15803d] text-xs sm:text-sm font-bold text-[#14532d] bg-[#f0fdf4] hover:bg-[#dcfce7] transition-colors cursor-pointer"
        >
          <MapPin className="size-4 text-[#15803d]" />
          <span>
            {showZones
              ? lang === "hi" ? "9 कृषि जलवायु क्षेत्र छुपाएं" : "Hide 9 UP Agro-Climatic Zones"
              : lang === "hi" ? "उ.प्र. के 9 कृषि जलवायु क्षेत्र व मानचित्र देखें" : "View UP 9 Agro-Climatic Zones & Map"}
          </span>
        </button>
      </div>

      {/* Collapsible UP 9 Agro-Climatic Zones Section from Manjusha Part I p.6 */}
      {showZones && (
        <div className="bg-white rounded-2xl border border-[#bbf7d0] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <Badge variant="success" size="sm">Manjusha Part I — Front Map</Badge>
              <h2 className="text-lg sm:text-xl font-black text-[#14532d] mt-1">
                {lang === "hi" ? "उत्तर प्रदेश के 9 कृषि जलवायु अंचल एवं जनपद" : "9 Agro-Climatic Zones of Uttar Pradesh"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-[#f8faf5] border border-[#e5e7eb] rounded-xl p-2">
              <img
                src="/manjusha/up-agroclimatic-map.png"
                alt="Uttar Pradesh 9 Agro-Climatic Zones Map"
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UP_AGRO_ZONES.map((z) => (
                <div key={z.id} className="p-3 rounded-xl bg-[#f8faf5] border border-[#e5e7eb] text-xs">
                  <div className="font-bold text-[#14532d]">
                    {z.id}. {lang === "hi" ? z.name_hi : z.name_en}
                  </div>
                  <p className="text-[#4b5563] mt-1 leading-relaxed">{z.districts}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grid of Knowledge Cards with Authentic Manjusha Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((dom) => (
          <div
            key={dom.id}
            className="group bg-white rounded-2xl border border-[#e5e7eb] hover:border-[#86efac] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                <img
                  src={dom.image}
                  alt={lang === "hi" ? dom.title_hi : dom.title_en}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#15803d] text-white shadow-xs">
                    {lang === "hi" ? dom.tag_hi : dom.tag_en}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-semibold drop-shadow-sm">
                    {lang === "hi" ? dom.articlesCount_hi : dom.articlesCount_en}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/30">
                    <CheckCircle2 className="size-3 text-emerald-300" />
                    {lang === "hi" ? "मंजूषा स्रोत" : "Manjusha Verified"}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-base sm:text-lg font-bold text-[#14532d] mb-2 group-hover:text-[#15803d] transition-colors">
                  {lang === "hi" ? dom.title_hi : dom.title_en}
                </h3>
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  {lang === "hi" ? dom.desc_hi : dom.desc_en}
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#f8faf5] border-t border-[#e5e7eb] flex items-center justify-between">
              <span className="text-[11px] text-[#15803d] font-bold">
                {dom.chapterRef}
              </span>
              <button
                type="button"
                onClick={() => setActiveGuide(dom)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#15803d] hover:text-[#14532d] transition-colors cursor-pointer"
              >
                <span>{lang === "hi" ? "विस्तृत विधि पढ़ें" : "Read Full Guide"}</span>
                <ChevronRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Agricultural Engineering Departments (Data, Video Training & Research Papers) */}
      <EngineeringDepartments />

      <SourceBadge
        sourceName={
          lang === "hi"
            ? "कृषि ज्ञान मंजूषा (भाग-1 व भाग-2), उ.प्र. कृषि विभाग एवं एनडीयूएटी"
            : "Krishi Gyan Manjusha (Parts I & II), UP Dept. of Agriculture & NDUAT Ayodhya"
        }
        updatedAt="2026-04-01"
      />

      {/* Full Guide Modal */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#e5e7eb]">
            <div className="sticky top-0 bg-[#14532d] text-white p-5 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-[#bbf7d0] font-semibold">{activeGuide.chapterRef}</div>
                <h3 className="text-lg font-black mt-0.5">
                  {lang === "hi" ? activeGuide.title_hi : activeGuide.title_en}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                aria-label="Close guide"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <img
                src={activeGuide.image}
                alt={activeGuide.title_en}
                className="w-full h-52 object-cover rounded-xl border border-[#e5e7eb]"
              />
              <ul className="space-y-3 text-xs sm:text-sm text-[#374151]">
                {(lang === "hi" ? activeGuide.guidePoints_hi : activeGuide.guidePoints_en).map((pt, i) => (
                  <li key={i} className="p-3 bg-[#f8faf5] rounded-xl border border-[#e5e7eb] leading-relaxed flex gap-2.5">
                    <BookOpen className="size-4 text-[#15803d] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
