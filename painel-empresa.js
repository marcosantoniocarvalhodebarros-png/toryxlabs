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
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s && window.abrirPainelEmpresa) window.abrirPainelEmpresa(s);
  };

  window.trocarFotoCeoPainel = function(inp) {
    const f = inp.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = function(e) {
      localStorage.setItem("toryx_foto_ceo", e.target.result);
      const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
      if (s) window.abrirPainelEmpresa(s);
    };
    r.readAsDataURL(f);
  };

  window.criarTarefaEmpresa = function() {
    const t = document.getElementById("nova-tarefa-txt");
    const a = document.getElementById("nova-tarefa-area");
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
    const inp = document.getElementById("chat-equipe-inp");
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (!inp || !inp.value.trim() || !s) return;
    const arr = JSON.parse(localStorage.getItem("toryx_chat_equipe") || "[]");
    arr.push({ autor: s.nome.split(" ")[0], cargo: s.cargo, texto: inp.value.trim() });
    localStorage.setItem("toryx_chat_equipe", JSON.stringify(arr.slice(-20)));
    window.abrirPainelEmpresa(s);
  };

  window.emitirCertificadoToryx = function(nome, cargo) {
    const w = window.open("", "_blank");
    w.document.write('<body style="font-family:sans-serif;text-align:center;padding:50px;"><div style="border:6px double #7e22ce;padding:40px;border-radius:20px;"><h2>CERTIFICADO OFICIAL • TORYX LABS</h2><h1>' + nome + '</h1><p>Membro oficial da Equipe Fundadora no cargo de <b>' + cargo + '</b>.</p><p style="margin-top:40px;"><b>Inácio Carvalho de Barros</b> — CEO & Fundador</p></div></body>');
  };
  window.abrirPainelEmpresa = function(user) {
    const isCeo = (user.nivel === "CEO");
    const isLider = (isCeo || user.nivel === "GERENTE");
    const foto = isCeo ? (localStorage.getItem("toryx_foto_ceo") || "./logo-toryx.png") : (user.foto || "./logo-toryx.png");
    const cardForm = document.querySelector(".card"); if (cardForm) cardForm.style.display = "none";
    const crachaTopo = document.querySelector(".container > .cracha-real"); if (crachaTopo) crachaTopo.style.display = "none";

    const painel = document.getElementById("painel-empresa-ativo"); if (!painel) return;
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || '[{"texto":"Divulgar Toryx IA Gratuita no TikTok/Reels","area":"Divulgação","feita":false},{"texto":"Testar Toryx Browser 2.0.3","area":"QA","feita":false}]');
    const chat = JSON.parse(localStorage.getItem("toryx_chat_equipe") || '[{"autor":"Inácio","cargo":"👑 CEO","texto":"Bem-vindos ao QG Oficial da Toryx Labs!"}]');

    painel.style.display = "block";
    painel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid #e2e8f0;padding-bottom:14px;margin-bottom:18px;">' +
        '<div><span style="background:#1e1b4b;color:#fde047;font-size:11px;font-weight:800;padding:4px 12px;border-radius:99px;">🏢 QUARTEL-GENERAL EXECUTIVO • TORYX LABS</span><h2 style="margin:6px 0 0 0;">Painel Corporativo da Empresa</h2></div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button onclick="emitirCertificadoToryx(\'' + user.nome + '\',\'' + user.cargo + '\')" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">🎓 Certificado Oficial</button>' +
          '<button onclick="localStorage.removeItem(\'toryx_sessao_emp\');location.reload();" style="background:#fee2e2;color:#b91c1c;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">Sair</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:20px;align-items:start;">' +
        '<div class="cracha-real ' + (isCeo ? 'ceo-badge' : '') + '">' +
          '<div class="cracha-fenda"></div><div class="cracha-topo-marca"><img src="./logo-toryx.png"><span>TORYX LABS</span></div>' +
          '<img class="cracha-foto" src="' + foto + '"><div class="cracha-nome">' + user.nome + '</div><div class="cracha-funcao">' + user.cargo + '</div>' +
          (isCeo ? '<label style="display:inline-block;background:#fef9c3;border:1px solid #eab308;color:#854d0e;padding:5px 11px;border-radius:99px;font-size:11px;font-weight:700;cursor:pointer;margin-bottom:8px;">📷 Trocar Minha Foto<input type="file" accept="image/*" onchange="trocarFotoCeoPainel(this)" style="display:none;"></label>' : '') +
          '<div class="cracha-rodape">' + (isCeo ? 'ID #0001 • DIRETORIA EXECUTIVA' : 'MEMBRO OFICIAL • EQUIPE FUNDADORA') + '</div>' +
        '</div>' +
        '<div style="grid-column:span 2;min-width:280px;">' +
          '<div id="box-balanco-auto" style="background:linear-gradient(135deg,#14532d,#064e3b);color:#fff;padding:16px;border-radius:16px;margin-bottom:16px;">' +
            '<div style="font-size:11px;font-weight:800;">📊 BALANÇO AUTOMÁTICO AO VIVO • MERCADO PAGO</div>' +
            '<div id="valor-balanco-vivo" style="font-size:22px;font-weight:800;margin-top:4px;">⏳ Sincronizando ganhos do dia...</div>' +
            (isCeo ? '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;"><a href="https://mercadopago.com.br" target="_blank" style="background:#fff;color:#065f46;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;">💠 Mercado Pago ↗</a><a href="https://adsterra.com" target="_blank" style="background:#fff;color:#065f46;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;">📈 Adsterra ↗</a></div>' : '') +
          '</div>' +
          '<div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:16px;margin-bottom:16px;">' +
            '<h3 style="margin:0 0 10px 0;font-size:16px;">📋 Quadro de Missões & Tarefas</h3>' +
            (isLider ? '<div style="display:flex;gap:6px;margin-bottom:10px;"><input id="nova-tarefa-txt" placeholder="Nova missão..." style="flex:1;padding:8px;"><select id="nova-tarefa-area" style="padding:8px;"><option>Design</option><option>Código</option><option>Divulgação</option><option>QA</option></select><button onclick="criarTarefaEmpresa()" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">+ Criar</button></div>' : '') +
            tarefas.map(function(t, i){ return '<div onclick="alternarTarefa(' + i + ')" style="padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:5px;cursor:pointer;">' + (t.feita ? '✅ ' : '⬜ ') + t.texto + ' <b>(' + t.area + ')</b></div>'; }).join("") +
          '</div>' +
          '<div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:16px;margin-bottom:16px;">' +
            '<h3 style="margin:0 0 8px 0;font-size:16px;">💬 Chat Interno da Equipe</h3>' +
            '<div style="max-height:130px;overflow-y:auto;background:#f8fafc;padding:8px;border-radius:8px;margin-bottom:8px;font-size:13px;">' + chat.map(function(m){ return '<div><b>' + m.autor + '</b> (' + m.cargo + '): ' + m.texto + '</div>'; }).join("") + '</div>' +
            '<div style="display:flex;gap:6px;"><input id="chat-equipe-inp" placeholder="Mensagem..." style="flex:1;padding:8px;"><button onclick="enviarChatEquipe()" style="background:#7e22ce;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">Enviar</button></div>' +
          '</div>' +
          (isLider ? '<div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:16px;"><h3 style="margin:0 0 10px 0;font-size:16px;">📄 Currículos Recebidos (' + lista.length + ')</h3>' +
            lista.map(function(c, idx){ return '<div style="padding:10px;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:6px;font-size:13px;"><b>' + c.nome + '</b> — ' + c.area + ' (<b>' + (c.status||'PENDENTE') + '</b>)<br>' + c.contato + ' | ' + c.email + '<br><button onclick="acaoCurriculoIdx(' + idx + ',\'APROVADO\')" style="margin-top:6px;background:#16a34a;color:#fff;border:none;padding:5px 10px;border-radius:6px;cursor:pointer;">✅ Aceitar</button> <button onclick="acaoCurriculoIdx(' + idx + ',\'RECUSADO\')" style="margin-top:6px;background:#dc2626;color:#fff;border:none;padding:5px 10px;border-radius:6px;cursor:pointer;">✕ Recusar e Apagar</button></div>'; }).join("") + '</div>' : '') +
        '</div>' +
      '</div>';
    fetch("/api/balanco").then(function(r){ return r.json(); }).then(function(d){
      const val = Number(d.lucroDia || 0), pos = val >= 0;
      const box = document.getElementById("box-balanco-auto"), txt = document.getElementById("valor-balanco-vivo");
      if (box) box.style.background = pos ? "linear-gradient(135deg,#14532d,#064e3b)" : "linear-gradient(135deg,#7f1d1d,#450a0a)";
      if (txt) txt.textContent = (pos ? "🟢 Positivo: + R$ " : "🔴 Negativo: - R$ ") + Math.abs(val).toFixed(2).replace(".", ",") + " / dia (" + (d.qtdHoje || 0) + " hoje)";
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