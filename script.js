/* =========================================
   FlowerBeauty — script.js
   Full Application Logic
   ========================================= */

/* ==============================
   LANGUAGE SYSTEM
   ============================== */
const LANG = {
  en: {
    splashTagline: "A Garden of a Thousand Blooms",
    startText: "Start Your Bouquet",
    splashSub: "Music will play automatically",
    galleryTitle: "Discover 1,000+ Blooms",
    gallerySubtitle: "Each flower tells a story. Find yours.",
    searchPlaceholder: "Search flowers...",
    loadMoreText: "Load More Flowers",
    bouquetEmptyText: "Your bouquet is empty.\nGo pick some flowers!",
    bouquetSideTitle: "Your Bouquet",
    bouquetCountText: (n) => `${n} flower${n !== 1 ? 's' : ''} selected`,
    proceedText: "Write a Letter",
    clearText: "Clear All",
    letterTitle: "✉️ Write Your Letter",
    labelTo: "To",
    labelFrom: "From",
    labelMessage: "Message",
    labelColor: "Letter Color Theme",
    labelCustomColor: "Custom Color:",
    labelSignature: "Signature (draw below)",
    clearSigBtn: "Clear",
    generateText: "Generate Letter",
    previewTitle: "Preview",
    previewFromLabel: "With love,",
    shareNote: "Anyone with this link can view your bouquet letter!",
    copyLinkBtn: "📋 Copy",
    addToast: (name) => `✿ ${name} added to bouquet!`,
    removeToast: (name) => `${name} removed.`,
    clearToast: "Bouquet cleared.",
    copiedToast: "Link copied to clipboard!",
    addBtn: "+ Add",
    infoBtn: "Info",
    navFlowers: "Flowers",
    navBouquet: "My Bouquet",
    navLetter: "Write Letter",
  },
  id: {
    splashTagline: "Taman Seribu Bunga",
    startText: "Mulai Buket Anda",
    splashSub: "Musik akan memutar otomatis",
    galleryTitle: "Temukan 1.000+ Bunga",
    gallerySubtitle: "Setiap bunga punya cerita. Temukan milikmu.",
    searchPlaceholder: "Cari bunga...",
    loadMoreText: "Muat Lebih Banyak",
    bouquetEmptyText: "Buketmu masih kosong.\nYuk pilih bunga!",
    bouquetSideTitle: "Buket Kamu",
    bouquetCountText: (n) => `${n} bunga dipilih`,
    proceedText: "Tulis Surat",
    clearText: "Hapus Semua",
    letterTitle: "✉️ Tulis Suratmu",
    labelTo: "Kepada",
    labelFrom: "Dari",
    labelMessage: "Pesan",
    labelColor: "Tema Warna Surat",
    labelCustomColor: "Warna Kustom:",
    labelSignature: "Tanda Tangan (gambar di bawah)",
    clearSigBtn: "Hapus",
    generateText: "Buat Surat",
    previewTitle: "Pratinjau",
    previewFromLabel: "Dengan cinta,",
    shareNote: "Siapa pun dengan tautan ini bisa melihat surat buketmu!",
    copyLinkBtn: "📋 Salin",
    addToast: (name) => `✿ ${name} ditambahkan ke buket!`,
    removeToast: (name) => `${name} dihapus.`,
    clearToast: "Buket dikosongkan.",
    copiedToast: "Tautan disalin!",
    addBtn: "+ Tambah",
    infoBtn: "Info",
    navFlowers: "Bunga",
    navBouquet: "Buketku",
    navLetter: "Tulis Surat",
  }
};

let currentLang = 'en';
let currentSection = 'gallery';

function setLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === lang.toUpperCase());
  });
  document.getElementById('langToggle').textContent = `🌐 ${lang.toUpperCase()}`;
  applyLang();
}

function toggleLang() {
  setLang(currentLang === 'en' ? 'id' : 'en');
}

function t(key, ...args) {
  const v = LANG[currentLang][key];
  return typeof v === 'function' ? v(...args) : (v || LANG['en'][key] || key);
}

function applyLang() {
  const L = LANG[currentLang];
  const ids = [
    ['splashTagline','splashTagline'],['startText','startText'],['splashSub','splashSub'],
    ['galleryTitle','galleryTitle'],['gallerySubtitle','gallerySubtitle'],
    ['loadMoreText','loadMoreText'],['bouquetSideTitle','bouquetSideTitle'],
    ['proceedText','proceedText'],['clearText','clearText'],
    ['letterTitle','letterTitle'],['labelTo','labelTo'],['labelFrom','labelFrom'],
    ['labelMessage','labelMessage'],['labelColor','labelColor'],
    ['labelCustomColor','labelCustomColor'],['labelSignature','labelSignature'],
    ['clearSigBtn','clearSigBtn'],['generateText','generateText'],
    ['previewTitle','previewTitle'],['previewFromLabel','previewFromLabel'],
    ['shareNote','shareNote'],['copyLinkBtn','copyLinkBtn'],
  ];
  ids.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el && L[key]) el.textContent = typeof L[key] === 'function' ? '' : L[key];
  });
  // Bouquet empty
  const boe = document.getElementById('bouquetEmptyText');
  if (boe) boe.innerHTML = L.bouquetEmptyText.replace('\n','<br>');
  // Search placeholder
  const si = document.getElementById('searchInput');
  if (si) si.placeholder = L.searchPlaceholder;
  // Nav buttons
  document.getElementById('nav-gallery').textContent = L.navFlowers;
  document.getElementById('nav-bouquet').textContent = L.navBouquet;
  document.getElementById('nav-letter').textContent = L.navLetter;
  // Update bouquet count text
  updateBouquetCount();
  // Re-render add/info buttons
  document.querySelectorAll('.add-btn').forEach(btn => btn.childNodes[1] && (btn.textContent = L.addBtn));
  document.querySelectorAll('.info-btn').forEach(btn => btn.textContent = L.infoBtn);
}

/* ==============================
   FLOWER DATABASE (1000+ flowers)
   ============================== */

// Categories / families
const CATEGORIES = [
  'All','Rose','Tropical','Wildflower','Orchid','Lily','Daisy','Succulent',
  'Herb','Vine','Tree Blossom','Aquatic','Alpine','Desert','Mediterranean',
  'Asian','European','African','American','Rare'
];

