/* =========================================================
   Bendita — beleza, natureza & moda circular
   Dados e regras da agenda.
   Modo demonstração: tudo fica salvo no navegador (localStorage).
   Para colocar no ar de verdade, troque as funções carregar/salvar
   pelo Firebase (mesma base dos outros catálogos da TF Solutions).
   ========================================================= */

const BENDITA_CHAVE = 'bendita_demo_v1';

const BENDITA_PADRAO = {
  config: {
    nome: 'Bendita',
    whatsapp: '5551999760620',            // WhatsApp que recebe os pedidos (conferir com a dona)
    endereco: 'Rua Marquesa de Santos – Sítio Ipiranga, Cachoeirinha/RS',
    mapa: 'https://maps.google.com/?q=Rua+Marquesa+de+Santos,+S%C3%ADtio+Ipiranga,+Cachoeirinha+RS',
    instagram: 'https://instagram.com/bendita_container',
    pix: '(51) 99976-0620',
    pixNome: 'Bendita',
    diasAFrente: 21,                        // quantos dias aparecem na agenda
    intervalo: 30,                          // de quantos em quantos minutos começa um horário
    almoco: ['12:00', '13:00'],
    // 0=domingo ... 6=sábado  (null = fechado)
    horarios: {
      0: null,
      1: null,
      2: ['09:00', '18:00'],
      3: ['09:00', '18:00'],
      4: ['09:00', '18:00'],
      5: ['09:00', '18:00'],
      6: ['09:00', '16:00']
    },
    senha: '1234'
  },

  // agenda: 'beleza' = olhar, rosto e cabelo | 'unhas' = manicure e pedicure (agenda separada)
  servicos: [
    { id: 'cilios', nome: 'Extensão de cílios', icone: '👁️', dur: 120, preco: 'a partir de R$ 90', sinal: 30, agenda: 'beleza',
      desc: 'Olhar marcante e natural, fio a fio ou volume, feito com calma e cuidado.',
      opcoes: [
        { nome: 'Fio a fio', preco: 'R$ 130' },
        { nome: 'Volume brasileiro', preco: 'R$ 150' },
        { nome: 'Volume russo', preco: 'R$ 170' },
        { nome: 'Manutenção', preco: 'R$ 90' }
      ],
      fotos: ['cilios-1', 'cilios-2'] },
    { id: 'design', nome: 'Design de sobrancelha', icone: '🌿', dur: 30, preco: 'a partir de R$ 35', sinal: 15, agenda: 'beleza',
      desc: 'Desenho pensado para o seu rosto, com acabamento que valoriza o olhar.',
      opcoes: [
        { nome: 'Design', preco: 'R$ 35' },
        { nome: 'Design com henna', preco: 'R$ 45' },
        { nome: 'Design + brow tint', preco: 'R$ 55' }
      ],
      fotos: ['design-antes-depois', 'brow-tint'] },
    { id: 'brow', nome: 'Brow lamination', icone: '✨', dur: 60, preco: 'a partir de R$ 85', sinal: 25, agenda: 'beleza',
      desc: 'Alinha e direciona os fios: sobrancelha mais volumosa, definida e natural.',
      fotos: ['brow-1', 'brow-2', 'brow-post'] },
    { id: 'epilacao', nome: 'Epilação egípcia', icone: '🧵', dur: 30, preco: 'a partir de R$ 15', sinal: 10, agenda: 'beleza',
      desc: 'Técnica milenar com fio de algodão. Tira o pelo pela raiz e dura de 20 a 30 dias.',
      opcoes: [
        { nome: 'Sobrancelha', preco: 'R$ 25' },
        { nome: 'Buço', preco: 'R$ 15' },
        { nome: 'Rosto inteiro', preco: 'R$ 50' }
      ],
      fotos: ['epilacao-1', 'epilacao-2'] },
    { id: 'alisamento', nome: 'Alisamentos', icone: '🍃', dur: 150, preco: 'a partir de R$ 150', sinal: 40, agenda: 'beleza',
      desc: 'Progressiva e alinhamento para fios lisos, leves e com brilho.',
      fotos: [] },
    { id: 'unhas', nome: 'Manicure e pedicure', icone: '💅', dur: 60, preco: 'a partir de R$ 30', sinal: 10, agenda: 'unhas',
      desc: 'Mãos e pés cuidados com carinho. Escolha mão, pé ou os dois.',
      opcoes: [
        { nome: 'Mão', preco: 'R$ 30' },
        { nome: 'Pé', preco: 'R$ 35' },
        { nome: 'Pé e mão', preco: 'R$ 60' }
      ],
      fotos: [] }
  ],

  // Garimpo da semana (moda circular) — peças únicas
  produtos: [
    { id: 'p1', nome: 'Blusa rosê manga bufante + short bordado', detalhe: 'Conjunto · tam. M · peça única', preco: 69.9, ativo: true, foto: 'garimpo-1' },
    { id: 'p2', nome: 'Blusa de renda coral', detalhe: 'Tam. P/M · peça única', preco: 39.9, ativo: true, foto: 'garimpo-2' },
    { id: 'p3', nome: 'Bolsa de crochê colorida', detalhe: 'Feita à mão · alça de corrente', preco: 59.9, ativo: true, foto: 'bolsa-croche' }
  ],

  agendamentos: [],
  bloqueios: []   // { id, data:'2026-11-10', inicio:'13:00'|null, fim:'15:00'|null, agenda:'beleza'|'unhas'|'todas', motivo }
};

