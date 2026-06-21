const KEY = 'reveste_db_v1';
const SESSION = 'reveste_session';
const uid = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

const users = [
  { id:'u1', name:'Maria Oliveira', email:'maria@email.com', password:'123456', phone:'(85) 99999-1001', address:'Fortaleza, CE', avatar:'https://i.pravatar.cc/160?img=47', vats:120, createdAt:'2025-08-10', successfulDeals:8 },
  { id:'u2', name:'João Santos', email:'joao@email.com', password:'123456', phone:'(85) 99999-1002', address:'Caucaia, CE', avatar:'https://i.pravatar.cc/160?img=12', vats:75, createdAt:'2026-01-15', successfulDeals:3 },
];
const ads = [
  {id:'a1',ownerId:'u1',title:'Jaqueta jeans vintage',description:'Jaqueta oversized em ótimo estado, lavagem clara e sem defeitos.',category:'Jaqueta',size:'M',condition:'Bom',image:'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=900&q=80',mode:'Ambos',vats:35,status:'available',createdAt:'2026-06-12'},
  {id:'a2',ownerId:'u2',title:'Tênis casual branco',description:'Tênis confortável, usado poucas vezes. Higienizado e pronto para uso.',category:'Calçado',size:'G',condition:'Marcas de uso',image:'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',mode:'Troca',vats:42,status:'available',createdAt:'2026-06-10'},
  {id:'a3',ownerId:'u1',title:'Vestido floral midi',description:'Tecido leve, caimento fluido e estampa delicada. Perfeito para o verão.',category:'Vestido',size:'P',condition:'Novo',image:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80',mode:'Venda',vats:55,status:'available',createdAt:'2026-06-08'},
  {id:'a4',ownerId:'u2',title:'Camisa de linho areia',description:'Camisa de linho respirável, modelagem reta e cor neutra.',category:'Camisa',size:'M',condition:'Bom',image:'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=80',mode:'Ambos',vats:28,status:'available',createdAt:'2026-06-05'},
];
const seed = { users, ads, negotiations:[], messages:[], ratings:[{id:'r1',fromId:'u2',toId:'u1',negotiationId:'demo1',stars:9,comment:'Tudo certo e peça muito bem cuidada.',createdAt:'2026-05-02'}], vatHistory:[] };

export function loadDB(){
  try { const raw=localStorage.getItem(KEY); if(raw) return JSON.parse(raw); } catch { /* reinicia dados corrompidos */ }
  localStorage.setItem(KEY,JSON.stringify(seed)); return structuredClone(seed);
}
export const saveDB = (db) => localStorage.setItem(KEY,JSON.stringify(db));
export const getSession = () => localStorage.getItem(SESSION);
export const setSession = (id) => id ? localStorage.setItem(SESSION,id) : localStorage.removeItem(SESSION);
export const makeId = uid;