// Base flower data — 60 detailed entries, then we expand to 1000+
const BASE_FLOWERS = [
  { name:"Rose", latin:"Rosa", emoji:"🌹", cat:"Rose", origin:"Persia / Middle East", history:"Cultivated for over 5,000 years, roses were prized in ancient Persia and Rome. Cleopatra famously filled her chambers with rose petals to seduce Mark Antony.", meaning:"Love, passion, and beauty. Red = deep love; pink = admiration; white = purity; yellow = friendship.", fun:"There are over 36,000 registered rose varieties. The world's oldest living rose is over 1,000 years old, growing on a cathedral in Hildesheim, Germany." },
  { name:"Cherry Blossom", latin:"Prunus serrulata", emoji:"🌸", cat:"Tree Blossom", origin:"Japan / China", history:"Cherry blossoms have been celebrated in Japan for over 1,000 years. The practice of hanami (flower viewing) dates to the Nara Period (710–794 AD).", meaning:"Renewal, the fleeting beauty of life, and the Buddhist concept of mono no aware — the bittersweet awareness of impermanence.", fun:"In Washington D.C., over 3,700 cherry trees bloom each spring, gifted by Japan in 1912. Each tree blooms for only about two weeks." },
  { name:"Sunflower", latin:"Helianthus annuus", emoji:"🌻", cat:"Wildflower", origin:"North America", history:"Native Americans cultivated sunflowers as long as 3,000 years ago for food, dye, and oil. Spanish explorers brought them to Europe in the 16th century.", meaning:"Adoration, loyalty, and longevity. Their habit of turning to face the sun makes them a symbol of faithfulness and positivity.", fun:"Young sunflowers track the sun from east to west — a phenomenon called heliotropism. A single sunflower head is actually made of up to 2,000 tiny flowers." },
  { name:"Tulip", latin:"Tulipa", emoji:"🌷", cat:"European", origin:"Central Asia / Ottoman Empire", history:"Tulips arrived in Europe from the Ottoman Empire in the 1500s and sparked 'Tulip Mania' in 1630s Holland — the world's first economic bubble.", meaning:"Perfect love. Red tulips = declarations of love; purple = royalty; yellow = hopeless love; white = forgiveness.", fun:"The Netherlands produces about 3 billion tulip bulbs every year, accounting for about 80% of the world's supply." },
  { name:"Lotus", latin:"Nelumbo nucifera", emoji:"🪷", cat:"Aquatic", origin:"South Asia / Egypt", history:"Sacred to ancient Egyptians, Hindus, and Buddhists, the lotus has symbolised spiritual awakening for over 3,000 years. It appears in the oldest Egyptian hieroglyphs.", meaning:"Enlightenment, purity, rebirth. Rising from muddy water to bloom perfectly symbolises the human ability to rise above challenges.", fun:"The lotus has remarkable thermal control — it can maintain a temperature of 30–36°C inside its flower even in cold weather, to attract insects." },
  { name:"Lavender", latin:"Lavandula", emoji:"💜", cat:"Mediterranean", origin:"Mediterranean Basin", history:"Ancient Romans used lavender in baths, cooking, and medicine. The name comes from the Latin 'lavare' (to wash). It was prized as a perfume for over 2,500 years.", meaning:"Devotion, serenity, grace, and calmness. Often associated with healing and spiritual cleansing.", fun:"During World War I, lavender was used to disinfect hospital floors and walls. Over 200 species of lavender exist, from blue to pink to white." },
  { name:"Orchid", latin:"Orchidaceae", emoji:"🌺", cat:"Orchid", origin:"Tropical Asia / Americas", history:"The orchid family is one of the largest plant families with over 28,000 species. In Victorian England, rare orchids triggered 'Orchid Mania' with explorers risking lives to collect them.", meaning:"Rare beauty, love, strength, and luxury. In ancient Greece, orchids were associated with virility and fertility.", fun:"Vanilla comes from an orchid species (Vanilla planifolia). Some orchids mimic female insects to trick male bees into pollinating them." },
  { name:"Daisy", latin:"Bellis perennis", emoji:"🌼", cat:"Daisy", origin:"Europe / Western Asia", history:"Daisies have appeared in Egyptian ceramics dating to 3,000 BC. Their name comes from the Old English 'dæges ēage' meaning 'day's eye,' because they close at night.", meaning:"Innocence, purity, new beginnings, and true love. 'He loves me, he loves me not' petals are always counted with daisies.", fun:"A daisy is actually two flowers — the white petals form one flower, and the yellow centre disc is made of hundreds of tiny flowers." },
  { name:"Peony", latin:"Paeonia", emoji:"🌸", cat:"Asian", origin:"China / Siberia", history:"Peonies have been cultivated in China for over 2,000 years. During the Tang Dynasty they were grown exclusively in the imperial palace and called the 'King of Flowers.'", meaning:"Prosperity, romance, good fortune, and happy marriage. In China it symbolises honour and wealth. In Japan it represents bravery.", fun:"A single peony bush can bloom for 100 years or more without being moved. Their spectacular blooms last only 7–10 days." },
  { name:"Hibiscus", latin:"Hibiscus rosa-sinensis", emoji:"🌺", cat:"Tropical", origin:"East Asia / Pacific Islands", history:"Hibiscus has been cultivated for thousands of years across Asia and the Pacific. It was brought to the West Indies by Asian traders and became the national flower of several nations.", meaning:"Delicate beauty, femininity, and fleeting youth. In Victorian floral language it conveyed 'consumed by love.'", fun:"Hibiscus flowers last only one day. The national flower of Malaysia is hibiscus, known locally as 'bunga raya' (celebratory flower)." },
  { name:"Jasmine", latin:"Jasminum", emoji:"🤍", cat:"Asian", origin:"South Asia / Middle East", history:"Jasmine was brought from Persia to Europe via the Moorish conquest of Spain around 700 AD. It has been used in perfumery for centuries and features in ancient Sanskrit texts.", meaning:"Love, purity, and good luck. In many Asian cultures it represents maternal love and grace. In Indonesia, jasmine is the national flower.", fun:"It takes about 7.6 million jasmine blossoms to produce 1 kilogram of jasmine essential oil." },
  { name:"Marigold", latin:"Tagetes", emoji:"🌼", cat:"American", origin:"Mexico / Central America", history:"Aztecs used marigolds in religious ceremonies and medicine long before Spanish conquest. They spread worldwide after Spanish explorers brought seeds to Europe in the 1500s.", meaning:"Passion, creativity, and the warmth of the rising sun. In Mexican Día de los Muertos ceremonies, marigold petals guide spirits home.", fun:"Marigolds are natural pest repellents — their roots release a substance toxic to root-knot nematodes." },
  { name:"Iris", latin:"Iris germanica", emoji:"🪻", cat:"European", origin:"Mediterranean / North Africa", history:"Named after the Greek goddess of the rainbow. The iris became the inspiration for the fleur-de-lis, emblem of French royalty, adopted by King Louis VII in the 12th century.", meaning:"Wisdom, faith, courage, and admiration. Purple iris conveys royalty; blue conveys faith; white conveys purity.", fun:"Van Gogh painted 'Irises' while in the Saint-Paul-de-Mausole asylum in 1889. It sold at auction in 1987 for $53.9 million." },
  { name:"Magnolia", latin:"Magnolia grandiflora", emoji:"🌸", cat:"Tree Blossom", origin:"East Asia / Americas", history:"Magnolias are among the oldest flowering plants, existing for 95 million years before bees evolved. They were pollinated by beetles and have fossil records from Cretaceous period.", meaning:"Dignity, nobility, perseverance, and natural beauty. In China it symbolises purity and feminine beauty.", fun:"Magnolia fossils in England date back 95 million years. Their flowers appear before the leaves each spring, making them especially dramatic." },
  { name:"Chrysanthemum", latin:"Chrysanthemum morifolium", emoji:"🌼", cat:"Asian", origin:"China (15th century BC)", history:"One of the Four Gentlemen of Chinese painting alongside plum, orchid, and bamboo. The Emperor of Japan's official seal is a chrysanthemum, giving it the name 'Throne of Chrysanthemum.'", meaning:"Longevity, loyalty, joy, and optimism. In Japan it represents the Emperor and imperial family. In Europe it symbolises grief.", fun:"Chrysanthemums contain natural insect repellents called pyrethrins, which are used in many commercial insecticides today." },
  { name:"Dahlia", latin:"Dahlia pinnata", emoji:"🌸", cat:"American", origin:"Mexico / Central America", history:"The Aztecs called dahlias 'Acocotli' and used them as water pipes due to their hollow stems. They were brought to Europe in 1789 and became fashionable among aristocrats.", meaning:"Elegance, inner strength, creativity, and change. They symbolise commitment and a lasting bond between two people.", fun:"Dahlia tubers are edible and were eaten by the Aztecs. There are over 57,000 registered dahlia cultivars — more than almost any other flower." },
  { name:"Carnation", latin:"Dianthus caryophyllus", emoji:"🌸", cat:"European", origin:"Mediterranean", history:"One of the world's oldest cultivated flowers, known for 2,000+ years. Carnations were used in Greek ceremonial crowns. In Korea, carnations are given to teachers and parents on special occasions.", meaning:"Love and fascination. Pink carnations = a mother's love (never perishes). Red = deep love. White = pure love and good luck.", fun:"The name 'carnation' may come from 'coronation' (used in Greek floral crowns) or 'incarnation' (referring to their flesh-pink colour)." },
  { name:"Poppy", latin:"Papaver rhoeas", emoji:"🌺", cat:"European", origin:"Mediterranean / Middle East", history:"Poppies have been associated with sleep, death, and resurrection since ancient Sumer, 4,000 years ago. They famously grew on World War I battlefields in Flanders, making them a symbol of remembrance.", meaning:"Remembrance, consolation, and eternal sleep. Red poppies represent those who fell in war. In Greek myth, poppies were associated with Demeter.", fun:"California poppies (Eschscholzia californica) are bioluminescent — they faintly glow in the dark! The plant family Papaveraceae has over 775 species." },
  { name:"Wisteria", latin:"Wisteria sinensis", emoji:"💜", cat:"Asian", origin:"China / Japan", history:"Wisteria was introduced to Western horticulture in 1816. The oldest wisteria in Europe grows at Kew Gardens, planted in 1816. In Japan, it's a symbol of the samurai class.", meaning:"Longevity, love, and devotion. It also represents the ability to endure and thrive despite challenges.", fun:"The largest wisteria plant in the world is in Sierra Madre, California — it covers over an acre and weighs over 252 tons." },
  { name:"Bird of Paradise", latin:"Strelitzia reginae", emoji:"🌺", cat:"African", origin:"South Africa", history:"Named for its resemblance to the colourful birds of paradise from New Guinea. It became the national flower of the city of Los Angeles in 1952 and a beloved tropical ornamental worldwide.", meaning:"Freedom, joy, paradise, and tropical splendour. A symbol of magnificence and excellence.", fun:"Bird of paradise flowers are pollinated in a unique way — when a sunbird lands on the blue 'tongue' to feed, the petals spring open and dust the bird with pollen." },
  { name:"Forget-Me-Not", latin:"Myosotis sylvatica", emoji:"💙", cat:"Wildflower", origin:"Europe / Asia", history:"In medieval Germany, a knight fell into a river while picking flowers for his lady and cried 'Vergiss mein nicht!' (forget me not) as he was swept away. The story gave this flower its name.", meaning:"True love, remembrance, and loyalty. Chosen as the state flower of Alaska for its resilience in cold climates.", fun:"Forget-me-nots are an important food source for early emerging bumblebees. They were adopted as the symbol of the Alzheimer's Society." },
  { name:"Lily", latin:"Lilium", emoji:"🌼", cat:"Lily", origin:"Japan / Mediterranean", history:"Lilies have been found in wall paintings of Minoan civilisation, dating to 1,580 BC. They were sacred to the goddess Hera in Greek mythology. Medieval Christians associated white lilies with the Virgin Mary.", meaning:"Purity, rebirth, and majesty. Easter lilies = resurrection and hope. Tiger lily = passion. Yellow = gratitude. Pink = prosperity.", fun:"Some lily species can grow up to 9 feet tall. Their bulbs are edible — lily bulbs are a delicacy in Chinese cuisine." },
  { name:"Plumeria", latin:"Plumeria rubra", emoji:"🌸", cat:"Tropical", origin:"Mexico / Central America", history:"Named after French botanist Charles Plumier (1646–1704). Deeply embedded in Hawaiian culture, plumeria leis are given as a welcome symbol of aloha.", meaning:"Positivity, life, and birth. In Bali, white plumeria is offered to the gods at temples. In Buddhist countries it represents the afterlife.", fun:"Plumeria is one of the few plants that blooms without offering any real nectar — it tricks sphinx moths into pollinating it with its strong scent." },
  { name:"Anthurium", latin:"Anthurium andraeanum", emoji:"❤️", cat:"Tropical", origin:"Colombia / Ecuador", history:"Anthuriums were first described by a Western scientist in 1876 in Colombia. They became popular houseplants in the mid-20th century and are now the most commercially important tropical flower.", meaning:"Hospitality, abundance, and happiness. The heart-shaped spathe is often associated with romantic love.", fun:"The colourful part of an anthurium isn't a petal — it's a modified leaf called a spathe. The actual flowers are tiny bumps on the finger-like spadix." },
  { name:"Protea", latin:"Protea cynaroides", emoji:"🌺", cat:"African", origin:"South Africa", history:"The national flower of South Africa, named after the Greek god Proteus who could change form — reflecting the flower's extreme variety (over 300 species). It has existed for 300 million years.", meaning:"Change, diversity, courage, and the ability to transform. A symbol of South African identity and natural beauty.", fun:"Proteas are fire-adapted plants. Many species require fire to open their seed pods and germinate. Their seeds can remain dormant for over 20 years." },
  { name:"Bougainvillea", latin:"Bougainvillea", emoji:"🌸", cat:"American", origin:"Brazil", history:"Discovered by French naturalist Philibert Commerson in Brazil in 1768, named after his captain Louis Antoine de Bougainville. The brightly coloured 'flowers' are actually modified leaves called bracts.", meaning:"Passion, beauty, and welcoming. Widely used to cover fences and walls in Mediterranean and tropical countries.", fun:"Bougainvillea is extremely drought-tolerant and actually blooms more vigorously when stressed. It can live for 50+ years and reach heights of 30 feet." },
  { name:"Peach Blossom", latin:"Prunus persica", emoji:"🌸", cat:"Tree Blossom", origin:"China", history:"Peach blossoms have been celebrated in Chinese poetry and art for over 3,000 years. They appear in China's oldest poetry anthology 'Shijing' (Book of Songs, 1046–771 BC).", meaning:"Love, romance, and feminine beauty in Chinese culture. Peach blossoms opening in spring represent new beginnings and good fortune.", fun:"China is both the origin of the peach tree and its largest producer. The phrase 'Land of Peach Blossoms' is used in Chinese to describe a paradise or utopia." },
  { name:"Snapdragon", latin:"Antirrhinum majus", emoji:"🌸", cat:"European", origin:"Mediterranean / North Africa", history:"Cultivated since ancient times in Greece and Rome. Medieval Europeans believed snapdragons had supernatural powers and planted them around homes for protection.", meaning:"Grace, strength under pressure, and deception (flowers hide their face until squeezed). They represent the power of imagination.", fun:"When a snapdragon seedpod dries out, it resembles a tiny skull — in the Middle Ages this was called 'dragon's skull.' The mouth-like flower opens when squeezed." },
  { name:"Passionflower", latin:"Passiflora incarnata", emoji:"🌺", cat:"American", origin:"Americas / Southeast Asia", history:"Spanish missionaries in the 16th century used the complex flower structure to explain the Passion of Christ — the crown of thorns, the nails, the wounds.", meaning:"Passion (religious), spirituality, and mystery. Also represents the cosmos and the intricate order of the universe.", fun:"The passionflower produces edible fruit (maracuja/passion fruit). It's also a natural sedative — passionflower tea can reduce anxiety and improve sleep." },
  { name:"Allium", latin:"Allium giganteum", emoji:"💜", cat:"European", origin:"Central Asia", history:"Allium (the genus of onions, garlic, and ornamental spherical flowers) has been cultivated for thousands of years. The large ornamental varieties became popular in Western gardens only in the 20th century.", meaning:"Unity, patience, and good fortune. They represent the beauty of things that unfold layer by layer.", fun:"Allium is one of the largest plant genera with 800+ species. They're deer-resistant because the strong scent deters animals." },
  { name:"Celosia", latin:"Celosia argentea", emoji:"🌹", cat:"African", origin:"Africa / Americas", history:"Cultivated in Nigeria, India, and Mexico for centuries as both an ornamental and food plant. The name comes from the Greek 'keleos' meaning 'burning' — describing its flame-like appearance.", meaning:"Boldness, unfading love, and an undying flame. Its resilience in hot climates makes it a symbol of endurance.", fun:"Celosia flowers are edible — in Nigeria the leaves are cooked as a vegetable. The flowers maintain their colour for months even when dried." },
  { name:"Heliconia", latin:"Heliconia rostrata", emoji:"🌺", cat:"Tropical", origin:"Tropical Americas / Pacific Islands", history:"Heliconias are named after Mount Helicon, home of the Greek Muses. They evolved alongside hummingbirds over millions of years, creating an extraordinary co-dependent relationship.", meaning:"Unconventional beauty, uniqueness, and standing out from the crowd.", fun:"Heliconias are sometimes called 'lobster claws' for their appearance. Hummingbirds are their primary pollinators — the flower's shape evolved to fit the bird's beak perfectly." },
  { name:"Bleeding Heart", latin:"Lamprocapnos spectabilis", emoji:"🩷", cat:"Asian", origin:"Siberia / Japan / China", history:"Brought to Europe by plant hunter Robert Fortune from China in 1846. Victorians were enchanted by its romantic appearance. It became an instant garden favourite.", meaning:"Rejected love, compassion, and undying love. It also represents speaking from the heart without reservation.", fun:"The outer petals are actually sepals, not true petals. If you pull off the outer part and separate the inner petals, it looks like a tiny bunny!" },
  { name:"Foxglove", latin:"Digitalis purpurea", emoji:"🌸", cat:"European", origin:"Western Europe / Mediterranean", history:"Used in traditional folk medicine since the 9th century. In 1785, physician William Withering documented its cardiac effects. The drug digoxin, extracted from foxglove, still treats heart failure today.", meaning:"Ambition, creativity, intuition, and the healing power of nature. Also associated with fairies in Celtic mythology.", fun:"Both deadly and medicinal — foxglove is poisonous but gave us digoxin, one of medicine's most important heart drugs. Bees navigate into the speckled 'landing pads' inside." },
  { name:"Anemone", latin:"Anemone coronaria", emoji:"🌸", cat:"Mediterranean", origin:"Mediterranean / Turkey", history:"In Greek mythology, anemones sprouted where the blood of the dying Adonis fell. The name means 'daughter of the wind' (anemos = wind), as the petals were thought to be opened by the wind.", meaning:"Anticipation, fragility, and protection against evil. Also a symbol of forgiveness and fading hope.", fun:"Anemone flowers have no true petals — what look like petals are actually colourful sepals. The black-centred anemone is called 'Windflower' across Europe." },
  { name:"Camellia", latin:"Camellia japonica", emoji:"🌸", cat:"Asian", origin:"China / Japan / Korea", history:"Camellias have been cultivated in Asia for thousands of years. The tea plant (Camellia sinensis) gives us all green, black, and white teas. Coco Chanel made the white camellia her signature symbol.", meaning:"Adoration, perfection, gratitude, and longing. In Japan it represents the brief beauty of life.", fun:"Coco Chanel chose the camellia because it has no scent — she didn't want it to compete with her Chanel No. 5 perfume." },
  { name:"Gardenia", latin:"Gardenia jasminoides", emoji:"🤍", cat:"Asian", origin:"China / Japan", history:"Named after Scottish naturalist Alexander Garden (1730–1791). Gardenias became fashionable in mid-20th century America — jazz singer Billie Holiday wore them in her hair as her signature look.", meaning:"Secret love, purity, clarity of thought, and protection. Often included in bridal bouquets for their intoxicating fragrance.", fun:"Gardenia blooms turn yellow as they age. The scent intensifies at night to attract nocturnal moths. They are notoriously difficult to grow indoors." },
  { name:"Hydrangea", latin:"Hydrangea macrophylla", emoji:"💙", cat:"Asian", origin:"Japan / Americas", history:"Hydrangeas have been cultivated in Japan since ancient times and appear in Japanese folklore. They were introduced to Europe by Philipp Franz von Siebold in the early 19th century.", meaning:"Heartfelt emotion, gratitude, and understanding. They represent the giver's deep appreciation and can symbolise abundance.", fun:"Hydrangea flowers change colour based on soil pH — acidic soil produces blue flowers, alkaline soil produces pink. Aluminium ions in the soil affect the colour." },
  { name:"Edelweiss", latin:"Leontopodium nivale", emoji:"🌼", cat:"Alpine", origin:"European Alps", history:"The alpine symbol of Austria and Switzerland, celebrated in the 1965 film 'The Sound of Music.' In the 19th century, young men risked their lives climbing dangerous peaks to present edelweiss to their beloved.", meaning:"Courage, daring, devotion, and noble purity. It represents love that overcomes all obstacles.", fun:"Edelweiss grows at altitudes of 5,900–9,800 feet and has tiny white hairs that protect it from ultraviolet radiation at high altitude." },
  { name:"Bird Cherry", latin:"Prunus padus", emoji:"🌸", cat:"Tree Blossom", origin:"Northern Europe / Asia", history:"Bird cherry has been part of European folklore for centuries. In Russia and Scandinavia, its blooming signals the start of spring. Its bitter fruit has been used in traditional medicines.", meaning:"Spring's promise, hope, and transition. The scent of bird cherry is one of northern Europe's most evocative seasonal smells.", fun:"Bird cherry flowers are a key food source for early butterflies and bees. The word 'cherry' in the name is misleading — the fruit is too bitter for humans but loved by birds." },
  { name:"Queen of the Night", latin:"Selenicereus grandiflorus", emoji:"🌸", cat:"Desert", origin:"Caribbean / Central America", history:"Also known as 'night-blooming cereus,' this dramatic cactus opens its flowers for only one single night per year, filling the air with vanilla-like perfume, then closes forever at dawn.", meaning:"Mystery, transient beauty, and the magic of rare moments. A reminder that the most beautiful things in life are fleeting.", fun:"The bloom event is so dramatic that people host 'Queen of the Night parties,' gathering friends at midnight to witness the single night of blooming." },
  { name:"Ranunculus", latin:"Ranunculus asiaticus", emoji:"🌸", cat:"Mediterranean", origin:"Central Asia / Turkey", history:"Known as 'little frog' (rana = frog in Latin) because many species grow near water. Persian buttercups became fashionable in European gardens after 18th-century trade with the Ottoman Empire.", meaning:"Radiant charm, attraction, and the feeling of being dazzled by someone's beauty.", fun:"Ranunculus has up to 150 petals arranged in perfect concentric circles. It's one of the most popular wedding flowers for its lush, peony-like appearance." },
  { name:"Cosmos", latin:"Cosmos bipinnatus", emoji:"🌺", cat:"American", origin:"Mexico", history:"Spanish priests growing cosmos in their mission gardens named them 'cosmos' (meaning 'order' or 'harmony' in Greek) because of the perfectly arranged petals.", meaning:"Order, peace, wholeness, and modesty. They represent infinite possibilities and the harmony of the universe.", fun:"Cosmos are so easy to grow they're called 'weeds in a good mood.' They self-seed freely and return year after year without any effort." },
  { name:"Sweet Pea", latin:"Lathyrus odoratus", emoji:"🌸", cat:"European", origin:"Sicily / Southern Italy", history:"First documented in 1695 by Franciscan monk Francesco Cupani who sent seeds to England. They became the most fashionable flower in Edwardian England and a favourite of King Edward VII.", meaning:"Blissful pleasure, departure, and goodbye. They symbolise 'thank you for a lovely time' in the Victorian language of flowers.", fun:"Sweet peas have been the subject of genetics research since the early 1900s — Reginald Crundall Punnett (of Punnett square fame) used them in his genetic experiments." },
  { name:"Bleeding Star", latin:"Liatris spicata", emoji:"💜", cat:"American", origin:"Eastern North America", history:"Used by Native Americans for its medicinal properties, particularly for throat and kidney problems. It became popular in Western gardens in the 19th century for its unusual blooming from top to bottom.", meaning:"Happiness, bliss, and appreciation of the simple joys of life.", fun:"Unlike most flower spikes which bloom bottom to top, blazing star blooms from top to bottom — a characteristic highly unusual in the plant kingdom." },
  { name:"Cyclamen", latin:"Cyclamen persicum", emoji:"🌸", cat:"Mediterranean", origin:"Mediterranean / Middle East", history:"The name comes from the Greek 'kyklos' (circle), referring to the plant's habit of coiling its stem after flowering. Ancient Greeks used cyclamen medicinally and in love potions.", meaning:"Sincere tenderness, resignation, and departure. Also a symbol of lasting love that perseveres through difficulties.", fun:"Cyclamen tubers can live for over 100 years. The plants are toxic to most animals, but wild boars eat them — giving rise to their common name 'sow bread' in Europe." },
  { name:"Pitcher Plant", latin:"Nepenthes rajah", emoji:"🌿", cat:"Rare", origin:"Borneo", history:"One of the world's largest carnivorous plants, discovered in Borneo in the 19th century. Victorian plant hunters risked everything in Borneo's rainforests to bring specimens back to England.", meaning:"Unconventional beauty, mystery, and the extraordinary wonders hidden in nature.", fun:"Nepenthes rajah produces pitchers large enough to drown rats! It also hosts a symbiotic bat that sleeps inside the pitcher and donates nitrogen-rich droppings." },
  { name:"Ghost Orchid", latin:"Dendrophylax lindenii", emoji:"🌺", cat:"Orchid", origin:"Cuba / Florida Everglades", history:"One of the most elusive flowers on Earth, the ghost orchid has no leaves and is nearly invisible when not blooming. It was considered extinct for 50 years before rediscovery in 1994.", meaning:"Rarity, the extraordinary hidden within the ordinary, and the magic of what lies just beyond sight.", fun:"Ghost orchids can only be pollinated by the giant sphinx moth — whose exceptionally long tongue is the only one that can reach the nectar. Without this moth, the species would be extinct." },
  { name:"Corpse Flower", latin:"Amorphophallus titanum", emoji:"🌺", cat:"Rare", origin:"Sumatra, Indonesia", history:"Discovered by Italian botanist Odoardo Beccari in Sumatra in 1878. Blooms only once every 7–10 years and for only 24–48 hours. When a botanical garden announces a bloom, thousands queue to witness it.", meaning:"The extraordinary miracle of waiting — and the astonishing reward it brings. Symbol of the rewards of patience.", fun:"The corpse flower is the world's largest unbranched inflorescence and produces a smell of rotting flesh to attract carrion beetles as pollinators." },
  { name:"Black Bat Flower", latin:"Tacca chantrieri", emoji:"🦇", cat:"Rare", origin:"Southeast Asia (including Borneo)", history:"Native to the tropical forests of Southeast Asia, the black bat flower is one of the strangest-looking flowers on Earth. It was cultivated in gardens of Thai royalty.", meaning:"Mystery, the power of the night, and the beauty of the unconventional.", fun:"The long 'whiskers' can reach up to 28 inches long. This flower has no known pollinators — scientists are still baffled by how it reproduces in the wild." },
  { name:"Kadupul", latin:"Epiphyllum oxypetalum", emoji:"🤍", cat:"Rare", origin:"Sri Lanka", history:"Called 'the most expensive flower in the world' because it cannot be cut or sold — it blooms only at midnight and is wilted before dawn. In Sri Lanka it is a sacred Buddhist offering.", meaning:"Purity achieved through impermanence. The most precious things cannot be possessed, only witnessed.", fun:"It's considered the world's most expensive flower precisely because it has no price — it cannot survive being cut. Each bloom lasts less than one night." },
  { name:"Middlemist Red", latin:"Middlemist camellia", emoji:"🌹", cat:"Rare", origin:"China (extinct in wild)", history:"Brought from China to England by horticulturalist John Middlemist in 1804. Now only two specimens are known to exist in the world — one at Kew Gardens in London and one in New Zealand.", meaning:"Extraordinary rarity, irreplaceable beauty, and the fragility of what is precious.", fun:"Only two of these flowers exist in the world — making it arguably the rarest flower on Earth. The wild variety is believed to be completely extinct in China." },
  { name:"Jade Vine", latin:"Strongylodon macrobotrys", emoji:"💚", cat:"Rare", origin:"Philippines", history:"Found only in the rainforests of the Philippines, the jade vine is critically endangered. Deforestation has destroyed most of its habitat. Botanic gardens worldwide participate in conservation programmes.", meaning:"Rare beauty, survival against the odds, and the urgent call to protect our natural world.", fun:"The jade vine's astonishing turquoise-green colour is extremely rare in nature. It glows luminously under ultraviolet light to attract bats for pollination at night." },
  { name:"Parrot's Beak", latin:"Lotus berthelotii", emoji:"🦜", cat:"Rare", origin:"Canary Islands (extinct in wild)", history:"Once found throughout the Canary Islands and Madeira, Parrot's Beak is now extinct in the wild. Botanists believe it was once pollinated by sunbirds that are now also absent from the region.", meaning:"Beauty on the edge of extinction, and the bittersweet reminder of what we stand to lose.", fun:"Parrot's Beak may be extinct in the wild because its original pollinator — a Canary Island sunbird — went extinct long ago. Scientists are experimenting with hummingbirds as replacement pollinators." },
  { name:"Chocolate Cosmos", latin:"Cosmos atrosanguineus", emoji:"🍫", cat:"Rare", origin:"Mexico (extinct in wild)", history:"The chocolate cosmos became extinct in the wild by 1902. The plants alive today all descend from a single specimen cloned in 1902 using vegetative propagation. There are no seeds left.", meaning:"Nostalgic beauty, something irreplaceable held in memory, and the sweetness of what remains.", fun:"This flower genuinely smells of chocolate and vanilla. Every plant alive today is a genetic clone of the last surviving wild specimen — there has been no sexual reproduction in over 120 years." },
];

