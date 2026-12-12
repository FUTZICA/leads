/* Leads — gerador de prévia em vídeo.
   Monta um site de exemplo para a empresa escolhida (pelo ramo, com os dados reais e as fotos que a pessoa colocar)
   e grava um vídeo vertical (MP4) do site rolando dentro de um celular, pronto para mandar no WhatsApp.
   Tudo acontece no navegador: nada é enviado para servidor nenhum. */
(function () {
'use strict';

const W = 720, H = 1280, FPS = 30, DUR = 16;   // vídeo vertical, 16 segundos
const PW = 390, PS = 2;                          // página: 390 px de largura (celular), desenhada em 2x
const HEAD = '"Space Grotesk", Inter, system-ui, sans-serif';
const BODY = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
const WA_GREEN = '#1FA855';

/* ---------- Paletas e conteúdo por ramo ---------- */
const PALETTES = [
  { n: 'Terracota', p: '#C2541B', d: '#22140E', l: '#FFF4EC', a: '#F3B07C', on: '#FFFFFF' },
  { n: 'Rosé', p: '#B23A62', d: '#26121B', l: '#FFF0F4', a: '#F4A7BF', on: '#FFFFFF' },
  { n: 'Verde-água', p: '#0E7C74', d: '#0B2724', l: '#EAF6F4', a: '#7FD1C7', on: '#FFFFFF' },
  { n: 'Âmbar', p: '#B87414', d: '#261A0C', l: '#FFF6E6', a: '#F5C46B', on: '#FFFFFF' },
  { n: 'Grafite', p: '#E0632A', d: '#121417', l: '#F2F3F5', a: '#FFB088', on: '#FFFFFF' },
  { n: 'Violeta', p: '#5B45D6', d: '#17123A', l: '#F2F0FF', a: '#B3A6FF', on: '#FFFFFF' },
  { n: 'Azul', p: '#1D5FB4', d: '#0E1B30', l: '#EDF3FB', a: '#8DB7F0', on: '#FFFFFF' },
  { n: 'Verde', p: '#2E7D4F', d: '#0F2418', l: '#EEF7F1', a: '#93D3A8', on: '#FFFFFF' },
  { n: 'Azul e amarelo', p: '#2056D6', d: '#0F1A38', l: '#EEF3FF', a: '#F4C430', on: '#FFFFFF' },
  { n: 'Preto e lima', p: '#84CC16', d: '#0A0D0F', l: '#F3F9E8', a: '#D9F99D', on: '#0A0D0F' },
  { n: 'Marinho e areia', p: '#13233F', d: '#0D1A30', l: '#F5F1E8', a: '#E9DCC3', on: '#FFFFFF' }
];
const THEME = {
  'Comida': { pal: 0, icon: 'utensils', cta: 'Pedir pelo WhatsApp', servLabel: 'CARDÁPIO', servTitle: 'Feito para você', tag: (r) => r ? 'Sabor de verdade em ' + r : 'Sabor de verdade, feito na hora', about: 'Comida boa, atendimento próximo e pedido fácil pelo WhatsApp.' },
  'Beleza': { pal: 1, icon: 'scissors', cta: 'Agendar pelo WhatsApp', servLabel: 'SERVIÇOS', servTitle: 'Cuidado com você', tag: (r) => 'Seu momento de cuidado' + (r ? ' em ' + r : ''), about: 'Atendimento com hora marcada, carinho em cada detalhe e agenda fácil pelo WhatsApp.' },
  'Saúde': { pal: 2, icon: 'cross', cta: 'Agendar pelo WhatsApp', servLabel: 'ATENDIMENTO', servTitle: 'Como podemos ajudar', tag: (r) => 'Cuidado de perto' + (r ? ' em ' + r : ', com atenção'), about: 'Atendimento atencioso, informações claras e agendamento simples pelo WhatsApp.' },
  'Pets': { pal: 3, icon: 'paw', cta: 'Agendar pelo WhatsApp', servLabel: 'SERVIÇOS', servTitle: 'Tudo para o seu pet', tag: (r) => 'Carinho para o seu pet' + (r ? ' em ' + r : ''), about: 'Cuidado com quem você ama, atendimento próximo e agendamento pelo WhatsApp.' },
  'Automotivo': { pal: 4, icon: 'car', cta: 'Pedir orçamento', servLabel: 'SERVIÇOS', servTitle: 'Seu carro em boas mãos', tag: (r) => 'Seu carro em boas mãos' + (r ? ' em ' + r : ''), about: 'Serviço caprichado, orçamento rápido pelo WhatsApp e atendimento de confiança.' },
  'Lojas': { pal: 5, icon: 'bag', cta: 'Comprar pelo WhatsApp', servLabel: 'NA LOJA', servTitle: 'Vitrine', tag: (r) => 'Novidades toda semana' + (r ? ' em ' + r : ''), about: 'Produtos selecionados, atendimento de perto e compra fácil pelo WhatsApp.' },
  'Serviços': { pal: 6, icon: 'briefcase', cta: 'Pedir orçamento', servLabel: 'SERVIÇOS', servTitle: 'Como podemos ajudar', tag: (r) => 'Atendimento de confiança' + (r ? ' em ' + r : ''), about: 'Atendimento personalizado, orçamento sem compromisso e contato direto pelo WhatsApp.' },
  'Hospedagem': { pal: 7, icon: 'bed', cta: 'Reservar pelo WhatsApp', servLabel: 'HOSPEDAGEM', servTitle: 'Fique com a gente', tag: (r) => r ? 'Seu descanso em ' + r : 'Seu descanso começa aqui', about: 'Quartos confortáveis, atendimento acolhedor e reserva direta pelo WhatsApp.' },
  'Educação': { pal: 8, icon: 'cap', cta: 'Falar no WhatsApp', servLabel: 'CURSOS', servTitle: 'Aprenda com a gente', tag: (r) => 'Aprender perto de casa' + (r ? ', em ' + r : ''), about: 'Turmas organizadas, acompanhamento de perto e matrícula fácil pelo WhatsApp.' },
  'Academias': { pal: 9, icon: 'dumbbell', cta: 'Agendar aula experimental', servLabel: 'TREINOS', servTitle: 'Bora treinar', tag: (r) => 'Treine perto de casa' + (r ? ', em ' + r : ''), about: 'Estrutura completa, professores por perto e aula experimental pelo WhatsApp.' }
};
const SERV = {
  bakery: [['Pães quentinhos', 'Fornadas ao longo do dia', 'bread'], ['Bolos e doces', 'Para o café e para festas', 'cake'], ['Café da manhã', 'Para começar bem o dia', 'coffee'], ['Encomendas', 'Peça pelo WhatsApp', 'wa']],
  restaurant: [['Pratos do dia', 'Comida feita na hora', 'utensils'], ['Almoço executivo', 'Rápido e caprichado', 'clock'], ['Porções', 'Para dividir com a turma', 'star'], ['Pedidos', 'Peça pelo WhatsApp', 'wa']],
  fast_food: [['Lanches', 'Feitos na hora', 'utensils'], ['Combos', 'Para matar a fome', 'star'], ['Bebidas', 'Sempre geladas', 'coffee'], ['Pedidos', 'Peça pelo WhatsApp', 'wa']],
  cafe: [['Cafés', 'Do expresso ao coado', 'coffee'], ['Salgados', 'Fresquinhos', 'bread'], ['Doces', 'Para acompanhar', 'cake'], ['Para viagem', 'Peça pelo WhatsApp', 'wa']],
  bar: [['Petiscos', 'Para dividir', 'utensils'], ['Bebidas', 'Geladas do jeito certo', 'coffee'], ['Ambiente', 'Para encontrar os amigos', 'star'], ['Reservas', 'Pelo WhatsApp', 'calendar']],
  ice_cream: [['Sorvetes', 'Sabores para todos', 'star'], ['Açaí', 'Monte o seu', 'heart'], ['Milk-shakes', 'Bem cremosos', 'coffee'], ['Pedidos', 'Peça pelo WhatsApp', 'wa']],
  butcher: [['Cortes', 'Selecionados todo dia', 'star'], ['Churrasco', 'Kits prontos', 'utensils'], ['Da casa', 'Linguiças e temperados', 'heart'], ['Encomendas', 'Pelo WhatsApp', 'wa']],
  hairdresser: [['Corte', 'Feminino e masculino', 'scissors'], ['Coloração', 'Do retoque à mudança', 'sparkle'], ['Escova', 'Acabamento perfeito', 'star'], ['Tratamentos', 'Hidratação e cuidado', 'heart']],
  beauty: [['Unhas', 'Mãos e pés', 'sparkle'], ['Sobrancelhas', 'Design e henna', 'star'], ['Estética', 'Cuidado com a pele', 'heart'], ['Agenda', 'Marque pelo WhatsApp', 'calendar']],
  tattoo: [['Tatuagem', 'Projetos personalizados', 'sparkle'], ['Orçamento', 'Mande sua ideia', 'wa'], ['Portfólio', 'Trabalhos da casa', 'camera'], ['Agenda', 'Marque pelo WhatsApp', 'calendar']],
  dentist: [['Limpeza', 'Prevenção em dia', 'tooth'], ['Clareamento', 'Sorriso mais branco', 'sparkle'], ['Ortodontia', 'Aparelhos', 'star'], ['Avaliação', 'Agende pelo WhatsApp', 'calendar']],
  doctors: [['Consultas', 'Com hora marcada', 'calendar'], ['Exames', 'Com orientação', 'check'], ['Retornos', 'Acompanhamento', 'heart'], ['Agendamento', 'Pelo WhatsApp', 'wa']],
  pharmacy: [['Medicamentos', 'Genéricos e de marca', 'cross'], ['Perfumaria', 'Cuidados do dia a dia', 'sparkle'], ['Entrega', 'Na sua casa', 'truck'], ['Dúvidas', 'Fale pelo WhatsApp', 'wa']],
  optician: [['Óculos de grau', 'Armações para todos', 'star'], ['Óculos de sol', 'Estilo e proteção', 'sparkle'], ['Lentes', 'Com orientação', 'check'], ['Ajustes', 'Rápidos', 'wrench']],
  veterinary: [['Consultas', 'Com carinho e atenção', 'heart'], ['Vacinas', 'Calendário em dia', 'check'], ['Exames', 'Para cuidar melhor', 'cross'], ['Agendamento', 'Pelo WhatsApp', 'calendar']],
  pet: [['Banho e tosa', 'Com hora marcada', 'sparkle'], ['Rações', 'Das melhores marcas', 'bag'], ['Acessórios', 'Para o dia a dia', 'star'], ['Entrega', 'Peça pelo WhatsApp', 'truck']],
  car_repair: [['Mecânica geral', 'Diagnóstico completo', 'wrench'], ['Revisão', 'Para rodar tranquilo', 'check'], ['Freios e suspensão', 'Segurança em primeiro lugar', 'car'], ['Orçamento', 'Pelo WhatsApp', 'wa']],
  car_wash: [['Lavagem completa', 'Por dentro e por fora', 'sparkle'], ['Polimento', 'Brilho de novo', 'star'], ['Higienização', 'Bancos e carpetes', 'check'], ['Horário', 'Marque pelo WhatsApp', 'calendar']],
  tyres: [['Pneus', 'Para todos os carros', 'car'], ['Alinhamento', 'Com precisão', 'check'], ['Balanceamento', 'Rodar macio', 'star'], ['Orçamento', 'Pelo WhatsApp', 'wa']],
  driving_school: [['Primeira habilitação', 'Carro e moto', 'car'], ['Mudança de categoria', 'Passo a passo', 'check'], ['Aulas práticas', 'Com instrutores pacientes', 'calendar'], ['Matrícula', 'Pelo WhatsApp', 'wa']],
  language_school: [['Inglês', 'Do básico ao avançado', 'book'], ['Espanhol', 'Turmas pequenas', 'book'], ['Crianças', 'Aprender brincando', 'star'], ['Matrícula', 'Pelo WhatsApp', 'wa']],
  kindergarten: [['Berçário', 'Cuidado e carinho', 'heart'], ['Educação infantil', 'Aprender brincando', 'star'], ['Período integral', 'Rotina completa', 'clock'], ['Visite', 'Agende pelo WhatsApp', 'calendar']],
  music_school: [['Violão', 'Para todas as idades', 'star'], ['Teclado', 'Do zero ao palco', 'sparkle'], ['Canto', 'Técnica vocal', 'heart'], ['Aula experimental', 'Pelo WhatsApp', 'calendar']],
  dance_school: [['Dança', 'Ritmos variados', 'star'], ['Turmas', 'Para todas as idades', 'heart'], ['Horários', 'Manhã, tarde e noite', 'clock'], ['Aula experimental', 'Pelo WhatsApp', 'calendar']],
  gym: [['Musculação', 'Equipamentos completos', 'dumbbell'], ['Funcional', 'Treinos dinâmicos', 'star'], ['Aulas coletivas', 'Para todos os níveis', 'heart'], ['Aula experimental', 'Agende pelo WhatsApp', 'calendar']],
  hotel: [['Quartos', 'Confortáveis e limpos', 'bed'], ['Café da manhã', 'Para começar bem', 'coffee'], ['Wi-Fi', 'Em todo o espaço', 'wifi'], ['Reserva direta', 'Pelo WhatsApp', 'calendar']],
  lawyer: [['Consultoria', 'Orientação clara', 'briefcase'], ['Contratos', 'Segurança nos acordos', 'check'], ['Família', 'Atendimento humano', 'heart'], ['Consulta', 'Agende pelo WhatsApp', 'calendar']],
  accountant: [['Abertura de empresa', 'Do jeito certo', 'briefcase'], ['Imposto de Renda', 'Sem dor de cabeça', 'check'], ['Contabilidade', 'Mensal e organizada', 'book'], ['MEI', 'Suporte completo', 'star']],
  estate_agent: [['Venda', 'Imóveis selecionados', 'star'], ['Locação', 'Com segurança', 'check'], ['Avaliação', 'Do seu imóvel', 'briefcase'], ['Visitas', 'Agende pelo WhatsApp', 'calendar']],
  shop: [['Novidades', 'Chegando toda semana', 'sparkle'], ['Ofertas', 'Promoções da semana', 'tag'], ['Pagamento', 'Pix e cartão', 'card'], ['Entrega', 'Na região', 'truck']],
  service: [['Atendimento', 'Personalizado', 'briefcase'], ['Orçamento', 'Sem compromisso', 'check'], ['Prazos', 'Combinados e cumpridos', 'clock'], ['Contato', 'Direto pelo WhatsApp', 'wa']]
};
const SERV_ALIAS = { pub: 'bar', nightclub: 'bar', biergarten: 'bar', food_court: 'fast_food', confectionery: 'bakery', pastry: 'bakery', chocolate: 'bakery', deli: 'butcher',
  beauty_salon: 'beauty', cosmetics: 'beauty', massage: 'beauty', clinic: 'doctors', pet_grooming: 'pet', vehicle_inspection: 'car_repair', car_parts: 'car_repair', motorcycle: 'car_repair',
  childcare: 'kindergarten', fitness_centre: 'gym', sports_centre: 'gym', guest_house: 'hotel', hostel: 'hotel', motel: 'hotel', apartment: 'hotel', tax_advisor: 'accountant', notary: 'lawyer' };
const GROUP_SERV = { 'Comida': 'restaurant', 'Beleza': 'beauty', 'Saúde': 'doctors', 'Pets': 'pet', 'Automotivo': 'car_repair', 'Lojas': 'shop', 'Serviços': 'service',
  'Hospedagem': 'hotel', 'Educação': 'language_school', 'Academias': 'gym' };

/* ---------- Ícones (traço, grade 24x24) ---------- */
const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3 2',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  check: 'M5 12.5l4.2 4.2L19 7',
  utensils: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2.5-3 6s1 5 3 5M17 3v18',
  coffee: 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5c0 1.5 1 1.5 1 3M12.5 3.5c0 1.5 1 1.5 1 3',
  bread: 'M6 20V11a4 4 0 0 1-1-7.5C6 3 8 3 12 3s6 0 7 .5A4 4 0 0 1 18 11v9z',
  cake: 'M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3.5 1 5 0M12 12V8M12 5.5v.01',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  scissors: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.1 7.6L20 18M8.1 16.4L20 6',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z',
  cross: 'M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9z',
  tooth: 'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 8 .3 2.5 1 5.5 2.5 5.5S9.5 17 12 17s2.5 4 4.5 4 2.2-3 2.5-5.5c.5-3.5 2-5 2-8C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z',
  paw: 'M8.5 9.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM15.5 9.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM5 13.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM19 13.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM12 12c-3 0-5.5 3.5-5.5 5.5 0 1.7 1.5 2.5 3 2.5 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.5 0 3-.8 3-2.5 0-2-2.5-5.5-5.5-5.5z',
  car: 'M3 15.5V13l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15.5zM4 12.5h16M7 20v-3M17 20v-3',
  wrench: 'M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.7l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  briefcase: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  bed: 'M3 18V7M3 14h18v4M21 18v-5a3 3 0 0 0-3-3h-8v4M6.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  wifi: 'M4.5 10a11 11 0 0 1 15 0M7.8 13.4a6 6 0 0 1 8.4 0M11.3 17h1.4',
  cap: 'M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5M22 9v6',
  book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4',
  dumbbell: 'M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  camera: 'M4 7h3l2-2.5h6L17 7h3v12H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  star: 'M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  wa: 'M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z'
};
const WA_HANDSET = 'M9.2 7.4c.3-.3.8-.3 1 .1l.9 1.8c.2.3.1.7-.2 1l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.3-.3.7-.3 1-.2l1.8.9c.4.2.4.7.1 1l-.8.8c-.6.6-1.5.8-2.3.4-2.3-1-4.2-2.9-5.2-5.2-.4-.8-.2-1.7.4-2.3z';
const PATHS = {};
function path(d) { return PATHS[d] || (PATHS[d] = new Path2D(d)); }
function icon(g, name, x, y, size, color, lw) {
  if (!ICONS[name]) name = 'check';
  g.save(); g.translate(x, y); g.scale(size / 24, size / 24);
  g.strokeStyle = color; g.lineWidth = lw || 2; g.lineCap = 'round'; g.lineJoin = 'round';
  g.stroke(path(ICONS[name]));
  if (name === 'wa') { g.fillStyle = color; g.fill(path(WA_HANDSET)); }
  g.restore();
}

/* ---------- Ajudantes de desenho ---------- */
const fnt = (w, s, fam) => w + ' ' + s + 'px ' + (fam || BODY);
function rr(g, x, y, w, h, r) {
  g.beginPath();
  const q = Math.max(0, Math.min(r, w / 2, h / 2));
  g.moveTo(x + q, y); g.arcTo(x + w, y, x + w, y + h, q); g.arcTo(x + w, y + h, x, y + h, q);
  g.arcTo(x, y + h, x, y, q); g.arcTo(x, y, x + w, y, q); g.closePath();
}
function wrap(g, text, maxW, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = []; let cur = '';
  for (const w0 of words) {
    let w = w0;
    const test = cur ? cur + ' ' + w : w;
    if (g.measureText(test).width <= maxW) { cur = test; continue; }
    if (cur) lines.push(cur);
    cur = w;
    while (g.measureText(cur).width > maxW && cur.length > 2) {
      let i = cur.length - 1;
      while (i > 1 && g.measureText(cur.slice(0, i) + '-').width > maxW) i--;
      lines.push(cur.slice(0, i) + '-'); cur = cur.slice(i);
    }
  }
  if (cur) lines.push(cur);
  if (maxLines && lines.length > maxLines) {
    const out = lines.slice(0, maxLines); let last = out[maxLines - 1];
    while (last.length > 1 && g.measureText(last + '…').width > maxW) last = last.slice(0, -1);
    out[maxLines - 1] = last.replace(/[\s,.;:-]+$/, '') + '…';
    return out;
  }
  return lines;
}
function fitLines(g, text, maxW, sizes, weight, fam, maxLines) {
  for (const s of sizes) {
    g.font = fnt(weight, s, fam);
    const ls = wrap(g, text, maxW);
    if (ls.length <= maxLines) return { size: s, lines: ls };
  }
  const s = sizes[sizes.length - 1]; g.font = fnt(weight, s, fam);
  return { size: s, lines: wrap(g, text, maxW, maxLines) };
}
function txt(g, s, x, y, font, color, align) { g.font = font; g.fillStyle = color; g.textAlign = align || 'left'; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); }
function ellip(g, s, maxW) { s = String(s || ''); if (g.measureText(s).width <= maxW) return s; while (s.length > 1 && g.measureText(s + '…').width > maxW) s = s.slice(0, -1); return s + '…'; }
function cover(g, img, x, y, w, h) {
  const iw = img.width, ih = img.height; if (!iw || !ih) return;
  const s = Math.max(w / iw, h / ih), sw = w / s, sh = h / s;
  g.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t) => { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const easeBack = (t) => { t = clamp01(t); const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const prog = (t, a, b) => clamp01((t - a) / (b - a));

/* ---------- Conteúdo do site a partir do lead ---------- */
function bairroOf(l) {
  if (l.bairro) return l.bairro;
  const a = String(l.addr || l.addrGuess || '');
  return a.includes(' · ') ? a.split(' · ').pop().trim() : '';
}
function servicesFor(l) {
  const g = l.group && THEME[l.group] ? l.group : 'Serviços';
  let key = SERV_ALIAS[l.cv] || l.cv;
  if (!SERV[key]) key = GROUP_SERV[g];
  const list = SERV[key].map(([t, d, i]) => ({ t, d, i }));
  if (g === 'Comida' && l.cuisine) {
    const c = String(l.cuisine).split(',')[0].trim();
    if (c) list[0] = { t: c.charAt(0).toUpperCase() + c.slice(1), d: 'A especialidade da casa', i: THEME[g].icon };
  }
  return list;
}
function hoursRows(h) {
  if (!h) return [];
  return String(h).split(' · ').slice(0, 4).map((part) => {
    const m = part.match(/^([^\d]*?[A-Za-zÀ-ú.])\s+(\d.*|fechado.*)$/);
    return m ? [m[1].trim(), m[2].replace(/(\d)-(\d)/g, '$1–$2')] : [part, ''];
  });
}
function model(l, ctx, o) {
  const grp = l.group && THEME[l.group] ? l.group : 'Serviços';
  const th = THEME[grp];
  const bairro = bairroOf(l);
  const region = bairro || l.city || '';
  const extras = Array.isArray(l.extras) ? l.extras : [];
  const feats = extras.slice(0, 3);
  if (feats.length < 3 && (l.phones || []).some((p) => p.wa)) feats.push('Atende no WhatsApp');
  if (feats.length < 3) feats.push('Fácil de achar no Google');
  if (feats.length < 3) feats.push('Funciona no celular');
  const addrBase = l.addr ? l.addr.replace(' · ', ', ') : (l.addrGuess ? 'Perto de ' + l.addrGuess.replace(' · ', ', ') : '');
  const about = [l.name + (region ? ' fica em ' + region + (l.city && bairro ? ', ' + l.city : '') + '.' : '.'), th.about];
  if (extras.includes('Entrega')) about.push('Fazemos entregas na região.');
  return {
    name: l.name, ini: l.ini || String(l.name || '?').slice(0, 2).toUpperCase(), cat: l.cat || 'Negócio', group: grp, th,
    pal: PALETTES[o.pal], label: [l.cat, bairro].filter(Boolean).join(' · '),
    tagline: o.tagline, cta: o.cta, services: servicesFor(l), feats: feats.slice(0, 3),
    about: about.join(' '), hours: hoursRows(l.hours),
    address: [addrBase, l.city].filter(Boolean).join(', ') || region || 'Endereço da empresa',
    phone: (l.phones && l.phones[0] && l.phones[0].display) || '', ig: (l.ig && l.ig.h) || '',
    by: ctx.by, nome: ctx.nome, photos: (o.photos || []).map((p) => p.bmp || p)
  };
}

/* ---------- O site de exemplo, desenhado numa página alta ---------- */
function renderPage(d) {
  const MAXH = 3600;
  const c = document.createElement('canvas'); c.width = PW * PS; c.height = MAXH * PS;
  const g = c.getContext('2d'); g.scale(PS, PS);
  const P = d.pal; const A = {};
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, PW, MAXH);
  let y = 0;

  // faixa de prévia
  g.fillStyle = '#111317'; g.fillRect(0, 0, PW, 26);
  txt(g, 'Prévia criada por ' + d.by, PW / 2, 17.5, fnt(600, 11), 'rgba(255,255,255,.8)', 'center');
  y = 26;

  // cabeçalho
  g.beginPath(); g.arc(37, y + 30, 17, 0, Math.PI * 2); g.fillStyle = P.p; g.fill();
  txt(g, d.ini, 37, y + 34.5, fnt(700, 13, HEAD), P.on, 'center');
  g.font = fnt(700, 15, HEAD); txt(g, ellip(g, d.name, 250), 64, y + 35, fnt(700, 15, HEAD), '#14161A');
  icon(g, 'menu', PW - 44, y + 18, 24, '#14161A', 2);
  g.fillStyle = '#ECECEC'; g.fillRect(0, y + 59, PW, 1);
  y += 60;

  // destaque (hero)
  const heroH = 440, hy = y;
  if (d.photos[0]) {
    cover(g, d.photos[0], 0, hy, PW, heroH);
    const gr = g.createLinearGradient(0, hy, 0, hy + heroH);
    gr.addColorStop(0, 'rgba(0,0,0,.15)'); gr.addColorStop(0.45, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,.82)');
    g.fillStyle = gr; g.fillRect(0, hy, PW, heroH);
  } else {
    const gr = g.createLinearGradient(0, hy, PW, hy + heroH);
    gr.addColorStop(0, P.d); gr.addColorStop(1, P.p);
    g.fillStyle = gr; g.fillRect(0, hy, PW, heroH);
    g.save(); g.beginPath(); g.rect(0, hy, PW, heroH); g.clip();
    g.globalAlpha = 0.22; g.fillStyle = P.a;
    g.beginPath(); g.arc(PW - 40, hy + 70, 120, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 0.12; g.beginPath(); g.arc(PW + 10, hy + 150, 190, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 0.16; icon(g, d.th.icon, PW - 150, hy + 24, 120, '#FFFFFF', 1.4);
    g.restore();
    const sh = g.createLinearGradient(0, hy + heroH * 0.4, 0, hy + heroH);
    sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)');
    g.fillStyle = sh; g.fillRect(0, hy, PW, heroH);
  }
  const b2y = hy + heroH - 24 - 46, b1y = b2y - 12 - 50;
  g.font = fnt(400, 15); const tl = wrap(g, d.tagline, PW - 40, 2);
  const tagTop = b1y - 22 - tl.length * 21;
  const tf = fitLines(g, d.name, PW - 40, [36, 32, 28, 25], 700, HEAD, 3);
  const lh = Math.round(tf.size * 1.08);
  const titleTop = tagTop - 12 - tf.lines.length * lh;
  if (d.label) {
    g.font = fnt(600, 12); const lw = Math.min(PW - 40, g.measureText(d.label.toUpperCase()).width + 24);
    rr(g, 20, titleTop - 40, lw, 26, 13); g.fillStyle = 'rgba(255,255,255,.18)'; g.fill();
    g.font = fnt(600, 12); txt(g, ellip(g, d.label.toUpperCase(), lw - 24), 32, titleTop - 22.5, fnt(600, 12), '#FFFFFF');
  }
  tf.lines.forEach((s, i) => txt(g, s, 20, titleTop + (i + 1) * lh - 6, fnt(700, tf.size, HEAD), '#FFFFFF'));
  tl.forEach((s, i) => txt(g, s, 20, tagTop + (i + 1) * 21 - 5, fnt(400, 15), 'rgba(255,255,255,.9)'));
  rr(g, 20, b1y, PW - 40, 50, 25); g.fillStyle = WA_GREEN; g.fill();
  g.font = fnt(700, 15); const ctaT = ellip(g, d.cta, PW - 110); const cw = g.measureText(ctaT).width;
  icon(g, 'wa', PW / 2 - cw / 2 - 16, b1y + 14, 22, '#FFFFFF', 2);
  txt(g, ctaT, PW / 2 + 14, b1y + 30.5, fnt(700, 15), '#FFFFFF', 'center');
  rr(g, 20, b2y, PW - 40, 46, 23); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.5; g.stroke();
  icon(g, 'pin', PW / 2 - 62, b2y + 12, 20, '#FFFFFF', 2);
  txt(g, 'Como chegar', PW / 2 + 10, b2y + 28.5, fnt(600, 15), '#FFFFFF', 'center');
  A.cta = { x: 20, y: b1y, w: PW - 40, h: 50 };
  y = hy + heroH;

  // destaques rápidos
  g.fillStyle = P.l; g.fillRect(0, y, PW, 66);
  let fx = 20;
  g.font = fnt(600, 12.5);
  for (const f of d.feats) {
    const w = g.measureText(f).width + 40;
    if (fx + w > PW - 12) break;
    rr(g, fx, y + 16, w, 34, 17); g.fillStyle = '#FFFFFF'; g.fill(); g.strokeStyle = hexA(P.p, 0.25); g.lineWidth = 1; g.stroke();
    icon(g, 'check', fx + 10, y + 25, 16, P.p, 2.4);
    txt(g, f, fx + 30, y + 37.5, fnt(600, 12.5), '#1C1F24');
    fx += w + 8;
  }
  y += 66;

  // serviços / cardápio
  A.services = y;
  y += 34;
  txt(g, d.th.servLabel, 20, y, fnt(700, 12), P.p); y += 30;
  txt(g, d.th.servTitle, 20, y, fnt(700, 25, HEAD), '#14161A'); y += 22;
  const cw2 = (PW - 40 - 12) / 2, ch = 128;
  d.services.slice(0, 4).forEach((s, i) => {
    const cx = 20 + (i % 2) * (cw2 + 12), cy = y + Math.floor(i / 2) * (ch + 12);
    g.save(); g.shadowColor = 'rgba(15,20,30,.08)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
    rr(g, cx, cy, cw2, ch, 16); g.fillStyle = '#FFFFFF'; g.fill(); g.restore();
    rr(g, cx, cy, cw2, ch, 16); g.strokeStyle = '#ECEAE6'; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.arc(cx + 34, cy + 34, 19, 0, Math.PI * 2); g.fillStyle = P.l; g.fill();
    icon(g, s.i, cx + 23, cy + 23, 22, P.p, 2);
    g.font = fnt(700, 14.5); const t1 = wrap(g, s.t, cw2 - 28, 2);
    t1.forEach((t, k) => txt(g, t, cx + 14, cy + 78 + k * 18, fnt(700, 14.5), '#14161A'));
    g.font = fnt(400, 12); const t2 = wrap(g, s.d, cw2 - 28, 1);
    t2.forEach((t) => txt(g, t, cx + 14, cy + 78 + t1.length * 18 + 4, fnt(400, 12), '#6A6F78'));
  });
  y += 2 * ch + 12 + 34;

  // fotos (só se a pessoa colocou)
  const gal = d.photos.slice(1, 4);
  A.gallery = null;
  if (gal.length) {
    A.gallery = y;
    txt(g, 'FOTOS', 20, y + 12, fnt(700, 12), P.p);
    txt(g, 'Venha conhecer', 20, y + 44, fnt(700, 25, HEAD), '#14161A');
    let gy = y + 64;
    const tile = (img, x, yy, w, h) => { g.save(); rr(g, x, yy, w, h, 16); g.clip(); cover(g, img, x, yy, w, h); g.restore(); };
    if (gal.length === 1) { tile(gal[0], 20, gy, PW - 40, 230); gy += 230; }
    else if (gal.length === 2) { tile(gal[0], 20, gy, cw2, 200); tile(gal[1], 20 + cw2 + 12, gy, cw2, 200); gy += 200; }
    else { tile(gal[0], 20, gy, PW - 40, 210); tile(gal[1], 20, gy + 222, cw2, 150); tile(gal[2], 20 + cw2 + 12, gy + 222, cw2, 150); gy += 372; }
    y = gy + 34;
  }

  // sobre
  A.about = y;
  g.font = fnt(400, 14.5); const ab = wrap(g, d.about, PW - 80, 7);
  const nameL = (g.font = fnt(700, 22, HEAD), wrap(g, d.name, PW - 80, 2));
  const boxH = 40 + 20 + nameL.length * 27 + 12 + ab.length * 22 + 26;
  rr(g, 20, y, PW - 40, boxH, 20); g.fillStyle = P.l; g.fill();
  txt(g, 'SOBRE', 40, y + 36, fnt(700, 12), P.p);
  nameL.forEach((s, i) => txt(g, s, 40, y + 66 + i * 27, fnt(700, 22, HEAD), '#14161A'));
  ab.forEach((s, i) => txt(g, s, 40, y + 66 + nameL.length * 27 + 8 + i * 22, fnt(400, 14.5), '#3A3F47'));
  y += boxH + 28;

  // horário e endereço
  A.info = y;
  if (d.hours.length) {
    const hh = 64 + d.hours.length * 34 + 8;
    rr(g, 20, y, PW - 40, hh, 18); g.strokeStyle = '#E6E3DD'; g.lineWidth = 1; g.stroke();
    icon(g, 'clock', 38, y + 20, 22, P.p, 2);
    txt(g, 'Horário de funcionamento', 70, y + 37, fnt(700, 15), '#14161A');
    d.hours.forEach(([a, b], i) => {
      const ry = y + 64 + i * 34;
      g.fillStyle = '#F0EEEA'; g.fillRect(38, ry - 6, PW - 76, 1);
      g.font = fnt(600, 14); txt(g, ellip(g, a, 140), 38, ry + 18, fnt(600, 14), '#2A2E35');
      g.font = fnt(400, 14); txt(g, ellip(g, b, 170), PW - 38, ry + 18, fnt(400, 14), '#2A2E35', 'right');
    });
    y += hh + 16;
  }
  const mapH = 150, mh = mapH + 120;
  rr(g, 20, y, PW - 40, mh, 18); g.strokeStyle = '#E6E3DD'; g.lineWidth = 1; g.stroke();
  g.save(); rr(g, 20, y, PW - 40, mapH, 18); g.clip();
  g.fillStyle = '#E8ECE3'; g.fillRect(20, y, PW - 40, mapH);
  g.fillStyle = '#D5E5CB'; g.beginPath(); g.ellipse(80, y + 120, 70, 40, -0.3, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineCap = 'round';
  g.lineWidth = 12; g.beginPath(); g.moveTo(10, y + 60); g.bezierCurveTo(140, y + 40, 220, y + 110, PW, y + 85); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(235, y - 10); g.lineTo(205, y + mapH + 10); g.stroke();
  g.beginPath(); g.moveTo(40, y + mapH + 5); g.lineTo(150, y - 5); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(20, y + 115); g.lineTo(PW, y + 128); g.stroke();
  g.restore();
  const px = PW / 2 + 10, py = y + 70;
  g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 8; g.shadowOffsetY = 3;
  g.beginPath(); g.moveTo(px, py + 26); g.bezierCurveTo(px - 4, py + 14, px - 18, py + 6, px - 18, py - 8);
  g.arc(px, py - 8, 18, Math.PI, 0); g.bezierCurveTo(px + 18, py + 6, px + 4, py + 14, px, py + 26); g.closePath();
  g.fillStyle = P.p; g.fill(); g.restore();
  g.beginPath(); g.arc(px, py - 8, 7, 0, Math.PI * 2); g.fillStyle = '#FFFFFF'; g.fill();
  icon(g, 'pin', 38, y + mapH + 18, 20, P.p, 2);
  g.font = fnt(600, 14); const ad = wrap(g, d.address, PW - 110, 2);
  ad.forEach((s, i) => txt(g, s, 66, y + mapH + 33 + i * 19, fnt(600, 14), '#14161A'));
  rr(g, 38, y + mh - 50, 150, 36, 18); g.strokeStyle = P.p; g.lineWidth = 1.5; g.stroke();
  txt(g, 'Abrir no mapa', 113, y + mh - 27, fnt(700, 13), P.p, 'center');
  y += mh + 34;

  // contato
  A.contact = y;
  const ctH = d.phone ? 250 : 220;
  g.fillStyle = P.d; g.fillRect(0, y, PW, ctH);
  g.save(); g.beginPath(); g.rect(0, y, PW, ctH); g.clip(); g.globalAlpha = 0.25; g.fillStyle = P.p;
  g.beginPath(); g.arc(PW - 30, y + 30, 110, 0, Math.PI * 2); g.fill(); g.restore();
  txt(g, 'FALE COM A GENTE', 20, y + 44, fnt(700, 12), P.a);
  txt(g, 'Atendimento pelo WhatsApp', 20, y + 78, fnt(700, 23, HEAD), '#FFFFFF');
  let cy2 = y + 96;
  if (d.phone) { icon(g, 'phone', 20, cy2 + 2, 20, 'rgba(255,255,255,.85)', 2); txt(g, d.phone, 50, cy2 + 18, fnt(600, 17), '#FFFFFF'); cy2 += 34; }
  else cy2 += 6;
  rr(g, 20, cy2 + 10, PW - 40, 52, 26); g.fillStyle = WA_GREEN; g.fill();
  icon(g, 'wa', PW / 2 - 92, cy2 + 25, 22, '#FFFFFF', 2);
  txt(g, 'Chamar no WhatsApp', PW / 2 + 14, cy2 + 42, fnt(700, 15.5), '#FFFFFF', 'center');
  A.cta2 = { x: 20, y: cy2 + 10, w: PW - 40, h: 52 };
  y += ctH;

  // rodapé
  g.fillStyle = '#0C0D10'; g.fillRect(0, y, PW, 120);
  g.font = fnt(700, 16, HEAD); txt(g, ellip(g, d.name, PW - 40), 20, y + 42, fnt(700, 16, HEAD), '#FFFFFF');
  if (d.ig) { icon(g, 'instagram', 20, y + 56, 18, 'rgba(255,255,255,.7)', 2); txt(g, d.ig, 46, y + 70, fnt(500, 13), 'rgba(255,255,255,.75)'); }
  txt(g, '© ' + new Date().getFullYear() + ' ' + d.name, 20, y + 100, fnt(400, 12), 'rgba(255,255,255,.45)');
  y += 120;

  const out = document.createElement('canvas'); out.width = PW * PS; out.height = Math.ceil(y * PS);
  out.getContext('2d').drawImage(c, 0, 0);
  const sc = (v) => (v == null ? null : v * PS);
  return { canvas: out, height: y * PS, a: { services: sc(A.services), gallery: sc(A.gallery), about: sc(A.about), info: sc(A.info), contact: sc(A.contact) },
    cta: { x: A.cta.x * PS, y: A.cta.y * PS, w: A.cta.w * PS, h: A.cta.h * PS }, cta2: { x: A.cta2.x * PS, y: A.cta2.y * PS, w: A.cta2.w * PS, h: A.cta2.h * PS } };
}

/* ---------- O vídeo ---------- */
// celular grande (proporção 390 x 844) para o texto do site ficar legível no telefone de quem assiste
const SCR_W = 510, SCR_H = Math.round(510 * 844 / 390), BEZ = 16;
const PH_W = SCR_W + BEZ * 2, PH_H = SCR_H + BEZ * 2, PH_X = (W - PH_W) / 2, PH_Y = 126;
const K = SCR_W / (PW * PS);               // página (px) -> tela (px)
const VIEW = SCR_H / K;                     // altura visível da página, em px da página

function buildTimeline(R, d) {
  const maxS = Math.max(0, R.height - VIEW);
  const at = (v) => Math.min(maxS, Math.max(0, v));
  const stops = [{ y: 0, hold: 1.3, cap: 'Seu nome e sua marca em destaque', tap: 'cta' }];
  stops.push({ y: at(R.a.services - 40), hold: 1.4, cap: d.th.servLabel === 'CARDÁPIO' ? 'Cardápio organizado e bonito' : 'Serviços explicados de um jeito simples' });
  if (R.a.gallery != null) stops.push({ y: at(R.a.gallery - 40), hold: 1.3, cap: 'As fotos de vocês em destaque' });
  stops.push({ y: at(R.a.info - 60), hold: 1.3, cap: d.hours.length ? 'Horário e endereço fáceis de achar' : 'Endereço e mapa fáceis de achar' });
  stops.push({ y: maxS, hold: 1.4, cap: 'O cliente chama com um toque', tap: 'cta2' });
  // distribui o tempo entre 3,1 s e 13,6 s
  const T0 = 3.1, T1 = 13.3;
  const holds = stops.reduce((s, x) => s + x.hold, 0) + 0.7;   // +0,7 s do toque no botão
  const move = (T1 - T0 - holds) / (stops.length - 1);
  let t = T0; const kf = [];
  stops.forEach((s, i) => {
    const hold = s.hold + (i === 0 ? 0.7 : 0);
    kf.push({ t0: t, t1: t + hold, y: s.y, cap: s.cap, tap: s.tap });
    t += hold;
    if (i < stops.length - 1) t += move;
  });
  return { kf, move };
}
function scrollAt(TL, t) {
  const kf = TL.kf;
  if (t <= kf[0].t1) return kf[0].y;
  for (let i = 0; i < kf.length - 1; i++) {
    const a = kf[i], b = kf[i + 1];
    if (t >= a.t1 && t <= b.t0) return a.y + (b.y - a.y) * easeInOut((t - a.t1) / (b.t0 - a.t1));
    if (t >= b.t0 && t <= b.t1) return b.y;
  }
  return kf[kf.length - 1].y;
}

function makeScene(d) {
  const R = renderPage(d);
  const TL = buildTimeline(R, d);
  const P = d.pal;
  // fundo fixo (desenhado uma vez)
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  const b = bg.getContext('2d');
  b.fillStyle = P.d; b.fillRect(0, 0, W, H);
  if (d.photos[0]) {   // com foto: a capa desfocada e escurecida vira o fundo
    b.save(); if ('filter' in b) b.filter = 'blur(18px)'; cover(b, d.photos[0], -40, -40, W + 80, H + 80); b.restore();
    b.fillStyle = hexA(P.d, 0.72); b.fillRect(0, 0, W, H);
  }
  const rg = b.createRadialGradient(W * 0.5, H * 0.36, 40, W * 0.5, H * 0.36, 760);
  rg.addColorStop(0, hexA(P.p, d.photos[0] ? 0.35 : 0.55)); rg.addColorStop(1, hexA(P.p, 0));
  b.fillStyle = rg; b.fillRect(0, 0, W, H);
  const vg = b.createLinearGradient(0, H * 0.7, 0, H);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)');
  b.fillStyle = vg; b.fillRect(0, 0, W, H);
  return { d, R, TL, bg, P };
}

function drawFrame(g, t, S) {
  const { d, R, TL, P } = S;
  g.save();
  g.drawImage(S.bg, 0, 0);

  // abertura
  if (t < 3.0) {
    const out = easeInOut(prog(t, 2.2, 2.9));
    g.save(); g.globalAlpha = 1 - out; g.translate(0, -140 * out);
    const ap = easeOut(prog(t, 0.05, 0.6));
    g.globalAlpha *= ap;
    g.font = fnt(700, 24); const pt = 'PRÉVIA DO SITE'; const pw = g.measureText(pt).width + 48;
    rr(g, (W - pw) / 2, 330 - 20 * (1 - ap), pw, 50, 25); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
    txt(g, pt, W / 2, 364 - 20 * (1 - ap), fnt(700, 22), P.a, 'center');
    g.globalAlpha = (1 - out);
    const ms = easeBack(prog(t, 0.0, 0.55));
    if (ms > 0) {
      g.save(); g.translate(W / 2, 480); g.scale(ms, ms);
      g.beginPath(); g.arc(0, 0, 62, 0, Math.PI * 2); g.fillStyle = P.p; g.fill();
      g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.25)'; g.stroke();
      txt(g, d.ini, 0, 15, fnt(700, 44, HEAD), P.on, 'center');
      g.restore();
    }
    const np = easeOut(prog(t, 0.25, 0.95));
    const tf = fitLines(g, d.name, W - 120, [74, 64, 56, 48], 700, HEAD, 3);
    const lh = tf.size * 1.08;
    g.globalAlpha = (1 - out) * np;
    tf.lines.forEach((s, i) => txt(g, s, W / 2, 640 + i * lh + 30 * (1 - np), fnt(700, tf.size, HEAD), '#FFFFFF', 'center'));
    const sp = easeOut(prog(t, 0.65, 1.25));
    g.globalAlpha = (1 - out) * sp;
    const sy = 640 + tf.lines.length * lh + 34;
    txt(g, 'Veja como poderia ficar', W / 2, sy + 20 * (1 - sp), fnt(500, 34), 'rgba(255,255,255,.82)', 'center');
    txt(g, 'o site de vocês', W / 2, sy + 46 + 20 * (1 - sp), fnt(500, 34), 'rgba(255,255,255,.82)', 'center');
    g.restore();
  }

  // celular com o site rolando
  if (t > 2.2 && t < 14.2) {
    const enter = easeOut(prog(t, 2.2, 3.1));
    const leave = easeInOut(prog(t, 13.4, 14.1));
    const oy = (1 - enter) * (H - PH_Y + 40) + leave * 60;
    const sc = 1 - 0.12 * leave;
    g.save(); g.globalAlpha = 1 - leave;
    g.translate(W / 2, PH_Y + PH_H / 2 + oy); g.scale(sc, sc); g.translate(-W / 2, -(PH_Y + PH_H / 2));
    // corpo
    g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 50; g.shadowOffsetY = 24;
    rr(g, PH_X, PH_Y, PH_W, PH_H, 74); g.fillStyle = '#0B0B0E'; g.fill(); g.restore();
    rr(g, PH_X + 1.5, PH_Y + 1.5, PH_W - 3, PH_H - 3, 72.5); g.strokeStyle = '#34343A'; g.lineWidth = 3; g.stroke();
    // tela
    const sx = PH_X + BEZ, sy = PH_Y + BEZ;
    g.save(); rr(g, sx, sy, SCR_W, SCR_H, 58); g.clip();
    const scrollY = scrollAt(TL, t);
    const srcH = Math.min(VIEW, R.height - scrollY);
    g.drawImage(R.canvas, 0, scrollY, PW * PS, srcH, sx, sy, SCR_W, srcH * K);
    // toque no botão
    for (const k of TL.kf) {
      if (!k.tap) continue;
      const tp = prog(t, k.t0 + 0.35, k.t0 + 1.05);
      if (tp <= 0 || tp >= 1) continue;
      const rc = R[k.tap];
      const cx = sx + (rc.x + rc.w * 0.62) * K, cy = sy + (rc.y + rc.h / 2 - scrollY) * K;
      g.beginPath(); g.arc(cx, cy, 14 + 46 * easeOut(tp), 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,' + (0.45 * (1 - tp)) + ')'; g.fill();
      g.beginPath(); g.arc(cx, cy, 16, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,' + (0.85 * (1 - tp * 0.6)) + ')'; g.fill();
    }
    // barra de status e ilha
    g.fillStyle = 'rgba(255,255,255,.96)'; g.fillRect(sx, sy, SCR_W, 46);
    txt(g, '9:41', sx + 40, sy + 31, fnt(600, 17), '#111111');
    rr(g, sx + SCR_W - 82, sy + 18, 26, 13, 4); g.strokeStyle = '#111'; g.lineWidth = 1.6; g.stroke();
    rr(g, sx + SCR_W - 80, sy + 20, 18, 9, 2); g.fillStyle = '#111'; g.fill();
    for (let i = 0; i < 4; i++) { g.fillStyle = '#111'; g.fillRect(sx + SCR_W - 118 + i * 6, sy + 30 - (i + 1) * 3, 4, (i + 1) * 3); }
    rr(g, sx + SCR_W / 2 - 58, sy + 12, 116, 32, 16); g.fillStyle = '#0B0B0E'; g.fill();
    rr(g, sx + SCR_W / 2 - 66, sy + SCR_H - 14, 132, 5, 3); g.fillStyle = 'rgba(0,0,0,.55)'; g.fill();
    g.restore();
    g.restore();

    // legendas
    for (const k of TL.kf) {
      const a = easeOut(prog(t, k.t0 - 0.15, k.t0 + 0.35)) * (1 - easeInOut(prog(t, k.t1 + 0.05, k.t1 + 0.45)));
      if (a <= 0.01) continue;
      g.save(); g.globalAlpha = a * (1 - leave);
      g.font = fnt(700, 27); const cw = Math.min(W - 60, g.measureText(k.cap).width + 76);
      const cx = (W - cw) / 2, cy = 32 + 12 * (1 - a);
      if (a > 0.35) { g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 20; g.shadowOffsetY = 6; }
      rr(g, cx, cy, cw, 62, 31); g.fillStyle = '#FFFFFF'; g.fill(); g.shadowColor = 'transparent';
      g.beginPath(); g.arc(cx + 33, cy + 31, 9, 0, Math.PI * 2); g.fillStyle = P.p === '#13233F' ? '#C2541B' : P.p; g.fill();
      txt(g, ellip(g, k.cap, cw - 76), cx + 52, cy + 41, fnt(700, 27), '#14161A');
      g.restore();
    }
  }

  // final
  if (t > 14.0) {
    const p1 = easeOut(prog(t, 14.15, 14.8)), p2 = easeOut(prog(t, 14.45, 15.1)), p3 = easeOut(prog(t, 14.8, 15.45));
    g.save();
    g.globalAlpha = p1; txt(g, 'Gostou?', W / 2, 470 + 30 * (1 - p1), fnt(700, 104, HEAD), P.a, 'center');
    g.globalAlpha = p2;
    g.font = fnt(600, 40); const l2 = wrap(g, 'Esse pode ser o site de vocês.', W - 140, 2);
    l2.forEach((s, i) => txt(g, s, W / 2, 560 + i * 52 + 24 * (1 - p2), fnt(600, 40), '#FFFFFF', 'center'));
    g.globalAlpha = p3;
    const by = d.by; g.font = fnt(700, 32, HEAD); const bw = Math.min(W - 80, g.measureText(by).width + 120);
    rr(g, (W - bw) / 2, 760 + 20 * (1 - p3), bw, 84, 42); g.fillStyle = '#FFFFFF'; g.fill();
    g.beginPath(); g.arc((W - bw) / 2 + 42, 802 + 20 * (1 - p3), 20, 0, Math.PI * 2); g.fillStyle = P.p === '#13233F' ? '#C2541B' : P.p; g.fill();
    txt(g, ellip(g, by, bw - 100), (W - bw) / 2 + 74, 814 + 20 * (1 - p3), fnt(700, 32, HEAD), '#14161A');
    const fala = d.nome ? 'Fale com ' + d.nome : 'Sites para negócios da região';
    txt(g, fala, W / 2, 910 + 20 * (1 - p3), fnt(500, 30), 'rgba(255,255,255,.85)', 'center');
    g.globalAlpha = p3 * 0.6;
    txt(g, 'Prévia ilustrativa, sem compromisso.', W / 2, H - 60, fnt(500, 24), '#FFFFFF', 'center');
    g.restore();
  }
  g.restore();
}

/* ---------- Gravação (MP4) ---------- */
function loadScriptOnce(src) {
  return new Promise((res, rej) => {
    if (document.querySelector('script[data-src="' + src + '"]')) { res(); return; }
    const s = document.createElement('script'); s.src = src; s.dataset.src = src;
    s.onload = () => res(); s.onerror = () => rej(new Error('não carregou ' + src));
    document.head.appendChild(s);
  });
}
async function pickCodec() {
  if (!('VideoEncoder' in window) || !('VideoFrame' in window)) return null;
  for (const codec of ['avc1.4d0028', 'avc1.42e028', 'avc1.640028', 'avc1.42001f']) {
    const c = { codec, width: W, height: H, bitrate: 4_500_000, framerate: FPS, avc: { format: 'avc' } };
    try { const r = await VideoEncoder.isConfigSupported(c); if (r && r.supported) return c; } catch (e) { /* tenta o próximo */ }
  }
  return null;
}
async function recordWebCodecs(S, config, onProgress) {
  await loadScriptOnce('mp4-muxer.js');
  const muxer = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: W, height: H, frameRate: FPS }, fastStart: 'in-memory' });
  let failure = null;
  const enc = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => { failure = e; } });
  enc.configure(config);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const total = Math.round(DUR * FPS);
  for (let i = 0; i < total; i++) {
    drawFrame(g, i / FPS, S);
    const fr = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    enc.encode(fr, { keyFrame: i % (FPS * 2) === 0 });
    fr.close();
    if (failure) throw failure;
    while (enc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 4));
    if (i % 6 === 0) { onProgress(i / total); await new Promise((r) => setTimeout(r, 0)); }
  }
  await enc.flush(); enc.close();
  if (failure) throw failure;
  muxer.finalize();
  onProgress(1);
  return new Blob([muxer.target.buffer], { type: 'video/mp4' });
}
function recordRealtime(S, onProgress) {
  return new Promise((resolve, reject) => {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const types = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
    const mime = types.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
    if (!mime) { reject(new Error('este navegador não grava vídeo')); return; }
    const rec = new MediaRecorder(cv.captureStream(FPS), { mimeType: mime, videoBitsPerSecond: 4_500_000 });
    const parts = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
    rec.onstop = () => resolve(new Blob(parts, { type: mime.split(';')[0] }));
    rec.onerror = (e) => reject(e.error || new Error('falha na gravação'));
    drawFrame(g, 0, S);
    rec.start(250);
    const t0 = performance.now();
    const tick = () => {
      const t = (performance.now() - t0) / 1000;
      drawFrame(g, Math.min(t, DUR), S); onProgress(Math.min(1, t / DUR));
      if (t < DUR) requestAnimationFrame(tick); else rec.stop();
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- Tela do gerador ---------- */
const CSS = `
.pv-ov{position:fixed;inset:0;z-index:3000;background:rgba(10,16,28,.62);display:grid;place-items:center;padding:16px}
.pv-card{width:min(1080px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.35);color:var(--ink,#13233F)}
.pv-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:20px 24px 12px;border-bottom:1px solid var(--line2,#EFE7D8);position:sticky;top:0;background:#fff;z-index:2}
.pv-head h2{margin:0;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif}
.pv-head p{margin:4px 0 0;color:var(--muted,#5E6B80);font-size:14px}
.pv-x{width:44px;height:44px;border-radius:12px;border:1px solid var(--line,#E6DDCB);background:#fff;font-size:22px;line-height:1;cursor:pointer;flex:none}
.pv-body{display:grid;grid-template-columns:minmax(260px,340px) 1fr;gap:24px;padding:20px 24px 24px}
.pv-stage{display:flex;flex-direction:column;gap:10px;align-items:center}
.pv-canvas,.pv-video{width:100%;max-width:340px;aspect-ratio:9/16;border-radius:16px;background:#0B0B0E;display:block}
.pv-stage .btn{width:100%;max-width:340px;justify-content:center}
.pv-side{display:flex;flex-direction:column;gap:18px;min-width:0}
.pv-sec h3{margin:0 0 8px;font:700 16px/1.3 Inter,sans-serif}
.pv-sec h3 span{font-weight:500;color:var(--muted,#5E6B80)}
.pv-drop{border:2px dashed #D9CFBC;border-radius:14px;padding:16px;text-align:center;color:var(--muted,#5E6B80);font-size:14px;line-height:1.5;background:var(--soft,#F7F3EA)}
.pv-drop.over{border-color:var(--accent,#C2541B);background:#FFF4EC}
.pv-drop button{border:0;background:none;color:var(--blue-ink,#1D4E89);font-weight:700;text-decoration:underline;cursor:pointer;padding:0;font-size:14px}
.pv-thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.pv-th{position:relative;width:88px;height:88px;border-radius:12px;overflow:hidden;border:2px solid transparent;cursor:pointer;padding:0;background:#eee}
.pv-th img{width:100%;height:100%;object-fit:cover;display:block}
.pv-th.cover{border-color:var(--accent,#C2541B)}
.pv-th small{position:absolute;left:4px;bottom:4px;background:rgba(0,0,0,.65);color:#fff;font-size:11px;font-weight:700;padding:1px 6px;border-radius:6px}
.pv-th .rm{position:absolute;top:4px;right:4px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:15px;line-height:26px;cursor:pointer;padding:0}
.pv-hint{margin:8px 0 0;font-size:13px;color:var(--muted,#5E6B80);line-height:1.5}
.pv-fld{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
.pv-fld label{font-size:13px;font-weight:600}
.pv-fld input{min-height:44px;border:1px solid var(--line,#E6DDCB);border-radius:10px;padding:0 12px;font-size:15px}
.pv-sw{display:flex;flex-wrap:wrap;gap:8px}
.pv-sw button{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px 0 6px;border-radius:999px;border:1px solid var(--line,#E6DDCB);background:#fff;font-size:13px;font-weight:600;cursor:pointer}
.pv-sw button i{width:28px;height:28px;border-radius:50%;display:block}
.pv-sw button[aria-checked="true"]{border-color:var(--ink,#13233F);box-shadow:inset 0 0 0 1px var(--ink,#13233F)}
.pv-gen{width:100%;justify-content:center;min-height:50px;font-size:16px}
.pv-bar{height:10px;border-radius:5px;background:#EFE7D8;overflow:hidden;margin-top:10px}
.pv-bar i{display:block;height:100%;width:0;background:var(--accent,#C2541B);transition:width .15s}
.pv-prog{font-size:13px;color:var(--muted,#5E6B80);margin-top:6px}
.pv-done{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.pv-done .btns{display:flex;flex-wrap:wrap;gap:8px}
.pv-msg{background:var(--soft,#F7F3EA);border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.5}
.pv-msg p{margin:6px 0 10px}
.pv-claude{border-top:1px solid var(--line2,#EFE7D8);padding-top:14px;font-size:14px;color:var(--muted,#5E6B80);line-height:1.5}
.pv-claude button{border:0;background:none;color:var(--blue-ink,#1D4E89);font-weight:700;text-decoration:underline;cursor:pointer;padding:0;font-size:14px}
.pv-err{color:#9A2A10;font-weight:600;font-size:14px}
@media (max-width:760px){.pv-body{grid-template-columns:1fr}.pv-ov{padding:0}.pv-card{border-radius:0;max-height:100vh;height:100%}}
`;
function slug(s) { return String(s || 'empresa').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'empresa'; }
function escH(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

let current = null;
function close() {
  if (!current) return;
  cancelAnimationFrame(current.raf); current.raf = 0;
  if (current.url) URL.revokeObjectURL(current.url);
  for (const p of current.thumbsUrls) URL.revokeObjectURL(p);
  document.removeEventListener('paste', current.onPaste);
  document.removeEventListener('keydown', current.onKey, true);
  current.el.remove();
  if (current.back && current.back.focus) current.back.focus();
  current = null;
}

async function open(l, ctx) {
  close();
  if (!document.getElementById('pv-css')) { const st = document.createElement('style'); st.id = 'pv-css'; st.textContent = CSS; document.head.appendChild(st); }
  const grp = l.group && THEME[l.group] ? l.group : 'Serviços';
  const th = THEME[grp];
  const region = bairroOf(l) || l.city || '';
  const st = { photos: [], pal: th.pal, tagline: th.tag(region), cta: th.cta };
  const palOpts = [th.pal, 10, 6, 4, 7].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);
  const el = document.createElement('div');
  el.className = 'pv-ov';
  el.innerHTML =
    '<div class="pv-card" role="dialog" aria-modal="true" aria-labelledby="pv-t">' +
    '<div class="pv-head"><div><h2 id="pv-t">Prévia do site em vídeo</h2><p>' + escH(l.name) + ' · ' + escH(l.cat || grp) + '</p></div><button type="button" class="pv-x" aria-label="Fechar">×</button></div>' +
    '<div class="pv-body">' +
    '<div class="pv-stage"><canvas class="pv-canvas" width="' + W + '" height="' + H + '" aria-label="Prévia do vídeo"></canvas><video class="pv-video" controls playsinline hidden></video>' +
    '<button type="button" class="btn ghost pv-play">Ver animação</button></div>' +
    '<div class="pv-side">' +
    '<section class="pv-sec"><h3>1. Fotos da empresa <span>(opcional)</span></h3>' +
    '<div class="pv-drop" tabindex="0">Arraste as fotos para cá, cole com Ctrl+V ou <button type="button" class="pv-pick">escolha no computador</button><input type="file" accept="image/*" multiple hidden></div>' +
    '<div class="pv-thumbs"></div>' +
    '<p class="pv-hint">Abra o Instagram ou o Google da empresa, salve de 1 a 4 fotos e coloque aqui. A primeira vira a capa; clique numa foto para ela virar a capa. Sem fotos, o vídeo usa uma arte com as cores do ramo.</p></section>' +
    '<section class="pv-sec"><h3>2. Texto e cores</h3>' +
    '<div class="pv-fld"><label for="pv-tag">Frase de destaque</label><input id="pv-tag" maxlength="60"></div>' +
    '<div class="pv-fld"><label for="pv-cta">Texto do botão principal</label><input id="pv-cta" maxlength="28"></div>' +
    '<div class="pv-sw" role="radiogroup" aria-label="Cores do site">' + palOpts.map((i) => '<button type="button" role="radio" data-pal="' + i + '" aria-checked="' + (i === st.pal) + '"><i style="background:linear-gradient(135deg,' + PALETTES[i].d + ' 0 50%,' + PALETTES[i].p + ' 50%)"></i>' + PALETTES[i].n + '</button>').join('') + '</div></section>' +
    '<section class="pv-sec"><h3>3. Vídeo</h3>' +
    '<button type="button" class="btn dark pv-gen">Gerar vídeo</button>' +
    '<div class="pv-run" hidden><div class="pv-bar"><i></i></div><div class="pv-prog" aria-live="polite">Gravando… 0%</div></div>' +
    '<div class="pv-done" hidden><div class="btns"><a class="btn dark pv-dl" download>Baixar vídeo</a><button type="button" class="btn sand pv-share" hidden>Compartilhar</button></div>' +
    '<div class="pv-msg"><b>Mensagem para mandar junto</b><p class="pv-msgt"></p><button type="button" class="btn ghost pv-copy">Copiar mensagem</button></div></div>' +
    '<p class="pv-err" hidden></p></section>' +
    '<section class="pv-claude">Quer uma prévia ainda mais caprichada, com pesquisa no Instagram e no Google da empresa? <button type="button" class="pv-ask">Copiar pedido para o Claude</button></section>' +
    '</div></div></div>';
  document.body.appendChild(el);
  const $q = (s) => el.querySelector(s);
  current = { el, raf: 0, url: null, thumbsUrls: [], back: document.activeElement, scene: null, playing: false };
  const me = current;
  $q('#pv-tag').value = st.tagline; $q('#pv-cta').value = st.cta;
  $q('.pv-msgt').textContent = ctx.msgVideo || '';

  try { await Promise.all(['700 30px "Space Grotesk"', '400 15px Inter', '500 15px Inter', '600 15px Inter', '700 15px Inter'].map((f) => document.fonts.load(f))); } catch (e) { /* usa a fonte do sistema */ }
  if (current !== me) return;

  const cv = $q('.pv-canvas'); const g = cv.getContext('2d');
  const rebuild = () => { me.scene = makeScene(model(l, ctx, st)); if (!me.playing) drawFrame(g, 4.0, me.scene); resetDone(); };
  let tmr = 0; const soon = () => { clearTimeout(tmr); tmr = setTimeout(rebuild, 250); };
  function resetDone() { $q('.pv-done').hidden = true; $q('.pv-video').hidden = true; cv.hidden = false; }
  rebuild();

  // animação na tela
  const stop = () => { me.playing = false; cancelAnimationFrame(me.raf); $q('.pv-play').textContent = 'Ver animação'; };
  $q('.pv-play').addEventListener('click', () => {
    if (me.playing) { stop(); return; }
    $q('.pv-video').hidden = true; cv.hidden = false;
    me.playing = true; $q('.pv-play').textContent = 'Parar animação';
    const t0 = performance.now();
    const tick = () => {
      if (!me.playing || current !== me) return;
      const t = ((performance.now() - t0) / 1000) % DUR;
      drawFrame(g, t, me.scene); me.raf = requestAnimationFrame(tick);
    };
    me.raf = requestAnimationFrame(tick);
  });

  // fotos
  const thumbs = $q('.pv-thumbs');
  function renderThumbs() {
    for (const u of me.thumbsUrls) URL.revokeObjectURL(u);
    me.thumbsUrls = st.photos.map((p) => URL.createObjectURL(p.file));
    thumbs.innerHTML = st.photos.map((p, i) => '<div class="pv-th' + (i === 0 ? ' cover' : '') + '" role="button" tabindex="0" data-i="' + i + '" aria-label="' + (i === 0 ? 'Foto de capa' : 'Usar esta foto como capa') + '"><img alt="" src="' + me.thumbsUrls[i] + '">' + (i === 0 ? '<small>Capa</small>' : '') + '<button type="button" class="rm" data-rm="' + i + '" aria-label="Tirar esta foto">×</button></div>').join('');
  }
  async function addFiles(files) {
    const err = $q('.pv-err'); err.hidden = true;
    for (const f of Array.from(files || [])) {
      if (!/^image\//.test(f.type)) continue;
      if (st.photos.length >= 4) { err.textContent = 'Dá para usar até 4 fotos.'; err.hidden = false; break; }
      try { const bmp = await createImageBitmap(f); st.photos.push({ file: f, bmp }); }
      catch (e) { err.textContent = 'Não consegui abrir “' + f.name + '”. Use fotos em JPG ou PNG.'; err.hidden = false; }
    }
    renderThumbs(); soon();
  }
  thumbs.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-rm]');
    if (rm) { e.stopPropagation(); st.photos.splice(Number(rm.dataset.rm), 1); renderThumbs(); soon(); return; }
    const th2 = e.target.closest('[data-i]'); if (!th2) return;
    const i = Number(th2.dataset.i); if (i > 0) { const [p] = st.photos.splice(i, 1); st.photos.unshift(p); renderThumbs(); soon(); }
  });
  const drop = $q('.pv-drop'), inp = drop.querySelector('input');
  $q('.pv-pick').addEventListener('click', () => inp.click());
  inp.addEventListener('change', () => { addFiles(inp.files); inp.value = ''; });
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); });
  me.onPaste = (e) => {
    const files = Array.from((e.clipboardData && e.clipboardData.files) || []).filter((f) => /^image\//.test(f.type));
    if (files.length) { e.preventDefault(); addFiles(files); }
  };
  document.addEventListener('paste', me.onPaste);

  // texto e cores
  $q('#pv-tag').addEventListener('input', (e) => { st.tagline = e.target.value.trim() || th.tag(region); soon(); });
  $q('#pv-cta').addEventListener('input', (e) => { st.cta = e.target.value.trim() || th.cta; soon(); });
  $q('.pv-sw').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pal]'); if (!b) return;
    st.pal = Number(b.dataset.pal);
    el.querySelectorAll('.pv-sw [data-pal]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    soon();
  });

  // gerar o vídeo
  $q('.pv-gen').addEventListener('click', async () => {
    const btn = $q('.pv-gen'), run = $q('.pv-run'), bar = $q('.pv-bar i'), lab = $q('.pv-prog'), err = $q('.pv-err');
    clearTimeout(tmr); me.scene = makeScene(model(l, ctx, st)); stop();
    btn.disabled = true; err.hidden = true; resetDone(); run.hidden = false;
    const onP = (p) => { bar.style.width = Math.round(p * 100) + '%'; lab.textContent = 'Gravando… ' + Math.round(p * 100) + '%'; };
    try {
      const cfg = await pickCodec();
      let blob;
      if (cfg) blob = await recordWebCodecs(me.scene, cfg, onP);
      else { lab.textContent = 'Gravando em tempo real (16 s). Deixe esta janela aberta.'; blob = await recordRealtime(me.scene, onP); }
      if (current !== me) return;
      const ext = blob.type.includes('mp4') ? 'mp4' : 'webm';
      if (me.url) URL.revokeObjectURL(me.url);
      me.url = URL.createObjectURL(blob);
      const v = $q('.pv-video'); drawFrame(g, 4.0, me.scene);
      try { v.poster = cv.toDataURL('image/jpeg', 0.8); } catch (e) { /* sem capa */ }
      v.src = me.url; v.hidden = false; cv.hidden = true;
      const dl = $q('.pv-dl'); dl.href = me.url; dl.download = 'previa-' + slug(l.name) + '.' + ext;
      dl.textContent = 'Baixar vídeo (' + ext.toUpperCase() + ', ' + (blob.size / 1048576).toFixed(1).replace('.', ',') + ' MB)';
      const file = new File([blob], dl.download, { type: blob.type });
      const sh = $q('.pv-share');
      sh.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
      sh.onclick = async () => { try { await navigator.share({ files: [file], text: ctx.msgVideo || '' }); } catch (e) { /* cancelado */ } };
      $q('.pv-done').hidden = false; run.hidden = true;
      if (ext !== 'mp4') { err.textContent = 'Este navegador só grava em WEBM. Para mandar no WhatsApp, prefira gerar no Edge ou no Chrome atualizados.'; err.hidden = false; }
      if (ctx.onDone) ctx.onDone();
    } catch (e) {
      run.hidden = true; err.textContent = 'Não consegui gravar o vídeo (' + (e && e.message ? e.message : e) + ').'; err.hidden = false;
    } finally { btn.disabled = false; }
  });
  $q('.pv-copy').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(ctx.msgVideo || ''); e.target.textContent = 'Copiada'; } catch (er) { e.target.textContent = 'Não deu para copiar'; }
  });

  // pedido caprichado para o Claude
  $q('.pv-ask').addEventListener('click', async (e) => {
    const phones = (l.phones || []).map((p) => p.display + (p.wa ? ' (WhatsApp)' : '')).join(', ');
    const linhas = [
      'Quero uma prévia caprichada de site para mandar para este negócio' + (ctx.by ? ' (eu sou da ' + ctx.by + ')' : '') + ':',
      '- Nome: ' + l.name, '- Ramo: ' + (l.cat || grp),
      '- Endereço: ' + ([l.addr || (l.addrGuess ? 'perto de ' + l.addrGuess : ''), l.city].filter(Boolean).join(', ') || 'não informado'),
      '- Telefone: ' + (phones || 'não informado'),
      '- Instagram: ' + ((l.ig && l.ig.url) || 'não encontrado'),
      '- Horário: ' + (l.hours || 'não informado'),
      (l.extras && l.extras.length ? '- Mais informações: ' + l.extras.join(', ') : ''),
      '- No mapa: https://www.google.com/maps/search/?api=1&query=' + l.lat.toFixed(6) + ',' + l.lon.toFixed(6),
      '',
      '1. Pesquise a empresa no Google e no Instagram para entender o que eles fazem e o estilo deles.',
      '2. Monte uma prévia de site moderna para eles, marcada como "Prévia", com os serviços certos do ramo.',
      '3. Grave um vídeo vertical curto mostrando o site no celular, para eu mandar no WhatsApp.',
      '4. Escreva 3 mensagens curtas e diferentes para eu mandar junto.'
    ].filter((x) => x !== '');
    try { await navigator.clipboard.writeText(linhas.join('\n')); e.target.textContent = 'Pedido copiado: cole numa conversa nova com o Claude'; window.open('https://claude.ai/new', '_blank', 'noopener'); }
    catch (er) { e.target.textContent = 'Não deu para copiar'; }
  });

  // fechar
  $q('.pv-x').addEventListener('click', close);
  el.addEventListener('mousedown', (e) => { if (e.target === el) close(); });
  me.onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  document.addEventListener('keydown', me.onKey, true);
  $q('.pv-x').focus();
}

window.LeadsPrevia = { open, close, _test: { makeScene, model, drawFrame, renderPage, W, H, FPS, DUR, PALETTES, THEME } };
})();