/* ---------- carregar / salvar ---------- */
function benditaCarregar() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(BENDITA_CHAVE)); } catch (e) {}
  if (!d) { d = JSON.parse(JSON.stringify(BENDITA_PADRAO)); benditaExemplos(d); benditaSalvar(d); }
  return d;
}
function benditaSalvar(d) {
  try { localStorage.setItem(BENDITA_CHAVE, JSON.stringify(d)); } catch (e) {}
}
function benditaRestaurar() {
  try { localStorage.removeItem(BENDITA_CHAVE); } catch (e) {}
  return benditaCarregar();
}

/* ---------- telefone / WhatsApp (padrão TF) ---------- */
function soDigitosFone(v) {
  let n = String(v || '').replace(/\D/g, '');
  if (n.length > 11 && n.startsWith('55')) n = n.slice(2);
  return n.slice(0, 11);
}
function formatarFone(v) {
  const n = soDigitosFone(v);
  if (n.length <= 2) return n ? '(' + n : '';
  if (n.length <= 6) return '(' + n.slice(0, 2) + ') ' + n.slice(2);
  if (n.length <= 10) return '(' + n.slice(0, 2) + ') ' + n.slice(2, 6) + '-' + n.slice(6);
  return '(' + n.slice(0, 2) + ') ' + n.slice(2, 7) + '-' + n.slice(7);
}
function mascaraFone(input) { input.value = formatarFone(input.value); }
// celular=true → exige 11 dígitos com 9 depois do DDD; senão aceita fixo (10)
function foneValido(v, celular) {
  const n = soDigitosFone(v);
  if (celular) return n.length === 11 && n[2] === '9';
  return n.length === 11 ? n[2] === '9' : n.length === 10;
}

/* ---------- datas e horas ---------- */
const DIAS_SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const DIAS_CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function paraMin(h) { const [a, b] = h.split(':').map(Number); return a * 60 + b; }
function paraHora(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
function dataISO(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
function deISO(s) { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); }
function dataBonita(s) { const d = deISO(s); return DIAS_SEMANA[d.getDay()] + ', ' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); }
function duracaoTexto(min) { return min < 60 ? min + ' min' : (min % 60 ? Math.floor(min / 60) + 'h' + (min % 60) : (min / 60) + 'h'); }
function dinheiro(v) { return 'R$ ' + Number(v).toFixed(2).replace('.', ','); }

