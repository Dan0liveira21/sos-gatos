
const articles=[{"id": "kit", "icon": "▣", "title": "Kit de emergência", "desc": "Monte um kit básico para agir com mais segurança.", "bullets": ["Gaze estéril", "Soro fisiológico", "Luvas descartáveis", "Toalha limpa", "Caixa de transporte", "Telefone do veterinário"], "steps": ["Guarde tudo em uma caixa identificada.", "Revise prazos de validade.", "Mantenha a caixa acessível.", "Nunca inclua medicamentos sem orientação."], "attention": "O kit serve para apoio inicial, não para substituir atendimento veterinário.", "summary": "Preparação reduz o pânico e ajuda a agir com mais clareza."}, {"id": "cortes", "icon": "✚", "title": "Cortes e sangramentos", "desc": "O que fazer nos primeiros minutos.", "bullets": ["Mantenha o gato contido com cuidado", "Use gaze limpa", "Faça pressão suave e contínua", "Evite álcool e água oxigenada", "Observe profundidade e localização"], "steps": ["Cubra o ferimento com gaze.", "Faça pressão por alguns minutos.", "Evite retirar a gaze repetidamente.", "Procure atendimento se não parar ou se for profundo."], "attention": "Sangramento intenso, ferida profunda ou mordida exigem avaliação rápida.", "summary": "O objetivo inicial é controlar o sangramento sem causar mais dor."}, {"id": "queimaduras", "icon": "♨", "title": "Queimaduras", "desc": "Como resfriar a área sem piorar a lesão.", "bullets": ["Afaste a fonte de calor", "Use água corrente fresca", "Não aplique gelo", "Não use pomadas caseiras", "Evite romper bolhas"], "steps": ["Resfrie delicadamente a área.", "Cubra com gaze limpa e solta.", "Evite produtos sobre a pele.", "Procure atendimento veterinário."], "attention": "Queimaduras químicas, elétricas ou extensas são emergências.", "summary": "Resfriar rapidamente ajuda, mas a avaliação profissional continua necessária."}, {"id": "intoxicacao", "icon": "☠", "title": "Intoxicação", "desc": "Condutas seguras diante de suspeita de envenenamento.", "bullets": ["Retire o acesso ao produto", "Guarde a embalagem", "Não provoque vômito", "Evite oferecer leite ou comida", "Anote horário e quantidade possível"], "steps": ["Afaste o gato da substância.", "Use luvas se houver contato externo.", "Leve a embalagem ou foto do produto.", "Procure atendimento imediatamente."], "attention": "Não espere aparecerem sintomas. Algumas intoxicações evoluem rapidamente.", "summary": "A identificação do produto pode orientar o tratamento."}, {"id": "engasgo", "icon": "!", "title": "Engasgo", "desc": "Como reconhecer e agir sem manobras perigosas.", "bullets": ["Tosse intensa", "Tentativas de vomitar", "Boca aberta", "Salivação excessiva", "Dificuldade para respirar"], "steps": ["Mantenha o gato o mais calmo possível.", "Olhe a boca apenas se for seguro.", "Não empurre objetos para dentro.", "Procure atendimento imediatamente."], "attention": "Dificuldade respiratória é uma emergência. Não perca tempo com tentativas repetidas.", "summary": "Remover um objeto só é seguro quando ele está visível e facilmente acessível."}, {"id": "quedas", "icon": "↘", "title": "Quedas e traumas", "desc": "Cuidados ao mover o gato após um acidente.", "bullets": ["Evite movimentos bruscos", "Use uma base firme", "Observe respiração", "Procure sangramentos", "Mantenha o corpo alinhado"], "steps": ["Aproxime uma toalha ou superfície rígida.", "Mova o gato com o mínimo de manipulação.", "Coloque-o na caixa de transporte.", "Procure avaliação veterinária."], "attention": "Mesmo quando parece bem, um gato pode ter lesões internas.", "summary": "Após uma queda, observe e procure avaliação, especialmente em alturas maiores."}, {"id": "convulsoes", "icon": "≈", "title": "Convulsões", "desc": "Como proteger o gato durante o episódio.", "bullets": ["Afaste objetos perigosos", "Reduza luz e ruído", "Não segure a boca", "Não coloque objetos entre os dentes", "Cronometre o episódio"], "steps": ["Deixe espaço ao redor.", "Reduza estímulos.", "Registre a duração.", "Procure atendimento após o episódio."], "attention": "Convulsões longas, repetidas ou associadas a dificuldade respiratória são emergências.", "summary": "Durante a crise, segurança e tempo são mais importantes que contenção."}, {"id": "transporte", "icon": "▰", "title": "Transporte seguro", "desc": "Como levar o gato ao atendimento com menos risco.", "bullets": ["Use caixa de transporte", "Forre com toalha", "Evite apertar o corpo", "Mantenha ventilação", "Avise a clínica antes de chegar"], "steps": ["Prepare a caixa próxima ao gato.", "Use uma toalha para ajudar na contenção.", "Mantenha a caixa estável.", "Siga diretamente ao atendimento."], "attention": "Não transporte o gato solto no carro.", "summary": "Uma caixa firme protege o gato e também quem está dirigindo."}, {"id": "veterinario", "icon": "☎", "title": "Quando correr ao veterinário", "desc": "Sinais que não devem esperar.", "bullets": ["Dificuldade para respirar", "Sangramento intenso", "Desmaio ou fraqueza extrema", "Convulsão prolongada", "Suspeita de intoxicação", "Trauma importante"], "steps": ["Mantenha o gato seguro.", "Ligue para a clínica ou hospital.", "Informe o que aconteceu.", "Siga as orientações recebidas."], "attention": "Em emergências, priorize transporte seguro e atendimento profissional.", "summary": "Primeiros socorros ajudam a ganhar tempo, mas não substituem o veterinário."}];
const kitItems=["Gaze estéril","Soro fisiológico","Luvas descartáveis","Toalha limpa","Caixa de transporte","Contatos veterinários"];
const state={
 route:localStorage.getItem("sos_route")||"home",
 completed:JSON.parse(localStorage.getItem("sos_completed")||"[]"),
 kit:JSON.parse(localStorage.getItem("sos_kit")||"{}"),
 deferredPrompt:null
};
const app=document.getElementById("app"),backBtn=document.getElementById("backBtn"),installBtn=document.getElementById("installBtn"),toast=document.getElementById("toast");
function save(){localStorage.setItem("sos_completed",JSON.stringify(state.completed));localStorage.setItem("sos_kit",JSON.stringify(state.kit));}
function showToast(m){toast.textContent=m;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800)}
function nav(r){state.route=r;localStorage.setItem("sos_route",r);render()}
function activeNav(r){document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.route===r))}
function catScene(){return `<svg class="cat-svg" viewBox="0 0 520 280" aria-label="Gato seguro ao lado de uma caixa de primeiros socorros">
<ellipse cx="260" cy="245" rx="190" ry="20" fill="rgba(60,60,60,.10)"/>
<rect x="340" y="130" width="120" height="92" rx="18" fill="#FFFCFA"/>
<rect x="375" y="108" width="50" height="25" rx="10" fill="#F4B183"/>
<rect x="390" y="151" width="20" height="50" rx="5" fill="#D9656A"/>
<rect x="375" y="166" width="50" height="20" rx="5" fill="#D9656A"/>
<path d="M130 210c10-72 62-117 130-103 66 14 98 70 76 129H130z" fill="#DDA078"/>
<path d="M192 125l-22-53 45 38M282 116l48-39-23 60" fill="#DDA078" stroke="#C48762" stroke-width="7" stroke-linejoin="round"/>
<ellipse cx="253" cy="145" rx="58" ry="49" fill="#E8B18A"/>
<circle cx="231" cy="140" r="7" fill="#3C3C3C"/><circle cx="276" cy="140" r="7" fill="#3C3C3C"/>
<path d="M246 158l7 5 7-5M253 164q0 12-11 14M253 164q0 12 11 14" fill="none" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>
</svg>`}
function coverSvg(icon){return `<svg viewBox="0 0 500 250"><rect width="500" height="250" fill="#F8DDE3"/><circle cx="410" cy="55" r="90" fill="rgba(244,177,131,.55)"/><circle cx="70" cy="230" r="100" fill="rgba(255,252,250,.75)"/><text x="250" y="150" text-anchor="middle" font-size="86">${icon}</text></svg>`}
function articleCard(a){let done=state.completed.includes(a.id);return `<button class="article-card" onclick="nav('article:${a.id}')"><div class="circle-icon">${a.icon}</div><div class="article-meta"><h3>${a.title}</h3><p>${a.desc}</p>${done?'<span class="badge">Lido</span>':''}</div><div class="chev">›</div></button>`}
function render(){
 let article=state.route.startsWith("article:");
 backBtn.classList.toggle("hidden",!article);
 activeNav(article?"home":state.route);
 if(state.route==="home")home();else if(state.route==="emergency")emergency();else if(state.route==="kit")kit();else if(state.route==="settings")settings();else if(article)articlePage(state.route.split(":")[1]);else home();
 window.scrollTo({top:0,behavior:"smooth"});
}
function home(){
 app.innerHTML=`<section class="hero"><div class="hero-visual"><div class="cat-scene">${catScene()}</div></div><div class="hero-copy"><div class="eyebrow">Primeiros socorros</div><h1>SOS Gatos</h1><p>Orientações rápidas para agir com mais segurança até o atendimento veterinário.</p></div></section>
 <section class="section"><div class="alert-banner"><strong>Importante:</strong><p>Este aplicativo não substitui avaliação veterinária. Em caso de dúvida ou sinais graves, procure atendimento imediatamente.</p></div></section>
 <section class="section"><div class="feature-card"><div class="eyebrow">Acesso rápido</div><h2>É uma emergência?</h2><p>Veja os sinais que exigem atendimento sem demora.</p><div style="height:14px"></div><button class="danger-btn" onclick="nav('emergency')">Ver sinais de emergência</button></div></section>
 <section class="section"><div class="section-head"><div><h2>Guias rápidos</h2><p>Consulte a situação observada</p></div></div><div class="cards">${articles.map(articleCard).join("")}</div></section>`}