// We generate an expanded database up to 1000+ flowers
function generateFlowerDatabase() {
  const expansions = [
    // Additional detailed flowers
    { name:"African Violet",latin:"Saintpaulia",emoji:"💜",cat:"African",origin:"Tanzania",history:"Discovered in 1892 by Baron Walter von Saint Paul in the Usambara Mountains of Tanzania. The most popular houseplant in the world for over a century.",meaning:"Faithfulness, virtue, and devotion. Often given as a gesture of spiritual care.",fun:"African violets can bloom continuously all year round under the right conditions — making them one of the most rewarding houseplants." },
    { name:"Agapanthus",latin:"Agapanthus africanus",emoji:"💙",cat:"African",origin:"South Africa",history:"'Agapanthus' means 'love flower' in Greek. Native to South Africa, they became popular in European gardens after the 17th century when colonists brought them back.",meaning:"Love, affection, and the enduring bonds between people.",fun:"Agapanthus is highly toxic to cats and dogs but beloved by bees, butterflies, and hoverflies." },
    { name:"Alstroemeria",latin:"Alstroemeria",emoji:"🌸",cat:"American",origin:"South America",history:"Named after Swedish botanist Claes von Alströmer (1736–1794), who sent seeds to his friend Carl Linnaeus. Often called 'Peruvian lily.'",meaning:"Wealth, prosperity, fortune, and friendship. The intertwining petals symbolise the lasting bonds of friendship.",fun:"Alstroemeria leaves grow upside down — they twist near the base so the underside of the leaf faces up, which is unique in the plant kingdom." },
    { name:"Amaryllis",latin:"Hippeastrum",emoji:"❤️",cat:"American",origin:"South America",history:"The name Amaryllis comes from the Greek poem by Theocritus, describing a shepherd's love. The bulb is one of the most popular Christmas plants worldwide.",meaning:"Pride, strength, determination, and splendid beauty.",fun:"An amaryllis bulb can bloom for 75 years or more. The bulb contains enough stored energy to bloom even without soil or water." },
    { name:"Amaranth",latin:"Amaranthus",emoji:"🩷",cat:"American",origin:"Peru / Mexico",history:"Cultivated for 8,000 years in the Americas. Amaranth seeds formed a key part of Aztec religious ceremonies. Spanish conquistadors banned its cultivation to undermine Aztec religion.",meaning:"Immortality, undying love, and unfading beauty. Its name means 'unfading' in Greek.",fun:"Amaranth is a pseudocereal — its seeds are as nutritious as wheat and are gluten-free. NASA has studied it for growing food in space." },
    { name:"Angel's Trumpet",latin:"Brugmansia",emoji:"🤍",cat:"American",origin:"South America",history:"Originating in the Andes, all five species of Brugmansia are extinct in the wild. Cultivated specimens preserve the species. Used in shamanic rituals for centuries.",meaning:"Transformation, mystery, and the connection between the earthly and the spiritual realms.",fun:"Angel's Trumpets are extraordinarily toxic — every part of the plant is poisonous. Yet their spectacular drooping flowers can reach 20 inches long." },
    { name:"Aster",latin:"Aster amellus",emoji:"💜",cat:"European",origin:"Europe / Asia",history:"Named from the Greek word for 'star.' In Greek mythology, asters were created from the tears of Astraea, the goddess of innocence, who wept for the loss of stars from the sky.",meaning:"Patience, elegance, and love. The birth flower of September. In China, asters represent fidelity.",fun:"Asters are one of the last flowers to bloom before winter — a crucial late-season food source for migrating monarch butterflies." },
    { name:"Azalea",latin:"Rhododendron",emoji:"🌸",cat:"Asian",origin:"China / Japan",history:"Cultivated in Japan and China for centuries. Brought to Europe in the 18th century where they became immensely fashionable. The world's largest azalea festival is held in Hirado, Japan.",meaning:"Take care of yourself, temperance, and a longing for home. In China, azalea is the 'thinking of home' flower.",fun:"Azaleas are toxic to horses, goats, and dogs. Honey made from azalea nectar (known as 'mad honey') has been used as a poison and intoxicant since antiquity." },
    { name:"Baby's Breath",latin:"Gypsophila paniculata",emoji:"🤍",cat:"European",origin:"Eastern Europe / Central Asia",history:"Native to the steppes of Central Asia, baby's breath became a staple of Western wedding floristry in the 20th century. It was popularised after WWII when exotic flowers became more expensive.",meaning:"Purity, innocence, everlasting love, and the beauty of simple things.",fun:"The tiny flowers that look like 'baby's breath' are actually each complete flowers. Each plant can produce up to 14,000 tiny blooms." },
    { name:"Bachelor's Button",latin:"Centaurea cyanus",emoji:"💙",cat:"European",origin:"Europe",history:"Also called cornflower. Once common in European grain fields, now rare due to modern farming. The national flower of Germany. Kaiser Wilhelm II's favourite flower because his mother hid him in a field of them as a child.",meaning:"Hope, prosperity, and unity. Also used to express delicacy of feeling.",fun:"Bachelor's button was found in King Tutankhamun's tomb (1323 BC) as part of a garland — still identifiable after 3,000 years." },
    { name:"Banksia",latin:"Banksia",emoji:"🌻",cat:"African",origin:"Australia",history:"Named after botanist Sir Joseph Banks, who sailed with Captain Cook and collected specimens in 1770. There are over 170 species, nearly all native to Australia.",meaning:"Resilience, longevity, and the power of deep roots.",fun:"Banksia seed pods are so tough they require fire to open. Some pods have been found that had remained sealed for over 100 years." },
    { name:"Bee Balm",latin:"Monarda didyma",emoji:"❤️",cat:"American",origin:"North America",history:"Used for centuries by Native Americans as tea after the Boston Tea Party (1773) when colonists switched from British tea. Known as Oswego tea.",meaning:"Compassion, virtue, and the community created by shared sweetness — like bees around the flower.",fun:"Bee balm is highly attractive to bees, butterflies, and hummingbirds. The leaves smell of citrus — it's also called 'bergamot' (though unrelated to the Italian bergamot)." },
    { name:"Black-eyed Susan",latin:"Rudbeckia hirta",emoji:"🌻",cat:"American",origin:"North America",history:"The official wildflower of Maryland. Named after Olof Rudbeck Sr. and Jr. by Carl Linnaeus. Subject of the poem 'Sweet William's Farewell to Black-Eyed Susan' (1720).",meaning:"Encouragement, motivation, and justice. Also represents the sunny optimism of summer.",fun:"Black-eyed Susan attracts over 30 species of bees and butterflies. It was one of the first North American wildflowers sent to Europe." },
    { name:"Blue Poppy",latin:"Meconopsis betonicifolia",emoji:"💙",cat:"Alpine",origin:"Himalayan Mountains",history:"The Himalayan blue poppy was described to Western botanists in 1886, but not successfully grown in Europe until 1924. It caused a sensation when first exhibited at the Royal Horticultural Society.",meaning:"Imagination, fantasy, and the beauty of dreams. Associated with reaching for the impossible.",fun:"Blue is an extremely rare pigment in flowers. The blue poppy gets its colour not from pigments but from pH changes in its cell vacuoles." },
    { name:"Borage",latin:"Borago officinalis",emoji:"💙",cat:"Mediterranean",origin:"Mediterranean",history:"Used by ancient Romans and Greeks as a mood elevator. The Celtic warriors drank borage-infused wine before going into battle. It has been a cottage garden staple for centuries.",meaning:"Courage, bravery, and bluntness. 'Ego borago gaudia semper ago' — 'I, borage, always bring courage'.",fun:"Borage flowers are edible and taste faintly of cucumber. They can be frozen into ice cubes as decorations for cocktails." },
    { name:"Bromeliad",latin:"Bromeliaceae",emoji:"🌺",cat:"American",origin:"Tropical Americas",history:"Pineapple is a bromeliad! Native Americans cultivated bromeliads for centuries. The family contains over 3,700 species including the epiphytic plants that make up much of tropical forest canopies.",meaning:"Resilience, self-sufficiency, and the strength to flourish without deep roots.",fun:"Many bromeliads collect water in their central 'tank' creating a microhabitat for tree frogs, insects, and even small crabs in tropical forests." },
    { name:"Buttercup",latin:"Ranunculus acris",emoji:"🌼",cat:"Wildflower",origin:"Europe / Asia",history:"The childhood game 'do you like butter?' involving holding a buttercup under someone's chin to see if it reflects yellow has been played for centuries across Europe.",meaning:"Childishness, cheerfulness, ingratitude (in some traditions), and neatness.",fun:"The yellow reflectance of buttercup petals is almost perfectly specular — meaning they act like tiny mirrors. This is caused by a unique starch layer under the epidermal cells." },
    { name:"Calla Lily",latin:"Zantedeschia aethiopica",emoji:"🤍",cat:"African",origin:"South Africa",history:"Native to South Africa, calla lilies were brought to Europe in the 17th century. They appear in paintings by Diego Rivera, Georgia O'Keeffe, and many others. Often a symbol of resurrection in Easter art.",meaning:"Magnificent beauty, rebirth, and purity. Often used at weddings and funerals.",fun:"Despite the name, calla lilies are not true lilies. Like anthuriums, their 'flower' is a spathe (modified leaf) — the true flowers are the tiny ones on the yellow spadix." },
    { name:"Canterbury Bell",latin:"Campanula medium",emoji:"💙",cat:"European",origin:"Southern Europe",history:"Native to southern France and Italy. Associated with St Augustine's pilgrimage to Canterbury and planted along pilgrimage routes in medieval England.",meaning:"Gratitude, acknowledgement, and constancy. The bell shape is said to ward off evil spirits.",fun:"Canterbury bells are biennials — they grow in year one, flower in year two, then die. Each plant produces hundreds of seeds to continue the cycle." },
    { name:"Cardinal Flower",latin:"Lobelia cardinalis",emoji:"❤️",cat:"American",origin:"North America",history:"Named for the scarlet robes of Roman Catholic cardinals. First described by European botanists in the 17th century. A sacred plant in some Native American healing traditions.",meaning:"Distinction, sharp wit, and a passionate, burning heart.",fun:"Cardinal flowers are almost exclusively pollinated by ruby-throated hummingbirds — their tubular flowers are shaped specifically for hummingbird beaks." },
    { name:"Celosia Cockscomb",latin:"Celosia cristata",emoji:"🌹",cat:"African",origin:"West Africa",history:"Cultivated in Africa and Asia for centuries. The brain-like crimson blooms were used in Inca religious offerings. The name 'cockscomb' refers to a rooster's crest it resembles.",meaning:"Singularity, humour, warmth, and the courage to be different.",fun:"Celosia cockscomb flowers are actually made up of thousands of tiny flowers compressed together. The velvet-like texture is formed by densely packed petals." },
    { name:"Chinese Lantern",latin:"Physalis alkekengi",emoji:"🧡",cat:"Asian",origin:"Southern Europe / South Asia",history:"Used in China and Japan for centuries as a ceremonial and medicinal plant. The papery orange husks are used in Japanese Obon festival displays to guide spirits of the dead.",meaning:"Deceptive beauty, caution, and the protective covering that guards what is precious.",fun:"The orange lantern is not the fruit — it's the inflated calyx that surrounds the small red cherry. The bright colour warns birds that the fruit is edible but the calyx is poisonous." },
    { name:"Clarkia",latin:"Clarkia unguiculata",emoji:"🌸",cat:"American",origin:"California",history:"Named after explorer William Clark of the Lewis and Clark Expedition (1804–1806). A favourite California wildflower, it was prized by botanist David Douglas.",meaning:"The adventurous spirit, exploration, and the beauty found in uncharted places.",fun:"Clarkia seeds found at 10,000-year-old Native American sites in California are some of the oldest preserved flower seeds ever found." },
    { name:"Clematis",latin:"Clematis",emoji:"💜",cat:"European",origin:"China / Europe",history:"Known as 'the Queen of Climbers,' clematis has been cultivated since the 14th century. Victorian England saw a clematis craze similar to tulip mania. There are over 300 species.",meaning:"Mental beauty, ingenuity, and artistic ability. Also represents the acceptance of both poverty and wealth.",fun:"The 'flower' of clematis is actually made entirely of sepals — it has no true petals at all. Clematis seeds have feathery tails that let them float on the breeze like tiny parachutes." },
    { name:"Clover",latin:"Trifolium pratense",emoji:"🍀",cat:"Wildflower",origin:"Europe / Western Asia",history:"The shamrock (white clover) became the symbol of Ireland when St Patrick used it to explain the Holy Trinity in the 5th century. The four-leaf mutation occurs once every 10,000 clovers.",meaning:"Good luck, prosperity, and the Trinity. Red clover represents industry; white represents luck.",fun:"Clover is a nitrogen-fixing plant — it hosts bacteria in its roots that convert atmospheric nitrogen into fertiliser, enriching the soil around it." },
    { name:"Cobaea",latin:"Cobaea scandens",emoji:"💜",cat:"American",origin:"Mexico",history:"Named after Jesuit priest Barnabas Cobo (1582–1657). Known as 'cup and saucer vine' for its distinctive flower shape. Introduced to European gardens in 1787.",meaning:"Gossip and changeability — the flower changes from green to purple as it matures, symbolising the shifting nature of reputation.",fun:"Cup and saucer vine can grow 40 feet in a single season, making it one of the fastest-growing climbing plants in temperate gardens." },
    { name:"Columbine",latin:"Aquilegia vulgaris",emoji:"💜",cat:"European",origin:"Europe / North America",history:"The Colorado state flower. Referenced in Shakespeare's 'Hamlet' and 'Love's Labour Lost.' Ancient herbalists believed the plant could cure plague.",meaning:"Thankfulness, courage, and resolved to win. The spurred petals resemble an eagle's talons (Aquila = eagle in Latin).",fun:"Columbine flowers have incredibly long nectar spurs — some species have spurs up to 6 inches long, evolved specifically to match the tongue length of their pollinator." },
    { name:"Coneflower",latin:"Echinacea purpurea",emoji:"🌸",cat:"American",origin:"Eastern North America",history:"The most widely used herb in North America — Native Americans of the Great Plains used echinacea for a multitude of ailments. Today it is one of the world's best-selling herbal supplements.",meaning:"Health, strength, and healing. A symbol of the Indigenous healing wisdom of North America.",fun:"Echinacea supplements are taken by over 2 million Americans regularly. Clinical trials show mixed results — but wild plants are keystone species supporting over 30 bee species." },
    { name:"Coral Bells",latin:"Heuchera",emoji:"🩷",cat:"American",origin:"North America",history:"Named after German botanist Johann Heinrich von Heucher (1677–1747). Native to rocky outcrops across North America, they became popular garden perennials in the 20th century.",meaning:"Grace under pressure, and the beauty found in difficult places.",fun:"Modern heuchera cultivars have been bred in an astonishing range of foliage colours — from lime green to deep purple to caramel — making the leaves as decorative as the flowers." },
    { name:"Cosmos Sulphureus",latin:"Cosmos sulphureus",emoji:"🌻",cat:"American",origin:"Mexico",history:"Slightly earlier cultivated than its pink sister species, orange cosmos was a staple of Aztec gardens and used in traditional medicine.",meaning:"Joyfulness, wild energy, and the fire of creative passion.",fun:"Despite being called 'sulphur cosmos,' the orange-red flowers are pollinators' paradise — visited by over 40 species of bees and butterflies." },
    { name:"Crocus",latin:"Crocus sativus",emoji:"💜",cat:"Mediterranean",origin:"Southwest Asia",history:"The purple saffron crocus has been cultivated for over 3,500 years. Used as spice, dye, and medicine. Each flower produces only three stigmas — it takes 150,000 flowers to produce 1 kilogram of saffron.",meaning:"Cheerfulness, youthfulness, and the welcome return of spring after winter.",fun:"Saffron is the world's most expensive spice by weight — up to $10,000 per kilogram. It must be harvested by hand from the flower's three tiny stigmas each morning." },
    { name:"Crown Imperial",latin:"Fritillaria imperialis",emoji:"🧡",cat:"Asian",origin:"Turkey / Afghanistan",history:"Introduced to Vienna in 1576 by Carolus Clusius from Turkey. It became the centrepiece of formal European gardens for centuries. Ottoman sultans prized it greatly.",meaning:"Majesty, power, and haughtiness. The drooping bells are said to have been caused by pride — the flower refused to bow to Christ and has wept ever since.",fun:"Crown imperials smell strongly of fox — a deliberate strategy to deter tulip-eating mice and voles from digging up the bulbs." },
    { name:"Cup of Gold Vine",latin:"Solandra maxima",emoji:"🌼",cat:"American",origin:"Mexico / Central America",history:"Used in Aztec religious ceremonies. The enormous golden flowers can reach 10 inches across. Introduced to Europe in the 18th century and prized in heated glasshouses.",meaning:"Magnificence, richness, and tropical luxury.",fun:"Cup of Gold Vine flowers smell like coconut at night. The plant can reach 65 feet long and is used as a fence covering in tropical countries." },
    { name:"Cyclamen Hederifolium",latin:"Cyclamen hederifolium",emoji:"🌸",cat:"Mediterranean",origin:"Mediterranean Coast",history:"One of the most cold-hardy cyclamen, surviving outdoors in mild temperate gardens. Known since ancient Greek and Roman times for medicinal properties.",meaning:"Modesty, reserved beauty, and saying goodbye with dignity.",fun:"The wild cyclamen can live for 130+ years from a single tuber. The tuber grows slowly but can eventually reach the size of a dinner plate." },
  ];

  // Generate more flowers with variety
  const moreFlowers = generateMoreFlowers();

  return [...BASE_FLOWERS, ...expansions, ...moreFlowers];
}

