{
'use strict';

/* ================= Configuração ================= */
const UA = 'OasisLeads/1.0 (+https://oasiscompany.ia.br)';
/* Servidores gratuitos do mapa (Overpass). Se um falhar ou demorar, o app tenta o próximo sozinho. */
const OVERPASS = [
  'https://overpass.openstreetmap.fr/api/interpreter',
  'https://maps.vk.com/osm/tools/overpass/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass-api.de/api/interpreter'
];
const RADII = [{ m: 500, t: '500 m' }, { m: 1000, t: '1 km' }, { m: 2000, t: '2 km' }, { m: 5000, t: '5 km' }];
const GROUPS = ['Todos', 'Comida', 'Beleza', 'Saúde', 'Pets', 'Automotivo', 'Lojas', 'Serviços', 'Hospedagem', 'Educação', 'Academias'];
const HOT_GROUPS = new Set(['Comida', 'Beleza', 'Saúde', 'Hospedagem', 'Pets', 'Academias', 'Educação']);
const START = { lat: -23.5890, lon: -46.6345, label: 'Vila Mariana, São Paulo' };
const DATA_DIR = '~/Documents/Leads';
const SAVED_FILE = DATA_DIR + '/leads-salvos.json';
const LIMIT = 1500;
const OFM_STYLE = 'https://tiles.openfreemap.org/styles/liberty';
const PAGE = 150;

const AMENITIES = 'restaurant|cafe|fast_food|bar|pub|ice_cream|food_court|biergarten|nightclub|pharmacy|dentist|doctors|clinic|veterinary|car_repair|car_wash|vehicle_inspection|beauty|hairdresser|bakery|childcare|kindergarten|language_school|driving_school|music_school|dance_school|gym|events_venue';
const OFFICES = 'lawyer|accountant|estate_agent|insurance|architect|travel_agent|consulting|it|marketing|advertising_agency|notary|tax_advisor|coworking|graphic_design|photographer|financial|surveyor|engineer';

const LABELS = {
  'amenity=restaurant': 'Restaurante', 'amenity=cafe': 'Café', 'amenity=fast_food': 'Lanchonete', 'amenity=bar': 'Bar', 'amenity=pub': 'Bar',
  'amenity=ice_cream': 'Sorveteria', 'amenity=food_court': 'Praça de alimentação', 'amenity=biergarten': 'Cervejaria', 'amenity=nightclub': 'Casa noturna',
  'amenity=pharmacy': 'Farmácia', 'amenity=dentist': 'Dentista', 'amenity=doctors': 'Consultório médico', 'amenity=clinic': 'Clínica',
  'amenity=veterinary': 'Veterinário', 'amenity=car_repair': 'Oficina mecânica', 'amenity=car_wash': 'Lava-rápido', 'amenity=vehicle_inspection': 'Vistoria de veículos',
  'amenity=beauty': 'Salão de beleza', 'amenity=hairdresser': 'Cabeleireiro', 'amenity=bakery': 'Padaria', 'amenity=childcare': 'Creche',
  'amenity=kindergarten': 'Escola infantil', 'amenity=language_school': 'Escola de idiomas', 'amenity=driving_school': 'Autoescola',
  'amenity=music_school': 'Escola de música', 'amenity=dance_school': 'Escola de dança', 'amenity=gym': 'Academia', 'amenity=events_venue': 'Espaço de eventos',
  'shop=bakery': 'Padaria', 'shop=butcher': 'Açougue', 'shop=confectionery': 'Doceria', 'shop=pastry': 'Confeitaria', 'shop=chocolate': 'Chocolateria',
  'shop=deli': 'Empório', 'shop=greengrocer': 'Hortifrúti', 'shop=beverages': 'Bebidas', 'shop=alcohol': 'Adega', 'shop=wine': 'Loja de vinhos',
  'shop=coffee': 'Loja de café', 'shop=supermarket': 'Supermercado', 'shop=convenience': 'Mercadinho', 'shop=hairdresser': 'Cabeleireiro / barbearia',
  'shop=beauty': 'Salão de beleza', 'shop=cosmetics': 'Cosméticos', 'shop=perfumery': 'Perfumaria', 'shop=tattoo': 'Estúdio de tatuagem',
  'shop=massage': 'Massagem', 'shop=optician': 'Ótica', 'shop=pet': 'Pet shop', 'shop=pet_grooming': 'Banho e tosa', 'shop=car_repair': 'Oficina mecânica',
  'shop=car_parts': 'Autopeças', 'shop=tyres': 'Pneus', 'shop=car': 'Loja de carros', 'shop=motorcycle': 'Loja de motos', 'shop=bicycle': 'Bicicletaria',
  'shop=clothes': 'Loja de roupas', 'shop=shoes': 'Loja de calçados', 'shop=boutique': 'Boutique', 'shop=jewelry': 'Joalheria', 'shop=furniture': 'Loja de móveis',
  'shop=hardware': 'Ferragens', 'shop=doityourself': 'Material de construção', 'shop=electronics': 'Eletrônicos', 'shop=mobile_phone': 'Loja de celulares',
  'shop=computer': 'Informática', 'shop=books': 'Livraria', 'shop=stationery': 'Papelaria', 'shop=gift': 'Presentes', 'shop=toys': 'Brinquedos',
  'shop=florist': 'Floricultura', 'shop=garden_centre': 'Garden center', 'shop=laundry': 'Lavanderia', 'shop=dry_cleaning': 'Lavanderia', 'shop=tailor': 'Costureira',
  'shop=copyshop': 'Copiadora', 'shop=photo': 'Fotografia', 'shop=video_games': 'Games', 'shop=sports': 'Artigos esportivos', 'shop=variety_store': 'Variedades',
  'shop=department_store': 'Loja de departamentos', 'shop=kiosk': 'Banca', 'shop=storage_rental': 'Guarda-volumes', 'shop=travel_agency': 'Agência de viagens',
  'shop=funeral_directors': 'Funerária', 'shop=ice_cream': 'Sorveteria', 'shop=nutrition_supplements': 'Suplementos', 'shop=health_food': 'Produtos naturais', 'shop=herbalist': 'Produtos naturais', 'shop=fabric': 'Tecidos', 'shop=sewing': 'Aviamentos', 'shop=paint': 'Tintas', 'shop=bed': 'Colchões', 'shop=interior_decoration': 'Decoração', 'shop=houseware': 'Utilidades domésticas', 'shop=lottery': 'Lotérica', 'shop=second_hand': 'Brechó', 'shop=baby_goods': 'Artigos para bebê', 'shop=watches': 'Relojoaria', 'shop=agrarian': 'Agropecuária', 'shop=water': 'Água mineral', 'shop=gas': 'Gás', 'shop=appliance': 'Eletrodomésticos', 'shop=lighting': 'Iluminação', 'shop=electrical': 'Material elétrico', 'shop=wholesale': 'Atacado', 'shop=tobacco': 'Tabacaria', 'shop=e-cigarette': 'Tabacaria', 'shop=newsagent': 'Banca', 'shop=art': 'Arte', 'shop=craft': 'Artesanato', 'shop=party': 'Artigos de festa', 'shop=frame': 'Molduras', 'shop=locksmith': 'Chaveiro', 'shop=printing': 'Gráfica', 'shop=music': 'Loja de música', 'shop=musical_instrument': 'Instrumentos musicais', 'shop=bag': 'Bolsas',
  'craft=carpenter': 'Marcenaria', 'craft=electrician': 'Eletricista', 'craft=plumber': 'Encanador', 'craft=tailor': 'Costureira', 'craft=shoemaker': 'Sapateiro',
  'craft=photographer': 'Fotógrafo', 'craft=locksmith': 'Chaveiro', 'craft=painter': 'Pintor', 'craft=upholsterer': 'Estofaria', 'craft=glaziery': 'Vidraçaria',
  'craft=metal_construction': 'Serralheria', 'craft=hvac': 'Ar-condicionado', 'craft=caterer': 'Buffet', 'craft=confectionery': 'Doceria',
  'office=lawyer': 'Advocacia', 'office=accountant': 'Contabilidade', 'office=estate_agent': 'Imobiliária', 'office=insurance': 'Seguros',
  'office=architect': 'Arquitetura', 'office=travel_agent': 'Agência de viagens', 'office=consulting': 'Consultoria', 'office=it': 'Tecnologia',
  'office=marketing': 'Marketing', 'office=advertising_agency': 'Publicidade', 'office=notary': 'Cartório', 'office=tax_advisor': 'Assessoria fiscal',
  'office=coworking': 'Coworking', 'office=graphic_design': 'Design gráfico', 'office=photographer': 'Fotógrafo', 'office=financial': 'Serviços financeiros',
  'office=surveyor': 'Topografia', 'office=engineer': 'Engenharia',
  'healthcare=dentist': 'Dentista', 'healthcare=doctor': 'Médico', 'healthcare=clinic': 'Clínica', 'healthcare=physiotherapist': 'Fisioterapia',
  'healthcare=psychotherapist': 'Psicologia', 'healthcare=laboratory': 'Laboratório', 'healthcare=pharmacy': 'Farmácia', 'healthcare=optometrist': 'Optometria',
  'healthcare=alternative': 'Terapias', 'healthcare=speech_therapist': 'Fonoaudiologia', 'healthcare=nutrition_counselling': 'Nutrição',
  'tourism=hotel': 'Hotel', 'tourism=guest_house': 'Pousada', 'tourism=hostel': 'Hostel', 'tourism=motel': 'Motel', 'tourism=apartment': 'Aluguel de temporada',
  'tourism=chalet': 'Chalé', 'leisure=fitness_centre': 'Academia', 'leisure=sports_centre': 'Centro esportivo', 'leisure=dance': 'Escola de dança'
};
const CUISINE = {
  pizza: 'pizza', japanese: 'japonesa', sushi: 'sushi', brazilian: 'brasileira', regional: 'regional', local: 'caseira', burger: 'hambúrguer',
  barbecue: 'churrasco', steak_house: 'churrascaria', italian: 'italiana', chinese: 'chinesa', arab: 'árabe', middle_eastern: 'árabe', chicken: 'frango',
  coffee_shop: 'café', ice_cream: 'sorvete', sandwich: 'sanduíche', empanada: 'empanadas', argentinian: 'argentina', gaucho: 'gaúcha', mexican: 'mexicana',
  vegetarian: 'vegetariana', vegan: 'vegana', seafood: 'frutos do mar', fish: 'peixe', poke: 'poke', korean: 'coreana', thai: 'tailandesa',
  indian: 'indiana', french: 'francesa', portuguese: 'portuguesa', peruvian: 'peruana', bakery: 'padaria', juice: 'sucos', acai: 'açaí',
  hot_dog: 'cachorro-quente', pastel: 'pastel', snack: 'lanches', breakfast: 'café da manhã', dessert: 'sobremesas', cake: 'bolos', crepe: 'crepes'
};
const CHAIN_EXACT = new Set(['dia', 'oi', 'tim', 'vivo', 'claro', 'extra', 'shell', 'cna', 'fisk', 'wizard', 'natura', 'apple', 'samsung', 'hering', 'lupo',
  'kfc', 'bobs', 'unidas', 'movida', 'caixa', 'itau', 'bradesco', 'santander', 'correios', 'ipiranga', 'petrobras', 'centauro', 'decathlon', 'arezzo',
  'vivara', 'pandora', 'renner', 'riachuelo', 'americanas', 'magalu', 'assai', 'atacadao', 'oxxo', 'ampm', 'am pm', 'madero', 'spoleto', 'giraffas',
  'starbucks', 'habibs', 'subway', '5asec', 'smart fit', 'smartfit', 'bodytech', 'bluefit', 'selfit', 'ibis', 'mercure', 'novotel', 'nubank', 'inter']);
const CHAIN_PREFIX = ['pao de acucar', 'minuto pao de acucar', 'carrefour', 'drogasil', 'droga raia', 'drogaria sao paulo', 'pague menos', 'panvel',
  'mcdonald', 'burger king', 'casas bahia', 'magazine luiza', 'cacau show', 'o boticario', 'boticario', 'chilli beans', 'cultura inglesa',
  'banco do brasil', 'china in box', 'pizza hut', 'outback', 'coco bambu', 'ri happy', 'leroy merlin', 'tok&stok', 'tok stok', 'camicado',
  'localiza', 'kalunga', 'havaianas', 'c&a', 'smart fit', 'drogaria pacheco', 'habib', 'subway', 'starbucks', 'oxxo', 'assai', 'atacadao',
  '5asec', 'bobs', 'spoleto', 'giraffas', 'madero', 'burger king', 'dominos'];
const HOTEL_CHAINS = ['comfort', 'ibis', 'mercure', 'novotel', 'blue tree', 'intercity', 'transamerica', 'tryp', 'holiday inn', 'quality', 'sleep inn',
  'nacional inn', 'bourbon', 'radisson', 'hilton', 'marriott', 'sheraton', 'melia', 'golden tulip', 'slaviero', 'wyndham', 'best western'];
const SKIP_NAME = /^(ubs|ama|ame|caps|upa|hospital|pronto[- ]?socorro|escola estadual|escola municipal|e\.?\s?e\.?\s|emef|emei|cei |centro de aten|prefeitura|poupatempo|delegacia|igreja|par[oó]quia|cemit[eé]rio)/i;
const SKIP_AMENITY = new Set(['hospital', 'school', 'university', 'college', 'police', 'townhall', 'place_of_worship', 'courthouse', 'fire_station', 'prison']);
const SOCIAL_RE = /(instagram\.com|instagr\.am|facebook\.com|fb\.com|fb\.me|linktr\.ee|linkin\.bio|bio\.link|beacons\.ai|wa\.me|whatsapp\.com|tiktok\.com|ifood\.com\.br|goo\.gl\/maps|maps\.app\.goo\.gl|business\.site|ola\.click)/i;

const ICON = {
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  social: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  video: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 9.5v5l4-2.5z"/></svg>'
};

/* Dados de exemplo: negócios reais do OpenStreetMap perto da Vila Mariana (São Paulo), usados só na prévia */
const DEMO = { lat: -23.5890, lon: -46.6345, r: 800, label: 'Vila Mariana, São Paulo (exemplo)', elements: [
  { type: 'node', id: 1147642984, lat: -23.593099, lon: -46.637009, tags: { name: 'ampm', shop: 'convenience', brand: 'ampm', 'addr:street': 'Rua Domingos de Morais', 'addr:housenumber': '1920' } },
  { type: 'node', id: 6296903285, lat: -23.593077, lon: -46.63728, tags: { name: 'Donafi', amenity: 'cafe' } },
  { type: 'node', id: 14334224862, lat: -23.595212, lon: -46.637693, tags: { name: 'Dr. Durval Paupério Sério', amenity: 'dentist', website: 'https://durvalodontologia.com.br/', phone: '+55 11 93399-1692', 'addr:street': 'Rua Cunha', 'addr:housenumber': '111' } },
  { type: 'node', id: 14365798372, lat: -23.589993, lon: -46.641219, tags: { name: 'Tia da Pinga', amenity: 'bar', opening_hours: 'Mo-Fr 10:00-23:00; Sa 15:00-23:00', 'addr:street': 'Rua Doutor Álvaro Alvim', 'addr:housenumber': '207', 'addr:suburb': 'Vila Mariana' } },
  { type: 'node', id: 6553722651, lat: -23.588789, lon: -46.642275, tags: { name: 'Karuna', amenity: 'restaurant', cuisine: 'regional', website: 'https://www.instagram.com/karunarestaurante/', 'contact:instagram': 'https://www.instagram.com/mettakarunalanchonete/', 'contact:facebook': 'https://www.facebook.com/alimentacaocompassiva/', opening_hours: 'We-Sa 11:00-16:00', 'addr:street': 'Rua Rio Grande', 'addr:housenumber': '492', 'addr:suburb': 'Vila Mariana' } },
  { type: 'node', id: 1711714198, lat: -23.587115, lon: -46.640943, tags: { name: 'Casa Anro', amenity: 'restaurant', 'addr:street': 'Rua Humberto I', 'addr:housenumber': '824' } },
  { type: 'node', id: 1791819406, lat: -23.585716, lon: -46.636063, tags: { name: 'Comfort Nova Paulista', tourism: 'hotel', 'addr:street': 'Rua Vergueiro', 'addr:housenumber': '2740' } },
  { type: 'node', id: 2057958385, lat: -23.587656, lon: -46.640238, tags: { name: 'Ponto Pet', amenity: 'veterinary', 'contact:phone': '+55 11 5572-6284', 'contact:website': 'http://www.pontopet.com.br/', 'addr:street': 'Rua Humberto I', 'addr:housenumber': '899' } },
  { type: 'node', id: 2637711115, lat: -23.585252, lon: -46.6363, tags: { name: 'Ceará', amenity: 'bar', 'addr:street': 'Rua Vergueiro', 'addr:housenumber': '2688' } },
  { type: 'node', id: 4413230155, lat: -23.585486, lon: -46.636539, tags: { name: 'Barbearia 9 de julho', shop: 'hairdresser', phone: '+55 11 5084-2989', website: 'https://www.barbearia9.com.br/', 'addr:street': 'Rua Domingos de Morais', 'addr:housenumber': '1031' } },
  { type: 'node', id: 5326754227, lat: -23.586445, lon: -46.636551, tags: { name: 'Kalunga', shop: 'stationery', brand: 'Kalunga' } },
  { type: 'node', id: 6443914041, lat: -23.586491, lon: -46.641652, tags: { name: "Let's Beer", amenity: 'bar', website: 'https://www.letsbeer.com.br/', phone: '+55 11 97244 7132', email: 'contato@letsbeer.com.br', 'addr:street': 'Rua Joaquim Távora', 'addr:housenumber': '961' } },
  { type: 'node', id: 7179037169, lat: -23.586477, lon: -46.641057, tags: { name: 'Dela Café', amenity: 'cafe', 'addr:street': 'Rua Humberto I' } },
  { type: 'node', id: 8613265958, lat: -23.58719, lon: -46.640455, tags: { name: 'Everybike', shop: 'bicycle', phone: '+55 11 5539-0125', 'addr:street': 'Rua França Pinto', 'addr:housenumber': '421', 'addr:suburb': 'Vila Mariana' } },
  { type: 'node', id: 10689400997, lat: -23.587463, lon: -46.641156, tags: { name: 'Crismel Chocolaterie', shop: 'chocolate', website: 'https://www.crismel.com.br/', phone: '+55 11 95472 2652', 'addr:street': 'Rua França Pinto', 'addr:housenumber': '499' } },
  { type: 'node', id: 10689408788, lat: -23.587417, lon: -46.64111, tags: { name: 'Dr. Tchê La Parrilla de La Villa', amenity: 'restaurant', website: 'https://www.drtche.com.br/', 'addr:street': 'Rua França Pinto', 'addr:housenumber': '489' } },
  { type: 'node', id: 10689717839, lat: -23.58512, lon: -46.636402, tags: { name: 'Jai Club', amenity: 'nightclub', website: 'https://www.facebook.com/jaicluboficial/', 'addr:street': 'Rua Vergueiro', 'addr:housenumber': '2676' } },
  { type: 'node', id: 14266199955, lat: -23.586205, lon: -46.641009, tags: { name: 'Mana Poke', amenity: 'restaurant', brand: 'Mana Poke', cuisine: 'poke' } },
  { type: 'node', id: 1671277694, lat: -23.590321, lon: -46.630429, tags: { name: 'Drogasil', amenity: 'pharmacy', brand: 'Drogasil' } },
  { type: 'node', id: 955679991, lat: -23.588238, lon: -46.630598, tags: { name: 'econ', shop: 'supermarket' } },
  { type: 'node', id: 1597731422, lat: -23.589548, lon: -46.629629, tags: { name: 'Mascarino', amenity: 'restaurant' } },
  { type: 'node', id: 5054758865, lat: -23.584246, lon: -46.633374, tags: { name: 'M Café', amenity: 'cafe' } },
  { type: 'node', id: 5054761045, lat: -23.583842, lon: -46.632815, tags: { name: 'Neo Odonto', amenity: 'dentist', healthcare: 'dentist' } },
  { type: 'node', id: 5054762562, lat: -23.583637, lon: -46.632495, tags: { name: 'VR Gamer', shop: 'video_games' } },
  { type: 'node', id: 5054765061, lat: -23.583332, lon: -46.631988, tags: { name: 'FGI', office: 'estate_agent' } },
  { type: 'node', id: 5054765689, lat: -23.58313, lon: -46.631704, tags: { name: 'Empanadas Caminito', amenity: 'fast_food', cuisine: 'empanada' } },
  { type: 'node', id: 5322369576, lat: -23.58896, lon: -46.635411, tags: { name: 'Subway', amenity: 'fast_food', brand: 'Subway' } },
  { type: 'node', id: 5448195322, lat: -23.588507, lon: -46.632202, tags: { name: 'Lanchonete Lagoa Azul', amenity: 'fast_food' } },
  { type: 'node', id: 5449029897, lat: -23.58964, lon: -46.629792, tags: { name: 'Mormaai Centre', leisure: 'fitness_centre' } },
  { type: 'node', id: 5980471076, lat: -23.584243, lon: -46.633259, tags: { name: 'Alfreddo Veggani', shop: 'ice_cream', 'contact:facebook': 'https://www.facebook.com/alfreddoveggani/', opening_hours: '12:00-20:00; Mo off', 'addr:street': 'Rua Dona Inácia Uchoa', 'addr:housenumber': '271' } },
  { type: 'node', id: 11425035569, lat: -23.587925, lon: -46.630514, tags: { name: 'El Gato Barbearia', shop: 'hairdresser', website: 'http://elgatobarbearia.wixsite.com', phone: '+55 11 97755 8491', 'addr:street': 'Rua Bartolomeu de Gusmão', 'addr:housenumber': '603' } },
  { type: 'node', id: 13854678393, lat: -23.58512, lon: -46.635178, tags: { name: 'Veloso', amenity: 'restaurant', cuisine: 'brazilian;local', takeaway: 'yes', 'addr:street': 'Rua Conceição Veloso', 'addr:housenumber': '48' } },
  { type: 'way', id: 195350819, lat: -23.591975, lon: -46.638761, tags: { name: 'Hospital Israelita Albert Einstein', amenity: 'hospital', website: 'https://www.einstein.br' } },
  { type: 'way', id: 1333599441, lat: -23.593062, lon: -46.636061, tags: { name: 'AME Idoso Sudoeste', amenity: 'clinic' } },
  { type: 'way', id: 1333599442, lat: -23.594996, lon: -46.636309, tags: { name: 'Puleiro Galeteria & Pizzaria', amenity: 'restaurant', cuisine: 'regional;chicken', 'addr:street': 'Rua Domingos de Morais', 'addr:housenumber': '2147' } },
  { type: 'way', id: 1456040008, lat: -23.589057, lon: -46.639086, tags: { name: 'Max Lanches e Mercearia', amenity: 'fast_food', 'addr:street': 'Rua Major Maragliano', 'addr:housenumber': '375' } },
  { type: 'way', id: 1575821977, lat: -23.587112, lon: -46.639555, tags: { name: 'Minuto Pao de açucar', shop: 'convenience', 'addr:street': 'Rua Tomás Alves', 'addr:housenumber': '57' } },
  { type: 'way', id: 427350534, lat: -23.587083, lon: -46.635264, tags: { name: 'Supermercado Vila das Frutas', shop: 'supermarket', website: 'https://www.viladasfrutas.com.br/' } },
  { type: 'way', id: 427403415, lat: -23.585832, lon: -46.627725, tags: { name: 'Marcenaria Koziplac', craft: 'carpenter' } },
  { type: 'way', id: 427406977, lat: -23.587404, lon: -46.626816, tags: { name: 'Matsuya Aclimação', amenity: 'restaurant', cuisine: 'japanese', 'addr:street': 'Rua Colônia da Glória' } },
  { type: 'way', id: 1177672694, lat: -23.585412, lon: -46.62793, tags: { name: 'TR Auto Center', shop: 'car_parts', 'addr:street': 'Avenida Lins de Vasconcelos', 'addr:housenumber': '2640' } },
  { type: 'way', id: 1177672697, lat: -23.585117, lon: -46.627895, tags: { name: 'Setacar', shop: 'car_repair', 'addr:street': 'Avenida Lins de Vasconcelos', 'addr:housenumber': '2618' } },
  { type: 'relation', id: 6358023, lat: -23.587266, lon: -46.640509, tags: { name: 'Padaria Esplêndida', shop: 'bakery' } }
] };

/* ================= Utilidades ================= */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`´]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const lsGet = (k, d) => { try { const v = localStorage.getItem('leads.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem('leads.' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento local */ } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function distM(a, b, c, d) {
  const R = 6371000, toR = Math.PI / 180;
  const dLat = (c - a) * toR, dLon = (d - b) * toR;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a * toR) * Math.cos(c * toR) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function fmtDist(m) { return m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km'; }
function radiusText(m) { const r = RADII.find((x) => x.m === m); return r ? r.t : fmtDist(m); }

function catOf(t) {
  for (const k of ['amenity', 'shop', 'craft', 'office', 'healthcare', 'tourism', 'leisure']) {
    if (t[k]) {
      const v = String(t[k]).split(';')[0];
      const label = LABELS[k + '=' + v] || (v.charAt(0).toUpperCase() + v.slice(1)).replace(/_/g, ' ');
      return { k, v, label };
    }
  }
  return { k: '', v: '', label: 'Negócio' };
}
function groupOf(k, v) {
  if (k === 'tourism') return 'Hospedagem';
  if (k === 'leisure' || v === 'gym') return 'Academias';
  if (['pet', 'pet_grooming', 'veterinary'].includes(v)) return 'Pets';
  if (k === 'healthcare' || ['pharmacy', 'dentist', 'doctors', 'clinic', 'optician'].includes(v)) return 'Saúde';
  if (['car_repair', 'car_wash', 'car_parts', 'tyres', 'car', 'motorcycle', 'vehicle_inspection', 'bicycle'].includes(v)) return 'Automotivo';
  if (['hairdresser', 'beauty', 'cosmetics', 'perfumery', 'tattoo', 'massage'].includes(v)) return 'Beleza';
  if (['restaurant', 'cafe', 'fast_food', 'bar', 'pub', 'ice_cream', 'food_court', 'biergarten', 'nightclub', 'bakery', 'butcher', 'confectionery',
    'pastry', 'chocolate', 'deli', 'greengrocer', 'beverages', 'alcohol', 'wine', 'coffee', 'seafood', 'cheese', 'caterer'].includes(v)) return 'Comida';
  if (['childcare', 'kindergarten', 'language_school', 'driving_school', 'music_school', 'dance_school'].includes(v)) return 'Educação';
  if (k === 'craft' || k === 'office' || ['laundry', 'dry_cleaning', 'tailor', 'copyshop', 'photo', 'travel_agency', 'funeral_directors', 'storage_rental', 'events_venue'].includes(v)) return 'Serviços';
  if (k === 'shop') return 'Lojas';
  return 'Serviços';
}
function startsWord(n, c) { return n === c || n.startsWith(c + ' ') || n === c + 's' || n.startsWith(c + 's '); }
function isChain(t, name) {
  if (t.brand || t['brand:wikidata']) return true;
  const n = norm(name);
  if (CHAIN_EXACT.has(n)) return true;
  if (CHAIN_PREFIX.some((c) => startsWord(n, c))) return true;
  if (t.tourism && HOTEL_CHAINS.some((c) => startsWord(n, c))) return true;
  return false;
}
function fmtBR(i) {
  const ddd = i.slice(2, 4), n = i.slice(4);
  return '(' + ddd + ') ' + (n.length === 9 ? n.slice(0, 5) + '-' + n.slice(5) : n.slice(0, 4) + '-' + n.slice(4));
}
function parsePhones(t) {
  const waTag = String(t['contact:whatsapp'] || t.whatsapp || '').replace(/\D/g, '');
  const raw = [t.phone, t['contact:phone'], t.mobile, t['contact:mobile'], t['contact:whatsapp'], t.whatsapp].filter(Boolean).join(';');
  const out = [], seen = new Set();
  for (const part of raw.split(/[;,/]+/)) {
    const p = part.trim(); if (!p) continue;
    let d = p.replace(/\D/g, '');
    if (d.length < 8) continue;
    if (!p.startsWith('+') && d.startsWith('0')) d = d.replace(/^0+/, '');
    let intl = d;
    if (!p.startsWith('+') && (d.length === 10 || d.length === 11)) intl = '55' + d;
    if (seen.has(intl)) continue; seen.add(intl);
    const br = intl.startsWith('55') && (intl.length === 12 || intl.length === 13);
    const mobile = br && intl.length === 13 && intl[4] === '9';
    const wa = mobile || (waTag.length >= 8 && intl.endsWith(waTag.slice(-8)));
    out.push({ display: br ? fmtBR(intl) : p, intl, wa });
  }
  return out;
}
function socialOf(v, kind) {
  if (!v) return null;
  const s = String(v).split(';')[0].trim();
  let h = s;
  const m = s.match(kind === 'ig' ? /instagram\.com\/([^/?#]+)/i : /facebook\.com\/([^?#]+)/i);
  if (m) h = m[1].replace(/\/$/, '');
  h = h.replace(/^@/, '');
  if (!h) return null;
  const url = /^https?:\/\//i.test(s) ? s : (kind === 'ig' ? 'https://www.instagram.com/' + h + '/' : 'https://www.facebook.com/' + h);
  return { h: kind === 'ig' ? '@' + h : 'facebook.com/' + h, url };
}
function fmtHours(s) {
  if (!s) return '';
  if (String(s).trim() === '24/7') return 'Aberto 24 horas';
  const map = { Mo: 'Seg', Tu: 'Ter', We: 'Qua', Th: 'Qui', Fr: 'Sex', Sa: 'Sáb', Su: 'Dom', PH: 'feriados' };
  return String(s).replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH)\b/g, (m) => map[m]).replace(/\boff\b/g, 'fechado').replace(/\s*;\s*/g, ' · ');
}
function initials(name) {
  const w = String(name).split(/\s+/).filter((x) => x && !/^(de|da|do|das|dos|e|&|-|o|a)$/i.test(x));
  return ((w[0] || '?')[0] + ((w[1] || '')[0] || '')).toUpperCase();
}

/* ================= Transformar dados do mapa em leads ================= */
function toLead(e, center) {
  const t = e.tags || {};
  const name = t.name;
  const lat = e.lat != null ? e.lat : (e.center && e.center.lat);
  const lon = e.lon != null ? e.lon : (e.center && e.center.lon);
  if (!name || lat == null || lon == null) return null;
  const cat = catOf(t);
  if (SKIP_AMENITY.has(t.amenity) || t.healthcare === 'hospital' || SKIP_NAME.test(name)) return null;
  const site = String(t.website || t['contact:website'] || t.url || '').split(';')[0].trim();
  const siteIsSocial = !!site && SOCIAL_RE.test(site);
  let ig = socialOf(t['contact:instagram'] || t.instagram, 'ig');
  let fb = socialOf(t['contact:facebook'] || t.facebook, 'fb');
  if (siteIsSocial && /instagr/i.test(site) && !ig) ig = socialOf(site, 'ig');
  if (siteIsSocial && /facebook|fb\./i.test(site) && !fb) fb = socialOf(site, 'fb');
  const chain = isChain(t, name);
  const realSite = site && !siteIsSocial ? site : '';
  const kind = chain ? 'rede' : (realSite ? 'site' : 'lead');
  const social = kind === 'lead' && !!(siteIsSocial || ig || fb);
  const phones = parsePhones(t);
  const email = String(t.email || t['contact:email'] || '').split(';')[0].trim();
  const street = t['addr:street'] || '';
  const addr = street ? street + (t['addr:housenumber'] ? ', ' + t['addr:housenumber'] : '') + (t['addr:suburb'] ? ' · ' + t['addr:suburb'] : '') : '';
  const city = t['addr:city'] || '';
  const cuisine = t.cuisine ? String(t.cuisine).split(';').map((c) => CUISINE[c.trim()] || c.trim().replace(/_/g, ' ')).filter(Boolean).slice(0, 3).join(', ') : '';
  const hours = fmtHours(t.opening_hours);
  const group = groupOf(cat.k, cat.v);
  const bairro = t['addr:suburb'] || t['addr:neighbourhood'] || t['addr:district'] || '';
  // mais informações que o mapa às vezes tem
  const yes = (k) => t[k] === 'yes' || t[k] === 'only';
  const extras = [];
  if (yes('delivery')) extras.push('Entrega');
  if (yes('takeaway')) extras.push('Para viagem');
  if (yes('drive_through')) extras.push('Drive-thru');
  if (yes('reservation') || t.reservation === 'required' || t.reservation === 'recommended') extras.push('Aceita reserva');
  if (yes('outdoor_seating')) extras.push('Mesas ao ar livre');
  if (t.internet_access === 'wlan' || t.internet_access === 'yes') extras.push('Wi-Fi');
  if (yes('air_conditioning')) extras.push('Ar-condicionado');
  if (yes('wheelchair')) extras.push('Acessível');
  if (yes('payment:pix')) extras.push('Aceita Pix');
  if (['payment:credit_cards', 'payment:debit_cards', 'payment:cards', 'payment:visa', 'payment:mastercard'].some(yes)) extras.push('Aceita cartão');
  if (yes('diet:vegetarian')) extras.push('Opções vegetarianas');
  if (yes('diet:vegan')) extras.push('Opções veganas');
  const dist = center ? distM(center.lat, center.lng, lat, lon) : 0;

  const sobreParts = [cat.label + (cuisine ? ' · comida ' + cuisine : '') + '.'];
  if (hours) sobreParts.push('Horário: ' + hours + '.');
  if (t.delivery === 'yes') sobreParts.push('Faz entrega.');
  if (t.takeaway === 'yes') sobreParts.push('Tem pedido para viagem.');
  if (t.description) sobreParts.push(String(t.description).trim());

  let score = 0; const reasons = [];
  if (kind === 'lead') reasons.push(social ? 'Usa só rede social (Instagram, Facebook ou link na bio) como página' : 'Não tem site cadastrado no mapa');
  if (social) score += 3;
  if (phones.length) { score += 2; const w = phones.some((p) => p.wa); if (w) score += 1; reasons.push(w ? 'Tem WhatsApp para chamar' : 'Tem telefone para ligar'); }
  if (email) { score += 1; reasons.push('Tem e-mail'); }
  if (hours) { score += 1; reasons.push('Horário informado: o negócio está ativo'); }
  if (HOT_GROUPS.has(group)) { score += 1; reasons.push('Ramo que costuma investir em site'); }
  const prio = score >= 4 ? 'Alta' : score >= 2 ? 'Média' : 'Baixa';

  return {
    id: e.type + '/' + e.id, name, ini: initials(name), cat: cat.label, group, kind, social, site: realSite, siteSocial: siteIsSocial ? site : '',
    phones, email, ig, fb, addr, city, hours, sobre: sobreParts.join(' '), reasons, score, prio, lat, lon, dist, distTxt: fmtDist(dist),
    ntags: Object.keys(t).length, ck: cat.k, cv: cat.v, bairro, cuisine, extras
  };
}
function processElements(els, center) {
  const byName = new Map();
  for (const e of els) {
    const l = toLead(e, center);
    if (!l) continue;
    const k = norm(l.name);
    const list = byName.get(k) || [];
    const twin = list.findIndex((o) => distM(o.lat, o.lon, l.lat, l.lon) < 60);
    if (twin < 0) list.push(l);
    else if (l.ntags > list[twin].ntags) list[twin] = l;
    byName.set(k, list);
  }
  return [].concat(...byName.values());
}
function buildQuery(lat, lon, r) {
  const a = '(around:' + Math.round(r) + ',' + lat.toFixed(6) + ',' + lon.toFixed(6) + ')';
  return '[out:json][timeout:90];(\n' +
    'nwr["name"]["shop"]' + a + ';\n' +
    'nwr["name"]["amenity"~"^(' + AMENITIES + ')$"]' + a + ';\n' +
    'nwr["name"]["craft"]' + a + ';\n' +
    'nwr["name"]["office"~"^(' + OFFICES + ')$"]' + a + ';\n' +
    'nwr["name"]["healthcare"]["healthcare"!="hospital"]' + a + ';\n' +
    'nwr["name"]["tourism"~"^(hotel|guest_house|hostel|motel|apartment|chalet)$"]' + a + ';\n' +
    'nwr["name"]["leisure"~"^(fitness_centre|sports_centre|dance)$"]' + a + ';\n' +
    ');out tags center qt ' + LIMIT + ';';
}
/* Quem manda a mensagem: cada pessoa coloca o próprio nome e empresa (fica salvo só neste navegador). */
function perfil() { const p = lsGet('perfil', null); return p && typeof p === 'object' ? p : null; }
function quemSou(p) {
  const nome = p ? String(p.nome || '').trim() : '';
  const emp = p ? String(p.empresa || '').trim() : 'Oasis IA';
  if (nome && emp) return 'Meu nome é ' + nome + ', sou da ' + emp + '.';
  if (emp) return 'Eu sou da ' + emp + '.';
  if (nome) return 'Meu nome é ' + nome + '.';
  return '';
}
/* Mensagens prontas: 3 estilos, com o assunto certo para cada ramo */
const MSG_RAMO = {
  'Comida': { com: 'cardápio, fotos dos pratos e pedido direto pelo WhatsApp', pergunta: 'hoje a maioria dos pedidos de vocês chega pelo WhatsApp ou por aplicativo?' },
  'Beleza': { com: 'os serviços, fotos dos trabalhos e agendamento pelo WhatsApp', pergunta: 'hoje os clientes agendam mais pelo WhatsApp ou pelo Instagram?' },
  'Saúde': { com: 'as especialidades, informações de atendimento e agendamento pelo WhatsApp', pergunta: 'quando alguém procura no Google por atendimento aqui perto, encontra vocês?' },
  'Pets': { com: 'os serviços, banho e tosa e agendamento pelo WhatsApp', pergunta: 'vocês já recebem agendamento de banho e tosa pela internet?' },
  'Automotivo': { com: 'os serviços e pedido de orçamento direto pelo WhatsApp', pergunta: 'quando alguém procura no Google um serviço como o de vocês aqui perto, vocês aparecem?' },
  'Lojas': { com: 'vitrine dos produtos e compra pelo WhatsApp', pergunta: 'vocês já vendem pela internet ou só na loja?' },
  'Serviços': { com: 'os serviços bem explicados e pedido de orçamento pelo WhatsApp', pergunta: 'hoje os clientes chegam até vocês mais por indicação ou pelo Google?' },
  'Hospedagem': { com: 'fotos dos quartos e reserva direta pelo WhatsApp, sem pagar comissão', pergunta: 'hoje a maior parte das reservas vem de aplicativo ou direto com vocês?' },
  'Educação': { com: 'os cursos, as turmas e matrícula pelo WhatsApp', pergunta: 'hoje os alunos novos chegam mais por indicação ou pela internet?' },
  'Academias': { com: 'planos, horários e aula experimental pelo WhatsApp', pergunta: 'vocês já recebem alunos novos pela internet?' }
};
const MSG_STYLES = [['direta', 'Direta'], ['video', 'Com prévia em vídeo'], ['pergunta', 'Com pergunta']];
function msgFor(l, p, style) {
  if (p === undefined) p = perfil();
  style = style || lsGet('msgStyle', 'direta');
  const r = MSG_RAMO[l.group] || MSG_RAMO['Serviços'];
  const eu = quemSou(p); const eu2 = eu ? eu + ' ' : '';
  const gancho = l.social ? 'vi que vocês usam as redes sociais como página principal' : 'vi que vocês ainda não têm um site próprio';
  if (style === 'video') return 'Olá! Tudo bem? ' + eu2 + 'Encontrei ' + l.name + ', ' + gancho + ' e fiz uma prévia de como poderia ficar o site de vocês, com ' + r.com + '. Posso te mandar o vídeo? É rapidinho e sem compromisso.';
  if (style === 'pergunta') return 'Olá! Tudo bem? ' + eu2 + 'Uma pergunta rápida: ' + r.pergunta + ' Pergunto porque a gente faz sites para negócios como o de vocês, com ' + r.com + '.';
  return 'Olá! Tudo bem? Estava pesquisando negócios da região, encontrei ' + l.name + ' e ' + gancho + '. ' + eu2 +
    'A gente faz sites para negócios como o de vocês, com ' + r.com + '. Posso mandar uma prévia grátis de como ficaria o de vocês?';
}

/* Gerador de prévia em vídeo (arquivo separado, carregado só quando alguém usa) */
let previaLoading = null;
function loadPrevia() {
  if (window.LeadsPrevia) return Promise.resolve();
  if (!previaLoading) previaLoading = loadScript('previa.js').catch((e) => { previaLoading = null; throw e; });
  return previaLoading;
}
async function openPrevia(l) {
  try {
    await loadPrevia();
    const p = perfil();
    const by = p ? (String(p.empresa || '').trim() || String(p.nome || '').trim() || 'Leads') : 'Oasis IA';
    window.LeadsPrevia.open(l, { by, nome: p ? String(p.nome || '').trim() : '', msgVideo: msgFor(l, p, 'video') });
  } catch (e) { setStatus('Não consegui abrir o gerador de prévia (' + esc(e.message) + ').', true); }
}

/* ================= Acesso à internet e aos arquivos (app instalado) ================= */
const Net = {
  d: null, base: '', seq: 0, running: 0, max: 6, queue: [], pref: lsGet('overpassPref', 0),
  async init(d) {
    this.d = d;
    const tmp = String(await d.os.tmpdir()).replace(/\\/g, '/');
    this.base = tmp.replace(/\/$/, '') + '/oasis-leads';
    await d.fs.mkdir(this.base + '/req', { recursive: true });
    await d.fs.mkdir(this.base + '/tiles', { recursive: true });
  },
  id() { return Date.now().toString(36) + '_' + (this.seq++).toString(36); },
  async curl({ url, out, dataFile, timeout }) {
    const t = timeout || 30;
    const run = async (noRevoke) => {
      const cfg = 'req/' + this.id() + '.cfg';
      const lines = [
        'url = "' + url.replace(/"/g, '%22') + '"', 'output = "' + out + '"', 'create-dirs', 'silent', 'show-error', 'fail', 'location',
        'max-time = ' + t, 'connect-timeout = 15', 'user-agent = "' + UA + '"'
      ];
      if (noRevoke) lines.push('ssl-no-revoke');
      if (dataFile) lines.push('data-urlencode = "data@' + dataFile + '"');
      await this.d.fs.writeFile(this.base + '/' + cfg, lines.join('\n') + '\n', 'utf8');
      try {
        return await this.d.childProcess.exec('curl.exe -K ' + cfg.replace(/\//g, '\\'), { cwd: this.base, timeout: (t + 15) * 1000 });
      } finally {
        this.d.fs.rm(this.base + '/' + cfg, { force: true }).catch(() => {});
      }
    };
    let r = await run(this.noRevoke);
    if (r.code === 35 && !this.noRevoke && /revoca/i.test(String(r.stderr))) { this.noRevoke = true; r = await run(true); }
    if (r.code !== 0) {
      if (r.code === 9009 || /not recognized|não é reconhecido/i.test(String(r.stderr))) throw new Error('o curl.exe do Windows não foi encontrado');
      throw new Error('curl ' + r.code + (r.stderr ? ': ' + String(r.stderr).trim().slice(0, 180) : ''));
    }
  },
  async getJSON(url, { post, timeout } = {}) {
    const id = this.id();
    const out = 'req/' + id + '.json';
    let dataFile;
    if (post != null) { dataFile = 'req/' + id + '.txt'; await this.d.fs.writeFile(this.base + '/' + dataFile, post, 'utf8'); }
    try {
      await this.curl({ url, out, dataFile, timeout });
      const txt = await this.d.fs.readFile(this.base + '/' + out, 'utf8');
      return JSON.parse(txt);
    } finally {
      this.d.fs.rm(this.base + '/' + out, { force: true }).catch(() => {});
      if (dataFile) this.d.fs.rm(this.base + '/' + dataFile, { force: true }).catch(() => {});
    }
  },
  async overpass(q, onTry) {
    const order = OVERPASS.map((u, i) => i).sort((a, b) => (a === this.pref ? -1 : b === this.pref ? 1 : a - b));
    let last;
    for (const i of order) {
      try {
        if (onTry) onTry(i);
        const j = await this.getJSON(OVERPASS[i], { post: q, timeout: 80 });
        if (!j || !Array.isArray(j.elements)) throw new Error('resposta inválida');
        if (!j.elements.length && j.remark && /error|timed out/i.test(j.remark)) throw new Error(j.remark);
        this.pref = i; lsSet('overpassPref', i);
        return j;
      } catch (e) { last = e; }
    }
    throw last || new Error('sem resposta');
  },
  async tile(z, x, y) {
    const rel = 'tiles/' + z + '/' + x + '/' + y + '.png';
    const abs = this.base + '/' + rel;
    let fresh = false;
    try { const st = await this.d.fs.stat(abs); fresh = st.size > 100 && (Date.now() - st.mtimeMs) < 14 * 864e5; } catch (e) { fresh = false; }
    if (!fresh) await this.curl({ url: 'https://tile.openstreetmap.org/' + z + '/' + x + '/' + y + '.png', out: rel, timeout: 25 });
    const bytes = await this.d.fs.readFile(abs);
    return URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
  },
  run(job) {
    return new Promise((resolve, reject) => { this.queue.push({ job, resolve, reject }); this.pump(); });
  },
  pump() {
    while (this.running < this.max && this.queue.length) {
      const it = this.queue.pop();
      this.running++;
      it.job().then(it.resolve, it.reject).finally(() => { this.running--; this.pump(); });
    }
  }
};

/* ================= Acesso à internet (versão instalada pelo instalador do Windows) ================= */
const WebNet = {
  pref: lsGet('overpassPref', 0),
  async getJSON(url, { post, timeout } = {}) {
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), (timeout || 30) * 1000);
    try {
      const opt = post != null
        ? { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, body: 'data=' + encodeURIComponent(post), signal: ac.signal }
        : { signal: ac.signal };
      const r = await fetch(url, opt);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('o servidor demorou demais');
      throw e;
    } finally { clearTimeout(tm); }
  }
};
/* Busca de empresas no navegador: começa pelo servidor que respondeu da última vez.
   Se ele falhar, passa na hora para o próximo; se só estiver lento, abre um segundo em paralelo
   (no máximo 2 ao mesmo tempo) e fica com a primeira resposta boa. */
WebNet.overpass = function (q, onTry) {
  const pref = lsGet('ovpUrl', '');
  const eps = OVERPASS.slice().sort((a, b) => (a === pref ? -1 : b === pref ? 1 : 0));
  return new Promise((resolve, reject) => {
    let next = 0, running = 0, done = false, lastErr = null, hedge = null;
    const acs = [];
    const finish = (fn, v) => {
      if (done) return;
      done = true; clearInterval(hedge);
      for (const a of acs) { try { a.abort(); } catch (e) { /* já terminou */ } }
      fn(v);
    };
    const launch = () => {
      if (done || next >= eps.length) return false;
      const url = eps[next++]; running++;
      if (onTry) onTry(next, eps.length);
      const ac = new AbortController(); acs.push(ac);
      const tm = setTimeout(() => ac.abort(), 75000);
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, body: 'data=' + encodeURIComponent(q), signal: ac.signal })
        .then(async (r) => {
          const txt = await r.text();
          if (!r.ok) throw new Error('HTTP ' + r.status);
          let j;
          try { j = JSON.parse(txt); } catch (e) { throw new Error('resposta inválida'); }
          if (!j || !Array.isArray(j.elements)) throw new Error('resposta inválida');
          if (j.remark && /runtime error|timed out|out of memory/i.test(j.remark)) throw new Error('o servidor não terminou a busca');
          lsSet('ovpUrl', url);
          finish(resolve, j);
        })
        .catch((e) => {
          if (done) return;
          lastErr = e && e.name === 'AbortError' ? new Error('o servidor demorou demais') : e;
          running--;
          if (!launch() && running === 0) finish(reject, lastErr || new Error('sem resposta'));
        })
        .finally(() => clearTimeout(tm));
      return true;
    };
    launch();
    hedge = setInterval(() => { if (!done && running < 2) launch(); }, 10000);
  });
};
let NET = Net;
function loadScript(src) {
  return new Promise((res, rej) => { const el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = () => rej(new Error('não carregou ' + src)); document.head.appendChild(el); });
}
function loadCSS(href) {
  return new Promise((res) => { const el = document.createElement('link'); el.rel = 'stylesheet'; el.href = href; el.onload = res; el.onerror = res; document.head.appendChild(el); });
}

/* ================= Estado ================= */
const S = {
  mode: 'boot', desk: null,
  radius: lsGet('radius', 1000),
  cats: new Set(lsGet('cats', ['Todos'])),
  socialCounts: lsGet('socialCounts', true),
  hideChains: lsGet('hideChains', true),
  label: lsGet('label', START.label),
  labelPoint: (() => { const p = lsGet('labelPoint', { lat: START.lat, lng: START.lon }); return L.latLng(p.lat, p.lng); })(),
  results: [], searchedAt: null, searchCenter: null,
  tab: 'leads', sort: lsGet('sort', 'prio'), sel: null, limit: PAGE,
  saved: [], busy: false,
  view: 'radar', sfilter: 'Todos', sq: '', ssort: lsGet('ssort', 'recent')
};

/* ================= Mapa ================= */
const view = lsGet('view', { lat: START.lat, lon: START.lon });
const map = L.map('map', { zoomControl: false, preferCanvas: true, worldCopyJump: true, minZoom: 3, maxZoom: 19 });
L.control.zoom({ position: 'topright', zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(map);
map.attributionControl.setPrefix(false);
map.setView([view.lat, view.lon], zoomForRadius(S.radius));
const nextArea = L.circle(map.getCenter(), { radius: S.radius, color: '#13233F', weight: 2, dashArray: '7 7', fillColor: '#13233F', fillOpacity: 0.05, interactive: false }).addTo(map);
const lastArea = L.circle(map.getCenter(), { radius: 1, color: '#C2541B', weight: 1.5, fillColor: '#C2541B', fillOpacity: 0.04, interactive: false, opacity: 0 });
const markers = L.layerGroup().addTo(map);
const markerById = new Map();
let tiles = null;

function zoomForRadius(r) { return r <= 500 ? 16 : r <= 1000 ? 15 : r <= 2000 ? 14 : 13; }
map.on('move', () => { nextArea.setLatLng(map.getCenter()); });
map.on('moveend', () => { const c = map.getCenter(); lsSet('view', { lat: c.lat, lon: c.lng }); renderSub(); });

const TileLayer = L.GridLayer.extend({
  createTile(coords, done) {
    const img = document.createElement('img');
    img.alt = ''; img.setAttribute('role', 'presentation');
    const n = Math.pow(2, coords.z);
    const x = ((coords.x % n) + n) % n;
    if (coords.y < 0 || coords.y >= n) { setTimeout(() => done(null, img), 0); return img; }
    Net.run(() => Net.tile(coords.z, x, coords.y))
      .then((url) => { img.onload = () => done(null, img); img.onerror = () => done(new Error('tile'), img); img.src = url; })
      .catch((err) => done(err, img));
    return img;
  }
});

/* ================= Controles ================= */
function renderRadii() {
  $('radii').innerHTML = RADII.map((r) => '<button type="button" class="pill" data-r="' + r.m + '" aria-pressed="' + (r.m === S.radius) + '">' + r.t + '</button>').join('');
}
function renderCats() {
  $('cats').innerHTML = GROUPS.map((g) => '<button type="button" class="chip" data-g="' + esc(g) + '" aria-pressed="' + S.cats.has(g) + '">' + esc(g) + '</button>').join('');
}
$('radii').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-r]'); if (!b) return;
  S.radius = Number(b.dataset.r); lsSet('radius', S.radius);
  nextArea.setRadius(S.radius);
  map.fitBounds(nextArea.getBounds(), { padding: [24, 24] });
  renderRadii(); renderSub();
});
$('cats').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-g]'); if (!b) return;
  const g = b.dataset.g;
  if (g === 'Todos') S.cats = new Set(['Todos']);
  else {
    S.cats.delete('Todos');
    if (S.cats.has(g)) S.cats.delete(g); else S.cats.add(g);
    if (!S.cats.size) S.cats.add('Todos');
  }
  lsSet('cats', [...S.cats]); S.sel = null; S.limit = PAGE;
  renderCats(); renderAll();
});
$('socialCounts').checked = S.socialCounts;
$('hideChains').checked = S.hideChains;
$('socialCounts').addEventListener('change', (e) => { S.socialCounts = e.target.checked; lsSet('socialCounts', S.socialCounts); renderAll(); });
$('hideChains').addEventListener('change', (e) => { S.hideChains = e.target.checked; lsSet('hideChains', S.hideChains); renderAll(); });
$('sort').value = S.sort;
$('sort').addEventListener('change', (e) => { S.sort = e.target.value; lsSet('sort', S.sort); renderList(); });
$('tabLeads').addEventListener('click', () => { S.tab = 'leads'; S.sel = null; renderTabs(); renderList(); });
$('tabSaved').addEventListener('click', () => goView('saved'));

function setStatus(html, err) { const s = $('status'); s.innerHTML = html || ''; s.classList.toggle('err', !!err); }
function renderSub() {
  if (S.view === 'saved') { $('sub').textContent = savedSub(); return; }
  const c = map.getCenter();
  const far = S.labelPoint ? distM(S.labelPoint.lat, S.labelPoint.lng, c.lat, c.lng) > Math.max(1500, S.radius * 1.5) : false;
  const where = far || !S.label ? 'Área escolhida no mapa' : S.label;
  let txt = where + ' · raio de ' + radiusText(S.radius);
  if (S.mode === 'demo') txt = DEMO.label + ' · raio de 800 m';
  else if (S.searchedAt) txt += ' · última busca às ' + S.searchedAt;
  $('sub').textContent = txt;
}

/* ================= Filtros e números ================= */
function inCats(l) { return S.cats.has('Todos') || S.cats.has(l.group); }
function visibleLeads() {
  return S.results.filter((l) => l.kind === 'lead' && inCats(l) && (S.socialCounts || !l.social));
}
function renderStats() {
  const inArea = S.results.filter(inCats);
  const leads = visibleLeads();
  const has = S.results.length > 0;
  $('stTotal').textContent = has ? inArea.length : '–';
  $('stLeads').textContent = has ? leads.length : '–';
  $('stSocial').textContent = has ? leads.filter((l) => l.social).length : '–';
  $('stPhone').textContent = has ? leads.filter((l) => l.phones.length).length : '–';
}
function renderTabs() {
  $('tabLeads').setAttribute('aria-selected', String(S.tab === 'leads'));
  $('tabSaved').setAttribute('aria-selected', String(S.tab === 'saved'));
  $('nLeads').textContent = visibleLeads().length;
  $('nSaved').textContent = S.saved.length;
  $('nSavedNav').textContent = S.saved.length;
}
function markerStyle(l, sel) {
  if (l.kind === 'lead') return { radius: sel ? 11 : 7, color: '#FFFFFF', weight: 2, fillColor: sel ? '#13233F' : '#C2541B', fillOpacity: 1 };
  return { radius: sel ? 9 : 4.5, color: '#FFFFFF', weight: 1, fillColor: sel ? '#13233F' : '#8C97A8', fillOpacity: 0.95 };
}
function renderMarkers() {
  markers.clearLayers(); markerById.clear();
  const show = S.results.filter((l) => inCats(l) && (l.kind !== 'rede' || !S.hideChains) && (l.kind !== 'lead' || S.socialCounts || !l.social));
  show.sort((a, b) => (a.kind === 'lead') - (b.kind === 'lead'));
  for (const l of show) {
    const m = L.circleMarker([l.lat, l.lon], markerStyle(l, l.id === S.sel));
    m.bindTooltip(esc(l.name) + (l.kind === 'lead' ? '' : l.kind === 'rede' ? ' · rede' : ' · tem site'), { direction: 'top', offset: [0, -6] });
    m.on('click', () => selectLead(l.id, true));
    m.addTo(markers); markerById.set(l.id, m);
  }
}
function renderAll() { renderStats(); renderTabs(); renderMarkers(); renderList(); renderSub(); if (S.view === 'saved') renderSaved(); }

/* ================= Lista ================= */
function sortLeads(arr) {
  const a = arr.slice();
  if (S.sort === 'dist') a.sort((x, y) => x.dist - y.dist);
  else if (S.sort === 'name') a.sort((x, y) => x.name.localeCompare(y.name, 'pt-BR'));
  else a.sort((x, y) => y.score - x.score || x.dist - y.dist);
  return a;
}
function findSaved(id) { return S.saved.find((s) => s.id === id); }
function linkBtn(href, label, cls) { return '<a class="btn ' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'; }
function cardHTML(l, open) {
  const saved = findSaved(l.id);
  const tags = [];
  if (l.kind === 'lead') {
    tags.push('<span class="tag ' + (l.prio === 'Alta' ? 'hot' : 'sand') + '">Prioridade ' + l.prio.toLowerCase() + '</span>');
    if (l.social) tags.push('<span class="tag blue">Só rede social</span>');
    if (l.phones.some((p) => p.wa)) tags.push('<span class="tag blue">WhatsApp</span>');
    else if (l.phones.length) tags.push('<span class="tag">Telefone</span>');
  } else tags.push('<span class="tag">' + (l.kind === 'rede' ? 'Rede ou franquia' : 'Já tem site') + '</span>');
  if (saved) tags.push('<span class="tag dark">' + esc(saved.status || 'Salvo') + '</span>');
  let h = '<article class="card' + (open ? ' open' : '') + '" data-id="' + esc(l.id) + '">' +
    '<button type="button" class="chead" data-act="toggle" aria-expanded="' + open + '">' +
    '<span class="ini" aria-hidden="true">' + esc(l.ini) + '</span><span style="flex:1;min-width:0">' +
    '<span class="cname">' + esc(l.name) + '</span>' +
    '<span class="cmeta">' + esc(l.cat) + ' · ' + esc(l.distTxt) + (l.addr ? ' · ' + esc(l.addr.split(' · ')[0]) : '') + '</span>' +
    '<span class="tags">' + tags.join('') + '</span></span></button>';
  if (open) h += bodyHTML(l, saved);
  return h + '</article>';
}
function bodyHTML(l, saved) {
  const rows = [];
  const addr = l.addr || (l.addrGuess ? 'Perto de ' + l.addrGuess + ' (aproximado)' : '');
  rows.push(row(ICON.pin, 'Localização', addr ? esc(addr) + (l.city ? ' · ' + esc(l.city) : '') + ' · a ' + esc(l.distTxt) + ' do centro da busca' : 'Sem endereço no mapa · a ' + esc(l.distTxt) + ' do centro da busca', !addr && !l.addrGuess));
  rows.push(row(ICON.phone, 'Telefone', l.phones.length ? l.phones.map((p) => esc(p.display) + (p.wa ? ' <span class="tag blue">WhatsApp</span>' : '')).join('<br>') : 'Não está no mapa: pesquise no Google', !l.phones.length));
  rows.push(row(ICON.mail, 'E-mail', l.email ? esc(l.email) : 'Não encontrado', !l.email));
  const soc = [l.ig && '<a href="' + esc(l.ig.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.ig.h) + '</a>', l.fb && '<a href="' + esc(l.fb.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.fb.h) + '</a>'].filter(Boolean);
  rows.push(row(ICON.social, 'Instagram / Facebook', soc.length ? soc.join(' · ') : 'Não encontrado', !soc.length));
  if (l.site) rows.push(row(ICON.social, 'Site', '<a href="' + esc(/^https?:/i.test(l.site) ? l.site : 'https://' + l.site) + '" target="_blank" rel="noopener noreferrer">' + esc(l.site.replace(/^https?:\/\//i, '').replace(/\/$/, '')) + '</a>', false));
  if (l.hours) rows.push(row(ICON.clock, 'Horário', esc(l.hours), false));
  if (l.extras && l.extras.length) rows.push(row(ICON.star, 'Mais informações', l.extras.map(esc).join(' · '), false));
  const wa = l.phones.find((p) => p.wa);
  const msg = msgFor(l);
  const gq = 'https://www.google.com/search?q=' + encodeURIComponent('"' + l.name + '" ' + (l.city || (S.mode === 'demo' ? 'São Paulo' : S.label || '')));
  const gm = 'https://www.google.com/maps/search/' + encodeURIComponent(l.name) + '/@' + l.lat.toFixed(6) + ',' + l.lon.toFixed(6) + ',18z';
  let h = '<div class="cbody"><div class="rows">' + rows.join('') + '</div>' +
    '<div class="box"><b>Sobre o negócio</b><p>' + esc(l.sobre) + '</p></div>';
  if (l.kind === 'lead' && l.reasons.length) h += '<div><b style="font-size:13px">Por que é um bom lead</b><ul class="why">' + l.reasons.map((r) => '<li>' + esc(r) + '</li>').join('') + '</ul></div>';
  const style = lsGet('msgStyle', 'direta');
  if (l.kind === 'lead') h += '<div class="box"><b>Mensagem pronta</b>' +
    '<div class="mstyles" role="group" aria-label="Estilo da mensagem">' + MSG_STYLES.map(([k, t]) => '<button type="button" class="mstyle" data-act="mstyle" data-style="' + k + '" aria-pressed="' + (style === k) + '">' + t + '</button>').join('') + '</div>' +
    '<p>' + esc(msg) + '</p><div class="btns" style="margin-top:8px"><button type="button" class="btn ghost" data-act="copy">Copiar mensagem</button><button type="button" class="btn ghost" data-act="perfil">Mudar minha apresentação</button></div></div>';
  h += '<div class="btns">' +
    (wa ? linkBtn('https://wa.me/' + wa.intl + '?text=' + encodeURIComponent(msg), 'Chamar no WhatsApp', 'dark') : '') +
    (l.kind === 'lead' ? '<button type="button" class="btn ' + (wa ? 'sand' : 'dark') + '" data-act="previa">' + ICON.video + 'Criar prévia em vídeo</button>' : '') +
    linkBtn(gq, 'Pesquisar no Google', l.kind === 'lead' ? 'ghost' : 'dark') +
    linkBtn(gm, 'Ver no Google Maps', 'ghost') +
    '<button type="button" class="btn ' + (saved ? 'ghost' : 'light') + '" data-act="save">' + ICON.star + (saved ? 'Remover dos salvos' : 'Salvar lead') + '</button></div>';
  h += '<p class="note">O mapa aberto não conhece todos os sites e telefones. Antes de chamar, confira no Google.</p>';
  if (saved) {
    h += '<div class="saved-tools"><label for="st-' + esc(l.id) + '">Status</label><select id="st-' + esc(l.id) + '" data-act="status">' +
      ['Novo', 'Contatado', 'Proposta enviada', 'Fechado', 'Sem interesse'].map((s) => '<option' + (saved.status === s ? ' selected' : '') + '>' + s + '</option>').join('') +
      '</select><label for="nt-' + esc(l.id) + '">Anotações</label><textarea id="nt-' + esc(l.id) + '" data-act="notes" placeholder="Ex.: falei com o dono, retornar sexta">' + esc(saved.notes || '') + '</textarea></div>';
  }
  return h + '</div>';
}
function row(icon, label, value, none) { return '<div class="row">' + icon + '<div><small>' + esc(label) + '</small><div class="v' + (none ? ' none' : '') + '">' + value + '</div></div></div>'; }

function currentList() { return S.tab === 'saved' ? sortLeads(S.saved) : sortLeads(visibleLeads()); }
function renderList() {
  const box = $('list');
  const arr = currentList();
  if (!arr.length) {
    let msg;
    if (S.tab === 'saved') msg = 'Nenhum lead salvo ainda. Abra um lead e clique em “Salvar lead”.';
    else if (S.busy) msg = '<span class="spin" aria-hidden="true"></span>Buscando empresas…';
    else if (!S.results.length) msg = S.mode === 'live' ? 'Arraste o mapa até a região, escolha o tamanho da área e clique em “Buscar leads nesta área”.' : 'Carregando…';
    else msg = 'Nenhum negócio sem site com esses filtros. Aumente a área ou marque outros tipos de negócio.';
    box.innerHTML = '<p class="empty">' + msg + '</p>';
    return;
  }
  const shown = arr.slice(0, S.limit);
  let h = shown.map((l) => cardHTML(l, l.id === S.sel)).join('');
  if (arr.length > shown.length) h += '<button type="button" class="btn ghost" data-act="more" style="flex:none">Mostrar mais (' + (arr.length - shown.length) + ')</button>';
  box.innerHTML = h;
}
function selectLead(id, fromMap) {
  const target = S.results.find((x) => x.id === id);
  if (fromMap && target && target.kind !== 'lead') {
    setStatus(esc(target.name) + ': ' + (target.kind === 'rede' ? 'rede ou franquia, não entra como lead.' : 'já tem site (' + esc(target.site.replace(/^https?:\/\//i, '').replace(/\/$/, '')) + ').'));
    return;
  }
  if (fromMap && target && target.social && !S.socialCounts) return;
  const prev = S.sel;
  S.sel = prev === id && !fromMap ? null : id;
  const pl = prev && S.results.find((x) => x.id === prev);
  if (pl && markerById.get(prev)) markerById.get(prev).setStyle(markerStyle(pl, false));
  const l = S.results.find((x) => x.id === S.sel) || S.saved.find((x) => x.id === S.sel);
  if (l && markerById.get(l.id)) { const m = markerById.get(l.id); m.setStyle(markerStyle(l, true)); m.bringToFront(); if (fromMap) m.openTooltip(); }
  if (fromMap && l && S.tab !== 'leads') { S.tab = 'leads'; }
  if (fromMap && l) {
    const list = currentList(); const idx = list.findIndex((x) => x.id === l.id);
    if (idx >= S.limit) S.limit = idx + 1;
  }
  renderTabs(); renderList();
  if (l) {
    const card = $('list').querySelector('[data-id="' + CSS.escape(l.id) + '"]');
    if (card && fromMap) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (!l.addr && !l.addrGuess && S.mode === 'live') reverseFor(l);
  }
}
$('list').addEventListener('click', async (ev) => {
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  if (act === 'more') { S.limit += PAGE; renderList(); return; }
  const card = b.closest('[data-id]'); if (!card) return;
  const id = card.dataset.id;
  const l = S.results.find((x) => x.id === id) || S.saved.find((x) => x.id === id);
  if (!l) return;
  if (act === 'toggle') selectLead(id, false);
  else if (act === 'save') toggleSave(l);
  else if (act === 'perfil') showPerfilModal(false);
  else if (act === 'previa') openPrevia(l);
  else if (act === 'mstyle') { lsSet('msgStyle', b.dataset.style); renderList(); }
  else if (act === 'copy') {
    try { await navigator.clipboard.writeText(msgFor(l)); b.textContent = 'Copiada'; }
    catch (e) { b.textContent = 'Não deu para copiar: selecione o texto acima'; }
  }
});
$('list').addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-act="status"]'); if (!el) return;
  const s = findSaved(el.closest('[data-id]').dataset.id); if (!s) return;
  s.status = el.value; persistSaved(); renderList();
});
let notesTimer = null;
$('list').addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-act="notes"]'); if (!el) return;
  const s = findSaved(el.closest('[data-id]').dataset.id); if (!s) return;
  s.notes = el.value; clearTimeout(notesTimer); notesTimer = setTimeout(persistSaved, 500);
});

/* ================= Salvos e planilha ================= */
function toggleSave(l) {
  const i = S.saved.findIndex((s) => s.id === l.id);
  if (i >= 0) S.saved.splice(i, 1);
  else S.saved.unshift(Object.assign({}, l, { status: 'Novo', notes: '', savedAt: new Date().toISOString(), region: S.mode === 'demo' ? DEMO.label : S.label }));
  persistSaved(); renderTabs(); renderList();
}
let saveChain = Promise.resolve();
function persistSaved() {
  const data = JSON.stringify(S.saved, null, 1);
  if (S.web) { lsSet('saved', S.saved); return; }
  if (S.mode !== 'live') { lsSet('savedDemo', S.saved); return; }
  saveChain = saveChain.then(async () => {
    await S.desk.fs.mkdir(DATA_DIR, { recursive: true });
    await S.desk.fs.writeFile(SAVED_FILE, data, 'utf8');
  }).catch((e) => setStatus('Não consegui salvar os leads: ' + esc(e.message), true));
}
async function loadSaved() {
  if (S.web) { S.saved = lsGet('saved', []); return; }
  if (S.mode !== 'live') { S.saved = lsGet('savedDemo', []); return; }
  try { const txt = await S.desk.fs.readFile(SAVED_FILE, 'utf8'); const arr = JSON.parse(txt); S.saved = Array.isArray(arr) ? arr : []; }
  catch (e) { S.saved = []; }
}
function csvFor(list) {
  const cols = ['Nome', 'Categoria', 'Prioridade', 'Status', 'Telefone', 'WhatsApp', 'E-mail', 'Instagram', 'Facebook', 'Endereço', 'Cidade', 'Distância', 'Sobre', 'Anotações', 'Latitude', 'Longitude', 'Google Maps'];
  const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const lines = [cols.join(';')];
  for (const l of list) {
    const wa = (l.phones || []).find((p) => p.wa);
    lines.push([l.name, l.cat, l.prio, l.status || '', (l.phones || []).map((p) => p.display).join(' / '), wa ? wa.display : '', l.email, l.ig ? l.ig.h : '', l.fb ? l.fb.h : '',
      l.addr || l.addrGuess || '', l.city, l.distTxt, l.sobre, l.notes || '', String(l.lat).replace('.', ','), String(l.lon).replace('.', ','),
      'https://www.google.com/maps/search/' + encodeURIComponent(l.name) + '/@' + l.lat + ',' + l.lon + ',18z'].map(q).join(';'));
  }
  return '﻿' + lines.join('\r\n');
}
$('export').addEventListener('click', async () => {
  const isSaved = S.view === 'saved';
  const list = isSaved ? savedVisible() : sortLeads(visibleLeads());
  if (!list.length) { setStatus(isSaved ? 'Nenhum lead salvo para exportar com esse filtro.' : 'Nada para exportar ainda: faça uma busca ou salve alguns leads.', true); return; }
  const csv = csvFor(list);
  if (S.web) {
    const d = new Date(); const p2 = (n) => String(n).padStart(2, '0');
    const name = (isSaved ? 'leads-salvos-' : 'leads-') + d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '.csv';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    setStatus('Planilha baixada na pasta Downloads: ' + esc(name) + '. Abre no Excel ou no Google Planilhas.');
    return;
  }
  if (S.mode === 'live') {
    try {
      const d = new Date(); const p2 = (n) => String(n).padStart(2, '0');
      const name = (isSaved ? 'leads-salvos-' : 'leads-') + d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '.csv';
      await S.desk.fs.mkdir(DATA_DIR, { recursive: true });
      await S.desk.fs.writeFile(DATA_DIR + '/' + name, csv, 'utf8');
      setStatus('Planilha salva em Documentos\\Leads\\' + esc(name) + '. Abre no Excel ou no Google Planilhas.');
      S.desk.shell.showItemInFolder(DATA_DIR + '/' + name).catch(() => {});
    } catch (e) { setStatus('Não consegui salvar a planilha: ' + esc(e.message), true); }
  } else {
    try { await navigator.clipboard.writeText(csv); setStatus('Planilha copiada. No app instalado ela é salva direto em Documentos\\Leads.'); }
    catch (e) { setStatus('No app instalado a planilha é salva direto em Documentos\\Leads.', true); }
  }
});
$('openFolder').addEventListener('click', async () => {
  if (S.mode !== 'live') { setStatus('A pasta Documentos\\Leads é criada quando o app está instalado.', true); return; }
  try { await S.desk.fs.mkdir(DATA_DIR, { recursive: true }); await S.desk.shell.openPath(DATA_DIR); }
  catch (e) { setStatus('Não consegui abrir a pasta: ' + esc(e.message), true); }
});

/* ================= Tela "Salvos" (separada do radar) ================= */
const STATUSES = ['Novo', 'Contatado', 'Proposta enviada', 'Fechado', 'Sem interesse'];
const ST_COLOR = { 'Novo': '#3B6FB6', 'Contatado': '#B7892F', 'Proposta enviada': '#C2541B', 'Fechado': '#2F7D4F', 'Sem interesse': '#8C97A8' };
const stOf = (s) => (STATUSES.includes(s.status) ? s.status : 'Novo');

function setView(v) {
  const saved = v === 'saved';
  S.view = saved ? 'saved' : 'radar';
  $('radarView').hidden = saved; $('radarSide').hidden = saved;
  $('savedView').hidden = !saved; $('savedSide').hidden = !saved;
  $('goRadar').setAttribute('aria-current', saved ? 'false' : 'page');
  $('goSaved').setAttribute('aria-current', saved ? 'page' : 'false');
  $('title').textContent = saved ? 'Leads salvos' : 'Radar de clientes';
  if (saved) { renderSaved(); return; }
  renderSub();
  requestAnimationFrame(() => {
    map.invalidateSize();
    try { const gl = tiles && tiles.getMaplibreMap && tiles.getMaplibreMap(); if (gl) gl.resize(); } catch (e) { /* mapa sem camada de ruas */ }
  });
}
function goView(v) {
  const h = v === 'saved' ? '#salvos' : '#radar';
  if (location.hash === h) setView(v); else location.hash = h;
}
window.addEventListener('hashchange', () => setView(location.hash === '#salvos' ? 'saved' : 'radar'));
$('goRadar').addEventListener('click', () => goView('radar'));
$('goSaved').addEventListener('click', () => goView('saved'));

function savedWhere() { return S.web ? 'neste navegador' : S.mode === 'live' ? 'em Documentos\\Leads' : 'só nesta prévia'; }
function savedSub() {
  const n = S.saved.length;
  if (!n) return 'Guarde aqui as empresas que você quer chamar.';
  const wa = S.saved.filter((s) => (s.phones || []).some((p) => p.wa)).length;
  return n + (n === 1 ? ' lead salvo' : ' leads salvos') + ' · ' + wa + ' com WhatsApp · guardados ' + savedWhere();
}
function savedVisible() {
  const q = norm(S.sq);
  const arr = S.saved.filter((s) => (S.sfilter === 'Todos' || stOf(s) === S.sfilter) &&
    (!q || norm([s.name, s.cat, s.city, s.region, s.addr, s.addrGuess, s.notes].filter(Boolean).join(' ')).includes(q)));
  const recent = (a, b) => String(b.savedAt || '').localeCompare(String(a.savedAt || ''));
  if (S.ssort === 'name') arr.sort((a, b) => String(a.name).localeCompare(String(b.name), 'pt-BR'));
  else if (S.ssort === 'prio') arr.sort((a, b) => (b.score || 0) - (a.score || 0) || recent(a, b));
  else if (S.ssort === 'status') arr.sort((a, b) => STATUSES.indexOf(stOf(a)) - STATUSES.indexOf(stOf(b)) || recent(a, b));
  else arr.sort(recent);
  return arr;
}
function renderSavedSide() {
  const cnt = { Todos: S.saved.length };
  for (const st of STATUSES) cnt[st] = 0;
  for (const s of S.saved) cnt[stOf(s)]++;
  $('sfilter').innerHTML = ['Todos'].concat(STATUSES).map((st) =>
    '<button type="button" class="sbtn" data-st="' + esc(st) + '" aria-pressed="' + (S.sfilter === st) + '">' +
    '<i style="background:' + (st === 'Todos' ? '#E9DCC3' : ST_COLOR[st]) + '"></i><span>' + esc(st) + '</span><b>' + cnt[st] + '</b></button>').join('');
  $('svTotal').textContent = S.saved.length;
  $('svNovo').textContent = cnt['Novo'];
  $('svConversa').textContent = cnt['Contatado'] + cnt['Proposta enviada'];
  $('svFechado').textContent = cnt['Fechado'];
  $('snote').textContent = 'Seus leads salvos ficam guardados ' + savedWhere() + '. Para levar para outro lugar, use “Exportar planilha”.';
}
function savedCardHTML(s) {
  const st = stOf(s), id = esc(s.id);
  const phones = s.phones || [];
  const wa = phones.find((p) => p.wa);
  const addr = s.addr || (s.addrGuess ? 'Perto de ' + s.addrGuess + ' (aproximado)' : '');
  const where = [addr, s.city].filter(Boolean).join(' · ');
  const soc = [s.ig && '<a href="' + esc(s.ig.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.ig.h) + '</a>',
    s.fb && '<a href="' + esc(s.fb.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.fb.h) + '</a>'].filter(Boolean);
  const d = s.savedAt ? new Date(s.savedAt) : null;
  const meta = [s.cat, s.region, d && !isNaN(d) ? 'salvo em ' + d.toLocaleDateString('pt-BR') : ''].filter(Boolean).map(esc).join(' · ');
  const rows = [
    row(ICON.phone, 'Telefone', phones.length ? phones.map((p) => esc(p.display) + (p.wa ? ' <span class="tag blue">WhatsApp</span>' : '')).join('<br>') : 'Não está no mapa: pesquise no Google', !phones.length),
    row(ICON.pin, 'Endereço', where ? esc(where) : 'Sem endereço no mapa', !where)
  ];
  if (s.email) rows.push(row(ICON.mail, 'E-mail', esc(s.email), false));
  if (soc.length) rows.push(row(ICON.social, 'Instagram / Facebook', soc.join(' · '), false));
  const tags = [];
  if (s.prio) tags.push('<span class="tag ' + (s.prio === 'Alta' ? 'hot' : 'sand') + '">Prioridade ' + esc(String(s.prio).toLowerCase()) + '</span>');
  if (s.social) tags.push('<span class="tag blue">Só rede social</span>');
  const gq = 'https://www.google.com/search?q=' + encodeURIComponent('"' + s.name + '" ' + (s.city || s.region || ''));
  return '<article class="scard" data-id="' + id + '" style="--st:' + ST_COLOR[st] + '">' +
    '<div class="shead"><span class="ini" aria-hidden="true">' + esc(s.ini || String(s.name || '?').charAt(0).toUpperCase()) + '</span>' +
    '<div style="flex:1;min-width:0"><span class="cname">' + esc(s.name) + '</span><span class="cmeta">' + meta + '</span>' +
    (tags.length ? '<span class="tags">' + tags.join('') + '</span>' : '') + '</div></div>' +
    '<div class="sstat"><i aria-hidden="true"></i><label for="ss-' + id + '">Status</label><select id="ss-' + id + '" data-act="sstatus">' +
    STATUSES.map((x) => '<option' + (x === st ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
    '<div class="rows">' + rows.join('') + '</div>' +
    '<div class="snotes"><label for="sn-' + id + '">Anotações</label><textarea id="sn-' + id + '" data-act="snotes" placeholder="Ex.: falei com o dono, retornar sexta">' + esc(s.notes || '') + '</textarea></div>' +
    '<div class="btns">' +
    (wa ? linkBtn('https://wa.me/' + wa.intl + '?text=' + encodeURIComponent(msgFor(s)), 'Chamar no WhatsApp', 'dark') : linkBtn(gq, 'Pesquisar no Google', 'dark')) +
    '<button type="button" class="btn sand" data-act="sprevia">' + ICON.video + 'Criar prévia em vídeo</button>' +
    '<button type="button" class="btn ghost" data-act="scopy">Copiar mensagem</button>' +
    (Number.isFinite(s.lat) && Number.isFinite(s.lon) ? '<button type="button" class="btn ghost" data-act="smap">Ver no mapa</button>' : '') +
    '<button type="button" class="btn ghost" data-act="sremove">Remover</button>' +
    '</div></article>';
}
function renderSaved() {
  renderSavedSide();
  if (S.view === 'saved') $('sub').textContent = savedSub();
  const box = $('savedList');
  if (!S.saved.length) {
    box.innerHTML = '<div class="sempty"><b>Nenhum lead salvo ainda</b><p>No Radar, abra uma empresa e clique em “Salvar lead”. Ela aparece aqui para você acompanhar cada conversa.</p>' +
      '<button type="button" class="btn dark" data-act="goradar">Ir para o Radar</button></div>';
    return;
  }
  const arr = savedVisible();
  box.innerHTML = arr.length ? arr.map(savedCardHTML).join('') :
    '<div class="sempty"><b>Nada com esse filtro</b><p>Escolha outro status ou limpe a procura.</p></div>';
}
let savedPin = null;
function showOnMap(s) {
  goView('radar'); setView('radar');
  requestAnimationFrame(() => {
    map.invalidateSize();
    map.setView([s.lat, s.lon], 17);
    if (S.results.some((x) => x.id === s.id)) { selectLead(s.id, true); return; }
    if (savedPin) savedPin.remove();
    savedPin = L.circleMarker([s.lat, s.lon], { radius: 10, color: '#FFFFFF', weight: 3, fillColor: '#13233F', fillOpacity: 1 })
      .bindTooltip(esc(s.name), { permanent: true, direction: 'top', offset: [0, -10] }).addTo(map);
  });
  setStatus(esc(s.name) + ' está marcado no mapa.');
}
$('savedList').addEventListener('click', async (ev) => {
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  if (act === 'goradar') { goView('radar'); return; }
  const card = b.closest('[data-id]'); if (!card) return;
  const s = findSaved(card.dataset.id); if (!s) return;
  if (act === 'scopy') {
    try { await navigator.clipboard.writeText(msgFor(s)); b.textContent = 'Copiada'; }
    catch (e) { b.textContent = 'Não deu para copiar'; }
  } else if (act === 'smap') showOnMap(s);
  else if (act === 'sprevia') openPrevia(s);
  else if (act === 'sremove') {
    if (b.dataset.armed !== '1') {
      b.dataset.armed = '1'; b.textContent = 'Clique de novo para remover'; b.classList.add('warn');
      setTimeout(() => { if (b.isConnected && b.dataset.armed === '1') { b.dataset.armed = ''; b.textContent = 'Remover'; b.classList.remove('warn'); } }, 4000);
      return;
    }
    S.saved = S.saved.filter((x) => x.id !== s.id);
    persistSaved(); renderTabs(); renderList(); renderSaved();
    setStatus(esc(s.name) + ' saiu dos salvos.');
  }
});
$('savedList').addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-act="sstatus"]'); if (!el) return;
  const s = findSaved(el.closest('[data-id]').dataset.id); if (!s) return;
  s.status = el.value; persistSaved(); renderSaved(); renderList();
  setStatus(esc(s.name) + ': ' + esc(s.status) + '.');
});
$('savedList').addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-act="snotes"]'); if (!el) return;
  const s = findSaved(el.closest('[data-id]').dataset.id); if (!s) return;
  s.notes = el.value; clearTimeout(notesTimer); notesTimer = setTimeout(persistSaved, 500);
});
$('sfilter').addEventListener('click', (ev) => { const b = ev.target.closest('[data-st]'); if (!b) return; S.sfilter = b.dataset.st; renderSaved(); });
$('sq').addEventListener('input', (e) => { S.sq = e.target.value; renderSaved(); });
$('ssort').value = S.ssort;
$('ssort').addEventListener('change', (e) => { S.ssort = e.target.value; lsSet('ssort', S.ssort); renderSaved(); });

/* ================= Busca ================= */
let timerId = null;
async function runSearch() {
  if (S.busy) return;
  if (S.mode !== 'live') { showInstallModal(); return; }
  const c = map.getCenter();
  const r = S.radius;
  S.busy = true; $('buscar').disabled = true;
  const t0 = Date.now();
  let server = 1;
  const tick = () => setStatus('<span class="spin" aria-hidden="true"></span>Buscando empresas… ' + Math.round((Date.now() - t0) / 1000) + ' s' + (server > 1 ? ' (tentando outro servidor)' : '') + (r >= 5000 ? '. Áreas grandes demoram mais.' : ''));
  tick(); timerId = setInterval(tick, 1000);
  S.results = []; S.sel = null; S.limit = PAGE; renderAll();
  try {
    let tries = 0;
    const json = await NET.overpass(buildQuery(c.lat, c.lng, r), () => { tries++; server = tries; });
    S.results = processElements(json.elements || [], c);
    S.searchCenter = c;
    const d = new Date(); S.searchedAt = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    lastArea.setLatLng(c).setRadius(r).setStyle({ opacity: 0.9 }); if (!map.hasLayer(lastArea)) lastArea.addTo(map);
    const leads = visibleLeads().length;
    setStatus(S.results.length ? 'Pronto: ' + S.results.length + ' negócios na área, ' + leads + ' sem site.' : 'Nenhum negócio cadastrado no mapa nessa área. Tente uma área maior ou outro bairro.');
    S.tab = 'leads';
  } catch (e) {
    setStatus('Os servidores do mapa estão ocupados agora (' + esc(String(e.message).slice(0, 80)) + '). Tente de novo em 1 ou 2 minutos, ou use uma área menor.', true);
  } finally {
    clearInterval(timerId); S.busy = false; $('buscar').disabled = false; renderAll();
  }
}
$('buscar').addEventListener('click', runSearch);

/* ================= Procurar região =================
   1º Nominatim (OpenStreetMap), 2º Photon, 3º Open-Meteo (só cidades). CEP vai pela BrasilAPI.
   O Nominatim pede no máximo 1 pedido por segundo: a fila abaixo garante isso. */
let nomLast = 0;
async function nominatim(path, timeout) {
  const wait = Math.max(0, nomLast + 1100 - Date.now());
  nomLast = Date.now() + wait;
  if (wait) await sleep(wait);
  return NET.getJSON('https://nominatim.openstreetmap.org/' + path, { timeout });
}
const uniq = (arr, skip) => arr.filter(Boolean).filter((v, k, a) => a.indexOf(v) === k && v !== skip);
function fromNominatim(arr) {
  return (Array.isArray(arr) ? arr : []).filter((r) => r.lat && r.lon).map((r) => {
    const a = r.address || {};
    const city = a.city || a.town || a.village || a.municipality || '';
    const title = r.name || [a.road, a.house_number].filter(Boolean).join(', ') || String(r.display_name || '').split(',')[0];
    return { lat: +r.lat, lon: +r.lon, title, city, sub: uniq([a.suburb || a.neighbourhood || a.quarter || a.city_district, city, a.state], title).join(', ') };
  });
}
function fromPhoton(j) {
  return ((j && j.features) || []).filter((f) => f.geometry && f.geometry.coordinates).map((f) => {
    const p = f.properties || {}; const [lon, lat] = f.geometry.coordinates;
    const title = p.name || [p.street, p.housenumber].filter(Boolean).join(', ');
    return { lat, lon, title, city: p.city || '', sub: uniq([p.district || p.locality, p.city, p.state, p.country], title).join(', ') };
  });
}
function fromOpenMeteo(j) {
  return ((j && j.results) || []).map((r) => ({ lat: r.latitude, lon: r.longitude, title: r.name, city: r.name, sub: uniq([r.admin2, r.admin1, r.country], r.name).join(', ') }));
}
async function geocode(q) {
  const c = map.getCenter();
  const digits = q.replace(/\D/g, '');
  if (/^\s*\d{5}-?\d{3}\s*$/.test(q)) {
    try {
      const j = await NET.getJSON('https://brasilapi.com.br/api/cep/v2/' + digits, { timeout: 10 });
      const co = j && j.location && j.location.coordinates;
      const title = j.street || 'CEP ' + digits.slice(0, 5) + '-' + digits.slice(5);
      if (co && co.latitude && co.longitude) return [{ lat: +co.latitude, lon: +co.longitude, title, city: j.city || '', sub: uniq([j.neighborhood, j.city, j.state], title).join(', ') }];
      if (j && j.city) q = [j.street, j.neighborhood, j.city, j.state].filter(Boolean).join(', ');
    } catch (e) { /* segue para a busca normal */ }
  }
  const tries = [
    async () => fromNominatim(await nominatim('search?format=jsonv2&addressdetails=1&limit=8&accept-language=pt-BR&countrycodes=br&q=' + encodeURIComponent(q), 12)),
    async () => fromPhoton(await NET.getJSON('https://photon.komoot.io/api/?q=' + encodeURIComponent(q) + '&limit=6&lat=' + c.lat.toFixed(4) + '&lon=' + c.lng.toFixed(4), { timeout: 8 })),
    async () => fromOpenMeteo(await NET.getJSON('https://geocoding-api.open-meteo.com/v1/search?count=6&language=pt&name=' + encodeURIComponent(q), { timeout: 10 }))
  ];
  // tira repetidos (ex.: vários trechos da mesma avenida)
  const dedupe = (list) => {
    const out = [];
    for (const x of list) {
      if (out.some((o) => o.title === x.title && (o.sub === x.sub || Math.abs(o.lat - x.lat) + Math.abs(o.lon - x.lon) < 0.03))) continue;
      out.push(x);
    }
    return out.slice(0, 6);
  };
  let lastErr = null, answered = false;
  for (const t of tries) {
    try { const r = dedupe(await t()); answered = true; if (r.length) return r; }
    catch (e) { lastErr = e; }
  }
  if (!answered && lastErr) throw lastErr;
  return [];
}
function goPlace(r) {
  S.label = [r.title, r.city && r.city !== r.title ? r.city : ''].filter(Boolean).join(', ') || 'Região escolhida';
  S.labelPoint = L.latLng(r.lat, r.lon); lsSet('label', S.label); lsSet('labelPoint', { lat: r.lat, lng: r.lon });
  $('sug').hidden = true; $('q').value = S.label;
  map.setView([r.lat, r.lon], zoomForRadius(S.radius));
  renderSub();
  setStatus('Região encontrada. Agora clique em “Buscar leads nesta área”.');
}
$('geo').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const q = $('q').value.trim(); if (!q) return;
  if (S.mode !== 'live') { showInstallModal(); return; }
  setStatus('<span class="spin" aria-hidden="true"></span>Procurando “' + esc(q) + '”…');
  try {
    const res = await geocode(q);
    if (!res.length) { setStatus('Não encontrei “' + esc(q) + '”. Tente o bairro com a cidade (ex.: Centro, Cuiabá) ou um CEP.', true); $('sug').hidden = true; return; }
    if (res.length === 1) { goPlace(res[0]); return; }
    setStatus('Escolha uma das opções abaixo do campo.');
    $('sug').innerHTML = res.map((r, i) => '<li><button type="button" data-i="' + i + '">' + esc(r.title || q) + '<small>' + esc(r.sub) + '</small></button></li>').join('');
    $('sug').hidden = false;
    $('sug').onclick = (e2) => { const b = e2.target.closest('[data-i]'); if (b) goPlace(res[Number(b.dataset.i)]); };
  } catch (e) {
    setStatus('Não consegui procurar a região agora (' + esc(String(e.message).slice(0, 80)) + '). Tente de novo, use sua localização ou arraste o mapa até o lugar.', true);
  }
});
document.addEventListener('click', (e) => { if (!e.target.closest('#geo')) $('sug').hidden = true; });

$('locate').addEventListener('click', () => {
  if (S.mode !== 'live') { showInstallModal(); return; }
  if (!navigator.geolocation) { setStatus('Este navegador não informa a localização. Digite o bairro ou arraste o mapa.', true); return; }
  setStatus('<span class="spin" aria-hidden="true"></span>Pegando sua localização…');
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude, lon = pos.coords.longitude;
    let title = 'Minha localização';
    try {
      const j = await nominatim('reverse?format=jsonv2&zoom=14&addressdetails=1&accept-language=pt-BR&lat=' + lat.toFixed(5) + '&lon=' + lon.toFixed(5), 8);
      const a = (j && j.address) || {};
      const name = uniq([a.suburb || a.neighbourhood || a.quarter, a.city || a.town || a.village || a.municipality]).join(', ');
      if (name) title = name;
    } catch (e) { /* fica "Minha localização" */ }
    goPlace({ lat, lon, title, city: '' });
  }, (err) => {
    setStatus(err && err.code === 1 ? 'A localização não foi liberada. Digite o bairro ou arraste o mapa.' : 'Não consegui pegar sua localização agora. Digite o bairro ou arraste o mapa.', true);
  }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
});

async function reverseFor(l) {
  l.addrGuess = '…';
  let p = null;
  try {
    const j = await nominatim('reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=pt-BR&lat=' + l.lat.toFixed(6) + '&lon=' + l.lon.toFixed(6), 8);
    const a = (j && j.address) || {};
    if (a.road || a.city || a.town) p = { street: a.road, housenumber: a.house_number, district: a.suburb || a.neighbourhood || a.quarter, city: a.city || a.town || a.village || a.municipality };
  } catch (e) { /* tenta o reserva */ }
  if (!p) {
    try {
      const j = await NET.getJSON('https://photon.komoot.io/reverse?lon=' + l.lon.toFixed(6) + '&lat=' + l.lat.toFixed(6) + '&limit=1', { timeout: 6 });
      const q = (j.features && j.features[0] && j.features[0].properties) || {};
      p = { street: q.street || (q.type === 'street' ? q.name : ''), housenumber: q.housenumber, district: q.district, city: q.city };
    } catch (e) { p = null; }
  }
  l.addrGuess = p && p.street ? p.street + (p.housenumber ? ', ' + p.housenumber : '') + (p.district ? ' · ' + p.district : '') : '';
  if (p && !l.bairro && p.district) l.bairro = p.district;
  if (p && !l.city && p.city) l.city = p.city;
  if (S.sel === l.id) renderList();
}

/* ================= Modo app instalado / prévia ================= */
let modalDismiss = false;
function showModal(title, bodyHTML, actions, dismissible) {
  modalDismiss = !!dismissible;
  $('mtitle').textContent = title;
  $('mbody').innerHTML = bodyHTML;
  $('mact').innerHTML = '';
  for (const a of actions) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn ' + (a.cls || 'dark'); b.textContent = a.label;
    b.addEventListener('click', a.onClick);
    $('mact').appendChild(b);
  }
  $('modal').hidden = false;
  const first = $('mact').querySelector('button'); if (first) first.focus();
}
function hideModal() { $('modal').hidden = true; modalDismiss = false; }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalDismiss && !$('modal').hidden) hideModal(); });

/* ================= Minha mensagem (nome e empresa de quem usa) ================= */
function showPerfilModal(first) {
  const p = perfil() || { nome: '', empresa: first ? '' : 'Oasis IA' };
  const sample = { name: 'Padaria Exemplo', social: false, group: 'Comida' };
  const body = '<p>' + (first ? 'Antes de começar: como você quer se apresentar? ' : '') +
    'Isso entra na mensagem pronta que o Leads escreve para cada empresa.' + (first ? ' Dá para mudar depois em <b>Minha mensagem</b>.' : '') + '</p>' +
    '<div class="form">' +
    '<div class="fld"><label for="pNome">Seu nome <span>(opcional)</span></label><input id="pNome" type="text" maxlength="60" autocomplete="given-name" placeholder="Ex.: João" value="' + esc(p.nome || '') + '"></div>' +
    '<div class="fld"><label for="pEmp">Sua empresa <span>(opcional)</span></label><input id="pEmp" type="text" maxlength="60" autocomplete="organization" placeholder="Ex.: Oasis IA" value="' + esc(p.empresa || '') + '"></div>' +
    '</div>' +
    '<div class="box mprev"><b>Como a mensagem vai ficar</b><p id="pPrev"></p></div>';
  const read = () => ({ nome: $('pNome').value.trim(), empresa: $('pEmp').value.trim() });
  const save = () => { lsSet('perfil', read()); hideModal(); renderList(); };
  const acts = first ? [{ label: 'Salvar e começar', cls: 'dark', onClick: save }]
    : [{ label: 'Cancelar', cls: 'ghost', onClick: hideModal }, { label: 'Salvar', cls: 'dark', onClick: save }];
  showModal(first ? 'Bem-vindo ao Leads' : 'Minha mensagem', body, acts, true);
  const upd = () => { $('pPrev').textContent = msgFor(sample, read()); };
  for (const id of ['pNome', 'pEmp']) {
    $(id).addEventListener('input', upd);
    $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
  }
  upd();
  $('pNome').focus();
}
$('perfilBtn').addEventListener('click', () => showPerfilModal(false));

/* ================= Instalar como app (pelo navegador) ================= */
const APP_URL = 'https://futzica.github.io/leads/';
let installEvt = null;
function isStandalone() {
  try { return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches || navigator.standalone === true; }
  catch (e) { return false; }
}
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (S.web) $('installApp').hidden = false; });
window.addEventListener('appinstalled', () => {
  installEvt = null; $('installApp').hidden = true;
  setStatus('Leads instalado! Agora ele abre pelo ícone na área de trabalho ou no menu Iniciar.');
});
function showInstallHelp() {
  if (location.protocol === 'file:') {
    showModal('Instale pelo link',
      '<p>Aqui o Leads está aberto direto do arquivo, e assim o navegador não deixa instalar.</p>' +
      '<p>Abra este link e clique em <b>Instalar app</b>:</p><p><a href="' + APP_URL + '" target="_blank" rel="noopener">' + APP_URL.replace('https://', '') + '</a></p>',
      [{ label: 'Fechar', cls: 'ghost', onClick: hideModal }], true);
    return;
  }
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  let steps;
  if (ios) steps = ['No <b>Safari</b>, toque em <b>Compartilhar</b> (o quadrado com a seta para cima).', 'Escolha <b>Adicionar à Tela de Início</b>.', 'Toque em <b>Adicionar</b>. O Leads aparece como app no seu iPhone.'];
  else if (android) steps = ['No <b>Chrome</b>, toque no menu <b>⋮</b> no canto de cima.', 'Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.', 'Confirme. O Leads aparece junto dos seus apps.'];
  else steps = ['Use o <b>Edge</b> ou o <b>Chrome</b>.', 'Na barra de endereço, clique no ícone de instalar (um monitor com uma setinha). Ou abra o menu <b>⋯</b> e procure <b>Instalar Leads</b> (no Edge fica em <b>Aplicativos</b>).', 'Confirme em <b>Instalar</b>. O Leads ganha ícone e janela próprios e aparece no menu Iniciar.'];
  showModal('Instalar o Leads', '<ol class="steps">' + steps.map((s) => '<li>' + s + '</li>').join('') + '</ol>' +
    '<p class="note">Se a opção não aparecer, o Leads talvez já esteja instalado neste aparelho.</p>',
    [{ label: 'Entendi', cls: 'dark', onClick: hideModal }], true);
}
$('installApp').addEventListener('click', async () => {
  const ev = installEvt;
  if (!ev) { showInstallHelp(); return; }
  installEvt = null;
  try {
    await ev.prompt();
    const r = await ev.userChoice;
    if (r && r.outcome === 'accepted') $('installApp').hidden = true;
  } catch (e) { showInstallHelp(); }
});
async function showInstallModal() {
  const d = S.desk;
  let st = 'unavailable';
  try { if (d && d.install) st = await d.install.state(); } catch (e) { st = 'unavailable'; }
  const body = '<p>Esta é uma prévia com dados de exemplo. A busca de empresas de verdade funciona no <b>app Leads instalado no seu PC</b>.</p>' +
    (st === 'available' ? '<p>Clique em instalar: o Claude cria o app com janela e ícone próprios.</p>' :
      '<p>Abra este link no <b>Claude desktop do seu computador</b> e escolha <b>Install as app</b> (Instalar como app) no menu do artefato.</p>');
  const acts = [{ label: 'Fechar', cls: 'ghost', onClick: hideModal }];
  if (st === 'available') acts.push({ label: 'Instalar o Leads', cls: 'dark', onClick: async () => { try { const r = await d.install.request(); if (r === 'installed') { hideModal(); setStatus('Instalando… o app Leads vai abrir numa janela própria.'); } } catch (e) { setStatus('Não deu para instalar daqui: ' + esc(e.message), true); } } });
  showModal('Instale o Leads no seu PC', body, acts);
}

function drawIcon() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#13233F';
  g.beginPath(); if (g.roundRect) g.roundRect(0, 0, 256, 256, 56); else g.rect(0, 0, 256, 256); g.fill();
  g.strokeStyle = '#E9DCC3'; g.lineWidth = 11; g.lineCap = 'round';
  for (const r of [88, 58, 28]) { g.globalAlpha = r === 88 ? 0.55 : r === 58 ? 0.8 : 1; g.beginPath(); g.arc(128, 132, r, 0, Math.PI * 2); g.stroke(); }
  g.globalAlpha = 1; g.lineWidth = 13; g.beginPath(); g.moveTo(128, 132); g.lineTo(190, 70); g.stroke();
  g.fillStyle = '#E0763A'; g.beginPath(); g.arc(168, 94, 19, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#13233F'; g.lineWidth = 6; g.stroke();
  return c.toDataURL('image/png');
}

async function goLive(d) {
  try {
    await Net.init(d);
  } catch (e) {
    showModal('O Leads não conseguiu começar', '<p>Erro ao preparar a pasta temporária: ' + esc(e.message) + '</p>', [{ label: 'Fechar', cls: 'ghost', onClick: hideModal }]);
    return;
  }
  S.mode = 'live';
  $('banner').hidden = true; $('nomap').hidden = true;
  if (!tiles) {
    tiles = new TileLayer({ attribution: '© OpenStreetMap', maxZoom: 19, minZoom: 3 });
    tiles.on('tileunload', (e) => { const s = e.tile && e.tile.src; if (s && s.startsWith('blob:')) URL.revokeObjectURL(s); });
    tiles.addTo(map);
  }
  S.results = []; S.searchedAt = null;
  await loadSaved();
  hideModal();
  setStatus('Pronto. Arraste o mapa até a região e clique em “Buscar leads nesta área”.');
  renderAll();
}
async function startDesktop(d) {
  S.desk = d; S.mode = 'perm';
  d.app.dock.setIcon(drawIcon()).catch(() => {});
  d.window.setOptions({ width: 1320, height: 860, minWidth: 380, minHeight: 560, backgroundColor: '#F5F1E8' }).catch(() => {});
  let st = 'unavailable';
  for (let i = 0; i < 6; i++) {
    try { st = await d.permissions.state('full-access'); } catch (e) { st = 'unavailable'; }
    if (st !== 'unavailable') break;
    await sleep(1500);
  }
  if (st === 'granted') return goLive(d);
  askPermission(d, st);
}
function askPermission(d, st) {
  S.results = []; renderAll();
  setStatus('O Leads precisa da sua permissão para buscar na internet.');
  if (st === 'denied') {
    showModal('Permissão negada', '<p>Sem a permissão, o Leads não consegue baixar o mapa nem buscar as empresas.</p><p>Abra as permissões do app e ative o acesso.</p>',
      [{ label: 'Abrir permissões', cls: 'dark', onClick: async () => { try { await d.permissions.manage(); const s2 = await d.permissions.state('full-access'); if (s2 === 'granted') goLive(d); } catch (e) { setStatus(esc(e.message), true); } } }]);
    return;
  }
  if (st === 'unavailable') {
    showModal('Permissão indisponível', '<p>O Claude desktop não liberou a permissão para este app agora. Confira se você está conectado na mesma conta e organização em que criou o app, feche e abra o Leads de novo.</p>',
      [{ label: 'Tentar de novo', cls: 'dark', onClick: () => { hideModal(); startDesktop(d); } }]);
    return;
  }
  showModal('Bem-vindo ao Leads',
    '<p>Para mostrar o mapa e buscar as empresas, o Leads usa a internet do seu PC pelo <b>curl</b>, que já vem no Windows. Ele também salva seus leads e planilhas na pasta <b>Documentos\\Leads</b>.</p>' +
    '<p>O Claude vai avisar que o app pode rodar programas e mexer em arquivos: é só para isso.</p>',
    [{ label: 'Permitir e começar', cls: 'dark', onClick: async () => {
      try {
        const res = await d.permissions.request(['full-access']);
        if (res['full-access'] === 'granted') goLive(d); else askPermission(d, res['full-access']);
      } catch (e) { setStatus('Não consegui pedir a permissão: ' + esc(e.message), true); }
    } }]);
}
async function startDemo(d) {
  S.desk = d || null; S.mode = 'demo';
  const c = L.latLng(DEMO.lat, DEMO.lon);
  map.setView(c, 15);
  S.results = processElements(DEMO.elements, c);
  S.searchCenter = c;
  lastArea.setLatLng(c).setRadius(DEMO.r).setStyle({ opacity: 0.9 }); if (!map.hasLayer(lastArea)) lastArea.addTo(map);
  await loadSaved();
  $('nomap').hidden = false;
  $('nomap').textContent = 'O mapa de ruas aparece no app instalado. Aqui você vê só os pontos do exemplo.';
  let st = 'unavailable';
  try { if (d && d.install) st = await d.install.state(); } catch (e) { st = 'unavailable'; }
  const b = $('banner');
  b.innerHTML = '<p><b>Prévia com dados reais de exemplo.</b> ' + (st === 'installed' ? 'O Leads já está instalado neste computador: abra o app para buscar em qualquer região.' :
    'Para buscar empresas em qualquer região, instale o Leads como app no seu PC.') + '</p>' + (st === 'available' ? '<button type="button" class="btn light" id="instalar">Instalar o Leads</button>' : '');
  b.hidden = false;
  const ib = $('instalar'); if (ib) ib.addEventListener('click', showInstallModal);
  setStatus('Prévia: a busca funciona no app instalado.');
  renderAll();
}

async function startWeb() {
  S.web = true; S.desk = null; S.mode = 'live'; NET = WebNet;
  $('banner').hidden = true; $('openFolder').hidden = true;
  if (!isStandalone()) $('installApp').hidden = false;
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sem modo offline, o app funciona igual */ });
  }
  if (!perfil()) showPerfilModal(true);
  await loadSaved();
  setStatus('<span class="spin" aria-hidden="true"></span>Carregando o mapa…');
  renderAll();
  try {
    await loadCSS('maplibre-gl.css');
    await loadScript('maplibre-gl.js');
    await loadScript('leaflet-maplibre-gl.js');
    tiles = L.maplibreGL({
      style: OFM_STYLE,
      attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    $('nomap').hidden = true;
    setStatus('Pronto. Digite a região ou arraste o mapa e clique em “Buscar leads nesta área”.');
  } catch (e) {
    $('nomap').hidden = false;
    $('nomap').textContent = 'Não consegui carregar o mapa de ruas (' + e.message + '). A busca funciona mesmo assim.';
    setStatus('Pronto. Arraste o mapa e clique em “Buscar leads nesta área”.');
  }
}

/* ================= Início ================= */
renderRadii(); renderCats(); renderAll();
(async () => {
  const inClaude = !!(window.claude && typeof window.claude.use === 'function');
  if (!inClaude) await startWeb();
  else {
    let d = null;
    try { d = await Promise.race([window.claude.use('desktop'), sleep(12000).then(() => null)]); } catch (e) { d = null; }
    if (d && d.fs && d.childProcess) await startDesktop(d);
    else await startDemo(d);
  }
  if (location.hash === '#salvos') setView('saved');
})();
}
