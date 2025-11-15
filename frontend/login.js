// Neon purple login JS (compatible with backend)
const API_URL = "http://localhost:4000";
const form = document.getElementById('loginForm');
const alertBox = document.getElementById('alert');
const btnOpenRegister = document.getElementById('btnOpenRegister');
const modalRegister = document.getElementById('modalRegister');
const closeRegister = document.getElementById('closeRegister');
const formRegister = document.getElementById('formRegister');
const registerAlert = document.getElementById('registerAlert');

function showAlert(el, msg, error=true){
  el.textContent = msg;
  el.style.display = 'block';
  el.className = 'alert ' + (error ? 'alert-error' : 'alert-success');
}

form && form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  alertBox.style.display='none';
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();
  if(!email || !senha){ showAlert(alertBox,'Preencha email e senha'); return; }
  try{
    const res = await fetch(`${API_URL}/api/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,senha})});
    const data = await res.json();
    if(!res.ok){ showAlert(alertBox, data.message || 'Erro no login'); return; }
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    window.location.href = 'dashboard.html';
  }catch(err){ console.error(err); showAlert(alertBox,'Erro ao conectar ao servidor'); }
});

// modal register handlers
btnOpenRegister && btnOpenRegister.addEventListener('click', ()=> modalRegister.setAttribute('aria-hidden','false'));
closeRegister && closeRegister.addEventListener('click', ()=> modalRegister.setAttribute('aria-hidden','true'));
document.getElementById('cancelRegister')?.addEventListener('click', ()=> modalRegister.setAttribute('aria-hidden','true'));
formRegister?.addEventListener('submit', async (e)=> {
  e.preventDefault();
  registerAlert.style.display='none';
  const nome = document.getElementById('regNome').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const senha = document.getElementById('regSenha').value.trim();
  const tipo = document.getElementById('regTipo').value;
  const categoria_id = document.getElementById('regCategoria')?.value;
  const valor_hora = document.getElementById('regValorHora')?.value;
  if(!nome || !email || !senha || !tipo){ showAlert(registerAlert,'Preencha os campos obrigatórios'); return; }
  try{
    const payload = {nome,email,senha,eh_prestador: tipo==='prestador',categoria_id: tipo==='prestador'?Number(categoria_id):null,valor_hora: tipo==='prestador'?Number(valor_hora):null};
    const res = await fetch(`${API_URL}/api/auth/register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const data = await res.json();
    if(!res.ok){ showAlert(registerAlert,data.message||'Erro ao cadastrar'); return; }
    showAlert(registerAlert,'Conta criada com sucesso', false);
    setTimeout(()=>{ modalRegister.setAttribute('aria-hidden','true'); formRegister.reset(); },900);
  }catch(err){ console.error(err); showAlert(registerAlert,'Erro ao conectar ao servidor'); }
});

// show/hide prestador area
document.getElementById('regTipo')?.addEventListener('change',(e)=>{
  document.getElementById('areaPrestador').style.display = e.target.value==='prestador' ? 'block' : 'none';
});

// load categories
(async function loadCats(){
  try{
    const res = await fetch(`${API_URL}/api/categorias`);
    const data = await res.json();
    const sel = document.getElementById('regCategoria');
    if(!sel) return;
    sel.innerHTML = '<option value="">Selecione...</option>';
    data.forEach(c => { sel.innerHTML += `<option value="${c.id}">${c.nome}</option>`});
  }catch(err){ console.warn('Erro carregando categorias',err); sel && (sel.innerHTML='<option>Erro</option>'); }
})();