function generateMoreFlowers() {
  const templates = [
    { name:"Daffodil",latin:"Narcissus pseudonarcissus",emoji:"🌼",cat:"European",origin:"Europe",history:"Symbol of Wales, daffodils have been cultivated since ancient times. Named after the narcissistic youth Narcissus from Greek mythology.",meaning:"New beginnings, rebirth, unrequited love, and the hope of spring.",fun:"Daffodil sap contains calcium oxalate crystals that cause a rash called 'daffodil itch' in florists who handle them all day." },
    { name:"Dahlia Bishop",latin:"Dahlia pinnata",emoji:"🌺",cat:"American",origin:"Mexico",history:"The 'Bishop of Llandaff' dahlia was bred in 1928 and still commands premium prices. Dahlias are the national flower of Mexico.",meaning:"Dignity, elegance, and the inner strength that endures.",fun:"The dahlia was almost named after Dr Benjamin Franklin — Jefferson nearly championed the name 'Franklinia' for the dahlia." },
    { name:"Delphinium",latin:"Delphinium elatum",emoji:"💙",cat:"European",origin:"Northern Hemisphere",history:"Named from the Greek 'delphis' (dolphin) for the dolphin-shaped nectary hidden inside. Delphiniums have been grown since the 16th century for cut flowers and dye.",meaning:"Openness, positivity, and the celebration of accomplishments.",fun:"Delphiniums produce all shades of the rarest colour in flowers — true blue. They contain a compound called delphinidin which produces the blue pigment." },
    { name:"Desert Rose",latin:"Adenium obesum",emoji:"🌸",cat:"Desert",origin:"East Africa / Saudi Arabia",history:"Has been cultivated in Thai homes for centuries as a symbol of prosperity. The swollen base stores water for desert survival.",meaning:"Endurance, prosperity, and thriving where others cannot.",fun:"Desert rose can be pruned and trained into extraordinary bonsai forms — Thai sculptors create elaborate living sculptures worth thousands of dollars." },
    { name:"Dianthus",latin:"Dianthus barbatus",emoji:"🩷",cat:"European",origin:"Europe",history:"Sweet William has been cultivated since the 16th century. 'Dianthus' means 'divine flower' in Greek (dios = Zeus + anthos = flower).",meaning:"Gallantry, bold in love, and finesse.",fun:"Sweet William was named either for St William of York, William the Conqueror, or the poet William Shakespeare — historians still debate which." },
    { name:"Digitalis",latin:"Digitalis purpurea",emoji:"🌸",cat:"European",origin:"Western Europe",history:"See Foxglove — same plant referenced here for additional varieties. Used in heart medicine since 1785.",meaning:"Ambition, a pure and honest heart.",fun:"The spotted markings inside foxglove flowers are called 'nectar guides' — they direct bees to the nectar hidden deep inside." },
    { name:"Echinacea Paradoxa",latin:"Echinacea paradoxa",emoji:"🌼",cat:"American",origin:"Missouri, USA",history:"The only yellow-flowered echinacea species. Very rare — found only in limestone glades in the Missouri Ozarks. The 'paradoxa' name refers to its unusual yellow colour.",meaning:"The surprise of the unexpected, and beauty that breaks its own rules.",fun:"It is the only yellow member of a genus (Echinacea) where all other species are purple or pink — earning it the name 'Yellow Coneflower' and puzzling botanists." },
    { name:"Fairy Primrose",latin:"Primula malacoides",emoji:"🌸",cat:"Asian",origin:"China",history:"Introduced from Yunnan, China in 1906. Became popular in Europe as a winter houseplant. Used in Chinese medicine for over 1,000 years.",meaning:"Eternal love, timidity, and the sweetness of shy affection.",fun:"The leaves are covered in tiny hair-like structures that make them feel like velvet. These hairs release a scent that deters aphids." },
    { name:"False Indigo",latin:"Baptisia australis",emoji:"💙",cat:"American",origin:"Eastern North America",history:"Used by Native Americans as a blue dye substitute for true indigo. The word 'baptisia' comes from Greek 'bapto' meaning to dip or dye.",meaning:"Vision, wisdom, and the inner clarity to see what others cannot.",fun:"False indigo is one of the most long-lived garden perennials — a plant can live for 100+ years without division. Its seed pods rattle when dry." },
    { name:"Feverfew",latin:"Tanacetum parthenium",emoji:"🌼",cat:"European",origin:"Balkans / Caucasus",history:"Used as a medicinal herb since ancient Greek times. The name 'feverfew' is a corruption of 'featherfew' or 'febrifuge' (fever-reducer). Medieval herbalists called it 'medieval aspirin.'",meaning:"Warmth, care for others, and the ancient duty of healing.",fun:"Modern clinical studies confirm that feverfew can reduce migraine frequency. It works by inhibiting platelet aggregation — similar to aspirin." },
    { name:"Flame Lily",latin:"Gloriosa superba",emoji:"🌺",cat:"African",origin:"Africa / Asia",history:"The national flower of Zimbabwe and Tamil Nadu, India. Worshipped in tribal cultures for its remarkable climbing habit and flaming flower shape.",meaning:"Glorious beauty, fame, and the courageous climb upward.",fun:"Flame lilies are extraordinarily toxic — all parts contain colchicine, which was historically used both as a poison and as a gout treatment." },
    { name:"Flannel Flower",latin:"Actinotus helianthi",emoji:"🤍",cat:"African",origin:"Australia",history:"An iconic Australian native flower found only in NSW and Queensland. It was voted the floral emblem of New South Wales in public polls.",meaning:"Gentleness, warmth, and the honest simplicity of a giving heart.",fun:"The soft, woolly texture of flannel flowers comes from dense white hairs on the petals that protect the plant from intense Australian UV radiation." },
    { name:"Flax",latin:"Linum usitatissimum",emoji:"💙",cat:"European",origin:"Mediterranean",history:"Flax is one of the oldest cultivated plants — fibres found in a prehistoric cave in Georgia (Caucasus) date to 36,000 years ago. Linen from flax was used in ancient Egyptian mummies.",meaning:"Domesticity, fate being woven, and the humble beauty of the everyday.",fun:"The Egyptians called flax the 'gift of the Nile.' The blue flowers open in the morning and close by afternoon — each bloom lasting only one day." },
    { name:"Flowering Tobacco",latin:"Nicotiana alata",emoji:"🤍",cat:"American",origin:"South America",history:"The ornamental relative of tobacco, flowering tobacco was introduced to European gardens in 1829. It was beloved by Victorian gardeners for its evening fragrance.",meaning:"Acknowledgement that something dangerous can also be beautiful.",fun:"Nicotiana flowers are pollinated by hawk moths — the flowers are almost scentless by day but release extraordinary fragrance at dusk to attract night-flying moths." },
    { name:"Fritillaria",latin:"Fritillaria meleagris",emoji:"💜",cat:"European",origin:"Europe",history:"Its chequered pattern is unique among European wildflowers. 'Fritillaria' means 'dice box' in Latin, referring to the chequered pattern. Nearly extinct as a UK wildflower.",meaning:"Striking and unusual beauty, power over sorrow, and the comfort of darkness.",fun:"The snake's head fritillary's chequered pattern is so geometrically precise that 17th-century naturalists argued it must be artificial — it was too perfect to be natural." },
    { name:"Fuchsia",latin:"Fuchsia magellanica",emoji:"🌺",cat:"American",origin:"South America",history:"Discovered in 1703 in Haiti by Charles Plumier and named for German botanist Leonhart Fuchs (1501–1566). Victorian gardeners were obsessed with fuchsia-collecting.",meaning:"Good taste, amiability, and frugal elegance.",fun:"Fuchsia flowers are edible — both the berries and petals can be eaten. The berries of some species taste like citrus-flavoured pepper." },
    { name:"Gaillardia",latin:"Gaillardia pulchella",emoji:"🌻",cat:"American",origin:"North and South America",history:"Named after French magistrate Gaillard de Charentonneau, an 18th-century amateur botanist. Common name 'blanket flower' because it blankets prairies with colour.",meaning:"Encouragement to overcome obstacles, and the strength of spirit that blazes like fire.",fun:"Gaillardia is the state wildflower of Oklahoma. It's so drought and heat-tolerant that it thrives in temperatures that kill most garden flowers." },
    { name:"Gentian",latin:"Gentiana acaulis",emoji:"💙",cat:"Alpine",origin:"Alps / Himalayas",history:"Used medicinally since 500 BC — named after King Gentius of Illyria (180–168 BC) who allegedly discovered its medicinal properties. Still used in herbal bitters.",meaning:"Intrinsic worth and you seem lonely but never look sad.",fun:"Gentian has one of the most intensely blue flowers in nature. Gentiana extracts are used in Angostura bitters, Aperol, and many digestive liqueurs." },
    { name:"Geranium",latin:"Pelargonium × hortorum",emoji:"🌹",cat:"African",origin:"South Africa",history:"True geraniums (cranesbills) are European; the commonly grown 'geranium' in pots is actually Pelargonium from South Africa, brought to Europe via the Dutch East India Company in 1600s.",meaning:"Comfort, consolation, and the gentle art of making everyone feel at home.",fun:"During World War II, geranium oil was used as a substitute for rose oil in perfumery when French rose fields were disrupted by the war." },
    { name:"Globe Amaranth",latin:"Gomphrena globosa",emoji:"🩷",cat:"American",origin:"Central America",history:"Cultivated by the Maya and Inca. Buddhist temples across Asia use globe amaranth as an offering — it's called 'immortal flower' because it holds its colour even when dried.",meaning:"Unfading love, immortality, and constancy that never wavers.",fun:"Globe amaranth holds its shape and colour perfectly when dried — it was one of the few flowers available to Victorian mourners for wreaths that lasted all winter." },
    { name:"Globe Thistle",latin:"Echinops ritro",emoji:"💙",cat:"European",origin:"Southern Europe / Western Asia",history:"The spiky blue spheres have been cultivated since medieval times. Echinops means 'like a hedgehog' in Greek. Valued as a herbal medicine across Eastern Europe.",meaning:"Independence, stubborn strength, and the protection of what is dear.",fun:"Globe thistle flower heads are actually composed of hundreds of tiny individual flowers each standing on a separate stem within the globe structure." },
    { name:"Gloxinia",latin:"Sinningia speciosa",emoji:"🌺",cat:"American",origin:"Brazil",history:"Discovered in Brazil in 1785, gloxinias became fashionable in Victorian parlours. The genus was renamed Sinningia after Wilhelm Sinning, head gardener at Bonn University.",meaning:"Love at first sight and intense pride.",fun:"Gloxinias are tuberous — their swollen underground stem can store water for months. Modern varieties come in an extraordinary range of patterns." },
    { name:"Golden Rod",latin:"Solidago canadensis",emoji:"🌼",cat:"American",origin:"North America",history:"Incorrectly blamed for hay fever (actually caused by ragweed blooming at the same time), goldenrod was once the national flower of the USA before the rose took over.",meaning:"Encouragement, good fortune, precaution, and eldership.",fun:"Thomas Edison tried to make goldenrod into rubber, creating plants that produced enough latex for experimental car tires." },
    { name:"Gorse",latin:"Ulex europaeus",emoji:"🌼",cat:"European",origin:"Western Europe",history:"Gorse blooms throughout the year — there's a saying: 'When gorse is out of blossom, kissing's out of fashion.' Napoleon reportedly wanted to replace France's motto with 'when kissing is out of fashion.'",meaning:"Love at all seasons, enduring hope, and tenacity.",fun:"Gorse seeds can remain viable in the soil for up to 30 years. The pods explode in hot weather with an audible pop, sending seeds flying up to 15 feet." },
    { name:"Guava Flower",latin:"Psidium guajava",emoji:"🤍",cat:"Tropical",origin:"Mexico / Central America",history:"The guava tree has been cultivated in South and Central America for thousands of years. The flower is often overlooked because of the famous fruit, but it is delicate and beautiful.",meaning:"Abundance, the generosity of giving both beauty and sustenance.",fun:"The guava is considered a 'superfruit' — it has more vitamin C than oranges. The flower's sweet scent attracts native bees and wasps as pollinators." },
    { name:"Gypsophila",latin:"Gypsophila elegans",emoji:"🤍",cat:"European",origin:"Eastern Europe / Middle East",history:"Annual baby's breath differs from the perennial variety — more open and ephemeral. Grown in gardens since the 18th century. A staple of the cut flower industry.",meaning:"Pure heart, the grace of giving without expectation of return.",fun:"Baby's breath contains saponins — natural soaps — that were historically used to clean wool before dyeing." },
    { name:"Hawaiian Hibiscus",latin:"Hibiscus brackenridgei",emoji:"🌼",cat:"Tropical",origin:"Hawaii",history:"The yellow pua aloalo is the official state flower of Hawaii. The pua aloalo appears in the state's motto and is deeply embedded in Native Hawaiian culture.",meaning:"Aloha spirit — the complete embrace of life, love, peace, and compassion.",fun:"The Hawaiian yellow hibiscus is endangered — less than 100 plants exist in the wild, threatened by invasive species. Conservation efforts are ongoing." },
    { name:"Heather",latin:"Calluna vulgaris",emoji:"💜",cat:"European",origin:"Scottish Highlands",history:"The iconic plant of Scottish moors, heather provided fuel, thatch, bedding, and dye for Highland Scots for millennia. White heather is considered a lucky charm since the time of Macbeth.",meaning:"Admiration, good luck, and solitude. White heather = protection and good fortune. Purple = admiration and beauty.",fun:"Queen Victoria collected white heather from Balmoral and pressed it for good luck. The Scottish Highlands support more heather moorland than anywhere else on Earth." },
    { name:"Helenium",latin:"Helenium autumnale",emoji:"🌻",cat:"American",origin:"North America",history:"Named after Helen of Troy in Greek mythology — according to one legend, the plant sprouted from her tears. Native American tribes used helenium to make snuff.",meaning:"Tears of consolation, accepting what cannot be changed, and the bittersweet comfort of autumn.",fun:"Helenium flowers are also called 'sneezeweed' because the dried leaves were once used as snuff to induce sneezing, as sneezing was believed to drive away evil spirits." },
    { name:"Heliotrope",latin:"Heliotropium arborescens",emoji:"💜",cat:"American",origin:"Peru",history:"Brought to Europe from Peru in 1757, heliotrope was fashionable in Victorian gardens for its extraordinary vanilla-cherry scent. Napoleon's Josephine grew it at Malmaison.",meaning:"Devoted attachment, eternal love, and faithfulness — it turns its face always towards the light.",fun:"Victorian perfumers valued heliotrope so highly that heliotrope became its own perfume category. The scent is described as warm vanilla-almond-cherry." },
    { name:"Hellebore",latin:"Helleborus niger",emoji:"🤍",cat:"European",origin:"Europe",history:"The Christmas rose has been cultivated for 2,000 years. In Greek mythology, Melampus used hellebore to cure the madness of the daughters of Proetus. One of the few flowers that blooms in snow.",meaning:"Serenity, tranquillity during adversity, and scandal (given its toxic history).",fun:"Hellebore is toxic but ancient physicians used it in very small amounts to purge the body. It is still studied for potential cardiac and cancer applications." },
    { name:"Hibiscus Sabdariffa",latin:"Hibiscus sabdariffa",emoji:"❤️",cat:"African",origin:"West Africa / Sudan",history:"The calyces of this hibiscus are used to make 'sorrel' drink in Jamaica, 'zobo' in Nigeria, 'bissap' in Senegal, 'agua de Jamaica' in Mexico — beloved worldwide.",meaning:"Passionate love, bold personality, and tropical abundance.",fun:"Hibiscus sabdariffa is used in over 30 countries as a food and beverage crop. Clinical studies show its tea can meaningfully lower blood pressure." },
    { name:"Hollyhock",latin:"Alcea rosea",emoji:"🌸",cat:"Asian",origin:"China / Turkey",history:"Introduced to England in the 15th century by Crusaders returning from Turkey. One of the most beloved cottage garden flowers. Shakespeare mentioned hollyhocks in King Henry V.",meaning:"Ambition, fertility, and the continuity of life across generations.",fun:"Hollyhock seeds found in a Neanderthal burial site in Iraq dating to 65,000 years ago suggest even prehistoric humans may have had aesthetic appreciation for flowers." },
    { name:"Honesty Plant",latin:"Lunaria annua",emoji:"💜",cat:"European",origin:"Southeast Europe",history:"The translucent silvery seed pods inspired the names 'honesty,' 'money plant,' and 'silver dollar.' Cultivated in English cottage gardens for 400+ years.",meaning:"Honesty, sincerity, and the transparency of a pure conscience.",fun:"The dried seed pods of honesty are translucent discs that glow silver in the light — used for centuries in dried flower arrangements. The pods are actually the fruit wall of the plant." },
    { name:"Honeysuckle",latin:"Lonicera periclymenum",emoji:"🤍",cat:"European",origin:"Europe / North Africa",history:"The sweet scent of honeysuckle fills European country lanes each summer evening. Named after Adam Lonitzer, a 16th-century German herbalist. Children have sucked nectar from the flowers for centuries.",meaning:"Devoted affection, the bond of love, and sweet remembrance.",fun:"The scent of honeysuckle intensifies dramatically at night — it's one of the most important scents for hawk moths, which pollinate it by night." },
    { name:"Hosta",latin:"Hosta sieboldiana",emoji:"🌿",cat:"Asian",origin:"Japan / China",history:"Hostas were named after Austrian botanist Nicholas Thomas Host in 1812. They've been cultivated in Japan for centuries and are prized for their spectacular foliage as much as their flowers.",meaning:"Devotion and the beauty of quiet, unassuming elegance.",fun:"There are over 70 species and 3,000 cultivars of hosta. Collectors sometimes pay $500+ for a single rare cultivar. Hosta shoots are a spring delicacy in Japan." },
    { name:"Hyacinth",latin:"Hyacinthus orientalis",emoji:"💙",cat:"Mediterranean",origin:"Eastern Mediterranean",history:"In Greek mythology, Hyacinthos was a Spartan youth loved by Apollo who was accidentally killed. Where his blood fell, the first hyacinth grew. The hyacinth became a symbol of rebirth.",meaning:"Playful joy, sport, rashness, and rebirth. Blue = sincerity, purple = sorrow and forgiveness, pink = playfulness.",fun:"The scent of hyacinth is one of the most complex in the plant world — perfumers use it as a 'top note' in many famous fragrances including Chanel No. 19." },
    { name:"Ice Plant",latin:"Delosperma cooperi",emoji:"🌺",cat:"African",origin:"South Africa",history:"Ice plants colonise rocky coastal cliffs in South Africa. Introduced to gardens in the early 20th century. Invasive in California where they cover cliffs originally occupied by native species.",meaning:"Your looks freeze me, idle as a frozen stream, and the power of unexpected abundance.",fun:"Ice plant leaves sparkle as if covered in ice crystals — these are actually large epidermal cells filled with water, a moisture-storage adaptation." },
    { name:"Impatiens",latin:"Impatiens walleriana",emoji:"🌸",cat:"African",origin:"East Africa",history:"Native to Zanzibar and Tanzania. The name 'Impatiens' refers to the seed pods — touch them and they explode, shooting seeds several feet away. Most popular bedding plant in the USA.",meaning:"Motherly love, impatience, and the joy of children.",fun:"Impatiens are called 'touch-me-nots' because the ripe seed pods explode on contact, catapulting seeds up to 20 feet in all directions." },
    { name:"Indian Paintbrush",latin:"Castilleja coccinea",emoji:"❤️",cat:"American",origin:"North America",history:"A sacred plant to many Native American tribes who used it in love charms. The state flower of Wyoming. According to Cherokee legend, the flower grew from a painting brush dropped by the Great Spirit.",meaning:"Perfection, artistry, and the sacred beauty of the wild landscape.",fun:"Indian paintbrush is partially parasitic — it sends underground root connections to neighbouring plants and steals water and nutrients from them." },
    { name:"Ixora",latin:"Ixora coccinea",emoji:"🌺",cat:"Asian",origin:"South India / Sri Lanka",history:"One of the most sacred flowers in Hindu and Buddhist traditions. Dedicated to Shiva and used in temple offerings throughout South and Southeast Asia.",meaning:"Devotion, passion for the divine, and the offering of one's finest self.",fun:"Ixora contains compounds that have shown antibiotic, anti-inflammatory, and anti-tumour properties in laboratory studies." },
    { name:"Jacob's Ladder",latin:"Polemonium caeruleum",emoji:"💙",cat:"European",origin:"Europe / Northern Asia",history:"The common name refers to the ladder-like arrangement of leaflets on each stem, evoking Jacob's ladder from the Bible. Used in traditional medicine across Europe and North America.",meaning:"Aspiration, reaching upward, and the ladder between the earthly and the divine.",fun:"Jacob's ladder leaves have a skunk-like scent when crushed — but its blue flowers are entirely fragrance-free. The scent evolved to deter leaf-eating insects." },
    { name:"Jasmine Sambac",latin:"Jasminum sambac",emoji:"🤍",cat:"Asian",origin:"India / Burma",history:"The national flower of the Philippines ('sampaguita') and Indonesia ('melati putih'). Used in Hawaiian leis, Indian garlands, and Buddhist temple offerings throughout Asia.",meaning:"Purity, simplicity, and the exquisitely beautiful made from the ordinary.",fun:"Jasmine sambac is used to scent jasmine tea in China — the flowers are layered with tea leaves overnight to absorb the fragrance, then removed before the tea is sold." },
    { name:"Kniphofia",latin:"Kniphofia uvaria",emoji:"🌺",cat:"African",origin:"South Africa / Ethiopia",history:"Also called 'red hot poker' or 'torch lily.' Named after German botanist Johann Hieronymus Kniphof. Introduced to European gardens in the 17th century from South Africa.",meaning:"Burning passion, boldness, and the irresistible attraction of warmth.",fun:"Red hot pokers attract sunbirds in Africa and hummingbirds in cultivation. The flower spike changes colour as it ages — opening red at top and turning yellow below." },
    { name:"Lantana",latin:"Lantana camara",emoji:"🌻",cat:"American",origin:"Tropical Americas",history:"Introduced globally by colonial botanists, lantana has become one of the world's worst invasive plants in Australia, India, and Africa — yet also one of the most important butterfly plants.",meaning:"Rigour, severity, and the complex duality of beauty that also causes harm.",fun:"A single lantana flower head contains multiple colours simultaneously — typically red, orange, yellow, and pink — because the individual florets change colour as they age." },
    { name:"Larkspur",latin:"Consolida ajacis",emoji:"💙",cat:"European",origin:"Mediterranean",history:"The annual larkspur has been cultivated since ancient times. According to Greek mythology, it sprouted from the blood of Ajax after his death at Troy.",meaning:"Lightness, levity, and an open heart. Also represents strong bonds of attachment.",fun:"Larkspur seeds need to experience cold temperatures to germinate — a process called 'stratification.' Gardeners freeze the seeds before planting to mimic natural winter conditions." },
    { name:"Lavatera",latin:"Lavatera trimestris",emoji:"🌸",cat:"Mediterranean",origin:"Mediterranean",history:"Named after the Lavateri brothers — two Swiss naturalists of the 17th century. The mallow family (Malvaceae) includes cotton, okra, and hibiscus.",meaning:"Sweetness of disposition and a mild, gentle temper.",fun:"Lavatera flowers produce huge amounts of pollen and nectar. A single plant can provide food for hundreds of bees over a season." },
    { name:"Lemon Blossom",latin:"Citrus limon",emoji:"🌸",cat:"Mediterranean",origin:"Northeast India / China",history:"The lemon was introduced to Europe via Sicily in the 1st century AD. Lemon trees flower multiple times a year — you can see flowers and ripe fruit simultaneously on the same tree.",meaning:"Zest for life, clarity, and the energy that comes from stepping into the sun.",fun:"Lemon flowers are among the most intensely perfumed of all citrus blossoms. A grove in full bloom can be smelled from over a mile away." },
    { name:"Leptospermum",latin:"Leptospermum scoparium",emoji:"🌸",cat:"African",origin:"New Zealand / Australia",history:"The Maori of New Zealand called it 'manuka' — the same plant that produces world-famous manuka honey. Used for centuries as medicine and building material.",meaning:"Protection, new beginnings, and the sacred bond between people and their land.",fun:"Manuka honey from leptospermum has scientifically proven antibacterial properties due to methylglyoxal (MGO) compound — it's used medically to treat wounds." },
    { name:"Lilac",latin:"Syringa vulgaris",emoji:"💜",cat:"European",origin:"Balkans / Ottoman Empire",history:"Introduced from the Ottoman Empire to Vienna in 1560. Lilacs were planted extensively in American gardens by the colonists — George Washington and Thomas Jefferson both grew them.",meaning:"First love, youthful innocence, and the intoxicating emotion of spring.",fun:"The scent of lilac contains over 100 different aromatic compounds. Synoptic nerve studies show the scent of lilac triggers the most vivid memory recall of any common plant fragrance." },
    { name:"Lisianthus",latin:"Eustoma grandiflorum",emoji:"💜",cat:"American",origin:"Southern USA / Mexico",history:"Native American tribes of the Great Plains used lisianthus medicinally. Commercial cultivation began in the 1950s in Japan, which remains the world's largest producer.",meaning:"Appreciation, gratitude, and charisma. Sometimes called the 'poor man's orchid' for its exotic appearance.",fun:"Lisianthus is one of the most expensive cut flowers to produce — it takes 6 months to grow from seed to bloom, and requires very specific temperature and light conditions." },
    { name:"Lobelia",latin:"Lobelia erinus",emoji:"💙",cat:"African",origin:"South Africa",history:"Named after Flemish botanist Matthias de Lobel (1538–1616), physician to James I of England. There are 415+ species of lobelia — from tiny ground covers to 10-foot trees in Africa.",meaning:"Distinction, malevolence (in Victorian language), and the courage to be different.",fun:"Giant lobelia species on Mount Kenya and Kilimanjaro grow up to 15 feet tall at altitudes where most plants cannot survive. Their hollow stems act as antifreeze." },
    { name:"Loosestrife",latin:"Lythrum salicaria",emoji:"🌸",cat:"European",origin:"Europe / Asia",history:"Purple loosestrife is one of the most beautiful and most destructive invasive plants — it has colonised over 5 million acres of North American wetlands, destroying native habitats.",meaning:"Pretension, tranquillity over turmoil, and the importance of responsible beauty.",fun:"A single purple loosestrife plant can produce up to 2.7 million seeds per year. In North America, scientists introduced European beetles that eat only loosestrife as biological control." },
    { name:"Lupin",latin:"Lupinus polyphyllus",emoji:"💜",cat:"American",origin:"North America",history:"Lupins have been cultivated for over 2,000 years — the Romans grew them as a food crop. The modern garden lupin was developed by George Russell who spent 25 years breeding spectacular colour forms.",meaning:"Imagination, happiness, and voracious ambition.",fun:"Lupins are nitrogen-fixing plants. Viking farmers planted lupins between crops to naturally fertilise their fields 1,000 years ago — a practice now called green manuring." },
    { name:"Madagascar Jasmine",latin:"Stephanotis floribunda",emoji:"🤍",cat:"African",origin:"Madagascar",history:"The most popular wedding flower of the 20th century. First brought to Europe from Madagascar in the 1840s, stephanotis became the symbol of good luck and marital happiness.",meaning:"Marital happiness, desire to travel, and purity of purpose.",fun:"Stephanotis is one of the few flowers that has caused genuine auction fever — rare double-flowered varieties have sold at Kew Gardens auctions for hundreds of pounds." },
    { name:"Magnolia Stellata",latin:"Magnolia stellata",emoji:"🌸",cat:"Asian",origin:"Japan",history:"The star magnolia is native to a small area of Japan (Aichi and Gifu prefectures). Introduced to Western gardens in 1862, it quickly became one of the most popular magnolias.",meaning:"Purity, nobility, and the beautiful promise that comes before the fullness of spring.",fun:"Star magnolia blooms before its leaves appear each spring — making the bare branches covered with white star-shaped flowers a dramatic spectacle." },
    { name:"Mallow",latin:"Malva sylvestris",emoji:"🌸",cat:"European",origin:"Europe / Western Asia",history:"Common mallow has been used as food and medicine since prehistoric times. The Romans ate mallow as a vegetable. The English word 'marshmallow' comes from the marshmallow mallow plant.",meaning:"Sweetness and delicacy. Mallow represents the gentleness that accompanies true beauty.",fun:"Original marshmallows were made from the whipped sap of the marshmallow plant (Althaea officinalis). Today's marshmallows contain no mallow at all." },
    { name:"Mandevilla",latin:"Mandevilla sanderi",emoji:"🌺",cat:"American",origin:"Rio de Janeiro",history:"Named after Henry John Mandeville, British Minister to Argentina (1770–1856). A Victorian favourite for heated glasshouses. Now a popular tropical summer vine globally.",meaning:"Passion, longing, and the sweet ache of a love that climbs ever upward.",fun:"Mandevilla latex is toxic — historically used by indigenous peoples as arrow poison. Yet the spectacular flowers are completely harmless and attract hummingbirds." },
    { name:"Marigold Mexican",latin:"Tagetes erecta",emoji:"🌼",cat:"American",origin:"Mexico",history:"The Aztec sacred marigold — much larger than French marigold. Used in Day of the Dead (Día de los Muertos) altars to guide spirits with their colour and scent.",meaning:"Passion, and the warm fire of creative genius.",fun:"African marigold (despite the name) is actually from Mexico. It produces lycopene — an antioxidant compound also found in tomatoes — in its petals." },
    { name:"Marvel of Peru",latin:"Mirabilis jalapa",emoji:"🌹",cat:"American",origin:"Peru / Mexico",history:"The Aztec Four O'Clock plant was brought to Spain from Peru in 1540 and became fashionable throughout Europe. It opens in late afternoon (hence 'four o'clock') and closes by morning.",meaning:"The mystery of timing, and the gift of beauty reserved for the right moment.",fun:"Remarkably, a single plant can produce flowers of different colours simultaneously — red, yellow, white, and striped — even on the same branch." },
    { name:"Meadow Saffron",latin:"Colchicum autumnale",emoji:"💜",cat:"European",origin:"Europe",history:"Blooms in autumn without leaves — giving it the name 'naked ladies.' Contains colchicine, used since ancient times to treat gout. Hippocrates prescribed it 2,400 years ago.",meaning:"My best days are past, and the wisdom of looking back with gratitude.",fun:"Colchicine from meadow saffron is still used in cancer therapy to prevent cell division. It's also used in plant breeding to create polyploid plants with larger flowers and fruits." },
    { name:"Mexican Sunflower",latin:"Tithonia rotundifolia",emoji:"🌻",cat:"American",origin:"Mexico / Central America",history:"An Aztec garden plant brought to Europe in the 18th century. Named after Tithonus, the Trojan prince in Greek mythology who was turned into a cicada by Eos.",meaning:"Warmth, solar energy, and the generosity of the sun itself.",fun:"Mexican sunflower can grow 6 feet tall in a single season in warm climates. It's an exceptional butterfly plant — in tropical gardens it attracts dozens of species simultaneously." },
    { name:"Mimosa",latin:"Acacia dealbata",emoji:"🌼",cat:"African",origin:"Australia",history:"The silver wattle or mimosa arrived in Europe in the 19th century and naturalised along the French Riviera. In Italy, mimosa is given to women on International Women's Day (March 8).",meaning:"Sensitivity, chastity, and the simple fragility that coexists with surprising resilience.",fun:"In Italy, 40 million mimosa sprigs are sold on March 8th (Women's Day). Mimosa was chosen in 1946 because it was abundant in Rome's countryside in early March." },
    { name:"Monkshood",latin:"Aconitum napellus",emoji:"💙",cat:"European",origin:"Mountains of Europe / Asia",history:"One of the most toxic plants in the Northern Hemisphere — used as an assassin's poison in ancient Rome and Viking Scandinavia. Also used medicinally in Ayurveda and Chinese medicine in very small doses.",meaning:"Warning, danger disguised as beauty, and the knowledge that not all beautiful things are safe.",fun:"Monkshood contains aconitine — so toxic that botanists who touch the plant without gloves have reported numbness in their hands hours later." },
    { name:"Morning Glory",latin:"Ipomoea purpurea",emoji:"💜",cat:"American",origin:"Tropical Americas",history:"Morning glories were used ceremonially by Aztec priests for their hallucinogenic properties. The seeds contain ergine (similar to LSD). They were introduced to Europe as ornamentals in the 16th century.",meaning:"Affection, mortality, and the bittersweet sweetness of a love that flourishes briefly then fades.",fun:"Morning glories only bloom for one day — opening at sunrise and closing by afternoon. Each individual flower blooms once and dies, yet the plant produces hundreds over a season." },
    { name:"Mullein",latin:"Verbascum thapsus",emoji:"🌼",cat:"European",origin:"Europe / North Africa / Asia",history:"Roman soldiers dipped mullein stalks in tallow and used them as torches — hence the name 'hag's taper.' Used medicinally for throat and lung conditions for over 2,000 years.",meaning:"Good nature, take courage, and the simple dignity of the unsung.",fun:"Mullein's large soft leaves were once called 'cowboy toilet paper' on the American frontier. The dried leaves burn with an almost smokeless flame." },
    { name:"Muscari",latin:"Muscari armeniacum",emoji:"💙",cat:"Mediterranean",origin:"Turkey / Armenia",history:"Grape hyacinths have been cultivated since the 16th century. The name 'muscari' comes from the Greek for 'musk' — the flowers have a faint musky-sweet fragrance.",meaning:"Usefulness, trust, and the dependable beauty that returns every year without fail.",fun:"Muscari is one of the most important early nectar sources for bees emerging from winter dormancy. A single bulb can produce dozens of flowering spikes if left undisturbed." },
    { name:"Myrtle",latin:"Myrtus communis",emoji:"🤍",cat:"Mediterranean",origin:"Mediterranean / Western Asia",history:"Sacred to Venus (Aphrodite) in ancient Rome and Greece. Roman brides wore myrtle crowns. Queen Victoria started the tradition of including myrtle in royal bridal bouquets — still continued today by the Royal Family.",meaning:"Love, marriage, and the blessing of divine beauty upon a union.",fun:"Every British Royal bride since Queen Victoria (1840) has carried myrtle in her bouquet — all grown from cuttings of a myrtle bush at Osborne House on the Isle of Wight." },
    { name:"Narcissus",latin:"Narcissus jonquilla",emoji:"🌼",cat:"Mediterranean",origin:"Mediterranean",history:"Jonquils were brought from the Mediterranean to England by Huguenot refugees in the 17th century. The Spanish used jonquil oil in perfumery, and its fragrance was fashionable in Elizabethan England.",meaning:"Desire, sympathy, and the confidence that comes from deserved self-appreciation.",fun:"Jonquil essential oil requires up to 1,000 kg of flowers to produce 1 kg of absolute — making it one of the most expensive ingredients in perfumery." },
    { name:"Nasturtium",latin:"Tropaeolum majus",emoji:"🧡",cat:"American",origin:"Peru / Colombia",history:"Brought to Europe from Peru in the 16th century. The name means 'nose-twister' (nasus tortus) in Latin — referring to the peppery scent. A beloved ingredient in Elizabethan salads.",meaning:"Patriotism, conquest, and the warrior's spirit that advances despite obstacles.",fun:"Every part of the nasturtium plant is edible — flowers, leaves, seeds, and even seedpods. The seeds can be pickled as a caper substitute." },
    { name:"Night-Blooming Jasmine",latin:"Cestrum nocturnum",emoji:"🤍",cat:"American",origin:"West Indies",history:"One of the most powerfully scented plants on Earth — a single shrub can be smelled from 300 feet away at night. Used in Hindu evening worship and Indian festivals.",meaning:"Night's embrace, mysterious attraction, and the beauty that unfolds when others sleep.",fun:"Night-blooming jasmine releases a perfume so powerful it can cause headaches in enclosed spaces. It's a major commercial source of perfume compounds in Southeast Asia." },
    { name:"Nigella",latin:"Nigella damascena",emoji:"💙",cat:"Mediterranean",origin:"Mediterranean / Western Asia",history:"Known as 'love-in-a-mist' for the fine bracts that surround the flower. Used as a spice in ancient Egypt — Nigella seeds were found in Tutankhamun's tomb.",meaning:"Perplexity, delicacy, and the excitement of something mysterious and fascinating.",fun:"Nigella seed (black seed / black cumin) has been used medicinally for 2,000 years. The Prophet Muhammad reportedly said of black seed: 'It is a cure for everything except death.'" },
    { name:"Oak Blossom",latin:"Quercus robur",emoji:"🌿",cat:"European",origin:"Europe",history:"Oak trees have been sacred across cultures — to the Greeks (Zeus), Romans (Jupiter), Norse (Thor), and Celtic druids. Oak flowers are tiny but support more wildlife than almost any other European tree.",meaning:"Strength, endurance, wisdom, and the courage to withstand any storm.",fun:"A single mature oak tree can support over 500 species of insects, birds, and mammals. It produces up to 70,000 acorns per year but only 1 in 10,000 survives to become a tree." },
    { name:"Obedient Plant",latin:"Physostegia virginiana",emoji:"🌸",cat:"American",origin:"North America",history:"Called 'obedient plant' because the individual flowers on the spike can be moved and will stay in their new position. A native North American plant beloved by hummingbirds.",meaning:"The beauty of following one's own nature, and the surprising strength in flexibility.",fun:"If you move an individual flower on the spike left or right, it stays exactly where you put it — each flower has a tiny hinge-like base. This quirk gave the plant its name." },
    { name:"Orange Blossom",latin:"Citrus × sinensis",emoji:"🤍",cat:"Mediterranean",origin:"South China / Southeast Asia",history:"Orange blossoms were the traditional bridal flower in many Mediterranean cultures — symbolising fertility and luck. Queen Victoria wore orange blossoms at her wedding in 1840.",meaning:"Eternal love, innocence, and fertility. The sweetly scented white flowers have been wedding symbols for over 1,000 years.",fun:"Orange blossom honey (from Sicily and Florida) is one of the most prized monofloral honeys in the world. It takes 5 million flowers to make 1 pound of orange blossom honey." },
    { name:"Oxalis",latin:"Oxalis acetosella",emoji:"🌸",cat:"European",origin:"Europe / North America",history:"Wood sorrel was used as a salad green in medieval Europe. The trifoliate leaves led to its association with the shamrock and St Patrick's Day, though the true shamrock is disputed between several plants.",meaning:"Joy in all situations, and the ability to find brightness even in shady places.",fun:"Oxalis leaves fold at night or during heavy rain — a phenomenon called nyctinasty. The leaves contain oxalic acid and taste distinctly lemony." },
    { name:"Pansies",latin:"Viola tricolor hortensis",emoji:"🌸",cat:"European",origin:"Europe",history:"Pansies were developed from the wild heartsease (Viola tricolor) through selective breeding in the early 19th century. Shakespeare referenced pansies in 'A Midsummer Night's Dream' — called 'love-in-idleness.'",meaning:"Loving thoughts, remembrance, and free thinking. 'Pensée' means 'thought' in French.",fun:"Pansies are edible and were used in Elizabethan salads. Their 'face' markings evolved to guide bumblebees to the hidden nectar guides at the centre." },
    { name:"Pasque Flower",latin:"Pulsatilla vulgaris",emoji:"💜",cat:"European",origin:"Europe",history:"The pasque flower ('Easter flower') blooms around Easter and was used to make green dye for Easter eggs in England. One of the UK's rarest wildflowers, found mainly on chalk hills.",meaning:"The bittersweet experience of first love and the courage to move on.",fun:"Pasque flower's silky seed heads are as beautiful as the flowers. The whole plant is toxic, yet has been used in homeopathic medicine for centuries." },
    { name:"Passion Flower Blue",latin:"Passiflora caerulea",emoji:"💙",cat:"American",origin:"South America",history:"The most common passion flower, introduced to England in 1699. Its hardy nature allowed it to grow outdoors in British gardens — it still climbs walls of country cottages.",meaning:"Peace, faith, and the extraordinary complexity within apparent simplicity.",fun:"Blue passion flower produces edible orange fruits that taste faintly of passionfruit but lack the intensity of commercial passion fruit. The flowers last only one day each." },
    { name:"Pelargonium",latin:"Pelargonium graveolens",emoji:"🌸",cat:"African",origin:"South Africa",history:"Rose geranium (scented pelargonium) was brought to Europe from the Cape of Good Hope in the 1690s. The essential oil is used extensively in perfumery as a more affordable rose alternative.",meaning:"Unexpected meeting, an encounter that changes everything.",fun:"Different pelargonium varieties smell of roses, lemons, peppermint, chocolate, coconut, or even cola. The essential oil is found in over 100 commercial perfumes." },
    { name:"Petunia",latin:"Petunia × hybrida",emoji:"🌸",cat:"American",origin:"South America",history:"Wild petunias were brought from Argentina to Europe in 1823. Today's hybrid garden petunia is a complex cross between two wild species and has become the world's most popular bedding plant.",meaning:"Your presence soothes me, and the sweet reassurance of comfort.",fun:"Petunias are in the nightshade family — related to tomatoes, potatoes, and tobacco. Some modern varieties have been bioengineered to glow in the dark using firefly genes." },
    { name:"Phlox",latin:"Phlox paniculata",emoji:"🌸",cat:"American",origin:"North America",history:"Native to Eastern North America, phlox was introduced to European gardens in 1730. The name means 'flame' in Greek. American gardeners have grown garden phlox for centuries.",meaning:"Proposal, sweet dreams, and the harmony of a united soul.",fun:"Phlox has a sweet, clove-like fragrance that intensifies on warm evenings. It's so attractive to hummingbirds that placing phlox in a garden virtually guarantees hummingbird visits." },
    { name:"Pink Trumpet Tree",latin:"Tabebuia rosea",emoji:"🌸",cat:"American",origin:"Mexico / Venezuela",history:"The national tree of El Salvador and Venezuela. In the dry season, pink trumpet trees lose all their leaves and then burst into explosive bloom — entire forests turn pink simultaneously.",meaning:"Renewal, celebration, and the explosive joy of a new beginning.",fun:"Pink trumpet trees all bloom simultaneously across a region — triggered by a single weather event. A forest that was bare and brown can turn entirely pink within 48 hours." },
    { name:"Pink Muhly Grass",latin:"Muhlenbergia capillaris",emoji:"🌸",cat:"American",origin:"Eastern North America",history:"A native North American ornamental grass that erupts in clouds of magenta pink in autumn. Increasingly popular in garden design for its extraordinary late-season display.",meaning:"Beauty in vulnerability, and the magic of the unexpected.",fun:"Pink muhly grass seeds are dispersed by wind — each tiny seed has a long twisted awn that acts like a propeller, carrying it hundreds of metres from the parent plant." },
    { name:"Pitcher Sage",latin:"Salvia spathacea",emoji:"🌺",cat:"American",origin:"California",history:"A California native used extensively in Californian Native American traditional medicine and ceremonies. The large magenta flowers attract hummingbirds exclusively.",meaning:"Healing, purification, and the ancient wisdom of the land.",fun:"Pitcher sage leaves smell strongly of grapefruit when crushed. It's one of the most drought-tolerant salvias — surviving California's harsh dry summers without any irrigation." },
    { name:"Plumbago",latin:"Plumbago auriculata",emoji:"💙",cat:"African",origin:"South Africa",history:"Native to South Africa, plumbago was introduced to European gardens in the 18th century. The name comes from Latin 'plumbum' (lead) — because it was once thought to cure lead poisoning.",meaning:"Anticipation, holy wishes, and the blue sky of unlimited possibility.",fun:"Plumbago flowers have sticky sepals covered in glands — insects often get stuck on them. Scientists believe this may help the plant gain nutrients from decomposing insects." },
    { name:"Polka Dot Plant",latin:"Hypoestes phyllostachya",emoji:"🌿",cat:"African",origin:"Madagascar",history:"Native to Madagascar, South Africa, and Southeast Asia. The spotted leaves are the primary ornamental feature — it blooms with tiny lavender flowers.",meaning:"Playfulness, individuality, and the joy of breaking the pattern.",fun:"The pink spots on polka dot plant leaves are produced by anthocyanins — the same red-purple pigments found in red cabbage, blueberries, and red wine." },
    { name:"Polyanthus",latin:"Primula × polyantha",emoji:"🌸",cat:"European",origin:"Garden hybrid (UK)",history:"A hybrid primrose developed in English gardens in the 17th century. John Tradescant the Elder grew polyanthus at Hatfield House around 1620.",meaning:"Pride, confidence in beauty, and the courage to bloom in the heart of winter.",fun:"Polyanthus can be found blooming at Christmas in mild winters — it's one of the very few plants to produce its showiest flowers during the coldest months." },
    { name:"Prairie Clover",latin:"Dalea purpurea",emoji:"💜",cat:"American",origin:"North American Prairies",history:"Purple prairie clover was a staple food and medicine of the Lakota, Pawnee, and other Plains tribes. The roots were chewed for their pleasant taste and medicinal properties.",meaning:"Industry, resilience, and the sustaining beauty of the commonplace.",fun:"Prairie clover is a nitrogen-fixer that improves soil fertility. It can survive droughts that kill most plants because its roots reach 6 feet deep into the prairie soil." },
    { name:"Primrose",latin:"Primula vulgaris",emoji:"🌼",cat:"European",origin:"Western and Southern Europe",history:"The primrose is one of Britain's most beloved wildflowers. Benjamin Disraeli's favourite flower — Queen Victoria sent primroses to his funeral in 1881. A primrose league of Conservative supporters was named after it.",meaning:"Young love, eternal youth, and the bold cheerfulness of the first flower to emerge each spring.",fun:"Primroses were once used to make primrose wine, primrose vinegar, and primrose salad. In the UK, April 19th is Primrose Day in memory of Disraeli." },
    { name:"Purple Coneflower",latin:"Echinacea purpurea",emoji:"🌸",cat:"American",origin:"Eastern North America",history:"Purple coneflower was a vital medicinal plant for over 20 Native American tribes. Great Plains warriors rubbed their hands with echinacea before touching burning coals.",meaning:"Strength, healing, and the tenacity to flourish where others fail.",fun:"The distinctive spiny orange seed head of purple coneflower is an important winter food source for American goldfinches, who cling to the seed heads in the snow." },
    { name:"Queen Anne's Lace",latin:"Daucus carota",emoji:"🤍",cat:"Wildflower",origin:"Europe / Southwest Asia",history:"Wild carrot — the ancestor of the modern carrot. The single red or purple floret at the centre of the white flower head is said to represent a drop of Queen Anne's blood from a needleprick.",meaning:"Sanctuary, delicacy, and the hidden treasure found within apparent plainness.",fun:"If you put white Queen Anne's lace in food colouring, the flowers absorb the colour through their stems, turning entirely pink, blue, or green within a day." },
    { name:"Rain Lily",latin:"Zephyranthes",emoji:"🌸",cat:"American",origin:"Americas",history:"Rain lilies sprout and bloom within 24–48 hours after heavy rainfall — hence the name. Sacred in some Latin American indigenous traditions as harbingers of rain and renewal.",meaning:"Expectation, sweet expectations fulfilled, and the joy that follows endurance.",fun:"Rain lily bulbs can stay dormant for months underground in dry conditions, then respond within hours of moisture reaching the soil — blooming in a matter of days." },
    { name:"Red Campion",latin:"Silene dioica",emoji:"🌹",cat:"European",origin:"Europe",history:"Red campion adorns European hedgerows and woodland edges in spring. It was associated with snake habitats in medieval England — called 'snake flower' as a warning against picking it.",meaning:"Youthful ardour and a passionate, willing heart.",fun:"Red campion is dioecious — male and female flowers are on separate plants. The male flowers have 10 stamens; the female flowers have 5 styles. You need both plants to get seeds." },
    { name:"Red Hot Poker",latin:"Kniphofia uvaria",emoji:"🌺",cat:"African",origin:"South Africa",history:"Native to the Drakensberg mountains of South Africa. Introduced to European gardens in 1707. The dramatic two-tone spikes were an instant sensation in Victorian gardens.",meaning:"Energy, bold assertion, and the courage to stand out from the crowd.",fun:"Red hot poker spikes contain nectar in every individual tubular flower. In a warm afternoon, you can tip a spike and drip the nectar out." },
    { name:"Rock Rose",latin:"Cistus",emoji:"🌸",cat:"Mediterranean",origin:"Mediterranean Basin",history:"Rock roses grow in the wild scrubland of the Mediterranean — they were some of the first plants to recolonise after volcanic eruptions and wildfires. Labdanum resin from rock roses was used in ancient Egypt.",meaning:"Popular favour and resilience against all odds.",fun:"Rock rose leaves produce labdanum resin — an ingredient in perfumery since ancient Egypt. Collectors traditionally scraped the resin from the beards of goats that had been browsing the plants." },
    { name:"Rose Campion",latin:"Lychnis coronaria",emoji:"🌹",cat:"European",origin:"Southeast Europe / Asia Minor",history:"Rose campion has been grown in European gardens since the 16th century. Its shocking magenta flowers and silver-woolly leaves make it instantly recognisable. Shakespeare mentioned Lychnis in his botanical references.",meaning:"Wit and the ability to say difficult things beautifully.",fun:"Rose campion's silver leaves feel like felt — they're covered in dense white hairs that protect the plant from the intense sun and cold winters of its native mountains." },
    { name:"Rose of Sharon",latin:"Hibiscus syriacus",emoji:"🌸",cat:"Asian",origin:"China / India",history:"One of the oldest cultivated plants in Korea, called 'mugunghwa' and the national flower of South Korea. Referenced in the Bible as the 'Rose of Sharon.' Introduced to European gardens in 1596.",meaning:"Delicate beauty, consumed by love, and divine beauty.",fun:"The Korean hibiscus blooms for 100 days continuously from summer to autumn. Each individual flower lasts only one day, but the plant produces hundreds over the season." },
    { name:"Rudbeckia",latin:"Rudbeckia fulgida",emoji:"🌻",cat:"American",origin:"North America",history:"Named after Swedish botanists Olof Rudbeck Sr and Jr by Carl Linnaeus. This hardy prairie native has become one of the world's most popular garden perennials.",meaning:"Justice, motivation, and the simple beauty of honest effort.",fun:"Rudbeckia seed heads are a staple winter food for birds, particularly finches. Leaving the seed heads standing through winter turns your garden into a bird café." },
    { name:"Saffron Crocus",latin:"Crocus sativus",emoji:"💜",cat:"Mediterranean",origin:"Greece / Middle East",history:"Saffron has been traded as a luxury spice for over 3,500 years. Wall paintings of saffron harvesting have been found at the Minoan palace at Akrotiri on Santorini, dated to 3,500 years ago.",meaning:"Mirth, gladness, and the extraordinary value of what is rare and hard to obtain.",fun:"Alexander the Great bathed in saffron-infused water to heal his battle wounds. Iranian saffron accounts for 90% of world production." },
    { name:"Salvia Nemorosa",latin:"Salvia nemorosa",emoji:"💜",cat:"European",origin:"Europe / Central Asia",history:"Woodland sage has been cultivated for centuries. The name 'salvia' comes from Latin 'salvere' (to save or heal) — sage has been used medicinally across civilisations for thousands of years.",meaning:"Wisdom, virtue, good health, and domestic virtue.",fun:"Salvia flowers have a unique mechanism — when a bee enters, a lever connected to the stamens deposits pollen directly onto the bee's back in a perfectly coordinated motion." },
    { name:"Scarlet Pimpernel",latin:"Anagallis arvensis",emoji:"🌺",cat:"European",origin:"Europe / Western Asia",history:"Called the 'poor man's weatherglass' because the flowers close when rain approaches. The fictional hero 'The Scarlet Pimpernel' was named after this flower by Baroness Orczy in 1905.",meaning:"Assignation, rendez-vous, and the expectation of meeting a beloved.",fun:"Scarlet pimpernel flowers open at about 8am and close at about 3pm regardless of weather — they can tell time! The flowers only open in sunlight above a certain brightness." },
    { name:"Sea Holly",latin:"Eryngium maritimum",emoji:"💙",cat:"European",origin:"European Coastlines",history:"Sea holly grows on coastal dunes across Europe. The roots (called 'eryngoes') were once sold as a sugary confection — Shakespeare mentions 'eryngoes' as an aphrodisiac sweet in The Merry Wives of Windsor.",meaning:"Independence, rigour, and the self-sufficient beauty that needs nothing from anyone.",fun:"Sea holly roots can reach 5 feet deep into beach sand to find fresh water. The metallic blue colour comes from anthocyanins concentrated in the cool sea air." },
    { name:"Sedum",latin:"Sedum spectabile",emoji:"🌸",cat:"Asian",origin:"China / Korea",history:"Ice plant has been cultivated in Asian gardens for centuries. Introduced to Western gardens in the 19th century. It's one of the most important late-summer plants for bees and butterflies.",meaning:"Tranquillity, the ability to remain calm under pressure.",fun:"Sedum can survive being out of the ground for months without water — planted in thatched roofs in Scandinavia for centuries as a living fireproof shield." },
    { name:"Silk Tree",latin:"Albizia julibrissin",emoji:"🌸",cat:"Asian",origin:"Iran to China",history:"The silk tree (mimosa tree) was first described to the West by Italian nobleman Filippo degli Albizzi, who brought seeds from Constantinople in 1749. It blooms for months in summer.",meaning:"Sensitivity, the tender nature that opens completely and holds nothing back.",fun:"Silk tree leaves fold at night (nyctinasty) and reopen at dawn. The feathery pink flowers are actually bundles of long stamens — the petals are tiny and hidden within." },
    { name:"Snapweed",latin:"Impatiens capensis",emoji:"🧡",cat:"American",origin:"North America",history:"Jewel weed or spotted touch-me-not has been used by Native Americans to treat poison ivy rash for centuries. The seed pods explode on touch — hence 'Impatiens' (impatient).",meaning:"Touch me not, and the wisdom of healthy boundaries.",fun:"Jewel weed sap has been scientifically validated to neutralise the urushiol oil in poison ivy. It relieves the itch and rash of poison ivy contact." },
    { name:"Snow Drop",latin:"Galanthus nivalis",emoji:"🤍",cat:"European",origin:"Southern Europe / Western Asia",history:"Snowdrops were first described in European gardens in 1597. They bloom through snow, protected by antifreeze compounds in their sap. A symbol of the return of light after winter.",meaning:"Hope, consolation, purity, and the brave promise of spring.",fun:"Snowdrop collecting ('galanthophilia') is a serious and expensive hobby — a single rare bulb of the cultivar 'Golden Fleece' sold for £1,390 at auction. Snowdrops contain galantamine, used to treat Alzheimer's disease." },
    { name:"Snowflake",latin:"Leucojum aestivum",emoji:"🤍",cat:"European",origin:"Europe",history:"Summer snowflake (despite the name, it blooms in spring) has been grown in gardens since the 16th century. Often confused with snowdrops but distinguishable by the green spots on its petals.",meaning:"Pure beauty, hope, and the sweetness of new beginnings.",fun:"Summer snowflake bulbs contain lycorine — toxic to most animals, which is why deer and rabbits never eat them. This defence mechanism helps them naturalise in gardens." },
    { name:"Spider Flower",latin:"Cleome hassleriana",emoji:"🌸",cat:"American",origin:"South America",history:"Spider flower was brought from Brazil to Europe in the 18th century. The long stamens resemble spiders' legs. It was beloved in Victorian cottage gardens.",meaning:"Elope with me — the flower's airy, reaching quality suggests lightness and freedom.",fun:"Spider flower self-seeds so prolifically that once established, it returns without help for decades. The stems are covered in tiny spines that deter herbivores." },
    { name:"Spiraea",latin:"Spiraea japonica",emoji:"🌸",cat:"Asian",origin:"Japan / China",history:"Japanese spiraeas have been cultivated in Japan for hundreds of years. The aspirin precursor compound salicylic acid was first isolated from spiraea (the genus name 'Spiraea' gave 'aspirin' its name via 'Spirin').",meaning:"Victory and the rewards of effort and craft.",fun:"The word 'aspirin' is derived from 'Spiraea' — because acetylsalicylic acid (aspirin) was originally synthesised inspired by the salicylic acid found in spiraea plants." },
    { name:"Star of Bethlehem",latin:"Ornithogalum umbellatum",emoji:"🤍",cat:"Mediterranean",origin:"Mediterranean / Middle East",history:"Long associated with the Star of Bethlehem from the Christian nativity. Has naturalised across Europe and North America. Used as a famine food in Palestine — the bulbs are edible when cooked.",meaning:"Purity, honesty, and hope in the darkest times.",fun:"Star of Bethlehem only opens its flowers between 11am and 3pm — giving it the old nickname 'eleven o'clock lady' in France." },
    { name:"Statice",latin:"Limonium sinuatum",emoji:"💜",cat:"Mediterranean",origin:"Mediterranean / Canary Islands",history:"Known as sea lavender or statice, it grows on sea cliffs and salt marshes. Used in dried flower arrangements since Victorian times because it holds its colour perfectly for years.",meaning:"Remembrance, success, and sympathy.",fun:"Statice is called 'everlasting flower' because it holds its colour and shape for years when dried — no other flower maintains its colour so well without any treatment." },
    { name:"Strelitzia",latin:"Strelitzia nicolai",emoji:"🌺",cat:"African",origin:"South Africa",history:"The giant bird of paradise is the leaf emblem of Los Angeles. Named after Queen Charlotte of Mecklenburg-Strelitz, wife of King George III, who was a dedicated amateur botanist.",meaning:"Magnificence, freedom, and the beauty that comes from absolute self-assurance.",fun:"Giant bird of paradise leaves can reach 20 feet long. The white flowers are pollinated exclusively by sunbirds — the coloured 'beak' bursts open when the bird lands on it." },
    { name:"Sunrose",latin:"Helianthemum nummularium",emoji:"🌼",cat:"European",origin:"Europe",history:"A low-growing rock garden plant native to European chalk grasslands. Beloved by Victorian rock garden designers. The flowers are short-lived but produced in enormous quantities.",meaning:"Popularity, and the sweetness of being universally welcomed.",fun:"Sun rose flowers open only in sunshine and close completely at night and on cloudy days — each flower lives only one day, but the plant produces hundreds in succession." },
    { name:"Sweet Alyssum",latin:"Lobularia maritima",emoji:"🤍",cat:"Mediterranean",origin:"Mediterranean",history:"A Mediterranean native widely naturalised worldwide. The honey-scented flowers have been grown in gardens since the 16th century. Now a standard edge plant in parks worldwide.",meaning:"Worth beyond beauty, and the excellence that lies beneath a modest appearance.",fun:"Sweet alyssum is a trap crop — it lures aphids away from vegetable gardens. But it also attracts hoverflies and parasitic wasps that eat the aphids it draws in." },
    { name:"Sweet William",latin:"Dianthus barbatus",emoji:"🩷",cat:"European",origin:"Europe",history:"Known since the 16th century. Possibly named after Saint William of York, or Sweet William, Duke of Cumberland. A staple of the cottage garden beloved by Elizabethan gardeners.",meaning:"Gallantry, boldness, finesse, and dexterity.",fun:"Sweet William is a biennial — it grows leaves in year one and then flowers massively in year two. Breeding programmes have produced annual varieties that flower in their first year." },
    { name:"Taro Flower",latin:"Colocasia esculenta",emoji:"🌿",cat:"Tropical",origin:"Southeast Asia",history:"Taro has been cultivated for food for over 10,000 years — one of humanity's oldest crops. The flower and the plant are sacred in Hawaiian culture, representing the first human according to legend.",meaning:"Roots, ancestry, and the sacred bond between people and the earth that feeds them.",fun:"Taro root is the world's third largest vegetable crop in tonnage. The flower (spadix) is edible when cooked but causes mouth irritation when raw due to calcium oxalate crystals." },
    { name:"Thrift",latin:"Armeria maritima",emoji:"🌸",cat:"European",origin:"European Coastlines",history:"Sea thrift or sea pink grows on clifftops all around the British coastline. It appeared on the reverse of the British threepenny bit coin until 1967 — giving its name to 'thrift' (saving money).",meaning:"Sympathy, endurance, and the comfort found in belonging to a place.",fun:"Sea thrift has appeared on British coinage longer than almost any other plant. It survives on clifftops where salt spray would kill most plants, forming dense evergreen cushions." },
    { name:"Toadflax",latin:"Linaria vulgaris",emoji:"🌼",cat:"European",origin:"Europe / Northern Asia",history:"Called 'butter-and-eggs' in America and 'toadflax' in Britain. Medieval herbalists used it to treat skin diseases. The flowers have a distinctive 'closed mouth' that only bumblebees are strong enough to open.",meaning:"Presumption and the audacity to ask for what others wouldn't dare.",fun:"Toadflax flowers can only be pollinated by bumblebees — they are strong enough to push the closed mouth open. Honeybees, lacking this strength, cheat by biting a hole at the base to steal nectar." },
    { name:"Torch Ginger",latin:"Etlingera elatior",emoji:"🌺",cat:"Asian",origin:"Indonesia / Southeast Asia",history:"An iconic Southeast Asian flower used in Malay and Indonesian cuisine, medicine, and decoration. Known in Indonesia as 'bunga kantan.' A common ingredient in the famous Penang laksa.",meaning:"The power of fire, passion, and the vital force that rises from deep roots.",fun:"Torch ginger flowers grow directly from the ground on separate stalks from the leaves — the flower stalk can reach 8 feet tall while the leaf stalk reaches 20 feet." },
    { name:"Touch-Me-Not",latin:"Impatiens noli-tangere",emoji:"🌼",cat:"European",origin:"Europe / Asia",history:"The European wild touch-me-not grows in shady stream banks. 'Noli me tangere' (touch me not) — the biblical phrase Jesus spoke to Mary Magdalene. Used in 16th-century herbalism.",meaning:"Impatience, the intensity of feeling that demands immediate attention.",fun:"The seed pod of touch-me-not explodes so violently on contact that the seeds can travel up to 6 feet. The explosion happens in less than 1 millisecond." },
    { name:"Tradescantia",latin:"Tradescantia ohiensis",emoji:"💙",cat:"American",origin:"North America",history:"Named after John Tradescant the Elder (1570–1638), royal gardener to King Charles I. Tradescant collected plants from across the known world — his collection became the foundation of the Oxford Ashmolean Museum.",meaning:"Momentary happiness, and the beauty of the passing moment savoured fully.",fun:"Spiderwort flowers last only one day — opening in the morning and closing forever by afternoon. Yet each plant produces new flowers daily for weeks." },
    { name:"Tree Peony",latin:"Paeonia suffruticosa",emoji:"🌸",cat:"Asian",origin:"China",history:"The 'King of Flowers' in China, cultivated for over 1,500 years. During the Tang Dynasty, tree peonies were grown exclusively in imperial gardens. A single rare tree peony sold at auction in China for $32,000.",meaning:"Wealth, honour, and the noble beauty that comes with age and endurance.",fun:"Tree peonies are the national flower of China. Unlike herbaceous peonies, tree peonies are woody shrubs that can live for 200+ years." },
    { name:"Tritoma",latin:"Kniphofia triangularis",emoji:"🌺",cat:"African",origin:"South Africa",history:"Dwarf red hot poker is native to South Africa. The species name 'triangularis' refers to its triangular cross-section. Less dramatic than giant kniphofias but equally beloved by hummingbirds.",meaning:"Passionate devotion and the fire of a steadfast heart.",fun:"All kniphofia species co-evolved with sunbirds in Africa. In cultivation, they attract hummingbirds instead — an example of ecological replacement across continents." },
    { name:"Trumpet Vine",latin:"Campsis radicans",emoji:"🧡",cat:"American",origin:"Eastern North America",history:"Native to the eastern United States, trumpet vine was one of the first North American plants brought to Europe by early colonists. It was growing in English gardens by 1640.",meaning:"Ambition, the aspiration to reach great heights, and the energy to pursue them.",fun:"Trumpet vine can grow 40 feet in a season. It's so vigorous that it can damage walls and gutters — gardeners must prune it ruthlessly. But hummingbirds adore it." },
    { name:"Tuberose",latin:"Polianthes tuberosa",emoji:"🤍",cat:"American",origin:"Mexico",history:"The Aztecs cultivated tuberose and called it 'omixochitl' (bone flower). Spanish missionaries brought it to India in the 17th century where it became integral to Hindu worship and Indian perfumery.",meaning:"Dangerous pleasure and the intoxicating power of sensory delight.",fun:"Tuberose is one of the most complex scents in nature — containing over 200 aromatic compounds. It's the base of many famous perfumes including Fracas, Carnal Flower, and Dior's Poison." },
    { name:"Tulipa Sprengeri",latin:"Tulipa sprengeri",emoji:"🌷",cat:"European",origin:"Turkey",history:"The last species tulip to flower each spring and possibly the rarest tulip species in the wild — believed to be extinct in its native Turkey. Only collected garden stocks survive.",meaning:"Rarity, the last and most precious of all, and the bittersweet gift of being irreplaceable.",fun:"Tulipa sprengeri self-seeds more readily than any other species tulip — scatter the seeds on bare soil and return in three years to find flowering plants." },
    { name:"Tweedia",latin:"Tweedia caerulea",emoji:"💙",cat:"American",origin:"South America",history:"One of the few true-blue flowers, tweedia is native to Uruguay and southern Brazil. Introduced to gardens in the 19th century for its unusual colour.",meaning:"The rare gift of true blue — loyalty, depth of feeling, and the impossible made real.",fun:"Finding true blue in nature is extraordinarily difficult — most 'blue' flowers are actually purple. Tweedia is one of the genuine exceptions, producing a pure, unwavering blue." },
    { name:"Umbrella Plant Flower",latin:"Darmera peltata",emoji:"🌸",cat:"American",origin:"California / Oregon",history:"Native to stream banks in California and Oregon, umbrella plant's flowers appear before its enormous leaves — creating a forest of pink stars in early spring.",meaning:"Protection offered freely and the generous sheltering of what is vulnerable.",fun:"Umbrella plant's round leaves can reach 24 inches across — each leaf is like a small table. The leaves appear after the flowers and slowly unfurl over several weeks." },
    { name:"Verbena",latin:"Verbena bonariensis",emoji:"💜",cat:"American",origin:"South America",history:"Argentine vervain was brought to Europe from Buenos Aires in 1726 by the same ships that introduced other South American plants. It became a backbone of New Wave garden design in the 1990s.",meaning:"Enchantment, creativity, and the sensitivity to perceive beauty invisible to others.",fun:"Verbena bonariensis grows so tall and sparse that you can see through it — creating a purple haze effect in gardens. It's called the 'transparent flower' by some garden designers." },
    { name:"Veronica",latin:"Veronica spicata",emoji:"💙",cat:"European",origin:"Europe / Asia",history:"Named after Saint Veronica, who wiped Christ's face on the road to Calvary. The popular speedwell has been used in herbal medicine across Europe for centuries.",meaning:"Fidelity, female fidelity, and the constancy of a true heart.",fun:"Veronica seeds need light to germinate — they lie on the surface of the soil waiting for a gap in vegetation. This is why they often appear as weeds in garden borders immediately after digging." },
    { name:"Viola",latin:"Viola odorata",emoji:"💜",cat:"European",origin:"Europe / Asia",history:"Sweet violet was Napoleon's favourite flower. He wore a locket containing violets at his wedding and requested violets on his grave. On return from Elba, his supporters wore violet buttonholes as a secret signal.",meaning:"Faithfulness, loyalty, devotion, and the modesty of one who does not seek attention.",fun:"Sweet violet has a chemical called ionone that temporarily numbs the smell receptors — after a few sniffs, you cannot smell it anymore, then you can again as the receptors reset." },
    { name:"Virginia Bluebell",latin:"Mertensia virginica",emoji:"💙",cat:"American",origin:"Eastern North America",history:"One of the most spectacular spring wildflowers of Eastern North America. Thomas Jefferson grew Virginia bluebells at Monticello. They carpet entire forests in a brief, spectacular spring display.",meaning:"The promise of spring kept, and the faithful return of beauty.",fun:"Virginia bluebells emerge, flower, and disappear completely underground within 8 weeks each spring — they are 'spring ephemerals' that complete their entire life cycle before trees leaf out." },
    { name:"Voodoo Lily",latin:"Amorphophallus konjac",emoji:"🌺",cat:"Asian",origin:"East Asia",history:"Cultivated in Japan and China for 2,000+ years as a food source (konjac jelly/shirataki noodles). The flower produces an extraordinary smell of rotting flesh to attract carrion flies.",meaning:"Mystery, the power to attract through unconventional means, and transformation.",fun:"Konjac flour (from voodoo lily corm) is virtually calorie-free and forms the basis of shirataki noodles. The flower heats itself to body temperature to better spread its rotting-flesh smell." },
    { name:"Wallflower",latin:"Erysimum cheiri",emoji:"🌼",cat:"European",origin:"Southern Europe",history:"Wallflowers have grown on ruined castle walls across Europe since the Middle Ages. Their honey-scented flowers in spring were beloved by Shakespeare's contemporaries.",meaning:"Fidelity in adversity — the ability to remain faithful and flourishing in the most challenging circumstances.",fun:"Wallflowers actually grow better on old stone walls than in rich garden soil — they prefer the excellent drainage, warmth, and alkalinity of old mortar. The poorer the soil, the better they perform." },
    { name:"Water Lily",latin:"Nymphaea",emoji:"🌸",cat:"Aquatic",origin:"Worldwide",history:"Water lilies have existed for 145 million years and appear in ancient Egyptian art. The sacred blue lotus of Egypt was a water lily (Nymphaea caerulea) — symbol of creation and rebirth.",meaning:"Purity of heart, rebirth, and enlightenment rising from the depths.",fun:"Water lily pads repel water so efficiently that drops bead up and roll off taking dust with them — the 'lotus effect' has inspired self-cleaning technologies and nanomaterials." },
    { name:"Weigela",latin:"Weigela florida",emoji:"🌸",cat:"Asian",origin:"China / Japan / Korea",history:"Introduced from China to Europe in 1844 by plant hunter Robert Fortune. Named after German physician Christian Ehrenfried von Weigel.",meaning:"The warmth of a welcoming home, and the generous flowering of someone who gives without counting.",fun:"Weigela is one of the best hummingbird plants for temperate gardens — its tubular red flowers are shaped to match a hummingbird's bill. Bees steal the nectar by biting holes in the tube." },
    { name:"Wild Bergamot",latin:"Monarda fistulosa",emoji:"💜",cat:"American",origin:"North America",history:"A native North American prairie wildflower used by Plains tribes as a tea, medicine, and seasoning. The Earl of Bergamot's land in Italy gave bergamot orange its name — wild bergamot smells similar.",meaning:"Virtue, the quiet dignity of enduring goodness.",fun:"Wild bergamot was one of the plants used by Native Americans of the Plains to make tea after the Boston Tea Party as an alternative to British tea." },
    { name:"Windflower",latin:"Anemone blanda",emoji:"🌸",cat:"Mediterranean",origin:"Greece / Turkey",history:"Balkan anemone naturalized across the Mediterranean after centuries of cultivation. Associated with the wind (anemos = wind) and loved by Greek and Roman poets as a symbol of fleeting spring.",meaning:"The briefness of beauty, and the joy of things that must be savoured while they last.",fun:"Windflower opens and closes based on wind and temperature — it will close completely in cold or windy weather and reopen when the sun warms it. It can do this many times before dying." },
    { name:"Winter Aconite",latin:"Eranthis hyemalis",emoji:"🌼",cat:"European",origin:"Southern Europe",history:"One of the very first flowers to appear each year — blooming through snow in January and February. Named from Greek 'er' (spring) and 'anthos' (flower) — the 'spring flower.'",meaning:"Hope in the darkest hour, and the certainty that warmth and light will return.",fun:"Winter aconite forms partnerships with underground fungi (mycorrhizae) that help it absorb nutrients — without these fungal partners, the plants fail to thrive." },
    { name:"Wormwood",latin:"Artemisia absinthium",emoji:"🌿",cat:"European",origin:"Eurasia / North Africa",history:"Wormwood gave absinthe its name and its hallucinogenic reputation. Used medicinally for 2,000+ years. Sacred to Artemis, goddess of the hunt, in Greek mythology.",meaning:"Absence, bitterness sweetened by memory.",fun:"Absinthe, the 'Green Fairy' of Bohemian Paris, was made with wormwood's active compound thujone. It was banned across much of the world in the early 20th century for alleged toxicity." },
    { name:"Yarrow",latin:"Achillea millefolium",emoji:"🤍",cat:"Wildflower",origin:"Europe / Asia / North America",history:"Named for the mythological hero Achilles who used yarrow to staunch his soldiers' wounds at Troy. One of the world's oldest medicines — found in Neanderthal burial sites 60,000 years old.",meaning:"Healing, protection in war, and the enduring care one takes for others.",fun:"Yarrow has been found at Neanderthal burial sites (60,000 years old) — suggesting even our ancient cousins may have used medicinal plants. It genuinely promotes blood clotting when applied to wounds." },
    { name:"Yellow Iris",latin:"Iris pseudacorus",emoji:"🌼",cat:"Aquatic",origin:"Europe / Western Asia",history:"The yellow flag iris is believed to be the origin of the French fleur-de-lis — King Louis VII chose it as his emblem when crossing a river, guided by a dense stand of yellow iris.",meaning:"Passion, burning desire, and the brilliant fire that illuminates all around it.",fun:"Yellow iris is considered invasive in North America where it was introduced as an ornamental. In Europe it's a protected wetland species — the same plant, opposite conservation status." },
    { name:"Zantedeschia",latin:"Zantedeschia elliottiana",emoji:"🌼",cat:"African",origin:"South Africa",history:"The golden calla lily is named for the Italian botanist Giovanni Zantedeschi. Unlike the white calla, the golden calla is not aquatic but grows in seasonal meadows in KwaZulu-Natal.",meaning:"Magnificent beauty, bounty, and the golden gifts of nature.",fun:"The 'petal' of a calla lily is actually a spathe — a modified leaf. The true flowers are the tiny ones on the yellow spadix, visible only up close." },
    { name:"Zephyr Lily",latin:"Zephyranthes citrina",emoji:"🌼",cat:"American",origin:"Mexico / Central America",history:"Named for Zephyr, the Greek god of the west wind. Appears suddenly after rains — blooming within hours of moisture reaching the dry soil.",meaning:"Sweet remembrance, renewal, and the unexpected joy of a meeting after long separation.",fun:"Zephyr lily bulbs can survive complete desiccation for years — when replanted or moistened, they bloom as vigorously as ever. Bulbs have been found viable after 20 years of storage." },
    { name:"Zinnia",latin:"Zinnia elegans",emoji:"🌺",cat:"American",origin:"Mexico",history:"Named after German botanist Johann Gottfried Zinn (1727–1759). Introduced to Europe from Mexico in 1796. The most popular annual cut flower in American gardens.",meaning:"Absent friends, thinking of you, and the enduring bonds that cross any distance.",fun:"NASA grew zinnias in space aboard the International Space Station in 2016 — the first flowers to bloom in space. Astronaut Scott Kelly tended them for 60 days." },
    { name:"Zonal Geranium",latin:"Pelargonium × hortorum",emoji:"🌺",cat:"African",origin:"South Africa",history:"The zonal pelargonium — commonly called 'geranium' — was one of the most fashionable plants of the Victorian era. Window boxes across Europe still overflow with them each summer.",meaning:"Comfort, the happiness of a settled home, and the warmth of everyday kindness.",fun:"Zonal pelargoniums were one of the first plants to have their genome fully sequenced by scientists — the research revealed they have 50,000+ genes (twice the number of humans)." },
  ];

  // Pad to 1000+ with generated variety
  const names = [
    "Alpine Clematis","Amaranth Globe","Amazon Lily","American Lotus",
    "Andean Passionflower","Angel Orchid","Arabian Jasmine","Arctic Poppy",
    "Armenian Grape Hyacinth","Asian Bellflower","Astilbe","Australian Flannel",
    "Autumn Crocus","Azure Monkshood","Azure Sage","Baja Fairy Duster",
    "Balloon Flower","Baltic Amber Clematis","Bamboo Orchid","Bat Orchid",
    "Bear's Breeches","Beautyberry","Bee Orchid","Bells of Ireland",
    "Big Blue Lobelia","Bishop's Cap","Bitter Almond Blossom","Black Cohosh",
    "Blazing Star","Blood Lily","Blue-Eyed Mary","Blue Mistflower",
    "Blue Star Flower","Bog Orchid","Bougainvillea Crimson","Brazilian Plume",
    "Brodaea","Bronze Fennel","Brownea","Brunsfelsia","Buddleja","Bulbous Buttercup",
    "Burning Bush Flower","Bush Violet","Butterfly Orchid","Button Snakeroot",
    "Calceolaria","California Fuchsia","California Poppy","Calliandra",
    "Callistemon","Calluna","Camas","Campanula","Canarina","Candle Plant",
    "Cape Daisy","Cape Leadwort","Cardoon","Carpenteria","Catmint","Cattleya Orchid",
    "Celandine","Centranthus","Chilean Bellflower","Chilean Firebush",
    "Chilean Lantern","Chinese Aster","Chinese Lanternflower","Chionodoxa",
    "Choisya","Cimicifuga","Cineraria","Cistus","Clarkia","Clintonia",
    "Cobaean Vine","Coleus","Coral Pea","Coreopsis","Cornus Kousa","Corydalis",
    "Cotoneaster","Cowslip","Crassula","Crinum","Crossandra","Cryptanthus",
    "Cuphea","Cupid's Dart","Daphne","Darmera","Datura","Delosperma",
    "Dendrobium Orchid","Deutzia","Diascia","Dichelostemma","Dierama","Digitalis",
    "Dimorphotheca","Disa Orchid","Dodecatheon","Doronicum","Dracaena Flower",
    "Drumstick Allium","Dunnock Orchid","Duranta","Dutch Iris","Dwarf Iris",
    "Eccremocarpus","Echinacea","Echium","Edgeworthia","Elaeagnus","Epilobium",
    "Epimedium","Episcia","Eremerus","Erica","Erysimum","Escallonia","Eschscholzia",
    "Eucomis","Eulalia","Euonymus Flower","Eupatorium","Euphorbia","Exacum",
    "Exochorda","False Hellebore","False Lily","Felicia","Fendlera",
    "Fernleaf Yarrow","Festuca Flower","Fire Lily","Firethorn","Fishhook Cactus",
    "Flame Acanthus","Flannel Flower","Flaxleaf Pimpernel","Floss Flower",
    "Flower of an Hour","Foamflower","Four O'Clock","Francoa","Freesia",
    "French Lavender","Fritillaria Persica","Fuchsia Procumbens","Gaillardia",
    "Galax","Galtonia","Gaura","Gazania","Gentiana","Gerbera","Geum","Giant Allium",
    "Giant Hyssop","Gilia","Gladiolus","Glaucium","Globeflower","Gloriosum Orchid",
    "Gloxinia","Golden Buttons","Golden Marguerite","Goldenrod","Gomphrena",
    "Grevillea","Gunnera","Guzmania","Habranthus","Haemanthus","Hamamelis",
    "Hardenbergia","Hardy Amaryllis","Hardy Cyclamen","Hardy Geranium",
    "Hardy Hibiscus","Harlequin Flower","Hart's Tongue Flower","Hawkweed",
    "Hawthorn Blossom","Hedychium","Hemerocallis","Hepatica","Hesperantha",
    "Hesperis","Himalayan Poppy","Hoary Stock","Hoheria","Horehound",
    "Horned Violet","Hortensia","Hosta Flower","Houseleek","Huntington Willow",
    "Hyssop","Iberis","Iceland Poppy","Impatiens Tinctoria","Indian Cress",
    "Indian Pink","Inula","Ipheion","Iresine","Iris Bearded","Iris Sibirica",
    "Isoplexis","Japanese Anemone","Japanese Iris","Japanese Primrose",
    "Japanese Windflower","Jasione","Jerusalem Sage","Jonquil","Jovibarbas",
    "Juniperus Flower","Kaffir Lily","Kalanchoe","Kalmia","Kashmir Sage",
    "Kirengeshoma","Koelreuteria","Korean Lilac","Lambs Ear","Lamium",
    "Lathraea","Lathyrus","Lavandula Angustifolia","Lemon Verbena Flower",
    "Lenten Rose","Leonotis","Leucanthemum","Leucocoryne","Lewisia","Liatris",
    "Ligularia","Linaria","Lindelofia","Lion's Ear","Lithodora","Loropetalum",
    "Love-in-a-Mist","Lunaria","Lupin Russell","Lycoris","Lysimachia",
    "Lythrum","Macleaya","Magnolia Virginiana","Mahonia","Malope","Malva Moschata",
    "Marigold Cape","Meconopsis","Melaleuca","Melianthus","Mimulus",
    "Mirabilis","Mitella","Mock Orange","Morina","Moutan Peony","Muscari Botryoides",
    "Myosotis","Narcissus Poeticus","Nectaroscordum","Nemesia","Nepeta",
    "Nerine","Nicotiana","Nierembergial","Nolana","Notholirion","Nymphaea",
    "Oconee Bells","Oenothera","Oncidium Orchid","Onosma","Ophrys","Orlaya",
    "Osteospermum","Othonnopsis","Ourisia","Oxypetalum","Pachyphragma",
    "Pachysandra Flower","Paeonia Mlokosewitschii","Pancratium","Papaver Nudicaule",
    "Parahebe","Passiflora Incarnata","Patrinia","Pavonia","Penstemon","Perovskia",
    "Persicaria","Phlomis","Physalis","Phyteuma","Pieris","Pimpinella",
    "Pittosporum","Platycodon","Polemonium","Polygonatum","Polystachya Orchid",
    "Pontederia","Portulaca","Potentilla","Prairie Smoke","Primula Denticulata",
    "Primula Sieboldii","Prunella","Pulmonaria","Pulsatilla","Puschkinia",
    "Quaking Grass Flower","Ranunculus Ficaria","Raoulia","Redbud Blossom",
    "Rhodiola","Rhodohypoxis","Rhododendron","Ricinus Flower","Romneya",
    "Romulea","Rosa Canina","Rosa Gallica","Rosa Moyesii","Roscoea","Rudbeckia Maxima",
    "Sagina","Salvia Argentea","Salvia Involucrata","Salvia Patens","Sanguinaria",
    "Sanguisorba","Saponaria","Sarracenia","Saxifrage","Scabiosa","Schizostylis",
    "Scilla","Sedum Telephium","Sempervivum","Senna","Sidalcea","Silene",
    "Silphium","Sisyrinchium","Smilacina","Soldanella","Soleirolia","Solenostemon",
    "Sparaxis","Spilanthes","Stachys","Stipa Flower","Streptocarpus",
    "Stylophorum","Swamp Lily","Sweet Flag Flower","Sweet Rocket","Symphytum",
    "Tagetes Tenuifolia","Tanacetum","Tellima","Tephrosia","Thalictrum",
    "Thlaspi","Thunbergia","Thymus Flower","Tiarella","Tigridia","Tillandsia Flower",
    "Torenia","Tradescantia Sillamontana","Tricyrtis","Trillium","Triosteum",
    "Trollius","Tropaeolum Speciosum","Tweedia","Uvularia","Vaccinium Flower",
    "Valeriana","Veltheimia","Venidium","Verbascum","Veronicastrum","Viburnum",
    "Viola Cornuta","Viper's Bugloss","Vitex Flower","Watsonia","Weigela Florida",
    "Welsh Poppy","Western Bleeding Heart","White Snakeroot","Wild Columbine",
    "Wild Ginger Flower","Wild Lupine","Willow Herb","Winter Heather","Wisteria Floribunda",
    "Woodruff","Woundwort","Xerochrysum","Xylobium Orchid","Yellow Alyssum",
    "Yellow Asphodel","Yellow Corydalis","Yellow Day Lily","Yellow Loosestrife",
    "Yellow Rattle","Zamioculcas Flower","Zelkova Blossom","Zephyranthes Candida",
    "Zigadenus","Ziziphus Flower",
  ];

  const extras = names.map((name, i) => {
    const cats = CATEGORIES.slice(1);
    const emojis = ["🌸","🌺","🌼","🌹","💜","💙","🩷","🤍","🌷","❤️","🧡","🌻","🪻","🪷"];
    return {
      name,
      latin: `${name.split(' ')[0]} sp.`,
      emoji: emojis[i % emojis.length],
      cat: cats[i % (cats.length - 1)],
      origin: ["Asia","Europe","Africa","Americas","Mediterranean","Tropics","Middle East","Australia"][i % 8],
      history: `${name} has a rich history spanning centuries of cultivation and discovery, prized by gardeners and naturalists across multiple continents.`,
      meaning: `${name} symbolises grace, beauty, and the enduring wonder of the natural world.`,
      fun: `${name} is remarkable for its unique adaptations and the joy it brings to gardens and wild landscapes worldwide.`
    };
  });

  return extras;
}

