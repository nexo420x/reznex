import type { LucideIcon } from "lucide-react";
import { Antenna, AudioLines, Compass, Gauge, Globe2, Radio, RadioTower, Waves, Wind, Wrench, Zap, Satellite } from "lucide-react";

export type LessonBlock = { title: string; body: string; bullets?: string[] };
export type LessonSource = { label: string; href: string };
export type LessonPractice = { title: string; steps: string[]; expected: string; english: { title: string; steps: string[]; expected: string } };
export type LessonCheck = { question: string; options: string[]; answerIndex: number; explanation: string; english: { question: string; options: string[]; explanation: string } };
export type RadioLessonIcon = "waves" | "radio" | "compass" | "tower" | "globe" | "antenna" | "gauge" | "zap" | "audio" | "wrench" | "satellite";
export type RadioPropagationLesson = {
  slug: string;
  module: "fundamentals" | "propagation" | "antennas" | "operation";
  title: string;
  subtitle: string;
  takeaway: string;
  minutes: number;
  level: "Începător" | "Intermediar";
  icon: RadioLessonIcon;
  blocks: LessonBlock[];
  example: { title: string; body: string };
  recap: string[];
  sources: LessonSource[];
  english: {
    moduleTitle: string;
    title: string;
    subtitle: string;
    takeaway: string;
    level: string;
    blocks: LessonBlock[];
    example: { title: string; body: string };
    recap: string[];
  };
};

export const RADIO_COURSE_MODULES = [
  { id: "fundamentals", title: "Înțelege semnalul", en: "Understand the signal", description: "De la undă și frecvență la benzile folosite în radioamatorism.", descriptionEn: "From radio waves and frequency to the bands used in amateur radio.", icon: Waves },
  { id: "propagation", title: "Urmărește drumul undei", en: "Follow the wave", description: "Cum schimbă atmosfera, relieful și distanța recepția.", descriptionEn: "How the atmosphere, terrain, and distance shape reception.", icon: Wind },
  { id: "antennas", title: "Construiește legătura", en: "Build the link", description: "Antene, polarizare, cablu, pierderi și bugetul unei legături.", descriptionEn: "Antennas, polarization, feed line, losses, and a link budget.", icon: Antenna },
  { id: "operation", title: "Ascultă și operează", en: "Listen and operate", description: "Squelch, tonuri, repetoare și depanare metodică.", descriptionEn: "Squelch, tones, repeaters, and methodical troubleshooting.", icon: RadioTower },
] as const;

export const RADIO_LESSON_ICONS: Record<RadioLessonIcon, LucideIcon> = {
  waves: Waves, radio: Radio, compass: Compass, tower: RadioTower, globe: Globe2,
  antenna: Antenna, gauge: Gauge, zap: Zap, audio: AudioLines, wrench: Wrench, satellite: Satellite,
};

const SOURCES = {
  arrlBasics: { label: "ARRL - Radio Wave Propagation (educational handbook)", href: "https://www.arrl.org/files/file/Radio%20Lab%20Handbook/Lesson%202/RLH%20Unit%202.pdf" },
  arrlModes: { label: "ARRL - VHF/UHF propagation modes", href: "https://www.arrl.org/distance-records" },
  ituVocabulary: { label: "ITU-R Recommendation V.573 - Radiocommunication vocabulary", href: "https://www.itu.int/rec/R-REC-V.573" },
  ituP533: { label: "ITU-R P.533 - HF circuit prediction method", href: "https://www.itu.int/rec/R-REC-P.533/en" },
  ituP525: { label: "ITU-R P.525 - Free-space attenuation", href: "https://www.itu.int/rec/R-REC-P.525/en" },
  ituP526: { label: "ITU-R P.526 - Diffraction", href: "https://www.itu.int/rec/R-REC-P.526/en" },
  arrlFeedline: { label: "ARRL - Feed lines and SWR", href: "https://www.arrl.org/feed-lines" },
  yaesu: { label: "Yaesu FT-991A - Operating Manual (squelch and CTCSS/DCS)", href: "https://www.yaesu.com/Files/4CB893D7-1018-01AF-FA97E9E9AD48B50C/FT-991A_OM_ENG_EH067M205_2111A-KS-1.pdf" },
  ancom: { label: "ANCOM - Radioamatori: documente și programe", href: "https://www.ancom.ro/category/autorizare-ro/radioamatori/" },
} satisfies Record<string, LessonSource>;