/* ---------- regras da agenda ---------- */
function benditaOcupacoes(d, data, agenda, ignorarId) {
  const lista = [];
  d.agendamentos.forEach(a => {
    if (a.data !== data || a.agenda !== agenda || a.status === 'cancelado' || a.id === ignorarId) return;
    lista.push([paraMin(a.hora), paraMin(a.hora) + a.dur]);
  });
  d.bloqueios.forEach(b => {
    if (b.data !== data || (b.agenda !== 'todas' && b.agenda !== agenda)) return;
    if (!b.inicio) lista.push([0, 24 * 60]);
    else lista.push([paraMin(b.inicio), paraMin(b.fim)]);
  });
  return lista;
}

/* Devolve os horários do dia: [{hora, livre}] — "livre=false" aparece como Reservado */
function benditaHorariosDoDia(d, data, servico) {
  const dt = deISO(data);
  const exp = d.config.horarios[dt.getDay()];
  if (!exp) return null; // fechado
  const abre = paraMin(exp[0]), fecha = paraMin(exp[1]);
  const alm = d.config.almoco ? [paraMin(d.config.almoco[0]), paraMin(d.config.almoco[1])] : null;
  const ocup = benditaOcupacoes(d, data, servico.agenda);
  const agora = new Date();
  const hoje = dataISO(agora) === data;
  const minAgora = agora.getHours() * 60 + agora.getMinutes() + 60; // pelo menos 1h de antecedência
  const res = [];
  for (let m = abre; m + servico.dur <= fecha; m += d.config.intervalo) {
    const fim = m + servico.dur;
    if (alm && m >= alm[0] && m < alm[1]) continue; // não começa no almoço
    if (hoje && m < minAgora) continue;
    const ocupado = ocup.some(([a, b]) => m >= a && m < b);
    if (ocupado) { res.push({ hora: paraHora(m), livre: false }); continue; }
    const naoCabe = ocup.some(([a, b]) => m < b && fim > a) || (alm && m < alm[1] && fim > alm[0]);
    if (naoCabe) continue;
    res.push({ hora: paraHora(m), livre: true });
  }
  return res;
}

function benditaDias(d, servico) {
  const dias = [];
  const base = new Date(); base.setHours(0, 0, 0, 0);
  for (let i = 0; i < d.config.diasAFrente; i++) {
    const dt = new Date(base); dt.setDate(base.getDate() + i);
    const iso = dataISO(dt);
    const hs = benditaHorariosDoDia(d, iso, servico);
    dias.push({ iso, dt, fechado: hs === null, livres: hs ? hs.filter(h => h.livre).length : 0 });
  }
  return dias;
}

function benditaCodigo() { return 'BD-' + Math.floor(1000 + Math.random() * 9000); }