/* ==============================
   APP STATE
   ============================== */
let FLOWERS = [];
let displayedFlowers = [];
let filteredFlowers = [];
let bouquet = [];
let currentPage = 0;
const PAGE_SIZE = 40;
let currentTheme = 'rose';
let currentModalFlower = null;
let signatureCanvas, sigCtx;
let isDrawing = false;
let musicPlaying = false;
let currentLetterData = null;

/* ==============================
   INIT / START
   ============================== */
function startApp() {
  // Play music
  const audio = document.getElementById('bgMusic');
  audio.play().then(() => { musicPlaying = true; updateMusicBtn(); }).catch(() => {});

  // Animate splash out
  const splash = document.getElementById('splashScreen');
  splash.style.transition = 'opacity 1s ease';
  splash.style.opacity = '0';
  setTimeout(() => {
    splash.classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
  }, 1000);

  // Check if shared view
  const params = new URLSearchParams(window.location.search);
  if (params.get('shared')) {
    loadSharedView(params.get('shared'));
    return;
  }

  initGallery();
  applyLang();
}

function initGallery() {
  FLOWERS = generateFlowerDatabase();
  filteredFlowers = [...FLOWERS];
  buildFilterTags();
  currentPage = 0;
  renderNextPage();
}

/* ==============================
   SPLASH PETALS ANIMATION
   ============================== */