export const RADIO_PROPAGATION_LESSONS: RadioPropagationLesson[] = [
  {
    slug: "undele-radio-pe-inteles",
    module: "fundamentals",
    title: "Undele radio, fără mister",
    subtitle: "Ce pleacă din antenă, ce se deplasează prin spațiu și ce ajunge la receptor.",
    takeaway: "O undă radio transportă energie și informație; antena o transformă din curent electric în câmp electromagnetic și înapoi.",
    minutes: 7, level: "Începător", icon: "waves",
    blocks: [
      { title: "Imaginează-ți un cerc care se lărgește", body: "Când arunci o pietricică în apă, cercurile se îndepărtează de locul impactului. O undă radio nu este apă și nu are nevoie de aer: este o variație a câmpurilor electric și magnetic care se propagă prin spațiu. În vid, viteza ei este viteza luminii; în aer este foarte apropiată de aceasta." },
      { title: "Trei mărimi care descriu unda", body: "Frecvența arată câte oscilații au loc într-o secundă și se măsoară în hertzi. Lungimea de undă este distanța dintre două puncte succesive aflate în aceeași fază. Amplitudinea este legată de intensitatea câmpului recepționat. Relația de bază este λ = c / f: când frecvența crește, lungimea de undă scade." },
      { title: "Ce face antena", body: "În emisie, curentul alternativ din antenă creează câmpul electromagnetic care se propagă. În recepție, câmpul incident induce un semnal electric mic în antenă. Antena nu trimite un fascicul îngust în orice direcție: forma antenei și montajul ei determină diagrama de radiație și polarizarea." },
    ],
    example: { title: "Un calcul de ordinul întâi", body: "La 145 MHz, λ ≈ 300 / 145 = 2,07 m. Valoarea te ajută să înțelegi dimensiunile antenelor din banda de 2 metri; o antenă reală se ajustează după construcție și montaj." },
    recap: ["λ = c / f; frecvență mai mare înseamnă lungime de undă mai mică.", "Antena convertește între semnal electric și undă electromagnetică.", "Raza nu se poate deduce doar din puterea emițătorului."],
    sources: [SOURCES.arrlBasics],
    english: {
      moduleTitle: "Understand the signal", title: "Radio waves, without the mystery", subtitle: "What leaves an antenna, travels through space, and reaches a receiver.",
      takeaway: "A radio wave carries energy and information. An antenna converts electrical current into an electromagnetic field, and back again.", level: "Beginner",
      blocks: [
        { title: "Picture ripples spreading out", body: "Drop a pebble into water and ripples move away from the impact. A radio wave is not water and does not need air: it is a changing electric and magnetic field that propagates through space. In a vacuum it travels at the speed of light; in air the speed is very close." },
        { title: "Three quantities describe a wave", body: "Frequency is the number of cycles per second, measured in hertz. Wavelength is the distance between matching points on successive cycles. Amplitude relates to the strength of the received field. The basic relationship is λ = c / f: as frequency rises, wavelength gets shorter." },
        { title: "What an antenna does", body: "When transmitting, alternating current in the antenna creates the electromagnetic field that propagates. When receiving, an incoming field induces a small electrical signal in the antenna. An antenna does not always send a narrow beam in every direction: its shape and installation determine its radiation pattern and polarization." },
      ],
      example: { title: "A first-order calculation", body: "At 145 MHz, λ ≈ 300 / 145 = 2.07 m. This helps explain antenna dimensions in the 2-metre band; a real antenna must be adjusted for its construction and installation." },
      recap: ["λ = c / f; higher frequency means shorter wavelength.", "An antenna converts between an electrical signal and an electromagnetic wave.", "Range cannot be calculated from transmitter power alone."],
    },
  },
  {
    slug: "benzi-hf-vhf-uhf",
    module: "fundamentals", title: "HF, VHF și UHF: ce se schimbă?",
    subtitle: "Benzile nu sunt doar numere pe afișaj; frecvența schimbă lungimea de undă și felul în care proiectăm legătura.",
    takeaway: "HF poate susține legături ionosferice la distanțe mari; VHF și UHF sunt folosite frecvent pentru legături locale, directe sau prin repetor.",
    minutes: 8, level: "Începător", icon: "radio",
    blocks: [
      { title: "Numele benzilor", body: "HF înseamnă 3–30 MHz, VHF 30–300 MHz, iar UHF 300–3.000 MHz, conform denumirilor internaționale. Un radioamator întâlnește, de exemplu, benzile de 3,5 și 14 MHz în HF, circa 145 MHz în VHF și circa 433 MHz în UHF. Alocările exacte și condițiile de utilizare trebuie verificate în planurile și regulile actuale." },
      { title: "Frecvența schimbă antena și traseul", body: "Pe măsură ce frecvența crește, lungimea de undă scade, iar antenele rezonante pot fi mai mici. Dar frecvența singură nu decide distanța. La HF, ionosfera poate refracta undele înapoi spre Pământ. La VHF/UHF, legăturile terestre depind adesea de vizibilitatea radio, înălțime, relief și refracția troposferică." },
      { title: "Banda nu este un mod de emisie", body: "HF, VHF și UHF descriu intervale de frecvență. AM, FM, SSB, CW și modurile digitale descriu felul în care informația este transmisă. Un echipament și o autorizație pot permite numai o parte din combinațiile posibile; verifică limitele aplicabile înainte de emisie." },
    ],
    example: { title: "Aceeași distanță, condiții diferite", body: "Două stații aflate la câteva sute de kilometri pot fi greu de auzit pe o legătură VHF obișnuită, dar audibile pe HF prin propagare ionosferică atunci când frecvența și condițiile sunt potrivite. Niciuna dintre variante nu este garantată permanent." },
    recap: ["HF: 3–30 MHz; VHF: 30–300 MHz; UHF: 300–3.000 MHz.", "Banda indică frecvența, nu modul de emisie.", "Alege frecvența, antena și modul în funcție de scop și de regulile actuale."],
    sources: [SOURCES.ancom, SOURCES.arrlBasics],
    english: {
      moduleTitle: "Understand the signal", title: "HF, VHF, and UHF: what changes?", subtitle: "Bands are more than numbers on a display: frequency changes wavelength and how we plan a radio link.",
      takeaway: "HF can support long-distance ionospheric contacts; VHF and UHF are often used for local, direct, or repeater-assisted links.", level: "Beginner",
      blocks: [
        { title: "The band names", body: "HF means 3–30 MHz, VHF 30–300 MHz, and UHF 300–3,000 MHz under the international designations. An amateur operator may encounter, for example, 3.5 and 14 MHz bands in HF, around 145 MHz in VHF, and around 433 MHz in UHF. Check current band plans and regulations for exact allocations and conditions." },
        { title: "Frequency changes antennas and paths", body: "As frequency rises, wavelength gets shorter, so resonant antennas can be smaller. But frequency alone does not determine range. At HF, the ionosphere can refract waves back toward Earth. For terrestrial VHF/UHF, links often depend on radio visibility, height, terrain, and tropospheric refraction." },
        { title: "A band is not a transmission mode", body: "HF, VHF, and UHF describe frequency ranges. AM, FM, SSB, CW, and digital modes describe how information is transmitted. A particular radio and licence may allow only some combinations; check the applicable limits before transmitting." },
      ],
      example: { title: "Same distance, different conditions", body: "Two stations a few hundred kilometres apart may be hard to hear over an ordinary VHF path, yet audible on HF through ionospheric propagation when the frequency and conditions are right. Neither outcome is guaranteed all the time." },
      recap: ["HF: 3–30 MHz; VHF: 30–300 MHz; UHF: 300–3,000 MHz.", "A band identifies frequency, not transmission mode.", "Choose the frequency, antenna, and mode for the purpose and current rules."],
    },
  },
  {
    slug: "cum-ajunge-semnalu-la-receptor",
    module: "propagation", title: "Cum ajunge semnalul la receptor",
    subtitle: "Linie directă, undă de sol, ionosferă și atmosferă: mai multe căi, fiecare cu limitele ei.",
    takeaway: "Semnalul poate ajunge pe căi diferite; ceea ce auzi este rezultatul traseului, al antenelor și al receptorului.",
    minutes: 9, level: "Începător", icon: "compass",
    blocks: [
      { title: "Calea directă și orizontul radio", body: "La frecvențe VHF și mai sus, o cale directă între antene este adesea importantă. Pământul este curbat, însă atmosfera refractă de obicei undele puțin, astfel că orizontul radio poate depăși orizontul geometric. Înălțimea antenelor și profilul terenului contează; nu există o singură rază fixă pentru toate legăturile." },
      { title: "Unda de sol și unda ionosferică", body: "Unda de sol urmează suprafața Pământului într-o măsură care depinde de frecvență și de proprietățile solului. La HF, undele pot fi refractate de ionosferă și se pot întoarce spre sol, permițând legături dincolo de orizont. În predarea introductivă se spune uneori «reflexie ionosferică», dar refracția este descrierea fizică mai potrivită." },
      { title: "Atmosfera și obstacolele", body: "Relieful poate bloca sau difracta semnalul; clădirile și vegetația îl pot absorbi, reflecta sau împrăștia. Schimbările de temperatură și umiditate modifică refractivitatea troposferei și pot extinde ori reduce temporar acoperirea. Reflecțiile pot crea mai multe copii ale semnalului, care se adună sau se anulează parțial." },
    ],
    example: { title: "De ce mutarea cu un metru poate ajuta", body: "Într-un oraș, semnalul poate ajunge atât direct, cât și după reflexii de la clădiri. O deplasare mică a antenei schimbă faza căilor și poate îmbunătăți sau înrăutăți recepția într-un anumit punct." },
    recap: ["Linia directă contează frecvent la VHF/UHF, dar nu este singurul mecanism.", "HF poate folosi refracția ionosferică pentru legături peste orizont.", "Terenul și reflexiile schimbă semnalul de la un loc la altul."],
    sources: [SOURCES.arrlBasics, SOURCES.ituVocabulary],
    english: {
      moduleTitle: "Follow the wave", title: "How a signal reaches a receiver", subtitle: "Direct paths, ground wave, ionosphere, and atmosphere: several paths, each with limits.",
      takeaway: "A signal can arrive by different paths; what you hear depends on the path, antennas, and receiver.", level: "Beginner",
      blocks: [
        { title: "Direct path and radio horizon", body: "At VHF and above, a direct path between antennas is often important. Earth is curved, but the atmosphere usually bends radio waves slightly, so the radio horizon can extend beyond the geometric horizon. Antenna height and terrain profile matter; no single fixed range applies to every link." },
        { title: "Ground wave and ionospheric wave", body: "Ground waves follow Earth’s surface to an extent that depends on frequency and ground properties. At HF, waves can be refracted by the ionosphere and return toward the ground, supporting contacts beyond the horizon. Introductory explanations sometimes say “ionospheric reflection,” but refraction is the more accurate physical description." },
        { title: "Atmosphere and obstacles", body: "Terrain can block or diffract a signal; buildings and vegetation may absorb, reflect, or scatter it. Changes in temperature and humidity affect tropospheric refractivity and can temporarily extend or reduce coverage. Reflections can create multiple copies of a signal that partly reinforce or cancel one another." },
      ],
      example: { title: "Why moving one metre can help", body: "In a city, a signal may arrive directly and after reflections from buildings. A small antenna move changes the phase of those paths and can improve or worsen reception at a particular spot." },
      recap: ["A direct path is common at VHF/UHF, but it is not the only mechanism.", "HF can use ionospheric refraction for beyond-horizon contacts.", "Terrain and reflections change the signal from place to place."],
    },
  },
  {
    slug: "propagare-vhf-uhf",
    module: "propagation", title: "Propagarea VHF și UHF în teren real",
    subtitle: "De ce contează înălțimea, relieful, clădirile și uneori vremea mai mult decât cifrele de pe cutia stației.",
    takeaway: "VHF/UHF sunt în principal legături terestre cu vizibilitate radio, dar difracția, împrăștierea și troposfera pot duce semnalul și dincolo de traseul direct.",
    minutes: 10, level: "Intermediar", icon: "tower",
    blocks: [
      { title: "Vizibilitatea radio nu înseamnă vedere perfectă", body: "O legătură directă nu cere ca operatorii să se vadă cu ochiul liber, dar obstacolele dintre antene și terenul din jur pot slăbi semnalul. În proiectarea legăturilor se analizează și zona Fresnel din jurul traseului; un obstacol poate afecta semnalul chiar dacă linia centrală pare liberă. La o legătură mobilă, mediul se schimbă pe măsură ce te deplasezi." },
      { title: "Difracție, împrăștiere și ducting", body: "Undele pot difracta în jurul unor obstacole, deși pierderea crește. Neregularitățile troposferice pot împrăștia o parte din energie. În anumite condiții atmosferice, refracția poate ghida undele într-un strat numit duct, extinzând acoperirea pe distanțe mari. Aceste contacte pot fi reale, dar nu sunt o promisiune de acoperire zilnică." },
      { title: "Diferențe între VHF și UHF", body: "Nu există o regulă simplă că una dintre benzi «trece prin obstacole» întotdeauna mai bine. Frecvența, materialele, geometria, polarizarea, antena și receptorul schimbă rezultatul. În interiorul clădirilor, poziția stației și pierderile prin pereți pot domina diferențele teoretice dintre benzi." },
    ],
    example: { title: "Test simplu de teren", body: "Compară recepția într-un punct fix, apoi mută antena mai sus sau într-o zonă deschisă. Păstrează aceeași stație, frecvență și orientare. Schimbă câte un factor odată; altfel nu vei ști ce a îmbunătățit legătura." },
    recap: ["Terenul și înălțimea sunt decisive pentru multe legături VHF/UHF.", "Zona Fresnel și difracția explică de ce obstacolele contează chiar fără blocaj vizual evident.", "Ducting-ul poate extinde raza, dar este variabil."],
    sources: [SOURCES.arrlModes, SOURCES.ituP526, SOURCES.ituVocabulary],
    english: {
      moduleTitle: "Follow the wave", title: "VHF and UHF propagation in real terrain", subtitle: "Why height, terrain, buildings, and sometimes weather matter more than the numbers on a radio box.",
      takeaway: "VHF/UHF terrestrial links are often near line of sight, but diffraction, scattering, and tropospheric effects can carry signals beyond a direct path.", level: "Intermediate",
      blocks: [
        { title: "Radio visibility is not the same as a clear view", body: "A direct radio link does not require operators to see one another, but obstacles and nearby terrain can weaken the signal. Link planning also considers the Fresnel zone around the path; an obstruction can matter even when the centre line looks clear. For a mobile link, the surroundings change as you move." },
        { title: "Diffraction, scattering, and ducting", body: "Waves can diffract around some obstacles, although this adds loss. Tropospheric irregularities can scatter some energy. Under certain atmospheric conditions, refraction can guide waves within a layer called a duct, extending coverage over long distances. Such contacts are real, but they do not guarantee everyday coverage." },
        { title: "Differences between VHF and UHF", body: "There is no simple rule that one band always “gets through obstacles” better. Frequency, materials, geometry, polarization, antenna, and receiver all affect the result. Indoors, the station’s position and wall losses may dominate theoretical differences between bands." },
      ],
      example: { title: "A simple field test", body: "Compare reception from one fixed spot, then raise the antenna or move to an open area. Keep the radio, frequency, and orientation the same. Change one factor at a time so you can tell what helped the link." },
      recap: ["Terrain and antenna height are decisive for many VHF/UHF links.", "The Fresnel zone and diffraction explain why obstacles matter even without an obvious visual blockage.", "Ducting can extend range, but it varies."],
    },
  },
  {
    slug: "ionosfera-si-hf",
    module: "propagation", title: "Ionosfera: cum face HF posibilă la distanță",
    subtitle: "Ionosfera nu este o oglindă fixă. Se schimbă cu ora, anotimpul, activitatea solară și frecvența folosită.",
    takeaway: "Pe HF, ionizarea atmosferei poate refracta undele înapoi spre Pământ; o frecvență potrivită depinde de traseu și de condițiile momentului.",
    minutes: 11, level: "Intermediar", icon: "globe",
    blocks: [
      { title: "D, E și F: roluri diferite", body: "Ionosfera cuprinde regiuni cu densități diferite de electroni liberi. Regiunea D, mai pronunțată ziua, absoarbe mai ales frecvențele HF joase. E poate refracta unele frecvențe și, în episoade sporadice, poate susține propagare VHF. Regiunea F este importantă pentru multe legături HF la distanță; ziua se poate separa în F1 și F2, iar noaptea structura se schimbă." },
      { title: "MUF și LUF, pe înțeles", body: "MUF este cea mai înaltă frecvență care poate susține o anumită cale ionosferică într-un interval dat. LUF este limita inferioară practică, unde absorbția și zgomotul pot face legătura inutilizabilă pentru sistemul respectiv. Între ele există o fereastră care se mișcă; nu există o frecvență HF universală «cea mai bună»." },
      { title: "Salturi și zona de skip", body: "O undă HF care se întoarce de la ionosferă poate ajunge departe de emițător, iar semnalul local poate urma o altă cale. Distanța dintre aceste zone depinde de unghiul de radiație, frecvență, ionizare și sol. «Zona de skip» descrie o zonă de recepție slabă pentru anumite căi și momente, nu o zonă în care recepția este imposibilă în orice condiții." },
    ],
    example: { title: "De ce se schimbă banda potrivită", body: "O frecvență joasă poate fi absorbită mai puternic ziua, iar seara o frecvență mai joasă poate susține o legătură mai bine. Pentru distanțe și ore diferite, modelul ITU folosește probabilități și parametri de traseu, nu o regulă universală." },
    recap: ["Ionosfera refractă undele; nu funcționează ca o oglindă rigidă.", "D influențează absorbția, iar E/F pot susține căi HF în condiții potrivite.", "MUF, LUF și skip depind de timp, traseu și frecvență."],
    sources: [SOURCES.arrlBasics, SOURCES.ituP533, SOURCES.ituVocabulary],
    english: {
      moduleTitle: "Follow the wave", title: "The ionosphere: how HF travels far", subtitle: "The ionosphere is not a fixed mirror. It changes with time of day, season, solar activity, and operating frequency.",
      takeaway: "On HF, atmospheric ionization can refract waves back toward Earth; the right frequency depends on the path and current conditions.", level: "Intermediate",
      blocks: [
        { title: "D, E, and F: different roles", body: "The ionosphere contains regions with different densities of free electrons. The D region is stronger in daylight and absorbs lower HF frequencies most. The E region can refract some frequencies and, during sporadic events, support VHF propagation. The F region matters for many long-distance HF paths; during daytime it can split into F1 and F2, and its structure changes at night." },
        { title: "MUF and LUF in plain language", body: "MUF is the highest frequency that can support a particular ionospheric path for a given period. LUF is the practical lower limit where absorption and noise can make a particular link unusable. The usable window moves; there is no universally “best” HF frequency." },
        { title: "Hops and the skip zone", body: "An HF wave returning from the ionosphere may land far from the transmitter while a local signal follows a different path. The distance between these areas depends on radiation angle, frequency, ionization, and ground. A “skip zone” describes poor reception for certain paths and times, not a place where reception is always impossible." },
      ],
      example: { title: "Why the useful band changes", body: "A lower frequency may be absorbed more strongly in daylight, while a lower frequency in the evening may support a path better. For different distances and times, the ITU method uses probabilities and path parameters rather than one universal rule." },
      recap: ["The ionosphere refracts waves; it is not a rigid mirror.", "The D region affects absorption, while E/F regions can support HF paths under suitable conditions.", "MUF, LUF, and skip depend on time, path, and frequency."],
    },
  },
  {
    slug: "antene-polarizare-si-directivitate",
    module: "antennas", title: "Antena: direcție, polarizare și câștig",
    subtitle: "O antenă potrivită ajută energia disponibilă să ajungă unde trebuie. Nu creează energie suplimentară.",
    takeaway: "Poziția și orientarea antenei pot schimba legătura la fel de mult ca puterea emisă.",
    minutes: 9, level: "Începător", icon: "antenna",
    blocks: [
      { title: "Omnidirecțională nu înseamnă în toate direcțiile", body: "O antenă verticală simplă radiază în general mai mult în jurul ei pe orizontală decât de-a lungul axei. O antenă directivă, precum Yagi, concentrează mai multă energie în anumite direcții și are zone mai slabe în altele. Diagrama de radiație arată acest comportament în planuri diferite." },
      { title: "Polarizarea", body: "Polarizarea liniară este dată de orientarea câmpului electric. Pentru legături directe, antenele cu polarizări aliniate tind să cupleze mai eficient. Reflexiile și mediul pot roti sau amesteca polarizarea; o nepotrivire nu înseamnă automat tăcere completă, dar poate produce pierdere." },
      { title: "Câștigul antenei", body: "Câștigul exprimă cât de concentrată este radiația într-o direcție, raportată la o antenă de referință. dBi raportează la radiatorul izotrop ideal, iar dBd la dipolul de referință; 0 dBd ≈ 2,15 dBi. Câștigul direcțional vine cu un tipar: mai mult într-o direcție înseamnă de regulă mai puțin în altele." },
      { title: "Dipol, verticală și Yagi", body: "Un dipol simplu are două brațe și este adesea montat cu fiecare braț în jur de un sfert de lungime de undă. O verticală de un sfert de undă lucrează împreună cu un plan de masă sau contragreutate; fără acesta, comportamentul poate diferi de modelul ideal. O Yagi folosește elemente parazite pentru a forma un tipar mai directiv. Lungimile calculate sunt puncte de pornire: diametrul conductorului, izolația, înălțimea și obiectele apropiate schimbă reglajul și diagrama." },
    ],
    example: { title: "Alege antena după legătură", body: "Pentru comunicații mobile în jurul tău, o antenă verticală poate fi practică. Pentru o stație fixă care urmărește o direcție sau un satelit, o antenă direcțională poate ajuta, dacă orientarea și modul de operare sunt potrivite." },
    recap: ["Diagrama de radiație descrie unde antena transmite și recepționează mai bine.", "Polarizarea contează, dar reflexiile pot schimba rezultatul.", "Câștigul redistribuie energia; nu este amplificare fără cost în celelalte direcții."],
    sources: [SOURCES.ancom, SOURCES.arrlBasics],
    english: {
      moduleTitle: "Build the link", title: "Antennas: direction, polarization, and gain", subtitle: "A suitable antenna helps available energy go where it is needed. It does not create extra energy.",
      takeaway: "Antenna position and orientation can change a radio link as much as transmit power.", level: "Beginner",
      blocks: [
        { title: "Omnidirectional does not mean every direction", body: "A simple vertical antenna generally radiates more around it horizontally than along its axis. A directional antenna such as a Yagi concentrates more energy in certain directions and less in others. Its radiation pattern shows this behaviour across different planes." },
        { title: "Polarization", body: "Linear polarization is defined by the orientation of the electric field. For direct paths, antennas with aligned polarization tend to couple more efficiently. Reflections and the environment can rotate or mix polarization; a mismatch does not always mean complete silence, but it can cause loss." },
        { title: "Antenna gain", body: "Gain describes how concentrated radiation is in a direction, compared with a reference antenna. dBi uses an ideal isotropic radiator; dBd uses a reference dipole. 0 dBd is about 2.15 dBi. Directional gain comes with a pattern: more in one direction generally means less in others." },
        { title: "Dipole, vertical, and Yagi", body: "A simple dipole has two arms and is often installed with each arm around a quarter wavelength long. A quarter-wave vertical works with a ground plane or counterpoise; without one, its behaviour may differ from the ideal model. A Yagi uses parasitic elements to create a more directional pattern. Calculated lengths are starting points: conductor diameter, insulation, height, and nearby objects change tuning and pattern." },
      ],
      example: { title: "Choose for the link", body: "For mobile communication around you, a vertical antenna can be practical. For a fixed station aimed in one direction or at a satellite, a directional antenna may help if its pointing and operating mode are suitable." },
      recap: ["The radiation pattern shows where an antenna transmits and receives best.", "Polarization matters, but reflections can change the result.", "Gain redistributes energy; it is not free amplification in every direction."],
    },
  },
  {
    slug: "cablu-pierderi-si-swr",
    module: "antennas", title: "Cablu, adaptare și SWR fără mituri",
    subtitle: "SWR este un indiciu despre adaptare, dar nu îți spune singur dacă antena transmite bine sau dacă legătura va fi bună.",
    takeaway: "Pierderea din cablu și adaptarea contează; măsoară la locul potrivit și interpretează SWR în context.",
    minutes: 10, level: "Intermediar", icon: "gauge",
    blocks: [
      { title: "De ce folosim linie de transmisie", body: "Cablul coaxial transportă semnalul între stație și antenă. Linia are impedanță caracteristică, pierderi și limite de putere/frecvență. În sistemele radioamatoriale este comună impedanța nominală de 50 Ω, dar performanța reală depinde de cablu, conectori, lungime, frecvență și instalare." },
      { title: "Ce spune SWR", body: "SWR (sau ROS) descrie raportul dintre undele staționare de pe linie, asociat nepotrivirii de impedanță la sarcină. 1:1 indică adaptare ideală la punctul de măsură; un SWR mai mare arată o nepotrivire mai mare acolo. Nu este un wattmetru, un indicator direct al razei și nici o măsură completă a eficienței antenei." },
      { title: "Formula și ce nu măsoară", body: "SWR = (1 + |Γ|) / (1 - |Γ|), unde Γ este coeficientul de reflexie la punctul analizat. De exemplu, SWR 2:1 corespunde lui |Γ| = 1/3; pe o linie ideală, fracția de putere reflectată este |Γ|², aproximativ 11%. Cifra nu spune câtă putere se pierde în cablu și nici cât de eficientă este antena în spațiu." },
      { title: "Unde se pierde puterea", body: "Un SWR aparent acceptabil măsurat la stație nu garantează adaptare bună la antenă: cablul poate avea pierderi și poate masca o parte din energia reflectată. Un SWR mare poate crește solicitarea etajului final, în funcție de echipament și protecțiile lui. Urmează manualul și folosește o sarcină artificială potrivită la reglaje." },
    ],
    example: { title: "Înainte să schimbi antena", body: "Inspectează întâi conectorii, umezeala și traseul cablului. Compară măsurarea la stație cu o măsurare lângă antenă, dacă ai echipamentul și știi să o faci. Nu transmite în timp ce conectezi sau deconectezi cablul." },
    recap: ["SWR descrie adaptarea la punctul unde măsori.", "Pierderile cablului pot încălzi sistemul și pot ascunde o nepotrivire.", "Respectă limitele și recomandările producătorului stației."],
    sources: [SOURCES.ancom, SOURCES.arrlFeedline, SOURCES.ituP525],
    english: {
      moduleTitle: "Build the link", title: "Feed line, matching, and SWR without myths", subtitle: "SWR is a clue about matching, but alone it cannot tell you whether an antenna radiates well or a link will work.",
      takeaway: "Feed-line loss and impedance matching matter; measure at the right point and interpret SWR in context.", level: "Intermediate",
      blocks: [
        { title: "Why use a feed line", body: "Coaxial cable carries a signal between the radio and antenna. A line has characteristic impedance, loss, and power/frequency limits. Amateur-radio systems commonly use a nominal 50 Ω impedance, but actual performance depends on the cable, connectors, length, frequency, and installation." },
        { title: "What SWR tells you", body: "SWR describes the standing-wave ratio on a line, associated with an impedance mismatch at the load. 1:1 indicates an ideal match at the measurement point; a higher ratio indicates a larger mismatch there. It is not a wattmeter, a direct range indicator, or a complete measure of antenna efficiency." },
        { title: "The formula and what it does not measure", body: "SWR = (1 + |Γ|) / (1 - |Γ|), where Γ is the reflection coefficient at the point being analysed. For example, 2:1 SWR corresponds to |Γ| = 1/3; on an ideal line, the reflected-power fraction is |Γ|², about 11%. That figure does not show how much power the feed line loses or how efficiently the antenna radiates." },
        { title: "Where power is lost", body: "An apparently acceptable SWR measured at the radio does not guarantee a good match at the antenna: cable loss can mask some reflected energy. A high SWR can stress the transmitter output stage, depending on the radio and its protection. Follow the manual and use a suitable dummy load for adjustments." },
      ],
      example: { title: "Before replacing the antenna", body: "First inspect connectors, moisture, and the cable route. If you have the equipment and know how to use it, compare a measurement at the radio with one near the antenna. Never transmit while connecting or disconnecting the feed line." },
      recap: ["SWR describes matching at the point where you measure.", "Feed-line loss can waste power and hide a mismatch.", "Follow the radio maker’s limits and instructions."],
    },
  },
  {
    slug: "db-si-bugetul-legaturii",
    module: "antennas", title: "dB și bugetul unei legături radio",
    subtitle: "Un mod practic de a urmări ce câștigi și ce pierzi între emițător și receptor.",
    takeaway: "dB adună câștiguri și pierderi pe o scară logaritmică; un buget de legătură organizează acești factori, fără să promită o acoperire exactă.",
    minutes: 9, level: "Intermediar", icon: "zap",
    blocks: [
      { title: "Ce înseamnă decibelul", body: "Decibelul exprimă un raport, nu o putere absolută. Pentru putere, +3 dB înseamnă aproximativ dublare, iar −3 dB aproximativ înjumătățire. +10 dB înseamnă de zece ori puterea. dBm exprimă puterea raportată la 1 mW; dBi exprimă câștigul antenei raportat la un radiator izotrop ideal." },
      { title: "Pune unitățile în aceeași ecuație", body: "Puterea în dBm se poate combina cu câștiguri și pierderi în dB: nivel primit (dBm) ≈ putere emisă (dBm) + câștig antenă emisie (dBi) - pierderi (dB) - pierdere de cale (dB) + câștig antenă recepție (dBi). De exemplu, 5 W înseamnă aproximativ 37 dBm. Notează punctul la care este măsurată puterea și evită să adaugi de două ori aceeași pierdere." },
      { title: "Bugetul, pas cu pas", body: "Pornești de la puterea emițătorului, adaugi câștigul antenei de emisie, scazi pierderile cablului și ale conectorilor, estimezi pierderea de propagare, apoi adaugi câștigul antenei de recepție și scazi pierderile de pe partea ei. Rezultatul este o estimare a nivelului primit, nu o garanție de inteligibilitate." },
      { title: "Pierdere în spațiu liber", body: "Pentru o cale ideală în spațiu liber, pierderea se poate estima cu FSPL(dB) = 32,44 + 20 log₁₀(f în MHz) + 20 log₁₀(d în km). Formula nu include clădiri, relief, vegetație, fading, polarizare sau zgomot local. Nu o folosi singură pentru a prezice acoperirea unei stații portabile." },
    ],
    example: { title: "Distanța se dublează", body: "În spațiu liber, dublarea distanței adaugă aproximativ 6 dB pierdere la aceeași frecvență. În teren real, obstacolele și reflexiile pot schimba rezultatul mult mai mult." },
    recap: ["dB exprimă raporturi; dBm și dBi sunt referințe diferite.", "Câștigurile și pierderile se adună în bugetul legăturii.", "FSPL este un model ideal, nu predicție de acoperire urbană."],
    sources: [SOURCES.ituP525],
    english: {
      moduleTitle: "Build the link", title: "Decibels and a radio-link budget", subtitle: "A practical way to track what is gained and lost between transmitter and receiver.",
      takeaway: "Decibels add gains and losses on a logarithmic scale; a link budget organizes those factors without promising exact coverage.", level: "Intermediate",
      blocks: [
        { title: "What a decibel means", body: "A decibel expresses a ratio, not an absolute power. For power, +3 dB is about a doubling and −3 dB about a halving. +10 dB means ten times the power. dBm expresses power relative to 1 mW; dBi expresses antenna gain relative to an ideal isotropic radiator." },
        { title: "Put the units in one equation", body: "Power in dBm can be combined with gains and losses in dB: received level (dBm) ≈ transmit power (dBm) + transmit-antenna gain (dBi) - losses (dB) - path loss (dB) + receive-antenna gain (dBi). For example, 5 W is about 37 dBm. Record where power is measured and avoid counting the same loss twice." },
        { title: "Build a budget", body: "Start with transmitter power, add transmit-antenna gain, subtract feed-line and connector losses, estimate propagation loss, then add receive-antenna gain and subtract losses on that side. The result estimates received level; it does not guarantee intelligibility." },
        { title: "Free-space loss", body: "For an ideal free-space path, estimate FSPL(dB) = 32.44 + 20 log₁₀(f in MHz) + 20 log₁₀(d in km). The formula excludes buildings, terrain, vegetation, fading, polarization, and local noise. Do not use it alone to predict handheld-radio coverage." },
      ],
      example: { title: "The distance doubles", body: "In free space, doubling distance adds about 6 dB of loss at the same frequency. In real terrain, obstacles and reflections can change the result much more." },
      recap: ["dB expresses ratios; dBm and dBi use different references.", "Gains and losses add in a link budget.", "FSPL is an ideal model, not an urban coverage prediction."],
    },
  },
  {
    slug: "propagari-speciale-vhf-uhf",
    module: "propagation", title: "Când VHF/UHF ajunge mult mai departe",
    subtitle: "Ducting, sporadic E și meteor scatter sunt fenomene reale, dar apar în condiții diferite și nu oferă acoperire garantată.",
    takeaway: "O legătură neobișnuit de lungă are de obicei o explicație de propagare; observă condițiile și nu generaliza un episod rar.",
    minutes: 8, level: "Intermediar", icon: "globe",
    blocks: [
      { title: "Tropospheric ducting", body: "Troposfera refractă undele radio. Când refractivitatea se schimbă puternic cu înălțimea, de exemplu într-o inversiune de temperatură, undele se pot propaga într-un strat numit duct. Unele căi VHF/UHF se extind astfel pe distanțe mari, adesea deasupra mării sau de-a lungul unei regiuni cu vreme stabilă. Fenomenul depinde de atmosferă și se poate încheia la fel de repede cum a început." },
      { title: "Sporadic E", body: "Uneori apar regiuni ionizate dense în stratul E. Ele pot refracta frecvențe mult mai înalte decât cele folosite de obicei pentru propagarea ionosferică, inclusiv semnale VHF în anumite episoade. «Sporadic» descrie exact caracterul neregulat al fenomenului; o prognoză sau o deschidere observată nu promite că legătura va fi disponibilă mâine." },
      { title: "Meteor scatter și alte moduri", body: "Urmele ionizate lăsate de meteori pot susține căi foarte scurte de propagare VHF. Semnalele apar adesea în rafale și cer moduri, sincronizare și proceduri potrivite. Aurora poate împrăștia semnale în regiunile polare, de regulă cu distorsiuni specifice. Sunt moduri de propagare documentate, nu simple variații ale razei obișnuite a unei stații portabile." },
      { title: "Cum recunoști o deschidere", body: "Notează frecvența, ora, durata, direcția aproximativă, banda și condițiile observate. Compară mai multe recepții și rapoarte independente. O singură legătură reușită poate indica o deschidere, dar nu este o măsurare a acoperirii permanente și nici dovada că puterea mai mare a produs-o." },
    ],
    example: { title: "Jurnal pentru o deschidere neobișnuită", body: "Dacă auzi o stație mult mai îndepărtată decât de obicei, notează datele și caută dacă au fost raportate și alte contacte pe aceeași bandă. Păstrează antena și puterea constante când compari recepții, iar pentru emisie urmează autorizația și regulile aplicabile." },
    recap: ["Ducting-ul este legat de refracția troposferică și condiții atmosferice particulare.", "Sporadic E poate deschide temporar unele trasee VHF.", "Meteor scatter și aurora au semnături și proceduri proprii; niciunul nu garantează rază zilnică."],
    sources: [SOURCES.arrlModes, SOURCES.ituVocabulary],
    english: {
      moduleTitle: "Follow the wave", title: "When VHF/UHF travels much farther",
      subtitle: "Ducting, sporadic E, and meteor scatter are real phenomena, but they occur under different conditions and do not guarantee coverage.",
      takeaway: "An unusually long contact usually has a propagation explanation; observe the conditions and do not generalize from a rare event.", level: "Intermediate",
      blocks: [
        { title: "Tropospheric ducting", body: "The troposphere refracts radio waves. When refractivity changes sharply with height, for example during a temperature inversion, waves may travel within a layer called a duct. Some VHF/UHF paths then extend over long distances, often over water or across a region with stable weather. The effect depends on the atmosphere and may end as quickly as it began." },
        { title: "Sporadic E", body: "Dense ionized regions sometimes form in the E layer. They can refract frequencies much higher than those normally used for ionospheric propagation, including VHF signals during some events. “Sporadic” describes the irregular nature of the phenomenon; a forecast or observed opening does not promise the path will be available tomorrow." },
        { title: "Meteor scatter and other modes", body: "Ionized trails left by meteors can support very brief VHF paths. Signals often arrive in bursts and require suitable modes, timing, and operating procedures. Aurora can scatter signals in polar regions, usually with characteristic distortion. These are documented propagation modes, not ordinary changes to a handheld radio’s everyday range." },
        { title: "Recognizing an opening", body: "Record frequency, time, duration, approximate direction, band, and observed conditions. Compare multiple receptions and independent reports. One successful contact may indicate an opening, but it does not measure permanent coverage or prove that higher power caused it." },
      ],
      example: { title: "Log an unusual opening", body: "If you hear a station much farther away than usual, record the details and check whether other contacts were reported on the same band. Keep antenna and power constant when comparing reception; follow your authorization and applicable rules before transmitting." },
      recap: ["Ducting is associated with tropospheric refraction and particular atmospheric conditions.", "Sporadic E can temporarily open some VHF paths.", "Meteor scatter and aurora have their own signatures and procedures; none guarantees everyday range."],
    },
  },
  {
    slug: "planificarea-unei-legaturi-radio",
    module: "antennas", title: "Planifică o legătură radio, pas cu pas",
    subtitle: "Pune laolaltă frecvența, traseul, antenele, pierderile și receptorul înainte să tragi concluzii despre acoperire.",
    takeaway: "O estimare bună este un lanț de ipoteze explicite și măsurători, nu o cifră de rază scoasă din puterea emițătorului.",
    minutes: 9, level: "Intermediar", icon: "compass",
    blocks: [
      { title: "1. Definește ce înseamnă legătură reușită", body: "Precizează cele două capete, frecvența și modul, cât de inteligibil trebuie să fie mesajul și cât de des trebuie să funcționeze. O legătură ocazională pentru un contact nu are aceleași cerințe ca un serviciu fiabil. Verifică mai întâi ce frecvențe, puteri și moduri îți sunt permise în situația respectivă." },
      { title: "2. Evaluează traseul și antenele", body: "Pentru trasee terestre VHF/UHF, notează înălțimile, relieful și obstacolele. Linia vizuală este un început, iar zona Fresnel amintește că și spațiul din jurul traseului poate conta. Alege antenele după direcție și polarizare și include pierderile estimate în cablul real, la frecvența folosită." },
      { title: "3. Fă un buget, apoi lasă loc variației", body: "Adună puterea exprimată în dBm și câștigurile în dB, apoi scade pierderile de cablu, conectori și cale. Compară nivelul estimat cu sensibilitatea receptorului, dar păstrează o rezervă pentru fading, interferență, zgomot și variația montajului. Formula de spațiu liber este un reper pentru o cale idealizată, nu o simulare completă a terenului." },
      { title: "4. Verifică prin observații", body: "Dacă ai acces, folosește hărți de teren, instrumente de predicție și rapoarte de recepție pentru a verifica ipotezele. Apoi măsoară în condiții sigure și comparabile: aceeași frecvență, același mod și câte o singură schimbare pe rând. Notează rezultatele; o predicție bună explică și limitele ei." },
    ],
    example: { title: "Mini-fișă de proiectare", body: "Scrie: frecvență/mod; locațiile și înălțimile; antene și orientare; lungimea/tipul cablului; puterea și pierderile estimate; obstacolele; nivelul de zgomot; sursa fiecărei valori. Dacă lipsește o valoare, marcheaz-o ca ipoteză, nu ca fapt măsurat." },
    recap: ["Începe cu cerința de fiabilitate și cu regulile aplicabile.", "Analizează traseul, antenele și pierderile întregului sistem.", "Compară estimarea cu observațiile și documentează ipotezele."],
    sources: [SOURCES.ituP525, SOURCES.ituP526, SOURCES.arrlFeedline, SOURCES.ancom],
    english: {
      moduleTitle: "Build the link", title: "Plan a radio link, step by step",
      subtitle: "Bring frequency, path, antennas, losses, and receiver performance together before drawing conclusions about coverage.",
      takeaway: "A sound estimate is a chain of explicit assumptions and measurements, not a range figure inferred from transmitter power alone.", level: "Intermediate",
      blocks: [
        { title: "1. Define what a successful link means", body: "Specify both endpoints, frequency and mode, the required speech intelligibility, and how often the link must work. An occasional contact has different requirements from a dependable service. First check which frequencies, powers, and modes are allowed for your situation." },
        { title: "2. Assess the path and antennas", body: "For terrestrial VHF/UHF paths, record heights, terrain, and obstacles. A visual line is a starting point; the Fresnel zone reminds us that the space around the path can matter too. Choose antennas for direction and polarization, and include estimated loss in the actual feed line at the operating frequency." },
        { title: "3. Make a budget, then allow for variation", body: "Add transmitter power expressed in dBm and antenna gains in dB, then subtract feed-line, connector, and path losses. Compare the estimate with receiver sensitivity, while allowing margin for fading, interference, noise, and installation differences. Free-space loss is a reference for an idealized path, not a complete terrain simulation." },
        { title: "4. Check with observations", body: "If available, use terrain maps, prediction tools, and reception reports to check assumptions. Then measure under safe, comparable conditions: same frequency, same mode, one change at a time. Record results; a good prediction also explains its limits." },
      ],
      example: { title: "A small planning worksheet", body: "Record: frequency/mode; locations and heights; antennas and orientation; feed-line type/length; power and estimated losses; obstacles; noise level; and the source for each value. If a value is unknown, mark it as an assumption rather than a measurement." },
      recap: ["Start with the reliability requirement and applicable rules.", "Assess the path, antennas, and losses across the whole system.", "Compare estimates with observations and document assumptions."],
    },
  },
  {
    slug: "squelch-ctcss-dcs",
    module: "operation", title: "Squelch, CTCSS și DCS: ce fac de fapt",
    subtitle: "Trei setări pe care le vezi des pe stații și repetoare, explicate fără mitul «tonului secret».",
    takeaway: "Squelch-ul controlează când auzi receptorul; CTCSS și DCS pot selecta ce semnale deschid audio-ul, dar nu criptează și nu măresc raza.",
    minutes: 10, level: "Începător", icon: "audio",
    blocks: [
      { title: "Squelch-ul obișnuit", body: "Când receptorul nu detectează un semnal suficient de puternic sau utilizabil, se poate auzi zgomotul de fond. Squelch-ul ține difuzorul închis până când semnalul trece pragul setat. Ridicarea pragului poate reduce deschiderile nedorite, dar un prag prea ridicat poate ascunde semnale slabe. Nu curăță semnalul RF și nu îl face mai puternic." },
      { title: "CTCSS și DCS", body: "CTCSS transmite împreună cu vocea un ton subaudibil; DCS transmite un cod digital. Dacă stația receptoare este setată să verifice acel ton/cod, poate ține difuzorul mut până găsește o potrivire. Setarea poate fi doar de codare la emisie, doar decodare la recepție sau ambele, în funcție de radio." },
      { title: "Ce nu fac tonurile", body: "Tonul nu este parolă, criptare sau canal privat: alte stații pot auzi transmisia dacă ascultă frecvența fără decodarea tonului. Tonurile nu cresc puterea, sensibilitatea și raza. Un ton greșit la recepție poate face să pară că repetorul nu răspunde, deși semnalul ajunge la el." },
      { title: "Reglaj practic", body: "Începe cu squelch-ul la minimul care oprește zgomotul constant. Pentru un repetor analogic, introdu exact tonul cerut la emisie și verifică dacă recepția folosește sau nu tone squelch. Pentru DCS, verifică atât codul, cât și polaritatea dacă manualul radioului o cere." },
      { title: "CTCSS/DCS nu sunt DTMF", body: "DTMF este o pereche de tonuri audio folosită de unele sisteme pentru comenzi sau semnalizare. Nu este același lucru cu CTCSS sau DCS și niciunul dintre aceste sisteme nu trebuie presupus activ fără documentația repetorului. Folosește comenzi numai dacă administratorul le publică și regulile permit." },
    ],
    example: { title: "Repetorul pare tăcut", body: "Verifică mai întâi dacă ești pe frecvența corectă, dacă offsetul și tonul de emisie sunt corecte, apoi dezactivează temporar decodarea CTCSS/DCS la recepție pentru a vedea dacă există activitate. Revino la setarea necesară după diagnostic." },
    recap: ["Squelch-ul este un prag audio bazat pe starea recepției.", "CTCSS este ton analogic; DCS este cod digital.", "Niciunul nu oferă intimitate sau rază suplimentară."],
    sources: [SOURCES.yaesu],
    english: {
      moduleTitle: "Listen and operate", title: "Squelch, CTCSS, and DCS: what they really do", subtitle: "Three common radio and repeater settings, explained without the myth of a “secret tone.”",
      takeaway: "Squelch controls when receiver audio is heard; CTCSS and DCS can select which signals open audio, but do not encrypt or extend range.", level: "Beginner",
      blocks: [
        { title: "Ordinary squelch", body: "When a receiver does not detect a sufficiently strong or usable signal, you may hear background noise. Squelch keeps the speaker muted until a signal crosses its threshold. Raising the threshold may reduce unwanted openings, but setting it too high can hide weak signals. It does not clean up RF or make a signal stronger." },
        { title: "CTCSS and DCS", body: "CTCSS sends a sub-audible tone along with voice; DCS sends a digital code. If the receiving radio is set to check that tone/code, it can keep the speaker muted until it finds a match. Depending on the radio, encoding on transmit, decoding on receive, or both may be enabled." },
        { title: "What tones do not do", body: "A tone is not a password, encryption, or a private channel: other stations can hear the transmission if they monitor the frequency without tone decoding. Tones do not increase power, sensitivity, or range. A wrong receive tone can make it seem as if a repeater is silent even when the signal reaches it." },
        { title: "A practical setup", body: "Start with squelch at the lowest setting that silences constant noise. For an analogue repeater, enter the exact transmit tone it requires and check whether tone squelch is also needed on receive. For DCS, check both code and polarity if your radio manual requires it." },
        { title: "CTCSS/DCS are not DTMF", body: "DTMF is a pair of audio tones used by some systems for commands or signalling. It is different from CTCSS and DCS, and none of these should be assumed active without the repeater documentation. Use commands only when the owner publishes them and the rules allow them." },
      ],
      example: { title: "The repeater seems silent", body: "First check the frequency, offset, and transmit tone. Then temporarily disable CTCSS/DCS receive decoding to see whether there is activity. Restore the required setting after troubleshooting." },
      recap: ["Squelch is an audio threshold based on receiver conditions.", "CTCSS is an analogue tone; DCS is a digital code.", "Neither provides privacy or extra range."],
    },
  },
  {
    slug: "cum-functioneaza-un-repetor",
    module: "operation", title: "Cum funcționează un repetor radio",
    subtitle: "Două frecvențe, un decalaj și o amplasare bună pot lega stații care nu se aud direct.",
    takeaway: "Repetorul recepționează pe o frecvență și retransmite pe alta; în stația utilizatorului, sensurile RX/TX sunt inversate față de repetor.",
    minutes: 8, level: "Începător", icon: "tower",
    blocks: [
      { title: "Stația de pe deal", body: "Un repetor este o stație amplasată de obicei într-un loc înalt. El primește semnalul pe intrare (input) și îl retransmite pe ieșire (output). Înălțimea și amplasarea îi pot oferi legături mai bune către mai multe zone, dar acoperirea depinde de trasee, antene, putere, interferențe și condițiile locale." },
      { title: "Frecvențe și offset", body: "Repetorul are o pereche de frecvențe. Când programezi o stație portabilă, radioul tău transmite pe intrarea repetorului și ascultă ieșirea lui. Offsetul este diferența dintre ele; semnul și valoarea depind de perechea alocată. Verifică mereu dacă tabelul descrie frecvențele din perspectiva repetorului sau a utilizatorului." },
      { title: "Tonul de acces și bunele practici", body: "Unele repetoare cer un ton CTCSS sau un cod DCS ca să activeze retransmisia; altele nu. Tonul nu este un control de acces securizat. Ascultă înainte de apel, folosește parametrii publicați de administrator, transmite identificarea cerută de regulile aplicabile și păstrează mesajele scurte și clare." },
    ],
    example: { title: "Citirea unui rând din director", body: "Înainte să introduci valori în stație, află ce înseamnă coloanele RX și TX în acel director. Pentru repetor: RX este ce recepționează repetorul; pentru stația ta portabilă, aceeași valoare devine frecvența de emisie." },
    recap: ["Repetorul primește pe input și retransmite pe output.", "Stația utilizatorului transmite pe input și ascultă output.", "Offsetul și tonurile se iau dintr-o sursă actualizată și se verifică înainte de folosire."],
    sources: [SOURCES.ancom, SOURCES.yaesu],
    english: {
      moduleTitle: "Listen and operate", title: "How a radio repeater works", subtitle: "Two frequencies, an offset, and a good location can connect stations that cannot hear each other directly.",
      takeaway: "A repeater receives on one frequency and retransmits on another; the user radio’s RX/TX directions are reversed from the repeater’s perspective.", level: "Beginner",
      blocks: [
        { title: "The station on the hill", body: "A repeater is usually installed at a high site. It receives on its input and retransmits on its output. Height and location can provide better paths to several areas, but coverage depends on paths, antennas, power, interference, and local conditions." },
        { title: "Frequencies and offset", body: "A repeater has a pair of frequencies. When programming a handheld, your radio transmits on the repeater input and listens to its output. The offset is the difference between them; its direction and value depend on the assigned pair. Always check whether a directory describes frequencies from the repeater’s or the user’s perspective." },
        { title: "Access tone and good practice", body: "Some repeaters require a CTCSS tone or DCS code to activate retransmission; others do not. A tone is not secure access control. Listen before calling, use the administrator’s published settings, identify as required by applicable rules, and keep messages clear and concise." },
      ],
      example: { title: "Reading a directory row", body: "Before entering values into your radio, find out what RX and TX mean in that directory. For the repeater, RX is what it receives; for your handheld, that same value becomes its transmit frequency." },
      recap: ["A repeater receives on input and retransmits on output.", "The user radio transmits on input and listens on output.", "Get offsets and tones from an up-to-date source and verify them before use."],
    },
  },
  {
    slug: "receptie-zgomot-si-sensibilitate",
    module: "operation", title: "Recepție, zgomot și sensibilitatea stației",
    subtitle: "Un semnal poate exista și totuși să fie greu de înțeles. Află ce limitează recepția.",
    takeaway: "Recepția depinde de nivelul semnalului față de zgomot și interferențe, nu doar de barele indicatorului S.",
    minutes: 8, level: "Intermediar", icon: "audio",
    blocks: [
      { title: "Semnalul și zgomotul", body: "Receptorul primește semnalul dorit, zgomot produs de componente și zgomot/interferență din mediul radio. Raportul semnal-zgomot descrie cât de mult se distinge semnalul de fundal. Dacă semnalul scade sau zgomotul crește, vocea poate deveni greu de copiat chiar dacă aparatul încă indică recepție." },
      { title: "Sensibilitate și selectivitate", body: "Sensibilitatea descrie cât de slab poate fi semnalul la intrare pentru a obține un rezultat definit în condiții specificate. Selectivitatea descrie cât de bine respinge receptorul semnale nedorite apropiate în frecvență. Mai mult câștig RF nu este mereu mai bine: semnalele puternice pot suprasolicita receptorul și pot produce probleme de intermodulație." },
      { title: "Interferență, intermodulație și desensibilizare", body: "Un semnal nedorit poate ocupa canalul, poate fi prea aproape în frecvență sau poate suprasolicita receptorul. Mai multe semnale puternice pot produce produse de intermodulație în receptor; un emițător apropiat poate reduce sensibilitatea chiar dacă nu îl auzi pe frecvența dorită. Zgomotul electric local, de la surse de alimentare sau alte aparate, poate ridica nivelul de fond. Filtrele sau reducerea câștigului pot ajuta numai dacă sunt potrivite cauzei." },
      { title: "Indicatorul S nu este o măsură universală", body: "S-metru este util pentru comparații în aceeași stație și configurație, dar calibrarea poate varia între modele. Nu converti automat fiecare diviziune într-o distanță sau o putere exactă. Pentru comparații, schimbă un singur element și notează condițiile." },
    ],
    example: { title: "Semnal slab sau squelch prea sus?", body: "Dacă nu auzi nimic, deschide squelch-ul temporar și ascultă zgomotul de fond. Dacă auzi semnalul foarte slab, problema e recepția; dacă auzi zgomot constant fără semnal, reglează squelch-ul doar cât să îl închidă." },
    recap: ["Inteligibilitatea depinde de raportul semnal-zgomot și de modul de emisie.", "Sensibilitatea și selectivitatea sunt caracteristici diferite.", "Compară citirile S în aceleași condiții și cu aceeași stație."],
    sources: [SOURCES.ancom, SOURCES.yaesu],
    english: {
      moduleTitle: "Listen and operate", title: "Reception, noise, and receiver sensitivity", subtitle: "A signal can be present and still be hard to understand. Learn what limits reception.",
      takeaway: "Reception depends on signal level relative to noise and interference, not only the bars on an S meter.", level: "Intermediate",
      blocks: [
        { title: "Signal and noise", body: "A receiver gets the wanted signal, noise from its own components, and noise/interference from the radio environment. Signal-to-noise ratio describes how clearly the signal stands out from the background. If the signal falls or noise rises, speech may become hard to copy even while the radio still indicates reception." },
        { title: "Sensitivity and selectivity", body: "Sensitivity describes how weak an input signal can be while still meeting a defined result under specified conditions. Selectivity describes how well the receiver rejects unwanted nearby signals. More RF gain is not always better: strong signals can overload a receiver and cause intermodulation problems." },
        { title: "Interference, intermodulation, and desensitization", body: "An unwanted signal may occupy the channel, sit close in frequency, or overload the receiver. Several strong signals can create intermodulation products inside a receiver; a nearby transmitter can reduce sensitivity even when you cannot hear it on the wanted frequency. Local electrical noise from power supplies or other devices can raise the noise floor. Filters or reduced gain help only when they match the cause." },
        { title: "An S meter is not a universal measurement", body: "An S meter is useful for comparisons on the same radio and setup, but calibration can vary between models. Do not automatically convert each division into an exact distance or power. For comparisons, change one item at a time and record the conditions." },
      ],
      example: { title: "Weak signal or squelch set too high?", body: "If you hear nothing, temporarily open the squelch and listen to the background. If the signal is faint, reception is the issue; if you hear steady noise without a signal, adjust squelch only enough to close it." },
      recap: ["Intelligibility depends on signal-to-noise ratio and transmission mode.", "Sensitivity and selectivity are different receiver characteristics.", "Compare S-meter readings under the same conditions on the same radio."],
    },
  },
  {
    slug: "diagnosticarea-unei-legaturi-slabe",
    module: "operation", title: "Cum depanezi o legătură slabă",
    subtitle: "O metodă ordonată te ajută să afli dacă problema vine din setări, antenă, traseu sau condiții radio.",
    takeaway: "Verifică întâi lucrurile simple și schimbă un singur factor odată; nu începe prin a mări puterea.",
    minutes: 9, level: "Începător", icon: "wrench",
    blocks: [
      { title: "1. Verifică setările", body: "Confirmă frecvența, modul (FM/SSB/digital), lățimea de bandă potrivită, offsetul și tonurile, dacă folosești repetor. Asigură-te că stația nu este pe scanare, dual-watch sau o memorie cu parametri diferiți. Nu deduce că repetorul este defect înainte să excluzi o setare de recepție care ține audio-ul mut." },
      { title: "2. Verifică antena și alimentarea", body: "Inspectează antena, conectorii, cablul și bateria. O antenă nepotrivită sau un conector slăbit poate reduce recepția și emisia. Evită să atingi sau să modifici sistemul în timpul emisiei și respectă instrucțiunile producătorului. Pentru probleme de SWR sau putere, măsoară cu instrumente potrivite și în condiții sigure." },
      { title: "3. Schimbă traseul, nu doar puterea", body: "Încearcă o poziție mai înaltă sau mai deschisă, rotește antena dacă este directivă și compară recepția la ore diferite. Notează locația, frecvența, orientarea și nivelul observat. În HF, consultă indicii despre propagare; în VHF/UHF, verifică profilul terenului și existența unei căi către repetor." },
      { title: "Experimente de recepție", body: "Poți asculta fără să emiți folosind WebSDR sau un receptor SDR. Compară aceeași frecvență la două stații de recepție, schimbă antena receptorului și urmărește cum se modifică semnalul. Respectă regulile aplicabile recepției și confidențialității comunicațiilor; recepția nu autorizează retransmiterea sau divulgarea conținutului." },
    ],
    example: { title: "Fișă de observație", body: "Notează: data și ora, locația, frecvența/modul, antena și înălțimea, obstacolele, setarea squelch/ton și rezultatul. După câteva comparații, vei avea indicii reale despre sistemul tău, nu doar presupuneri." },
    recap: ["Verifică frecvența, modul, offsetul și tonurile.", "Inspectează antena, cablul, conectorii și alimentarea.", "Testează poziția și condițiile schimbând un singur lucru odată."],
    sources: [SOURCES.ancom, SOURCES.arrlModes],
    english: {
      moduleTitle: "Listen and operate", title: "How to troubleshoot a weak radio link", subtitle: "An orderly method helps you find out whether the problem is settings, antenna, path, or radio conditions.",
      takeaway: "Check simple causes first and change one factor at a time; do not start by increasing power.", level: "Beginner",
      blocks: [
        { title: "1. Check the settings", body: "Confirm frequency, mode (FM/SSB/digital), suitable bandwidth, repeater offset, and tones if applicable. Make sure the radio is not scanning, in dual watch, or on a memory with different settings. Do not assume a repeater has failed before ruling out a receive setting that is muting the audio." },
        { title: "2. Check antenna and power", body: "Inspect the antenna, connectors, feed line, and battery. An unsuitable antenna or loose connector can reduce reception and transmission. Do not touch or alter the system while transmitting, and follow the manufacturer’s instructions. For SWR or power issues, use appropriate instruments under safe conditions." },
        { title: "3. Change the path, not just power", body: "Try a higher or more open position, rotate a directional antenna, and compare reception at different times. Record location, frequency, orientation, and observed level. For HF, check propagation indicators; for VHF/UHF, inspect terrain and the path to the repeater." },
        { title: "Reception experiments", body: "You can listen without transmitting through WebSDR or an SDR receiver. Compare the same frequency at two receiving sites, change the receiver antenna, and observe the signal. Follow applicable rules for receiving and communications privacy; reception does not authorize retransmission or disclosure of content." },
      ],
      example: { title: "An observation log", body: "Record date and time, location, frequency/mode, antenna and height, obstacles, squelch/tone setting, and result. After several comparisons, you will have real evidence about your setup rather than guesses." },
      recap: ["Check frequency, mode, offset, and tones.", "Inspect the antenna, feed line, connectors, and power.", "Test position and conditions by changing one thing at a time."],
    },
  },
  {
    slug: "termeni-esentiali-de-radio",
    module: "operation", title: "Glosar: termenii esențiali de propagare",
    subtitle: "Un loc de întoarcere pentru abrevierile și noțiunile întâlnite pe parcursul cursului.",
    takeaway: "Înțelegerea termenilor te ajută să citești manuale, planuri de bandă și buletine de propagare fără să confunzi fenomene diferite.",
    minutes: 6, level: "Începător", icon: "satellite",
    blocks: [
      { title: "Undă și traseu", body: "Propagare - felul în care undele radio ajung de la un punct la altul. Linie de vizibilitate - cale directă aproximativă între antene. Difracție - curbarea unei unde în jurul obstacolelor sau pe la margini. Multipath - recepția aceluiași semnal pe mai multe căi." },
      { title: "Ionosferă și atmosferă", body: "Refracție - schimbarea direcției undei când proprietățile mediului se modifică. Ducting - ghidarea undelor într-un strat atmosferic cu refracție neobișnuită. MUF - frecvența maximă utilizabilă pentru o cale ionosferică estimată. LUF - frecvența minimă utilizabilă practic pentru un circuit dat." },
      { title: "Antenă și recepție", body: "Polarizare - orientarea câmpului electric. dBi/dBd - unități de câștig raportate la referințe diferite. SWR/ROS - raport al undelor staționare asociat adaptării. Squelch - funcție care ține audio-ul închis sub un prag. CTCSS/DCS - metode de semnalizare folosite de unele stații pentru selectarea deschiderii audio." },
    ],
    example: { title: "Un obicei bun", body: "Când întâlnești o prescurtare într-un manual, verifică dacă este un termen fizic, o setare a radioului sau o valoare publicată pentru un anumit repetor. Aceeași abreviere poate avea sensuri diferite în contexte diferite." },
    recap: ["Diferențiază mecanismele de propagare de setările stației.", "MUF/LUF descriu o cale și condiții, nu o regulă universală.", "Verifică fiecare valoare operațională în documentația actuală."],
    sources: [SOURCES.ituVocabulary, SOURCES.ancom],
    english: {
      moduleTitle: "Understand the signal", title: "Glossary: essential propagation terms", subtitle: "A place to revisit abbreviations and concepts from the course.",
      takeaway: "Knowing the terms helps you read manuals, band plans, and propagation reports without mixing up different phenomena.", level: "Beginner",
      blocks: [
        { title: "Wave and path", body: "Propagation - how radio waves travel from one point to another. Line of sight - an approximate direct path between antennas. Diffraction - bending around obstacles or edges. Multipath - reception of the same signal over several paths." },
        { title: "Ionosphere and atmosphere", body: "Refraction - a change in wave direction as medium properties change. Ducting - guidance of waves within an atmospheric layer with unusual refraction. MUF - maximum usable frequency for an estimated ionospheric path. LUF - the practical lowest usable frequency for a given circuit." },
        { title: "Antenna and reception", body: "Polarization - orientation of the electric field. dBi/dBd - gain units referenced to different antennas. SWR - standing-wave ratio associated with matching. Squelch - a function that mutes audio below a threshold. CTCSS/DCS - signalling methods some radios use to select when audio opens." },
      ],
      example: { title: "A useful habit", body: "When you see an abbreviation in a manual, check whether it is a physical term, a radio setting, or a value published for a specific repeater. The same abbreviation can mean different things in different contexts." },
      recap: ["Separate propagation mechanisms from radio settings.", "MUF/LUF describe a path and conditions, not a universal rule.", "Check every operational value against current documentation."],
    },
  },
];