/* ---------- mensagens de WhatsApp ---------- */
function linkWhats(numero, texto) {
  const n = String(numero).replace(/\D/g, '');
  return 'https://wa.me/' + (n.startsWith('55') ? n : '55' + n) + '?text=' + encodeURIComponent(texto);
}
function msgPedidoParaBendita(d, a) {
  const s = d.servicos.find(x => x.id === a.servicoId);
  return `Olá, Bendita! 🤎 Fiz um pedido de agendamento pelo site:\n\n` +
    `${s.icone} *${s.nome}${a.opcao ? ' – ' + a.opcao : ''}*\n` +
    `📅 ${dataBonita(a.data)} às ${a.hora} (${duracaoTexto(a.dur)})\n` +
    `👤 ${a.nome}\n📱 ${a.whats}\n` +
    (a.obs ? `📝 ${a.obs}\n` : '') +
    `\nCódigo: ${a.codigo}\nAguardo a confirmação 🌿`;
}
function msgConfirmarPedirSinal(d, a) {
  const s = d.servicos.find(x => x.id === a.servicoId);
  return `Olá, ${a.nome.split(' ')[0]}! Aqui é da ${d.config.nome} 🤎\n\n` +
    `Seu horário foi *pré-reservado*:\n${s.icone} ${s.nome}${a.opcao ? ' – ' + a.opcao : ''}\n📅 ${dataBonita(a.data)} às ${a.hora}\n\n` +
    `Para confirmar, faça o *sinal de ${dinheiro(a.sinal)}* pelo Pix:\n🔑 ${d.config.pix}\n(${d.config.pixNome})\n\n` +
    `Depois é só me mandar o comprovante por aqui. O sinal é descontado do valor no dia. Obrigada! 🌿\nCódigo: ${a.codigo}`;
}
function msgConfirmado(d, a) {
  const s = d.servicos.find(x => x.id === a.servicoId);
  return `Sinal recebido! ✅ Obrigada, ${a.nome.split(' ')[0]}!\n\n` +
    `Seu horário está *confirmado*:\n${s.icone} ${s.nome}${a.opcao ? ' – ' + a.opcao : ''}\n📅 ${dataBonita(a.data)} às ${a.hora}\n📍 ${d.config.endereco}\n\nTe esperamos no nosso cantinho! 🤎`;
}
function msgCancelado(d, a) {
  const s = d.servicos.find(x => x.id === a.servicoId);
  return `Olá, ${a.nome.split(' ')[0]}! Aqui é da ${d.config.nome}. Infelizmente não vamos conseguir te atender em ${dataBonita(a.data)} às ${a.hora} (${s.nome}). ` +
    `Posso te sugerir outro horário? Você também pode escolher um novo pelo nosso site. 🤎`;
}

/* ---------- exemplos para a demonstração ---------- */
function benditaExemplos(d) {
  const nomes = ['Maria Fernanda', 'Juliana Souza', 'Patrícia Lima', 'Carla Mendes', 'Roberta Alves', 'Simone Rocha', 'Luciana Prado', 'Ana Paula', 'Débora Martins', 'Fernanda Costa'];
  const base = new Date(); base.setHours(0, 0, 0, 0);
  let k = 0;
  const add = (diasDepois, hora, servicoId, status, opcao) => {
    const dt = new Date(base); dt.setDate(base.getDate() + diasDepois);
    if (!d.config.horarios[dt.getDay()]) return;
    const s = d.servicos.find(x => x.id === servicoId);
    const exp = d.config.horarios[dt.getDay()];
    const ini = paraMin(hora), fim = ini + s.dur;
    if (fim > paraMin(exp[1])) return;
    if (benditaOcupacoes(d, dataISO(dt), s.agenda).some(([a, b]) => ini < b && fim > a)) return;
    const nome = nomes[k++ % nomes.length];
    d.agendamentos.push({
      id: 'ex' + k, codigo: 'BD-' + (2100 + k * 37), servicoId, opcao: opcao || '', data: dataISO(dt), hora, dur: s.dur, agenda: s.agenda,
      nome, whats: '(51) 9' + (8100 + (k * 113) % 1900) + '-' + (1000 + (k * 271) % 9000), obs: '', sinal: s.sinal, status,
      criadoEm: Date.now() - (k * 3600 * 1000)
    });
  };
  const op = { cilios: 'Fio a fio', design: 'Design com henna', epilacao: 'Sobrancelha' };
  for (let i = 0; i < 12; i++) {
    const s1 = ['cilios', 'brow', 'alisamento'][i % 3];
    add(i, '09:00', s1, i < 2 ? 'confirmado' : (i % 4 === 0 ? 'sinal' : 'confirmado'), op[s1]);
    if (i % 2 === 0) add(i, '14:00', 'design', 'confirmado', 'Design');
    if (i % 3 === 1) add(i, '16:00', 'epilacao', 'confirmado', 'Sobrancelha');
    if (i % 2 === 1) add(i, '10:00', 'unhas', 'confirmado', 'Pé e mão');
  }
  // pedidos novos esperando a Bendita
  add(2, '15:00', 'cilios', 'novo', 'Volume brasileiro');
  add(3, '11:00', 'brow', 'novo');
  add(4, '13:00', 'unhas', 'novo', 'Mão');
  add(5, '16:30', 'design', 'sinal', 'Design + brow tint');
}