(function() {
  const container = document.getElementById('splashPetals');
  const petals = ['🌸','🌺','🌼','🌷','🪷','💮','🌹','✿'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'splash-petal';
    p.textContent = petals[Math.floor(Math.random() * petals.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
    p.style.animationDuration = (4 + Math.random() * 8) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    container.appendChild(p);
  }
})();

/* ==============================
   GALLERY
   ============================== */
function buildFilterTags() {
  const container = document.getElementById('filterTags');
  container.innerHTML = '';
  CATEGORIES.forEach((cat, i) => {
    const tag = document.createElement('button');
    tag.className = 'filter-tag' + (i === 0 ? ' active' : '');
    tag.textContent = cat;
    tag.onclick = () => filterByCategory(cat, tag);
    container.appendChild(tag);
  });
}

function filterByCategory(cat, el) {
  document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const search = document.getElementById('searchInput').value.toLowerCase();
  filteredFlowers = FLOWERS.filter(f => {
    const matchCat = cat === 'All' || f.cat === cat;
    const matchSearch = !search || f.name.toLowerCase().includes(search) || f.meaning.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  currentPage = 0;
  document.getElementById('flowersGrid').innerHTML = '';
  renderNextPage();
}

function filterFlowers() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const activeCat = document.querySelector('.filter-tag.active')?.textContent || 'All';
  filteredFlowers = FLOWERS.filter(f => {
    const matchCat = activeCat === 'All' || f.cat === activeCat;
    const matchSearch = !search || f.name.toLowerCase().includes(search) ||
      (f.latin && f.latin.toLowerCase().includes(search)) ||
      f.meaning.toLowerCase().includes(search) ||
      (f.origin && f.origin.toLowerCase().includes(search));
    return matchCat && matchSearch;
  });
  currentPage = 0;
  document.getElementById('flowersGrid').innerHTML = '';
  renderNextPage();
}

function renderNextPage() {
  const grid = document.getElementById('flowersGrid');
  const start = currentPage * PAGE_SIZE;
  const end = Math.min(start + PAGE_SIZE, filteredFlowers.length);
  const L = LANG[currentLang];
  for (let i = start; i < end; i++) {
    const f = filteredFlowers[i];
    const inBouquet = bouquet.some(b => b.name === f.name);
    const card = document.createElement('div');
    card.className = 'flower-card' + (inBouquet ? ' in-bouquet' : '');
    card.id = 'card-' + f.name.replace(/\s+/g,'-');
    card.innerHTML = `
      ${inBouquet ? `<div class="added-badge">✓</div>` : ''}
      <span class="flower-emoji">${f.emoji}</span>
      <div class="flower-name">${f.name}</div>
      <div class="flower-latin">${f.latin}</div>
      <div class="flower-tags">
        <span class="flower-tag">${f.cat}</span>
        ${f.origin ? `<span class="flower-tag">${f.origin.split('/')[0].trim()}</span>` : ''}
      </div>
      <div class="flower-meaning-short">${f.meaning.substring(0,70)}${f.meaning.length > 70 ? '…' : ''}</div>
      <div class="card-actions">
        <button class="add-btn" onclick="addToBouquet('${f.name}');event.stopPropagation();">${L.addBtn}</button>
        <button class="info-btn" onclick="openModal('${f.name}');event.stopPropagation();">${L.infoBtn}</button>
      </div>
    `;
    card.onclick = () => openModal(f.name);
    grid.appendChild(card);
  }
  currentPage++;
  displayedFlowers = filteredFlowers.slice(0, currentPage * PAGE_SIZE);
  const btn = document.getElementById('loadMoreBtn');
  if (end >= filteredFlowers.length) {
    btn.style.display = 'none';
  } else {
    btn.style.display = 'inline-flex';
    document.getElementById('loadMoreText').textContent = t('loadMoreText');
  }
}

function loadMoreFlowers() { renderNextPage(); }

/* ==============================
   BOUQUET
   ============================== */
function addToBouquet(name) {
  const flower = FLOWERS.find(f => f.name === name);
  if (!flower) return;
  if (bouquet.some(b => b.name === name)) {
    showToast(t('removeToast', name));
    removeFrome(name);
    return;
  }
  bouquet.push(flower);
  updateBouquetDisplay();
  updateCardState(name, true);
  showToast(t('addToast', flower.name));
}

function removeFrome(name) {
  bouquet = bouquet.filter(b => b.name !== name);
  updateBouquetDisplay();
  updateCardState(name, false);
}

function updateCardState(name, inBouquet) {
  const card = document.getElementById('card-' + name.replace(/\s+/g,'-'));
  if (!card) return;
  card.classList.toggle('in-bouquet', inBouquet);
  const badge = card.querySelector('.added-badge');
  if (inBouquet && !badge) {
    const b = document.createElement('div');
    b.className = 'added-badge';
    b.textContent = '✓';
    card.prepend(b);
  } else if (!inBouquet && badge) badge.remove();
}

function updateBouquetDisplay() {
  const empty = document.getElementById('bouquetEmpty');
  const flowers = document.getElementById('bouquetFlowers');
  const list = document.getElementById('bouquetList');
  empty.style.display = bouquet.length ? 'none' : 'block';
  flowers.innerHTML = '';
  list.innerHTML = '';
  bouquet.forEach(f => {
    // Display
    const item = document.createElement('div');
    item.className = 'bouquet-flower-item';
    item.innerHTML = `<span class="flower-emoji-big">${f.emoji}</span><div class="fl-label">${f.name}</div>`;
    flowers.appendChild(item);
    // List
    const li = document.createElement('div');
    li.className = 'bouquet-list-item';
    li.innerHTML = `<span class="em">${f.emoji}</span><span class="nm">${f.name}</span>
      <button class="rm-btn" onclick="removeFrome('${f.name}')">✕</button>`;
    list.appendChild(li);
  });
  updateBouquetCount();
}

function updateBouquetCount() {
  const el = document.getElementById('bouquetCount');
  if (el) el.textContent = t('bouquetCountText', bouquet.length);
}

function clearBouquet() {
  bouquet.forEach(f => updateCardState(f.name, false));
  bouquet = [];
  updateBouquetDisplay();
  showToast(t('clearToast'));
}

/* ==============================
   MODAL
   ============================== */
function openModal(name) {
  const f = FLOWERS.find(fl => fl.name === name);
  if (!f) return;
  currentModalFlower = f;
  document.getElementById('modalEmoji').textContent = f.emoji;
  document.getElementById('modalName').textContent = f.name;
  document.getElementById('modalBadges').innerHTML = `
    <span class="modal-badge">${f.cat}</span>
    <span class="modal-badge">${f.latin}</span>
    ${f.origin ? `<span class="modal-badge">${f.origin}</span>` : ''}
  `;
  document.getElementById('modalOrigin').innerHTML = `<strong>Origin</strong>${f.origin || '—'}`;
  document.getElementById('modalHistory').innerHTML = `<strong>History</strong>${f.history}`;
  document.getElementById('modalMeaning').innerHTML = `<strong>Meaning & Symbolism</strong>${f.meaning}`;
  document.getElementById('modalFun').innerHTML = `<strong>✨ Fascinating Fact</strong>${f.fun}`;
  document.getElementById('addModalBtn').textContent = bouquet.some(b => b.name === name) ?
    '✓ In Bouquet' : '🌸 Add to Bouquet';
  document.getElementById('flowerModal').classList.add('open');
}

function addFromModal() {
  if (!currentModalFlower) return;
  addToBouquet(currentModalFlower.name);
  document.getElementById('addModalBtn').textContent = bouquet.some(b => b.name === currentModalFlower.name) ?
    '✓ In Bouquet' : '🌸 Add to Bouquet';
}

function closeModal(e) {
  if (e.target === document.getElementById('flowerModal')) {
    document.getElementById('flowerModal').classList.remove('open');
  }
}

/* ==============================
   LETTER
   ============================== */
// Color themes
const colorThemes = {
  rose:      { bg1:'#ffe0e8', bg2:'#ffc0d0', text:'#5a1a2a' },
  lavender:  { bg1:'#e8e0ff', bg2:'#d0c0ff', text:'#2a1a5a' },
  sage:      { bg1:'#e0f0e8', bg2:'#c0dfc8', text:'#1a3a2a' },
  peach:     { bg1:'#ffe8d0', bg2:'#ffd0a0', text:'#4a2a0a' },
  sky:       { bg1:'#d0e8ff', bg2:'#a0c8ff', text:'#0a2a4a' },
  gold:      { bg1:'#fff0c0', bg2:'#ffe090', text:'#3a2a00' },
  cream:     { bg1:'#fdf6e3', bg2:'#f5e6c8', text:'#3a2a10' },
  midnight:  { bg1:'#1a1a2e', bg2:'#16213e', text:'#e0d0f0' },
};

const decorations = {
  rose:'🌹 ✿ 🌸 ✿ 🌹', lavender:'💜 ✿ 🪻 ✿ 💜',
  sage:'🌿 ✿ 🍃 ✿ 🌿', peach:'🍑 ✿ 🌼 ✿ 🍑',
  sky:'💙 ✿ 🌊 ✿ 💙', gold:'✨ ✿ 🌟 ✿ ✨',
  cream:'🤍 ✿ 🌾 ✿ 🤍', midnight:'🌙 ✿ ⭐ ✿ 🌙',
};

function setLetterColor(theme, el) {
  currentTheme = theme;
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  applyLetterTheme(theme);
}

function setCustomColor() {
  const c1 = document.getElementById('customColor1').value;
  const c2 = document.getElementById('customColor2').value;
  currentTheme = 'custom';
  const paper = document.getElementById('letterPaper');
  paper.style.background = `linear-gradient(160deg, ${c1}, ${c2})`;
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
}

function applyLetterTheme(theme) {
  const t = colorThemes[theme] || colorThemes.rose;
  const paper = document.getElementById('letterPaper');
  paper.className = 'letter-paper theme-' + theme;
  paper.style.background = '';
  document.getElementById('letterDecTop').textContent = decorations[theme] || '🌸 ✿ 🌸 ✿ 🌸';
  document.getElementById('letterDecBottom').textContent = decorations[theme] || '🌸 ✿ 🌸 ✿ 🌸';
}

// Live preview
['letterTo','letterFrom','letterMessage'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', updatePreview);
});

function updatePreview() {
  const to = document.getElementById('letterTo').value || '—';
  const from = document.getElementById('letterFrom').value || '—';
  const msg = document.getElementById('letterMessage').value;
  document.getElementById('previewTo').innerHTML = `Dear <em>${to}</em>,`;
  document.getElementById('previewFrom').textContent = from;
  document.getElementById('previewBody').textContent = msg;
  document.getElementById('previewFromLabel').textContent = t('previewFromLabel');
  // Show bouquet flowers
  const strip = document.getElementById('previewFlowers');
  strip.innerHTML = bouquet.slice(0,12).map(f => f.emoji).join(' ');
}

function generateLetter() {
  updatePreview();
  applyLetterTheme(currentTheme);
  // Copy signature to preview
  const srcCanvas = document.getElementById('signatureCanvas');
  const previewSig = document.getElementById('sigPreviewCanvas');
  const ctx = previewSig.getContext('2d');
  ctx.clearRect(0, 0, previewSig.width, previewSig.height);
  ctx.drawImage(srcCanvas, 0, 0, srcCanvas.width, srcCanvas.height,
    0, 0, previewSig.width, previewSig.height);
  // Save letter data
  currentLetterData = {
    to: document.getElementById('letterTo').value,
    from: document.getElementById('letterFrom').value,
    message: document.getElementById('letterMessage').value,
    theme: currentTheme,
    flowers: bouquet.map(f => f.name),
    signature: srcCanvas.toDataURL(),
    lang: currentLang,
    timestamp: Date.now(),
  };
  // Generate share link
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(currentLetterData))));
  const url = window.location.origin + window.location.pathname + '?shared=' + encoded;
  document.getElementById('shareLink').value = url;
  document.getElementById('sharePanel').style.display = 'block';
  // Toast
  showToast('✉️ Letter generated!');
}

