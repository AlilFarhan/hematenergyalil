export type TipCategory = 'Semua' | 'Pendingin & AC' | 'Pencahayaan' | 'Elektronik Rumah';

export interface EnergyTip {
  id: string;
  number: string;
  title: string;
  category: Exclude<TipCategory, 'Semua'>;
  savingsLabel: string;
  savingsPercent: number;
  description: string;
  actionStep: string;
  iconKey: 'thermometer' | 'plug' | 'sun' | 'refrigerator' | 'lightbulb' | 'clock';
}

export interface RenewableOption {
  id: 'solar' | 'wind';
  name: string;
  shortLabel: string;
  tagline: string;
  howItWorks: string;
  financialSummary: string;
  ecologicalSummary: string;
  roiYears: string;
  lifespanYears: string;
  gridReductionPercent: number;
  emissionReductionKgPerYear: number;
  suitabilityIndonesia: string;
  costComparison: {
    horizon: '5 Tahun' | '10 Tahun';
    conventionalCostJuta: number;
    renewableCostJuta: number;
    netSavingsJuta: number;
    cleanContributionPercent: number;
  }[];
  highlights: string[];
}

export interface GreenProduct {
  id: string;
  name: string;
  shortName: string;
  category: string;
  efficiencyGrade: string;
  priceRp: number;
  monthlySavingsRp: number;
  powerSpec: string;
  summary: string;
  features: string[];
  installationSteps: string[];
  paybackMonths: number;
  warranty: string;
  visualKey: 'led-bulb' | 'smart-plug' | 'solar-kit' | 'ir-thermostat';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TIP_CATEGORIES: TipCategory[] = [
  'Semua',
  'Pendingin & AC',
  'Pencahayaan',
  'Elektronik Rumah',
];

export const ENERGY_TIPS: EnergyTip[] = [
  {
    id: 'ac-formula',
    number: '01.',
    title: 'Formula Suhu AC 24–26°C',
    category: 'Pendingin & AC',
    savingsLabel: 'Hemat 15–20%',
    savingsPercent: 18,
    description:
      'Setiap kenaikan 1°C pada pengaturan AC menurunkan beban kompresor sekitar 6%. Suhu 24–26°C menjaga ruangan tetap sejuk tanpa kerja paksa mesin.',
    actionStep: 'Aktifkan mode Eco atau Dry di malam hari dan bersihkan filter AC tiap 2 bulan.',
    iconKey: 'thermometer',
  },
  {
    id: 'phantom-load',
    number: '02.',
    title: 'Cabut Phantom Load / Vampire Power',
    category: 'Elektronik Rumah',
    savingsLabel: 'Hemat 8–12%',
    savingsPercent: 10,
    description:
      'TV, charger, set-top box, dan komputer tetap menyedot daya 5–10% dari tagihan bulanan meskipun dalam mode standby dengan lampu indikator menyala.',
    actionStep: 'Gunakan stop kontak bersaklar individu untuk memutus arus sekaligus saat tidur.',
    iconKey: 'plug',
  },
  {
    id: 'natural-light',
    number: '03.',
    title: 'Optimasi Pencahayaan Alami & Sirkulasi',
    category: 'Pencahayaan',
    savingsLabel: 'Hemat 10–15%',
    savingsPercent: 12,
    description:
      'Membuka tirai jendela dari pukul 07.00–16.00 dan memanfaatkan ventilasi silang mengurangi jam nyala lampu serta meringankan beban pendinginan ruangan.',
    actionStep: 'Gunakan cat dinding warna cerah agar pantulan cahaya alami lebih merata.',
    iconKey: 'sun',
  },
  {
    id: 'fridge-washer',
    number: '04.',
    title: 'Kulkas & Mesin Cuci Sesuai Kapasitas',
    category: 'Elektronik Rumah',
    savingsLabel: 'Hemat 12–18%',
    savingsPercent: 15,
    description:
      'Beri jarak 10 cm di belakang kulkas untuk pembuangan panas dan hindari memasukkan makanan panas. Jalankan mesin cuci hanya saat cucian mencapai 80% kapasitas.',
    actionStep: 'Gunakan siklus air dingin pada mesin cuci untuk memangkas energi pemanas air.',
    iconKey: 'refrigerator',
  },
  {
    id: 'led-switch',
    number: '05.',
    title: 'Beralih ke Lampu LED Daya Rendah',
    category: 'Pencahayaan',
    savingsLabel: 'Hemat 75–85% Lampu',
    savingsPercent: 14,
    description:
      'Lampu LED 9 Watt menghasilkan kecerahan setara lampu pijar 60 Watt dengan panas buangan jauh lebih rendah dan umur pakai hingga 15.000 jam.',
    actionStep: 'Prioritaskan penggantian lampu di ruang keluarga, dapur, dan teras yang menyala lama.',
    iconKey: 'lightbulb',
  },
  {
    id: 'smart-plug-schedule',
    number: '06.',
    title: 'Otomatisasi Jadwal dengan Smart Plug',
    category: 'Pendingin & AC',
    savingsLabel: 'Hemat 10–15%',
    savingsPercent: 13,
    description:
      'Dispenser air panas, water heater, dan kipas angin sering lupa dimatikan. Penjadwalan otomatis memastikan perangkat hanya aktif pada jam dibutuhkan.',
    actionStep: 'Atur jadwal mati otomatis pukul 22.00–05.00 untuk dispenser dan perangkat hiburan.',
    iconKey: 'clock',
  },
];

export const RENEWABLE_OPTIONS: Record<'solar' | 'wind', RenewableOption> = {
  solar: {
    id: 'solar',
    name: 'Tenaga Surya (Solar Panel)',
    shortLabel: 'Tenaga Surya',
    tagline: 'Memanen radiasi matahari tropis Indonesia sepanjang tahun untuk listrik rumah mandiri.',
    howItWorks:
      'Sel fotovoltaik monokristalin di atap menyerap foton cahaya matahari dan mengubahnya menjadi arus searah (DC). Inverter surya kemudian mengonversinya menjadi arus bolak-balik (AC 220V) yang langsung menyuplai peralatan rumah tangga di siang hari.',
    financialSummary:
      'Dengan iradiasi rata-rata 4,8 kWh/m²/hari di Indonesia, sistem PLTS Atap 2,2 kWp dapat memangkas tagihan listrik bulanan hingga 45–65%, mencapai titik balik modal (ROI) dalam 5–6 tahun dengan masa operasional panel hingga 25 tahun.',
    ecologicalSummary:
      'Beroperasi tanpa pembakaran bahan bakar fosil, bebas kebisingan, dan mencegah pelepasan sekitar 2,4 ton CO₂ setiap tahun per rumah tangga—setara menanam lebih dari 110 pohon dewasa tiap tahunnya.',
    roiYears: '5–6 Tahun',
    lifespanYears: '25+ Tahun',
    gridReductionPercent: 60,
    emissionReductionKgPerYear: 2400,
    suitabilityIndonesia: 'Sangat tinggi di seluruh wilayah Indonesia (atap miring/datar minimal 12 m²).',
    costComparison: [
      {
        horizon: '5 Tahun',
        conventionalCostJuta: 96,
        renewableCostJuta: 54,
        netSavingsJuta: 42,
        cleanContributionPercent: 58,
      },
      {
        horizon: '10 Tahun',
        conventionalCostJuta: 215,
        renewableCostJuta: 82,
        netSavingsJuta: 133,
        cleanContributionPercent: 64,
      },
    ],
    highlights: [
      'Perawatan minimal — cukup pembersihan permukaan kaca panel 2 kali setahun',
      'Menurunkan suhu ruang di bawah atap karena panel meneduhi genteng',
      'Dapat dipasangkan dengan baterai LiFePO₄ sebagai cadangan saat pemadaman',
    ],
  },
  wind: {
    id: 'wind',
    name: 'Tenaga Angin (Wind Turbine)',
    shortLabel: 'Tenaga Angin',
    tagline: 'Konversi energi kinetik angin pesisir dan dataran tinggi menjadi listrik bersih 24 jam.',
    howItWorks:
      'Bilah aerodinamis turbin mikro (1–3 kW) berputar saat tertiup angin mulai kecepatan 3 m/s. Putaran rotor menggerakkan generator magnet permanen untuk menghasilkan listrik yang distabilkan oleh charge controller menuju baterai atau inverter rumah.',
    financialSummary:
      'Ideal untuk kawasan pesisir, perbukitan, atau kombinasi hibrida bersama panel surya. Biaya operasional sangat rendah dengan potensi penurunan ketergantungan jaringan listrik konvensional 40–55% dan estimasi ROI 6–8 tahun.',
    ecologicalSummary:
      'Menghasilkan energi bersih siang maupun malam hari saat matahari terbenam, dengan jejak lahan vertikal yang ringkas dan nol emisi karbon selama masa pembangkitan.',
    roiYears: '6–8 Tahun',
    lifespanYears: '20 Tahun',
    gridReductionPercent: 48,
    emissionReductionKgPerYear: 1950,
    suitabilityIndonesia: 'Optimal di pesisir selatan Jawa, Nusa Tenggara, Sulawesi Selatan, dan dataran tinggi.',
    costComparison: [
      {
        horizon: '5 Tahun',
        conventionalCostJuta: 96,
        renewableCostJuta: 64,
        netSavingsJuta: 32,
        cleanContributionPercent: 46,
      },
      {
        horizon: '10 Tahun',
        conventionalCostJuta: 215,
        renewableCostJuta: 104,
        netSavingsJuta: 111,
        cleanContributionPercent: 52,
      },
    ],
    highlights: [
      'Tetap menghasilkan listrik di malam hari dan saat musim hujan berawan',
      'Sangat efektif dipadukan dalam sistem hibrida Surya + Angin',
      'Desain turbin sumbu vertikal modern beroperasi senyap (< 38 dB)',
    ],
  },
};

export const GREEN_PRODUCTS: GreenProduct[] = [
  {
    id: 'smart-led-9w',
    name: 'Smart LED Bulb 9W (Wi-Fi + App Control)',
    shortName: 'Smart LED Bulb 9W',
    category: 'Pencahayaan Pintar',
    efficiencyGrade: 'Efisiensi A+++',
    priceRp: 129000,
    monthlySavingsRp: 45000,
    powerSpec: '9W · 850 Lumen · E27',
    summary:
      'Hemat energi hingga 85% dibanding lampu pijar 60W, lengkap dengan jadwal otomatis, peredupan (dimmer), dan pengaturan warna hangat–putih.',
    features: [
      'Konsumsi daya hanya 9 Watt dengan output terang 850 lumen',
      'Jadwal nyala/mati otomatis mengikuti waktu matahari terbenam',
      'Mode peredupan 1–100% dan pilihan suhu warna 2700K–6500K',
      'Umur pakai teruji hingga 25.000 jam (± 10 tahun pemakaian normal)',
    ],
    installationSteps: [
      'Matikan saklar lampu, lalu pasang Smart LED Bulb pada fitting E27 standar.',
      'Nyalakan saklar hingga lampu berkedip perlahan sebagai tanda mode pairing.',
      'Hubungkan ke Wi-Fi 2,4 GHz melalui aplikasi ponsel dan atur jadwal hemat energi.',
    ],
    paybackMonths: 3,
    warranty: 'Garansi resmi 2 tahun',
    visualKey: 'led-bulb',
  },
  {
    id: 'smart-power-plug',
    name: 'Smart Wi-Fi Power Plug + Energy Monitor',
    shortName: 'Smart Power Plug Monitor',
    category: 'Kontrol Daya',
    efficiencyGrade: 'Efisiensi A++',
    priceRp: 185000,
    monthlySavingsRp: 85000,
    powerSpec: 'Maks. 16A / 3.500W · Monitor kWh',
    summary:
      'Pantau konsumsi watt secara real-time dari smartphone dan putus total phantom load perangkat standby hanya dengan satu ketukan atau jadwal.',
    features: [
      'Sensor pembacaan arus, tegangan (V), daya (W), dan akumulasi kWh harian',
      'Fitur Auto-Cut memutus arus saat daya standby terdeteksi lebih dari 15 menit',
      'Proteksi beban lebih (overload) dan material PC tahan api standar V0',
      'Kompatibel dengan dispenser, televisi, rice cooker, hingga mesin cuci',
    ],
    installationSteps: [
      'Colokkan Smart Power Plug ke stop kontak dinding berstandar SNI tipe F.',
      'Tekan tombol daya selama 5 detik untuk menghubungkan ke jaringan Wi-Fi rumah.',
      'Hubungkan perangkat elektronik dan aktifkan fitur jadwal tidur & pemantau kWh.',
    ],
    paybackMonths: 3,
    warranty: 'Garansi resmi 18 bulan',
    visualKey: 'smart-plug',
  },
  {
    id: 'mini-solar-kit',
    name: 'Mini Solar Panel Kit 100Wp + Inverter',
    shortName: 'Mini Solar Kit 100Wp',
    category: 'Energi Surya Mandiri',
    efficiencyGrade: 'Efisiensi A+++',
    priceRp: 2450000,
    monthlySavingsRp: 165000,
    powerSpec: '100Wp Monokristalin · Inverter 500W',
    summary:
      'Paket listrik tenaga surya siap pasang untuk kebutuhan harian seperti laptop, router Wi-Fi, kipas angin, dan lampu tanpa beban tagihan PLN.',
    features: [
      'Panel surya monokristalin efisiensi sel 22,4% tahan cuaca tropis IP67',
      'Dilengkapi MPPT Charge Controller 20A & Inverter Pure Sine Wave 500W',
      'Output aman untuk perangkat elektronik sensitif (laptop, monitor, modem)',
      'Desain modular plug-and-play yang bisa diekspansi hingga 300Wp',
    ],
    installationSteps: [
      'Letakkan panel di balkon, kanopi, atau atap menghadap utara/selatan dengan kemiringan 10–15°.',
      'Sambungkan kabel konektor MC4 panel ke unit MPPT Charge Controller dan baterai.',
      'Hubungkan Inverter 500W untuk langsung menyuplai perangkat kerja atau penerangan rumah.',
    ],
    paybackMonths: 15,
    warranty: 'Garansi performa panel 10 tahun',
    visualKey: 'solar-kit',
  },
  {
    id: 'smart-ir-thermostat',
    name: 'Smart Thermostat / IR Remote AC Controller',
    shortName: 'Smart IR AC Controller',
    category: 'Otomatisasi AC',
    efficiencyGrade: 'Efisiensi A+++',
    priceRp: 349000,
    monthlySavingsRp: 220000,
    powerSpec: 'Sensor Suhu & Kelembapan · IR 360°',
    summary:
      'Otomatisasi suhu AC ideal 25°C, matikan AC otomatis saat ruangan kosong atau menjelang subuh, dan kendalikan dari mana saja via ponsel.',
    features: [
      'Sensor suhu presisi ±0,3°C yang menyesuaikan target AC agar kompresor efisien',
      'Mode Eco-Sleep menaikkan suhu bertahap ke 26°C saat dini hari',
      'Peringatan ponsel jika AC tertinggal menyala saat penghuni meninggalkan rumah',
      'Mendukung lebih dari 95% merek AC split dan inverter yang beredar di Indonesia',
    ],
    installationSteps: [
      'Pasang perangkat pada dinding atau meja dalam jangkauan pandang unit AC indoor.',
      'Hubungkan daya kabel USB-C dan lakukan sinkronisasi kode remote otomatis di aplikasi.',
      'Aktifkan profil "Hemat 25°C" dan jadwal mati otomatis pagi hari.',
    ],
    paybackMonths: 2,
    warranty: 'Garansi resmi 2 tahun',
    visualKey: 'ir-thermostat',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-solar-cost',
    question: 'Berapa estimasi biaya pemasangan solar panel rumah tangga dan kapan balik modal (ROI)?',
    answer:
      'Untuk rumah daya 1.300–2.200 VA, sistem PLTS Atap berkapasitas 1,5–2,2 kWp umumnya memerlukan investasi sekitar Rp 18 juta hingga Rp 28 juta sudah termasuk inverter dan pemasangan. Dengan penghematan tagihan listrik Rp 350 ribu–Rp 550 ribu per bulan, titik balik modal (ROI) rata-rata tercapai dalam 4,5 hingga 6 tahun, sementara umur pakai panel mencapai 25 tahun.',
  },
  {
    id: 'faq-led-lifespan',
    question: 'Berapa lama daya tahan lampu LED pintar dibanding lampu biasa?',
    answer:
      'Lampu LED berkualitas memiliki usia pakai rata-rata 15.000 hingga 25.000 jam. Jika menyala 6 jam per hari, satu lampu LED dapat bertahan 7 hingga 11 tahun—jauh melampaui lampu pijar (1.000 jam) maupun lampu neon CFL (6.000–8.000 jam), sekaligus menghemat konsumsi daya hingga 85%.',
  },
  {
    id: 'faq-smart-safety',
    question: 'Apakah perangkat Smart Plug dan Smart IR Controller aman dipakai 24 jam?',
    answer:
      'Ya, selama memilih produk bersertifikasi keamanan listrik (SNI / CE) dengan material tahan api dan fitur proteksi beban lebih (overload protection). Smart Plug berkapasitas 16A (3.500W) dirancang untuk operasi kontinu 24 jam dan justru meningkatkan keamanan karena dapat memutus arus perangkat panas secara otomatis.',
  },
  {
    id: 'faq-ac-temp',
    question: 'Mengapa suhu AC 24–26°C direkomendasikan daripada 18–20°C?',
    answer:
      'Di iklim tropis Indonesia dengan suhu luar 31–34°C, mengatur AC di 18°C memaksa kompresor bekerja terus-menerus pada daya puncak. Menaikkan pengaturan ke 24–26°C mengurangi selisih termal secara signifikan, menghemat listrik AC hingga 18–25% sekaligus menjaga kelembapan ruangan tetap nyaman.',
  },
  {
    id: 'faq-start-free',
    question: 'Bagaimana memulai hemat listrik hari ini tanpa membeli perangkat baru?',
    answer:
      'Anda bisa langsung memangkas 15–20% tagihan tanpa biaya awal dengan tiga kebiasaan utama: setel suhu AC di 25°C + timer tidur, cabut perangkat elektronik standby sebelum tidur, dan manfaatkan cahaya matahari alami dengan membuka tirai pada siang hari.',
  },
];
