(function(){
  const LIDER = {
    "inaciocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "supersecreta" },
    "marcosantoniocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "supersecreta" },
    "gerencia@toryxlabs.com": { nome: "Gerência Geral", cargo: "💼 Gerente Oficial", nivel: "GERENTE", senha: "gerente2026" }
  };

  window.acaoCurriculoIdx = function(idx, acao) {
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    if (acao === "RECUSADO") lista.splice(idx, 1);
    else if (lista[idx]) lista[idx].status = "APROVADO";
    localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
    window.abrirPainelEmpresa(JSON.parse(localStorage.getItem("toryx_sessao_emp")));
  };

  window.trocarFotoCeoPainel = function(inp) {
    const f = inp.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = function(e) {
      localStorage.setItem("toryx_foto_ceo", e.target.result);
      window.abrirPainelEmpresa(JSON.parse(localStorage.getItem("toryx_sessao_emp")));
    };
    r.readAsDataURL(f);
  };

  window.criarTarefaEmpresa = function() {
    const t = document.getElementById("nova-tarefa-txt"), a = document.getElementById("nova-tarefa-area");
    if (!t || !t.value.trim()) return;
    const arr = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || "[]");
    arr.unshift({ texto: t.value.trim(), area: a ? a.value : "Geral", feita: false });
    localStorage.setItem("toryx_tarefas_emp", JSON.stringify(arr));
    window.abrirPainelEmpresa(JSON.parse(localStorage.getItem("toryx_sessao_emp")));
  };

  window.alternarTarefa = function(i) {
    const arr = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || "[]");
    if (arr[i]) arr[i].feita = !arr[i].feita;
    localStorage.setItem("toryx_tarefas_emp", JSON.stringify(arr));
    window.abrirPainelEmpresa(JSON.parse(localStorage.getItem("toryx_sessao_emp")));
  };

  window.enviarChatEquipe = function() {
    const inp = document.getElementById("chat-equipe-inp"), s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (!inp || !inp.value.trim() || !s) return;
    const arr = JSON.parse(localStorage.getItem("toryx_chat_equipe") || "[]");
    arr.push({ autor: s.nome.split(" ")[0], cargo: s.cargo, texto: inp.value.trim() });
    localStorage.setItem("toryx_chat_equipe", JSON.stringify(arr.slice(-30)));
    window.abrirPainelEmpresa(s);
  };

  window.enviarIdeiaEquipe = function() {
    const inp = document.getElementById("ideia-equipe-inp"), s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (!inp || !inp.value.trim() || !s) return;
    const arr = JSON.parse(localStorage.getItem("toryx_ideias_equipe") || "[]");
    arr.unshift({ autor: s.nome, texto: inp.value.trim() });
    localStorage.setItem("toryx_ideias_equipe", JSON.stringify(arr));
    window.abrirPainelEmpresa(s);
  };

  window.publicarAvisoCeo = function() {
    const inp = document.getElementById("novo-aviso-ceo");
    if (!inp || !inp.value.trim()) return;
    localStorage.setItem("toryx_aviso_oficial", inp.value.trim());
    window.abrirPainelEmpresa(JSON.parse(localStorage.getItem("toryx_sessao_emp")));
  };

  window.emitirCertificadoToryx = function(nome, cargo) {
    const w = window.open("", "_blank");
    w.document.write('<body style="font-family:sans-serif;text-align:center;padding:50px;"><div style="border:6px double #7e22ce;padding:40px;border-radius:20px;"><h2>CERTIFICADO OFICIAL • TORYX LABS</h2><h1>' + nome + '</h1><p>Membro oficial no cargo de <b>' + cargo + '</b>.</p><p style="margin-top:40px;"><b>Inácio Carvalho de Barros</b> — CEO & Fundador</p></div></body>');
  };
  window.abrirPainelEmpresa = function(user) {
    const isCeo = (user.nivel === "CEO"), isLider = (isCeo || user.nivel === "GERENTE");
    const foto = isCeo ? (localStorage.getItem("toryx_foto_ceo") || "./logo-toryx.png") : (user.foto || "./logo-toryx.png");
    const cardForm = document.querySelector(".card"); if (cardForm) cardForm.style.display = "none";
    const crachaTopo = document.querySelector(".container > .cracha-real"); if (crachaTopo) crachaTopo.style.display = "none";
    const painel = document.getElementById("painel-empresa-ativo"); if (!painel) return;

    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    const aprovados = lista.filter(function(x){ return x.status === "APROVADO"; });
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || '[{"texto":"Divulgar Toryx IA Gratuita no TikTok/Reels","area":"Divulgação","feita":false},{"texto":"Testar Toryx Browser 2.0.3","area":"QA","feita":false}]');
    const chat = JSON.parse(localStorage.getItem("toryx_chat_equipe") || '[{"autor":"Inácio","cargo":"👑 CEO","texto":"Bem-vindos ao QG da Toryx Labs!"}]');
    const ideias = JSON.parse(localStorage.getItem("toryx_ideias_equipe") || '[{"autor":"CEO Inácio","texto":"Criar vídeos curtos mostrando a Toryx IA"}]');
    const aviso = localStorage.getItem("toryx_aviso_oficial") || "Foco total no crescimento da Toryx IA e Toryx Browser!";

    const h = [];
    h.push('<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid #e2e8f0;padding-bottom:14px;margin-bottom:20px;">');
    h.push('<div><span style="background:#1e1b4b;color:#fde047;font-size:11px;font-weight:800;padding:4px 12px;border-radius:99px;">🏢 QUARTEL-GENERAL EXECUTIVO • TORYX LABS</span><h2 style="margin:6px 0 0 0;">Painel Corporativo da Empresa</h2></div>');
    h.push('<div style="display:flex;gap:8px;flex-wrap:wrap;"><a href="https://vercel.app" target="_blank" style="background:#f3e8ff;color:#6b21a8;padding:8px 14px;border-radius:10px;font-weight:700;text-decoration:none;">⚡ Toryx IA ↗</a><button onclick="emitirCertificadoToryx(\'' + user.nome + '\',\'' + user.cargo + '\')" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">🎓 Certificado</button><button onclick="localStorage.removeItem(\'toryx_sessao_emp\');location.reload();" style="background:#fee2e2;color:#b91c1c;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">Sair</button></div></div>');

    h.push('<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:22px;align-items:start;">');
    h.push('<div style="display:flex;flex-direction:column;align-items:center;gap:14px;">');
    h.push('<div class="cracha-real ' + (isCeo ? 'ceo-badge' : '') + '" style="margin:0;"><div class="cracha-fenda"></div><div class="cracha-topo-marca"><img src="./logo-toryx.png"><span>TORYX LABS</span></div><img class="cracha-foto" src="' + foto + '"><div class="cracha-nome">' + user.nome + '</div><div class="cracha-funcao">' + user.cargo + '</div>');
    if (isCeo) h.push('<label style="display:inline-block;background:#fef9c3;border:1px solid #eab308;color:#854d0e;padding:5px 11px;border-radius:99px;font-size:11px;font-weight:700;cursor:pointer;margin-bottom:8px;">📷 Trocar Minha Foto<input type="file" accept="image/*" onchange="trocarFotoCeoPainel(this)" style="display:none;"></label>');
    h.push('<div class="cracha-rodape">' + (isCeo ? 'ID #0001 • DIRETORIA EXECUTIVA' : 'MEMBRO OFICIAL • EQUIPE FUNDADORA') + '</div></div></div>');

    h.push('<div style="grid-column:span 3;min-width:280px;">');
    h.push('<div id="box-balanco-auto" style="background:linear-gradient(135deg,#14532d,#064e3b);color:#fff;padding:18px;border-radius:18px;margin-bottom:18px;"><div style="font-size:11px;font-weight:800;">📊 BALANÇO AUTOMÁTICO • MERCADO PAGO & BANCOS DE DADOS</div><div id="valor-balanco-vivo" style="font-size:26px;font-weight:800;margin-top:4px;">🟢 Positivo: + R$ 0,00 / dia</div><div id="detalhe-balanco-vivo" style="font-size:12px;opacity:0.85;">Atualização automática via Mercado Pago • Somente leitura</div>');
    if (isCeo) h.push('<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;"><a href="https://mercadopago.com.br" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:9px;font-size:12px;font-weight:700;text-decoration:none;">💠 Mercado Pago ↗</a><a href="https://adsterra.com" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:9px;font-size:12px;font-weight:700;text-decoration:none;">📈 Adsterra ↗</a><a href="https://shopee.com.br" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:9px;font-size:12px;font-weight:700;text-decoration:none;">🛍️ Afiliados ↗</a></div>');
    h.push('</div>');

    h.push('<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:16px;"><div style="background:#faf5ff;border:1px solid #e9d5ff;padding:12px;border-radius:14px;"><b>EQUIPE</b><div style="font-size:22px;font-weight:800;">' + (aprovados.length + 2) + '</div></div><div style="background:#fefce8;border:1px solid #fef08a;padding:12px;border-radius:14px;"><b>FILA</b><div style="font-size:22px;font-weight:800;">' + (lista.length - aprovados.length) + '</div></div><div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:12px;border-radius:14px;"><b>STATUS</b><div style="font-size:22px;font-weight:800;">99.9% ON</div></div><div style="background:#eff6ff;border:1px solid #bfdbfe;padding:12px;border-radius:14px;"><b>MISSÕES</b><div style="font-size:22px;font-weight:800;">' + tarefas.length + '</div></div></div>');

    h.push('<div style="background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:16px;margin-bottom:16px;"><div style="font-size:11px;font-weight:800;color:#7e22ce;">📢 COMUNICADO OFICIAL DO CEO</div><div style="font-size:14px;font-weight:600;margin-top:4px;">' + aviso + '</div>');
    if (isLider) h.push('<div style="display:flex;gap:8px;margin-top:8px;"><input id="novo-aviso-ceo" placeholder="Novo aviso..." style="flex:1;padding:8px;"><button onclick="publicarAvisoCeo()" style="background:#7e22ce;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">Publicar</button></div>');
    h.push('</div>');

    h.push('<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;margin-bottom:16px;"><h3 style="margin:0 0 10px 0;font-size:16px;">📋 Quadro de Missões & Tarefas</h3>');
    if (isLider) h.push('<div style="display:flex;gap:6px;margin-bottom:10px;"><input id="nova-tarefa-txt" placeholder="Nova missão..." style="flex:1;padding:8px;"><select id="nova-tarefa-area" style="padding:8px;"><option>Design</option><option>Código</option><option>Divulgação</option><option>QA</option></select><button onclick="criarTarefaEmpresa()" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">+ Criar</button></div>');
    tarefas.forEach(function(t, i){ h.push('<div onclick="alternarTarefa(' + i + ')" style="padding:9px;border:1px solid #e2e8f0;border-radius:9px;margin-bottom:5px;cursor:pointer;background:' + (t.feita ? '#f0fdf4' : '#fff') + ';">' + (t.feita ? '✅ ' : '⬜ ') + t.texto + ' <b>(' + t.area + ')</b></div>'); });
    h.push('</div>');

    h.push('<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:16px;">');
    h.push('<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;"><h3 style="margin:0 0 8px 0;font-size:16px;">💬 Chat Interno da Equipe</h3><div style="max-height:150px;overflow-y:auto;background:#f8fafc;padding:8px;border-radius:8px;margin-bottom:8px;font-size:13px;">' + chat.map(function(m){ return '<div><b>' + m.autor + '</b> (' + m.cargo + '): ' + m.texto + '</div>'; }).join("") + '</div><div style="display:flex;gap:6px;"><input id="chat-equipe-inp" placeholder="Mensagem..." style="flex:1;padding:8px;"><button onclick="enviarChatEquipe()" style="background:#7e22ce;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">Enviar</button></div></div>');
    h.push('<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;"><h3 style="margin:0 0 8px 0;font-size:16px;">💡 Caixa de Ideias & Inovação</h3><div style="max-height:150px;overflow-y:auto;background:#f8fafc;padding:8px;border-radius:8px;margin-bottom:8px;font-size:13px;">' + ideias.map(function(id){ return '<div style="padding:4px 0;border-bottom:1px solid #e2e8f0;"><b>' + id.autor + ':</b> ' + id.texto + '</div>'; }).join("") + '</div><div style="display:flex;gap:6px;"><input id="ideia-equipe-inp" placeholder="Sugerir ideia..." style="flex:1;padding:8px;"><button onclick="enviarIdeiaEquipe()" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">Enviar</button></div></div>');
    h.push('</div>');

    if (isLider) {
      h.push('<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;"><h3 style="margin:0 0 10px 0;font-size:16px;">📄 Gestão de Currículos Recebidos (' + lista.length + ')</h3>');
      if (lista.length === 0) h.push('<p style="color:#64748b;font-size:13px;">Nenhum currículo na fila.</p>');
      lista.forEach(function(c, idx){
h.push('' + c.nome + ' — ' + c.area + ' (' + (c.status||'PENDENTE') + ')
' + c.contato + ' | ' + c.email + '
✅ Aceitar ✕ Recusar e Apagar');
});
h.push('');
}
h.push('');
painel.style.display = "block";
painel.innerHTML = h.join("");
fetch("/api/balanco").then(function(r){ return r.json(); }).then(function(d){
const val = Number(d.lucroDia || 0), pos = val >= 0;
const box = document.getElementById("box-balanco-auto"), txt = document.getElementById("valor-balanco-vivo"), det = document.getElementById("detalhe-balanco-vivo");
if (box) box.style.background = pos ? "linear-gradient(135deg,#14532d,#064e3b)" : "linear-gradient(135deg,#7f1d1d,#450a0a)";
if (txt) txt.textContent = (pos ? "🟢 Positivo: + R$ " : "🔴 Negativo: - R$ ") + Math.abs(val).toFixed(2).replace(".", ",") + " / dia";
if (det) det.textContent = (d.qtdHoje || 0) + " transação(ões) hoje • Atualizado automaticamente via Mercado Pago";
}).catch(function(){});
};
let fotoColab = "";
const inpFoto = document.getElementById("c-foto");
if (inpFoto) inpFoto.onchange = function(e){
const f = e.target.files[0]; if (!f) return;
const r = new FileReader(); r.onload = function(ev){ fotoColab = ev.target.result; document.getElementById("preview-foto-colab").src = fotoColab; }; r.readAsDataURL(f);
};
const form = document.getElementById("form-cadastro-empresa");
if (form) form.onsubmit = function(e){
e.preventDefault();
const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
lista.push({ foto: fotoColab || "./logo-toryx.png", nome: document.getElementById("c-nome").value.trim(), email: document.getElementById("c-email").value.toLowerCase().trim(), area: document.getElementById("c-cargo").value, contato: document.getElementById("c-contato").value.trim(), status: "PENDENTE" });
localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
document.getElementById("c-msg").innerHTML = "✅ Currículo enviado para aprovação do CEO!";
form.reset();
};
const modal = document.getElementById("modal-login-empresa");
const btnConta = document.getElementById("btn-conta-empresa");
if (btnConta && modal) btnConta.onclick = function(){ modal.style.display = "flex"; };
const btnFechar = document.getElementById("fechar-login-emp");
if (btnFechar && modal) btnFechar.onclick = function(){ modal.style.display = "none"; };
const btnConf = document.getElementById("btn-confirmar-login-emp");
if (btnConf) btnConf.onclick = function(){
const email = document.getElementById("login-emp-email").value.toLowerCase().trim();
const senha = document.getElementById("login-emp-senha").value.trim();
if (LIDER[email] && LIDER[email].senha === senha) {
localStorage.setItem("toryx_sessao_emp", JSON.stringify(LIDER[email]));
modal.style.display = "none"; window.abrirPainelEmpresa(LIDER[email]); return;
}
const colab = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]").find(function(c){ return c.email === email; });
if (colab && colab.status === "APROVADO") {
const p = { nome: colab.nome, cargo: "🤝 " + colab.area, nivel: "COLABORADOR", foto: colab.foto };
localStorage.setItem("toryx_sessao_emp", JSON.stringify(p)); modal.style.display = "none"; window.abrirPainelEmpresa(p); return;
}
document.getElementById("login-emp-erro").textContent = colab ? "⏳ Aguardando aprovação do CEO." : "E-mail ou senha incorretos.";
};
try { const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null"); if (s) window.abrirPainelEmpresa(s); } catch(e){}
})();