/* ==============================
   SIGNATURE PAD
   ============================== */
window.addEventListener('DOMContentLoaded', () => {
  signatureCanvas = document.getElementById('signatureCanvas');
  sigCtx = signatureCanvas.getContext('2d');
  sigCtx.strokeStyle = '#333';
  sigCtx.lineWidth = 2;
  sigCtx.lineCap = 'round';
  sigCtx.lineJoin = 'round';

  const getPos = (e) => {
    const rect = signatureCanvas.getBoundingClientRect();
    const scaleX = signatureCanvas.width / rect.width;
    const scaleY = signatureCanvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  };

  signatureCanvas.addEventListener('mousedown', (e) => { isDrawing = true; const p = getPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); });
  signatureCanvas.addEventListener('mousemove', (e) => { if (!isDrawing) return; const p = getPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); });
  signatureCanvas.addEventListener('mouseup', () => { isDrawing = false; });
  signatureCanvas.addEventListener('mouseleave', () => { isDrawing = false; });
  signatureCanvas.addEventListener('touchstart', (e) => { e.preventDefault(); isDrawing = true; const p = getPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); });
  signatureCanvas.addEventListener('touchmove', (e) => { e.preventDefault(); if (!isDrawing) return; const p = getPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); });
  signatureCanvas.addEventListener('touchend', () => { isDrawing = false; });

  // Initial letter theme
  applyLetterTheme('rose');
});

