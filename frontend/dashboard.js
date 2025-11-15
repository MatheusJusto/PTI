const API_URL = "http://localhost:4000";
const token = localStorage.getItem("token");
if(!token) location.href = "login.html";

document.getElementById('logout')?.addEventListener('click', ()=>{
  localStorage.clear();
  location.href = "login.html";
});

async function fetchWithAuth(url, opts = {}){
  opts.headers = opts.headers || {};
  opts.headers['Content-Type'] = opts.headers['Content-Type'] || 'application/json';
  opts.headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(url, opts);
  if(!res.ok) throw new Error('Erro');
  return res.json();
}

(async function init(){
  try{
    const nome = JSON.parse(localStorage.getItem('usuario')||'{}').nome || 'Usuário';
    document.getElementById('userName').textContent = nome;
    const disponiveis = await fetchWithAuth(`${API_URL}/api/solicitacoes/disponiveis`).catch(()=>[]);
    const minhas = await fetchWithAuth(`${API_URL}/api/solicitacoes/minhas`).catch(()=>[]);
    const propostas = await fetchWithAuth(`${API_URL}/api/propostas/minhas`).catch(()=>[]);
    const elDisp = document.getElementById('listaSolicitacoesDisponiveis');
    const elMinhas = document.getElementById('listaSolicitacoes');
    const elProps = document.getElementById('listaMinhasPropostas');
    elDisp.innerHTML = disponiveis.length ? disponiveis.map(s=>`<div class="item"><strong>${s.titulo||s.categoria?.nome||'Solicitação'}</strong><p>${(s.descricao||'').slice(0,120)}</p></div>`).join('') : '<div class="empty">Nenhuma solicitação disponível</div>';
    elMinhas.innerHTML = minhas.length ? minhas.map(s=>`<div class="item"><strong>${s.titulo||s.categoria?.nome||'Solicitação'}</strong><p>${(s.descricao||'').slice(0,120)}</p></div>`).join('') : '<div class="empty">Você não tem solicitações</div>';
    elProps.innerHTML = propostas.length ? propostas.map(p=>`<div class="item"><strong>R$ ${Number(p.valor||0).toFixed(2)}</strong><p>${(p.descricao||'').slice(0,120)}</p></div>`).join('') : '<div class="empty">Você não enviou propostas</div>';
  }catch(err){ console.error(err); }
})();