const COURSE_MODULE_ORDER = { fundamentals: 0, propagation: 1, antennas: 2, operation: 3 } as const;
RADIO_PROPAGATION_LESSONS.sort((a, b) => COURSE_MODULE_ORDER[a.module] - COURSE_MODULE_ORDER[b.module]);

export const RADIO_PROPAGATION_CHECKS: Record<string, LessonCheck> = {
  "undele-radio-pe-inteles": {
    question: "Dacă frecvența crește, ce se întâmplă cu lungimea de undă?",
    options: ["Crește în aceeași proporție", "Scade", "Rămâne identică"], answerIndex: 1,
    explanation: "Relația λ = c / f arată că, la aceeași viteză de propagare, frecvența mai mare înseamnă o lungime de undă mai mică.",
    english: { question: "If frequency increases, what happens to wavelength?", options: ["It increases in the same proportion", "It decreases", "It stays the same"], explanation: "The relationship λ = c / f means that, at the same propagation speed, a higher frequency has a shorter wavelength." },
  },
  "benzi-hf-vhf-uhf": {
    question: "HF, VHF și UHF descriu…",
    options: ["Moduri de emisie", "Intervale de frecvență", "Clase de licență"], answerIndex: 1,
    explanation: "Sunt denumiri ale unor intervale de frecvență. AM, FM, SSB și CW sunt exemple de moduri de emisie.",
    english: { question: "HF, VHF, and UHF describe…", options: ["Transmission modes", "Frequency ranges", "Licence classes"], explanation: "They are names for frequency ranges. AM, FM, SSB, and CW are examples of transmission modes." },
  },
  "cum-ajunge-semnalu-la-receptor": {
    question: "Cum este descrisă mai exact întoarcerea unei unde HF de către ionosferă?",
    options: ["Refracție într-un mediu cu ionizare variabilă", "Reflexie pe o suprafață metalică", "Absorbție completă"], answerIndex: 0,
    explanation: "Indicele de refracție al ionosferei se schimbă cu densitatea electronilor și poate curba unda spre Pământ.",
    english: { question: "What is the more accurate description of an HF wave returning from the ionosphere?", options: ["Refraction in a medium with changing ionization", "Reflection from a metal surface", "Complete absorption"], explanation: "The ionosphere’s refractive index changes with electron density and can bend a wave back toward Earth." },
  },
  "propagare-vhf-uhf": {
    question: "De ce poate conta zona Fresnel chiar când linia directă pare liberă?",
    options: ["Unda ocupă o zonă în jurul traseului, iar obstacolele pot introduce pierderi", "Este o zonă de recepție rezervată", "Ea măsoară puterea emițătorului"], answerIndex: 0,
    explanation: "Pentru o legătură bună trebuie păstrată liberă o parte suficientă din zona Fresnel, nu doar o linie geometrică subțire.",
    english: { question: "Why can the Fresnel zone matter even when the direct line looks clear?", options: ["The wave occupies a region around the path, and obstacles can add loss", "It is a reserved reception area", "It measures transmitter power"], explanation: "A good link needs enough of the Fresnel zone clear, not just a thin geometric line." },
  },
  "ionosfera-si-hf": {
    question: "Ce înseamnă MUF pentru o legătură ionosferică?",
    options: ["Cea mai înaltă frecvență estimată să susțină acea cale", "Frecvența minimă a tuturor stațiilor HF", "Puterea maximă a emițătorului"], answerIndex: 0,
    explanation: "MUF se referă la o cale și o perioadă estimate; nu este o frecvență universală pentru toate legăturile.",
    english: { question: "What does MUF mean for an ionospheric link?", options: ["The highest frequency estimated to support that path", "The lowest frequency for all HF stations", "The transmitter’s maximum power"], explanation: "MUF applies to an estimated path and period; it is not a universal frequency for all contacts." },
  },
  "antene-polarizare-si-directivitate": {
    question: "Ce înseamnă câștigul unei antene directive?",
    options: ["Concentrarea radiației în anumite direcții", "Putere creată suplimentar de antenă", "Recepție egală în toate direcțiile"], answerIndex: 0,
    explanation: "Antenna redistribuie energia după diagrama ei de radiație; de obicei, un câștig mai mare într-o direcție vine cu mai puțin în altele.",
    english: { question: "What does the gain of a directional antenna mean?", options: ["Radiation is concentrated in certain directions", "The antenna creates extra power", "Reception is equal in every direction"], explanation: "An antenna redistributes energy according to its radiation pattern; more gain in one direction generally means less in others." },
  },
  "cablu-pierderi-si-swr": {
    question: "Ce descrie cel mai direct un SWR de 1:1 la punctul de măsură?",
    options: ["Adaptare ideală în acel punct", "Eficiență perfectă a antenei", "Rază maximă garantată"], answerIndex: 0,
    explanation: "SWR arată adaptarea liniei la punctul măsurat; nu măsoară direct eficiența antenei sau distanța de comunicație.",
    english: { question: "What does a 1:1 SWR most directly indicate at the measurement point?", options: ["An ideal match at that point", "Perfect antenna efficiency", "Guaranteed maximum range"], explanation: "SWR indicates matching at the measured point; it does not directly measure antenna efficiency or communication range." },
  },
  "db-si-bugetul-legaturii": {
    question: "Într-un model ideal de spațiu liber, ce efect are dublarea distanței asupra pierderii?",
    options: ["Aproximativ +6 dB", "Aproximativ +1 dB", "Niciun efect"], answerIndex: 0,
    explanation: "Formula FSPL conține 20 log₁₀(d); dublarea distanței crește pierderea cu 20 log₁₀(2), adică aproximativ 6 dB.",
    english: { question: "In an ideal free-space model, what does doubling distance do to path loss?", options: ["Adds about 6 dB", "Adds about 1 dB", "Has no effect"], explanation: "The FSPL formula contains 20 log₁₀(d); doubling distance adds 20 log₁₀(2), or about 6 dB." },
  },
  "propagari-speciale-vhf-uhf": {
    question: "Ce descrie cel mai bine ducting-ul troposferic?",
    options: ["Propagare ghidată de refracția neobișnuită din atmosferă", "Un ton de acces la repetor", "O antenă cu câștig mai mare"], answerIndex: 0,
    explanation: "Straturile atmosferice cu refractivitate variabilă pot ghida undele și extinde temporar unele trasee.",
    english: { question: "What best describes tropospheric ducting?", options: ["Propagation guided by unusual atmospheric refraction", "A repeater access tone", "An antenna with higher gain"], explanation: "Atmospheric layers with changing refractivity can guide waves and temporarily extend some paths." },
  },
  "planificarea-unei-legaturi-radio": {
    question: "De ce nu este suficientă puterea emițătorului pentru a estima raza?",
    options: ["Contează și traseul, antenele, pierderile, zgomotul și receptorul", "Puterea nu influențează deloc nivelul recepționat", "Raza este aceeași pentru toate frecvențele"], answerIndex: 0,
    explanation: "Nivelul la receptor rezultă din bugetul întregii legături și din condițiile traseului, iar inteligibilitatea depinde și de zgomot și interferență.",
    english: { question: "Why is transmitter power alone not enough to estimate range?", options: ["The path, antennas, losses, noise, and receiver also matter", "Power has no effect on received level", "Range is the same at every frequency"], explanation: "The received level depends on the whole link budget and path conditions; intelligibility also depends on noise and interference." },
  },
  "squelch-ctcss-dcs": {
    question: "Ce efect are un squelch setat prea sus?",
    options: ["Poate ține mute semnale slabe", "Crește sensibilitatea receptorului", "Criptează conversația"], answerIndex: 0,
    explanation: "Pragul mai ridicat cere un semnal mai puternic ca audio-ul să se deschidă; nu îmbunătățește recepția RF.",
    english: { question: "What can happen when squelch is set too high?", options: ["Weak signals may remain muted", "Receiver sensitivity increases", "The conversation is encrypted"], explanation: "A higher threshold requires a stronger signal before audio opens; it does not improve RF reception." },
  },
  "cum-functioneaza-un-repetor": {
    question: "Pe ce frecvență transmite stația portabilă când folosește un repetor?",
    options: ["Pe intrarea repetorului", "Pe ieșirea repetorului", "Pe ambele simultan, în mod obișnuit"], answerIndex: 0,
    explanation: "Stația utilizatorului transmite spre intrarea repetorului și recepționează ieșirea acestuia.",
    english: { question: "Which frequency does a handheld transmit on when using a repeater?", options: ["The repeater input", "The repeater output", "Both at once, ordinarily"], explanation: "The user radio transmits to the repeater input and receives the repeater output." },
  },
  "receptie-zgomot-si-sensibilitate": {
    question: "Ce descrie selectivitatea receptorului?",
    options: ["Cât de bine respinge semnale nedorite apropiate în frecvență", "Distanța până la repetor", "Puterea antenei"], answerIndex: 0,
    explanation: "Sensibilitatea și selectivitatea sunt caracteristici diferite: una privește semnale slabe, cealaltă respingerea semnalelor nedorite apropiate.",
    english: { question: "What does receiver selectivity describe?", options: ["How well it rejects nearby unwanted signals", "Distance to a repeater", "Antenna power"], explanation: "Sensitivity and selectivity are different: one concerns weak signals, the other rejection of nearby unwanted signals." },
  },
  "diagnosticarea-unei-legaturi-slabe": {
    question: "Care este cel mai util mod de a afla dacă schimbarea antenei a ajutat?",
    options: ["Schimbă un singur factor și compară în aceleași condiții", "Schimbă antena, puterea și frecvența deodată", "Judecă după o singură citire S-meter"], answerIndex: 0,
    explanation: "Schimbând câte un factor odată, poți lega rezultatul observat de cauza probabilă.",
    english: { question: "What is the most useful way to tell whether an antenna change helped?", options: ["Change one factor and compare under the same conditions", "Change antenna, power, and frequency together", "Judge from one S-meter reading"], explanation: "Changing one factor at a time helps connect the observed result to a likely cause." },
  },
  "termeni-esentiali-de-radio": {
    question: "Ce înseamnă multipath?",
    options: ["Recepția semnalului prin mai multe căi", "Folosirea mai multor licențe", "Emisia pe mai multe benzi simultan"], answerIndex: 0,
    explanation: "Reflexiile și împrăștierea pot face ca același semnal să ajungă pe trasee diferite și să se combine la recepție.",
    english: { question: "What does multipath mean?", options: ["Receiving a signal over several paths", "Using several licences", "Transmitting on several bands at once"], explanation: "Reflections and scattering can make the same signal arrive over different paths and combine at the receiver." },
  },
};