function emergency(){
 const items=[["Respiração","Dificuldade, boca aberta ou língua arroxeada","article:engasgo"],["Intoxicação","Contato ou ingestão de produto suspeito","article:intoxicacao"],["Sangramento","Fluxo intenso ou ferida profunda","article:cortes"],["Convulsão","Crise longa ou episódios repetidos","article:convulsoes"],["Trauma","Queda, atropelamento ou impacto forte","article:quedas"],["Fraqueza","Desmaio ou incapacidade de ficar em pé","article:veterinario"]];
 app.innerHTML=`<div class="eyebrow">Atendimento imediato</div><h1>Sinais de emergência</h1><p>Toque na situação para abrir a orientação correspondente.</p><section class="section"><div class="quick-grid">${items.map(x=>`<button class="emergency-card" onclick="nav('${x[2]}')"><span>!</span><h3>${x[0]}</h3><p>${x[1]}</p></button>`).join("")}</div></section>
 <section class="section"><div class="info-card danger"><h3>Não espere</h3><p>Se o gato estiver com dificuldade para respirar, inconsciente, convulsionando por muito tempo ou com sangramento intenso, siga diretamente para atendimento veterinário.</p></div></section>`}
function kit(){
 app.innerHTML=`<div class="eyebrow">Preparação</div><h1>Kit de emergência</h1><p>Marque os itens que você já possui em casa.</p><section class="section">${kitItems.map((x,i)=>`<div class="kit-card"><div class="row"><div><h3>${x}</h3><p>${i===5?'Inclua clínica, hospital 24h e transporte.':'Mantenha limpo, acessível e dentro da validade.'}</p></div><button class="check ${state.kit[x]?'done':''}" onclick="toggleKit('${x}')">${state.kit[x]?'✓':''}</button></div></div>`).join("")}</section>
 <div class="info-card soft"><h3>Dica</h3><p>Guarde o kit perto da caixa de transporte e revise tudo a cada poucos meses.</p></div>`}