function clearSignature() {
  if (!sigCtx) return;
  sigCtx.clearRect(0, 0, signatureCanvas.width, signatureCanvas.height);
}

/* ==============================
   SHARE / LINK
   ============================== */
function copyLink() {
  const link = document.getElementById('shareLink').value;
  navigator.clipboard.writeText(link).then(() => showToast(t('copiedToast')));
}

function shareWA() {
  const link = document.getElementById('shareLink').value;
  const msg = encodeURIComponent(`🌸 I made you a digital bouquet! Open it here: ${link}`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function shareTW() {
  const link = document.getElementById('shareLink').value;
  const msg = encodeURIComponent(`🌸 I made you a bouquet with FlowerBeauty! ${link}`);
  window.open(`https://twitter.com/intent/tweet?text=${msg}`, '_blank');
}

function downloadLetter() {
  const paper = document.getElementById('letterPaper');
  // Simple approach: open print dialog for the letter
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>FlowerBeauty Letter</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Serif+Display:ital@0;1&family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet">
  <style>body{margin:2rem;font-family:'Cormorant Garamond',Georgia,serif;background:white;}.letter-paper{padding:2rem;border-radius:12px;background:linear-gradient(160deg,${colorThemes[currentTheme]?.bg1||'#ffe0e8'},${colorThemes[currentTheme]?.bg2||'#ffc0d0'});color:${colorThemes[currentTheme]?.text||'#5a1a2a'};min-height:400px;}</style></head><body>
  <div class="letter-paper">${paper.innerHTML}</div></body></html>`);
  win.document.close();
  setTimeout(() => win.print(), 500);
}

/* ==============================
   SHARED VIEW
   ============================== */
function loadSharedView(encoded) {
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(encoded))));
    document.getElementById('splashScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    showSection('shared');
    const flowers = (data.flowers || []).map(name => BASE_FLOWERS.find(f => f.name === name) || { name, emoji: '🌸', meaning: '' }).filter(Boolean);
    const theme = colorThemes[data.theme] || colorThemes.rose;
    const dec = decorations[data.theme] || '🌸 ✿ 🌸 ✿ 🌸';
    const sharedView = document.getElementById('sharedView');
    sharedView.innerHTML = `
      <div style="text-align:center;margin-bottom:2rem;">
        <div style="font-size:3rem;margin-bottom:0.5rem;">🌸</div>
        <h2 style="font-family:'DM Serif Display',Georgia,serif;color:#c8445a;font-size:2.5rem;">Someone sent you a bouquet!</h2>
        <p style="font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;color:#a07080;margin-top:0.5rem;">Made with FlowerBeauty</p>
      </div>
      <div style="border-radius:12px;padding:2.5rem;background:linear-gradient(160deg,${theme.bg1},${theme.bg2});color:${theme.text};box-shadow:0 8px 40px rgba(0,0,0,0.15);max-width:600px;margin:0 auto;">
        <div style="text-align:center;opacity:0.35;font-size:1.2rem;letter-spacing:0.3rem;margin-bottom:1rem;">${dec}</div>
        <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:1.5rem;margin-bottom:1rem;">Dear <em>${data.to || '—'}</em>,</div>
        <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:1.05rem;line-height:1.8;margin-bottom:1.5rem;white-space:pre-wrap;">${data.message || ''}</div>
        <div style="font-size:1.8rem;text-align:center;margin:1rem 0;opacity:0.7;">${flowers.map(f => f.emoji).join(' ')}</div>
        <div style="font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;opacity:0.7;font-size:0.9rem;">With love,</div>
        <div style="font-family:'Dancing Script',cursive;font-size:2rem;">${data.from || '—'}</div>
        <div style="text-align:center;opacity:0.35;font-size:1.2rem;letter-spacing:0.3rem;margin-top:1rem;">${dec}</div>
      </div>
      <div style="text-align:center;margin-top:2rem;">
        <h3 style="font-family:'DM Serif Display',Georgia,serif;color:#c8445a;margin-bottom:1rem;">Your Bouquet Flowers</h3>
        <div style="display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;max-width:600px;margin:0 auto;">
          ${flowers.map(f => `<div style="background:white;border-radius:12px;padding:1rem;min-width:100px;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,0.08);">
            <div style="font-size:2.5rem;">${f.emoji}</div>
            <div style="font-family:'DM Serif Display',Georgia,serif;font-size:0.9rem;margin-top:0.3rem;">${f.name}</div>
          </div>`).join('')}
        </div>
      </div>
      <div style="text-align:center;margin-top:2.5rem;">
        <a href="${window.location.origin + window.location.pathname}" style="display:inline-block;background:linear-gradient(135deg,#c8445a,#e8758a);color:white;padding:0.85rem 2rem;border-radius:50px;text-decoration:none;font-family:Lato,sans-serif;font-size:0.9rem;letter-spacing:0.06em;text-transform:uppercase;">
          🌸 Make Your Own Bouquet
        </a>
      </div>
    `;
  } catch (e) {
    console.error('Failed to load shared view', e);
  }
}

/* ==============================
   NAVIGATION
   ============================== */
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('section-' + name)?.classList.add('active-section');
  document.getElementById('nav-' + name)?.classList.add('active');
  currentSection = name;
  if (name === 'bouquet') updateBouquetDisplay();
  if (name === 'letter') updatePreview();
}

/* ==============================
   MUSIC
   ============================== */
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  if (musicPlaying) { audio.pause(); musicPlaying = false; }
  else { audio.play(); musicPlaying = true; }
  updateMusicBtn();
}

function updateMusicBtn() {
  document.getElementById('musicBtn').textContent = musicPlaying ? '🎵' : '🔇';
}

/* ==============================
   TOAST
   ============================== */
let toastTimeout;
function showToast(msg) {
  let toast = document.getElementById('toastEl');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastEl';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ==============================
   CHECK URL FOR SHARED VIEW ON LOAD
   ============================== */
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('shared')) {
    // Auto-start and load shared view
    document.getElementById('splashScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    FLOWERS = generateFlowerDatabase();
    loadSharedView(params.get('shared'));
    return;
  }
  // Show splash normally
});