export const RADIO_PROPAGATION_PRACTICE: Record<string, LessonPractice> = {
  "undele-radio-pe-inteles": {
    title: "Calculează lungimea de undă", steps: ["Folosește aproximarea λ (m) ≈ 300 / f (MHz).", "Calculează pentru 145 MHz, apoi pentru 433 MHz."], expected: "Obții aproximativ 2,07 m și 0,69 m. Este o estimare în aer liber; dimensiunea unei antene reale depinde și de construcție și montaj.",
    english: { title: "Calculate wavelength", steps: ["Use the approximation λ (m) ≈ 300 / f (MHz).", "Calculate it for 145 MHz, then for 433 MHz."], expected: "You get about 2.07 m and 0.69 m. This is an estimate in air; a real antenna’s dimensions also depend on its construction and installation." },
  },
  "benzi-hf-vhf-uhf": {
    title: "Sortează frecvențele", steps: ["Pune 3,5 MHz, 145 MHz și 433 MHz în categoriile HF, VHF și UHF.", "Spune ce moduri ai putea întâlni separat de numele benzii."], expected: "Exemplele sunt HF, VHF și UHF, în această ordine. FM, SSB și CW sunt moduri, nu benzi; verifică planurile și regulile locale înainte de emisie.",
    english: { title: "Sort the frequencies", steps: ["Place 3.5 MHz, 145 MHz, and 433 MHz into HF, VHF, and UHF categories.", "Name some operating modes separately from the band names."], expected: "The examples are HF, VHF, and UHF, in that order. FM, SSB, and CW are modes, not bands; check local band plans and rules before transmitting." },
  },
  "cum-ajunge-semnalu-la-receptor": {
    title: "Observă multipath fără să emiți", steps: ["Ascultă același semnal de pe un receptor SDR/WebSDR dintr-un loc fix.", "Mută antena de recepție câteva zeci de centimetri și compară nivelul."], expected: "Nivelul se poate schimba chiar la distanță mică dacă reflexiile se adună diferit. Un singur test nu identifică sigur traseele, dar arată de ce recepția locală variază.",
    english: { title: "Observe multipath without transmitting", steps: ["Listen to the same signal on an SDR/WebSDR receiver from one fixed location.", "Move the receiving antenna a few tens of centimetres and compare the level."], expected: "The level may change over a short distance as reflections combine differently. One test cannot identify the paths with certainty, but it shows why local reception varies." },
  },
  "propagare-vhf-uhf": {
    title: "Compară două poziții de recepție", steps: ["Ascultă aceeași frecvență din spatele unui obstacol și apoi dintr-un loc mai deschis.", "Păstrează receptorul și antena neschimbate; notează pozițiile și diferența observată."], expected: "O schimbare de nivel este compatibilă cu efectul traseului, dar clădirile, reflexiile și zgomotul se pot schimba simultan. Repetă testul înainte de a trage concluzii.",
    english: { title: "Compare two receiving positions", steps: ["Listen on the same frequency behind an obstruction, then from a more open location.", "Keep receiver and antenna unchanged; record the locations and observed difference."], expected: "A level change is consistent with a path effect, but buildings, reflections, and noise may change at once. Repeat the test before drawing conclusions." },
  },
  "propagari-speciale-vhf-uhf": {
    title: "Ține un jurnal de propagare", steps: ["Notează data/ora UTC, frecvența, durata, direcția aproximativă și stațiile auzite.", "Compară observația cu rapoarte independente din aceeași perioadă."], expected: "Un model repetat de contacte îndepărtate poate sugera o deschidere. Jurnalul nu dovedește singur mecanismul și nu prezice acoperirea obișnuită.",
    english: { title: "Keep a propagation log", steps: ["Record UTC date/time, frequency, duration, approximate direction, and stations heard.", "Compare the observation with independent reports from the same period."], expected: "A repeated pattern of distant contacts may indicate an opening. A log alone does not prove the mechanism or predict everyday coverage." },
  },
  "ionosfera-si-hf": {
    title: "Compară condițiile pe două intervale", steps: ["Alege două momente ale zilei pentru aceeași cale HF și verifică un instrument de predicție recunoscut.", "Notează frecvențele estimate utilizabile și data/versiunea instrumentului."], expected: "Estimările se pot schimba cu ora și condițiile. Sunt predicții statistice pentru parametri definiți, nu promisiuni că vei auzi o anumită stație.",
    english: { title: "Compare two time windows", steps: ["Choose two times of day for the same HF path and consult a recognized prediction tool.", "Record estimated usable frequencies and the tool’s date/version."], expected: "Estimates can change with time and conditions. They are statistical predictions for defined parameters, not promises that a particular station will be heard." },
  },
  "antene-polarizare-si-directivitate": {
    title: "Citește o diagramă de antenă", steps: ["Găsește diagrama de radiație a unei antene reale în manualul producătorului.", "Identifică direcția de maxim, un punct de minim și planul diagramei."], expected: "Diagrama arată unde antena are câștig relativ mai mare sau mai mic; nu reprezintă o rază garantată și trebuie citită în planul indicat.",
    english: { title: "Read an antenna pattern", steps: ["Find the radiation pattern for a real antenna in its manufacturer’s manual.", "Identify the direction of maximum gain, one minimum, and the plotted plane."], expected: "The pattern shows directions of relatively higher or lower gain; it is not a guaranteed range and must be read in the specified plane." },
  },
  "cablu-pierderi-si-swr": {
    title: "Estimează pierderea cablului", steps: ["Caută fișa tehnică a cablului și găsește pierderea în dB/100 m la frecvența ta.", "Înmulțește valoarea cu lungimea instalată împărțită la 100 m; adaugă conectorii numai dacă ai date."], expected: "Vei obține o estimare pentru cablu, nu pierderea totală exactă a sistemului. Specificația, frecvența, lungimea și instalarea trebuie să corespundă cazului real.",
    english: { title: "Estimate feed-line loss", steps: ["Find the cable data sheet and its loss in dB/100 m at your operating frequency.", "Multiply that value by installed length divided by 100 m; add connector losses only when you have data."], expected: "This estimates the cable loss, not the exact total system loss. The specification, frequency, length, and installation must match the real setup." },
  },
  "db-si-bugetul-legaturii": {
    title: "Fă un calcul FSPL de control", steps: ["Folosește formula din lecție pentru 145 MHz și 10 km.", "Compară rezultatul cu o cale reală cu teren și clădiri."], expected: "Valoarea ideală este aproximativ 95,7 dB. Calea reală poate avea pierderi și variații suplimentare; cifra nu prezice singură dacă vocea va fi inteligibilă.",
    english: { title: "Work a free-space check", steps: ["Use the lesson formula for 145 MHz and 10 km.", "Compare the result with a real path containing terrain and buildings."], expected: "The idealized value is about 95.7 dB. A real path may add losses and variation; this figure alone cannot predict whether speech will be intelligible." },
  },
  "planificarea-unei-legaturi-radio": {
    title: "Completează mini-fișa", steps: ["Alege două locații pe care le cunoști și completează cât poți din fișa exemplului.", "Etichetează fiecare număr drept măsurat, publicat sau estimat."], expected: "Fișa face vizibile necunoscutele și ipotezele. Dacă nu cunoști profilul terenului, pierderea cablului sau pragul receptorului, marchează acel punct pentru verificare.",
    english: { title: "Complete the planning worksheet", steps: ["Choose two locations you know and fill in as much of the example worksheet as you can.", "Label each number as measured, published, or estimated."], expected: "The worksheet makes unknowns and assumptions visible. If terrain profile, feed-line loss, or receiver threshold is unknown, mark it for verification." },
  },
  "squelch-ctcss-dcs": {
    title: "Separă zgomotul de decodarea tonului", steps: ["Pe un receptor propriu, ascultă cu squelch-ul deschis și observă zgomotul de fond.", "Activează/dezactivează decodarea CTCSS/DCS la recepție numai dacă ai semnal de test autorizat sau o sursă de recepție potrivită."], expected: "Squelch-ul simplu și decodarea tonului pot ține audio-ul mut din motive diferite. Nu emite pe o frecvență fără autorizarea și procedura necesare.",
    english: { title: "Separate noise squelch from tone decoding", steps: ["On your own receiver, listen with squelch open and note the background noise.", "Toggle receive CTCSS/DCS decoding only with an authorized test signal or a suitable reception source."], expected: "Ordinary squelch and tone decoding can mute audio for different reasons. Do not transmit on a frequency without the required authorization and procedure." },
  },
  "cum-functioneaza-un-repetor": {
    title: "Desenează perechea de frecvențe", steps: ["Dintr-un director actual, alege un repetor și copiază separat frecvența de ieșire, intrarea și tonul publicat.", "Desenează săgețile: stația utilizatorului → intrarea repetorului → ieșirea repetorului → stația utilizatorului."], expected: "Diagrama te ajută să nu inversezi RX/TX. Directorul și administratorul repetorului rămân sursele pentru parametrii actuali.",
    english: { title: "Draw the frequency pair", steps: ["Choose a repeater from a current directory and copy its output, input, and published tone separately.", "Draw the arrows: user radio → repeater input → repeater output → user radio."], expected: "The diagram helps prevent an RX/TX reversal. The current directory and repeater owner remain the sources for operating settings." },
  },
  "receptie-zgomot-si-sensibilitate": {
    title: "Observă zgomotul local", steps: ["Ascultă o frecvență liniștită cu aceeași antenă la două poziții din locuință.", "Notează zgomotul auzit și orice echipament electric pornit; schimbă un singur lucru odată."], expected: "Zgomotul local și interferența pot varia în funcție de loc și echipamente. Observația indică o posibilă sursă, dar nu identifică singură cauza exactă.",
    english: { title: "Observe local noise", steps: ["Listen on a quiet frequency with the same antenna in two places in your home.", "Record the noise and any electrical equipment that is on; change one thing at a time."], expected: "Local noise and interference can vary by location and equipment. The observation suggests a possible source but does not identify the exact cause by itself." },
  },
  "diagnosticarea-unei-legaturi-slabe": {
    title: "Folosește o listă de verificare", steps: ["Înregistrează frecvența/modul, poziția, antena, alimentarea și setările înainte să schimbi ceva.", "Schimbă un singur factor, apoi repetă observația în condiții cât mai apropiate."], expected: "Dacă rezultatul se schimbă repetat când modifici același factor, ai un indiciu mai bun despre cauză decât dintr-o singură încercare.",
    english: { title: "Use a troubleshooting log", steps: ["Record frequency/mode, location, antenna, power source, and settings before changing anything.", "Change one factor, then repeat the observation under similar conditions."], expected: "If the result changes repeatedly when you alter the same factor, you have a stronger clue than from a single attempt." },
  },
  "termeni-esentiali-de-radio": {
    title: "Explică termenii cu propriile cuvinte", steps: ["Alege trei termeni din glosar și scrie o propoziție simplă pentru fiecare.", "Verifică apoi definiția într-o recomandare ITU, într-un manual sau în sursele lecțiilor."], expected: "Dacă poți păstra sensul tehnic fără a confunda o proprietate RF cu o setare de meniu, termenul începe să fie clar.",
    english: { title: "Explain terms in your own words", steps: ["Choose three glossary terms and write one plain sentence for each.", "Then check the definition in an ITU recommendation, a manual, or the lesson sources."], expected: "If you can preserve the technical meaning without confusing an RF property with a menu setting, the term is becoming clear." },
  },
};

if (Object.keys(RADIO_PROPAGATION_CHECKS).length !== RADIO_PROPAGATION_LESSONS.length || Object.keys(RADIO_PROPAGATION_PRACTICE).length !== RADIO_PROPAGATION_LESSONS.length) {
  throw new Error("Every radio propagation lesson must include a knowledge check and a practical activity.");
}

export function getRadioPropagationLesson(slug: string) {
  return RADIO_PROPAGATION_LESSONS.find((lesson) => lesson.slug === slug) ?? null;
}