function toggleKit(k){state.kit[k]=!state.kit[k];save();render();showToast(state.kit[k]?"Item marcado":"Item desmarcado")}
function settings(){app.innerHTML=`<div class="eyebrow">Aplicativo</div><h1>Ajustes</h1>
<div class="settings-card"><div class="row"><div><h3>Instalar aplicativo</h3><p>Adicione à tela inicial.</p></div><button class="top-action" onclick="triggerInstall()">＋</button></div></div>
<div class="settings-card"><div class="row"><div><h3>Funcionamento offline</h3><p>Conteúdo disponível após o primeiro acesso.</p></div><span class="badge">Ativo</span></div></div>
<div class="settings-card"><div class="row"><div><h3>Limpar dados</h3><p>Reinicia leituras e checklist.</p></div><button class="top-action" onclick="resetApp()">↻</button></div></div>
<div class="settings-card"><h3>Sobre</h3><p>Versão 1.0.0 · PWA mobile-first</p></div>`}
function articlePage(id){let a=articles.find(x=>x.id===id);if(!a)return nav("home");let done=state.completed.includes(id);
app.innerHTML=`<div class="article-cover">${coverSvg(a.icon)}</div><div class="article-header"><span class="badge">Guia rápido</span><h1>${a.title}</h1><p>${a.desc}</p></div>
<div class="info-card"><h2>O que observar</h2><ul class="list">${a.bullets.map(x=>`<li>✓ ${x}</li>`).join("")}</ul></div>
<div class="info-card"><h2>O que fazer</h2>${a.steps.map((x,i)=>`<div class="step"><div class="step-num">${i+1}</div><p>${x}</p></div>`).join("")}</div>
<div class="info-card danger"><h3>⚠ Atenção</h3><p>${a.attention}</p></div>
<div class="info-card soft"><h3>Resumo</h3><p>${a.summary}</p></div>
<button class="primary-btn" onclick="completeArticle('${id}')">${done?'✓ Conteúdo consultado':'Marcar como consultado'}</button>`}
function completeArticle(id){if(!state.completed.includes(id))state.completed.push(id);save();render();showToast("Conteúdo marcado")}
function resetApp(){if(confirm("Deseja limpar leituras e checklist?")){state.completed=[];state.kit={};save();home();showToast("Dados reiniciados")}}
backBtn.onclick=()=>nav("home");
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>nav(b.dataset.route));
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();state.deferredPrompt=e});
async function triggerInstall(){if(state.deferredPrompt){state.deferredPrompt.prompt();await state.deferredPrompt.userChoice;state.deferredPrompt=null}else showToast('Use “Adicionar à Tela de Início” no navegador.')}
installBtn.onclick=triggerInstall;
if("serviceWorker" in navigator)navigator.serviceWorker.register("service-worker.js");
render();
