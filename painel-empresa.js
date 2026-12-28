(function(){
  function comprimirFoto(file, cb) {
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = new Image();
      img.onload = function() {
        const c = document.createElement("canvas");
        c.width = 180; c.height = 180;
        const ctx = c.getContext("2d");
        const min = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - min)/2, (img.height - min)/2, min, min, 0, 0, 180, 180);
        cb(c.toDataURL("image/jpeg", 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  const LIDERANCA = {
    "inaciocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "supersecreta" },
    "marcosantoniocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "supersecreta" },
    "gerencia@toryxlabs.com": { nome: "Gerência Geral", cargo: "💼 Gerente Oficial", nivel: "GERENTE", senha: "gerente2026" }
  };

  window.trocarFotoCeoPainel = function(input) {
    const f = input.files[0];
    if (!f) return;
    comprimirFoto(f, function(dataUrl) {
      localStorage.setItem("toryx_foto_ceo", dataUrl);
      const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
      if (s && window.abrirPainelEmpresa) window.abrirPainelEmpresa(s);
    });
  };

  let fotoColabAtual = "";
  const inputFotoColab = document.getElementById("c-foto");
  if (inputFotoColab) {
    inputFotoColab.onchange = function(e) {
      const f = e.target.files[0];
      if (!f) return;
      comprimirFoto(f, function(dataUrl) {
        fotoColabAtual = dataUrl;
        const prev = document.getElementById("preview-foto-colab");
        if (prev) prev.src = dataUrl;
      });
    };
  }

  const form = document.getElementById("form-cadastro-empresa");
  if (form) {
    form.onsubmit = function(e) {
      e.preventDefault();
      const reg = {
        id: "cv_" + Date.now(),
        foto: fotoColabAtual || "./logo-toryx.png",
        nome: document.getElementById("c-nome").value.trim(),
        email: document.getElementById("c-email").value.toLowerCase().trim(),
        area: document.getElementById("c-cargo").value,
        contato: document.getElementById("c-contato").value.trim(),
        bio: document.getElementById("c-bio").value.trim(),
        status: "PENDENTE",
        pontos: 10,
        data: new Date().toLocaleString("pt-BR")
      };
      const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
      lista.push(reg);
      localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
      const msg = document.getElementById("c-msg");
      if (msg) {
        msg.style.color = "#7e22ce";
        msg.innerHTML = "📨 Currículo enviado para aprovação do <b>CEO Inácio</b>! Assim que aprovado, entre pelo botão <b>Entrar no Painel</b> com <b>" + reg.email + "</b>.";
      }
      form.reset();
      const prev = document.getElementById("preview-foto-colab");
      if (prev) prev.src = "./logo-toryx.png";
      fotoColabAtual = "";
    };
  }

  // Funcao corrigida usando o indice exato (idx) para funcionar em QUALQUER curriculo
  window.acaoCurriculoIdx = function(idx, acao) {
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    if (idx < 0 || idx >= lista.length) return;
    if (acao === "RECUSADO") {
      lista.splice(idx, 1);
    } else {
      lista[idx].status = "APROVADO";
      lista[idx].pontos = (lista[idx].pontos || 10) + 20;
    }
    localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s && window.abrirPainelEmpresa) window.abrirPainelEmpresa(s);
  };

  window.criarTarefaEmpresa = function() {
    const inp = document.getElementById("nova-tarefa-txt");
    const areaSel = document.getElementById("nova-tarefa-area");
    if (!inp || !inp.value.trim()) return;
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || "[]");
    tarefas.unshift({ id: "t_" + Date.now(), texto: inp.value.trim(), area: areaSel ? areaSel.value : "Geral", feita: false });
    localStorage.setItem("toryx_tarefas_emp", JSON.stringify(tarefas));
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s) window.abrirPainelEmpresa(s);
  };

  window.alternarTarefa = function(idx) {
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || "[]");
    if (tarefas[idx]) tarefas[idx].feita = !tarefas[idx].feita;
    localStorage.setItem("toryx_tarefas_emp", JSON.stringify(tarefas));
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s) window.abrirPainelEmpresa(s);
  };

  window.publicarAvisoCeo = function() {
    const inp = document.getElementById("novo-aviso-ceo");
    if (!inp || !inp.value.trim()) return;
    localStorage.setItem("toryx_aviso_oficial", inp.value.trim() + " (" + new Date().toLocaleDateString("pt-BR") + ")");
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s) window.abrirPainelEmpresa(s);
  };

  window.enviarChatEquipe = function() {
    const inp = document.getElementById("chat-equipe-inp");
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (!inp || !inp.value.trim() || !s) return;
    const msgs = JSON.parse(localStorage.getItem("toryx_chat_equipe") || "[]");
    msgs.push({ autor: s.nome.split(" ")[0], cargo: s.cargo, texto: inp.value.trim(), hora: new Date().toLocaleTimeString("pt-BR", {hour:"2-digit", minute:"2-digit"}) });
    localStorage.setItem("toryx_chat_equipe", JSON.stringify(msgs.slice(-25)));
    window.abrirPainelEmpresa(s);
  };

  window.enviarIdeiaEquipe = function() {
    const inp = document.getElementById("ideia-equipe-inp");
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (!inp || !inp.value.trim() || !s) return;
    const ideias = JSON.parse(localStorage.getItem("toryx_ideias_equipe") || "[]");
    ideias.unshift({ autor: s.nome, texto: inp.value.trim(), votos: 1 });
    localStorage.setItem("toryx_ideias_equipe", JSON.stringify(ideias));
    window.abrirPainelEmpresa(s);
  };

  window.emitirCertificadoToryx = function(nome, cargo) {
    const w = window.open("", "_blank");
    w.document.write('<html><head><title>Certificado Oficial - Toryx Labs</title></head><body style="font-family:Inter,sans-serif;text-align:center;padding:50px;background:#f8fafc;"><div style="max-width:760px;margin:auto;background:#fff;border:6px double #7e22ce;border-radius:24px;padding:44px;"><h2 style="color:#6b21a8;letter-spacing:2px;">CERTIFICADO OFICIAL • TORYX LABS</h2><p style="font-size:16px;color:#475569;margin-top:24px;">Certificamos que</p><h1 style="font-size:32px;color:#0f172a;margin:10px 0;">' + nome + '</h1><p style="font-size:16px;color:#334155;line-height:1.6;">integra oficialmente a <b>Equipe Fundadora da Toryx Labs</b> na função de <b>' + cargo + '</b>, contribuindo ativamente no desenvolvimento de soluções digitais e inteligência artificial.</p><div style="margin-top:44px;border-top:1px solid #cbd5e1;display:inline-block;padding-top:8px;min-width:260px;"><b>Inácio Carvalho de Barros</b><br><span style="font-size:12px;color:#64748b;">CEO & Fundador • Toryx Labs</span></div></div></body></html>');
  };
  window.abrirPainelEmpresa = function(user) {
    const isCeo = (user.nivel === "CEO");
    const isLider = (isCeo || user.nivel === "GERENTE");
    const fotoPerfil = isCeo ? (localStorage.getItem("toryx_foto_ceo") || "./logo-toryx.png") : (user.foto || "./logo-toryx.png");

    const cardForm = document.querySelector(".card");
    const crachaTopo = document.querySelector(".container > .cracha-real");
    if (cardForm) cardForm.style.display = "none";
    if (crachaTopo) crachaTopo.style.display = "none";

    const btnConta = document.getElementById("btn-conta-empresa");
    if (btnConta) btnConta.textContent = user.cargo + " • " + user.nome.split(" ")[0];

    const painel = document.getElementById("painel-empresa-ativo");
    if (!painel) return;
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    const aprovados = lista.filter(function(x) { return x.status === "APROVADO"; });
    const pendentes = lista.filter(function(x) { return x.status !== "APROVADO"; });
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || '[{"texto":"Divulgar Toryx IA 100% Gratuita no TikTok e Reels","area":"Divulgação","feita":false},{"texto":"Testar Toryx Browser 2.0.3 e reportar melhorias visuais","area":"Testes & QA","feita":false}]');
    const chatMsgs = JSON.parse(localStorage.getItem("toryx_chat_equipe") || '[{"autor":"Inácio","cargo":"👑 CEO","texto":"Bem-vindos ao QG da Toryx Labs!","hora":"20:00"}]');
    const ideias = JSON.parse(localStorage.getItem("toryx_ideias_equipe") || '[{"autor":"Diretoria","texto":"Criar vídeos curtos mostrando a Toryx IA respondendo rápido","votos":5}]');
    const avisoOficial = localStorage.getItem("toryx_aviso_oficial") || "Foco total em melhorias visuais no Toryx Browser e divulgação da Toryx IA!";

    painel.style.display = "block";

    const crachaHtml =
      '<div class="cracha-real ' + (isCeo ? 'ceo-badge' : '') + '" style="margin:0;">' +
        '<div class="cracha-fenda"></div>' +
        '<div class="cracha-topo-marca"><img src="./logo-toryx.png" alt="Logo"><span>TORYX LABS</span></div>' +
        '<img class="cracha-foto" src="' + fotoPerfil + '" alt="Foto">' +
        '<div class="cracha-nome">' + user.nome + '</div>' +
        '<div class="cracha-funcao">' + user.cargo + '</div>' +
        (isCeo ? '<label style="display:inline-block;background:#fef9c3;border:1px solid #eab308;color:#854d0e;padding:5px 11px;border-radius:99px;font-size:11px;font-weight:700;cursor:pointer;margin-bottom:8px;">📷 Trocar Minha Foto<input type="file" accept="image/*" onchange="trocarFotoCeoPainel(this)" style="display:none;"></label>' : '') +
        '<div class="cracha-rodape">' + (isCeo ? 'ID #0001 • DIRETORIA EXECUTIVA' : 'MEMBRO OFICIAL • EQUIPE FUNDADORA') + '</div>' +
      '</div>';

    const cofreCeo =
      '<div id="box-balanco-auto" style="background:linear-gradient(135deg,#14532d,#064e3b);color:#fff;padding:18px;border-radius:18px;border:1px solid #10b981;margin-bottom:18px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div>' +
            '<div style="font-size:11px;font-weight:800;opacity:0.9;">📊 BALANÇO AUTOMÁTICO AO VIVO • MERCADO PAGO & BANCOS DE DADOS</div>' +
            '<div id="valor-balanco-vivo" style="font-size:24px;font-weight:800;margin-top:4px;">⏳ Sincronizando ganhos do dia...</div>' +
            '<div id="detalhe-balanco-vivo" style="font-size:12px;opacity:0.85;margin-top:2px;">Atualização automática via API • Somente leitura</div>' +
          '</div>' +
          '<span style="background:rgba(255,255,255,0.16);padding:5px 12px;border-radius:99px;font-size:11.5px;font-weight:700;">' + (isCeo ? '👑 CEO (Acesso Total)' : '👁️ Somente Leitura') + '</span>' +
        '</div>' +
        (isCeo ? (
          '<div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.2);display:flex;flex-wrap:wrap;gap:8px;">' +
            '<a href="https://mercadopago.com.br" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">💠 Extrato Mercado Pago ↗</a>' +
            '<a href="https://adsterra.com" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">📈 Adsterra ↗</a>' +
            '<a href="https://shopee.com.br" target="_blank" style="background:#fff;color:#065f46;padding:7px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">🛍️ Afiliados ↗</a>' +
          '</div>'
        ) : '') +
      '</div>';

    const metricasHtml =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:18px;">' +
        '<div style="background:#faf5ff;border:1px solid #e9d5ff;padding:12px;border-radius:14px;"><div style="font-size:11px;color:#6b21a8;font-weight:700;">EQUIPE ATIVA</div><div style="font-size:22px;font-weight:800;">' + (aprovados.length + 2) + '</div></div>' +
        '<div style="background:#fefce8;border:1px solid #fef08a;padding:12px;border-radius:14px;"><div style="font-size:11px;color:#854d0e;font-weight:700;">PENDENTES</div><div style="font-size:22px;font-weight:800;">' + pendentes.length + '</div></div>' +
        '<div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:12px;border-radius:14px;"><div style="font-size:11px;color:#166534;font-weight:700;">PRODUTOS NO AR</div><div style="font-size:22px;font-weight:800;">3 Ativos</div></div>' +
        '<div style="background:#eff6ff;border:1px solid #bfdbfe;padding:12px;border-radius:14px;"><div style="font-size:11px;color:#1e40af;font-weight:700;">MISSÕES</div><div style="font-size:22px;font-weight:800;">' + tarefas.length + '</div></div>' +
      '</div>';

    const muralHtml =
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:16px;margin-bottom:16px;">' +
        '<div style="font-size:11.5px;font-weight:800;color:#7e22ce;margin-bottom:4px;">📢 COMUNICADO OFICIAL DO CEO</div>' +
        '<div style="font-size:14px;font-weight:600;">' + avisoOficial + '</div>' +
        (isLider ? '<div style="display:flex;gap:8px;margin-top:8px;"><input id="novo-aviso-ceo" type="text" placeholder="Novo aviso para a equipe..." style="flex:1;padding:8px 12px;font-size:13px;"><button onclick="publicarAvisoCeo()" style="background:#7e22ce;color:#fff;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">Publicar</button></div>' : '') +
      '</div>';
    const tarefasHtml =
      '<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;margin-bottom:16px;">' +
        '<h3 style="margin:0 0 10px 0;font-size:16px;color:#1e1b4b;">📋 Quadro de Missões & Tarefas</h3>' +
        (isLider ? '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><input id="nova-tarefa-txt" type="text" placeholder="Nova missão..." style="flex:2;min-width:180px;padding:8px 12px;font-size:13px;"><select id="nova-tarefa-area" style="flex:1;min-width:130px;padding:8px;font-size:13px;"><option>Design & Visual</option><option>Programação</option><option>Divulgação</option><option>Testes & QA</option></select><button onclick="criarTarefaEmpresa()" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:10px;font-weight:700;cursor:pointer;">+ Criar</button></div>' : '') +
        tarefas.map(function(t, idx) {
          return '<div onclick="alternarTarefa(' + idx + ')" style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:6px;cursor:pointer;background:' + (t.feita ? '#f0fdf4' : '#fff') + ';">' +
            '<span style="font-size:13px;' + (t.feita ? 'text-decoration:line-through;color:#64748b;' : 'font-weight:600;') + '">' + (t.feita ? '✅ ' : '⬜ ') + t.texto + '</span>' +
            '<span style="background:#f3e8ff;color:#6b21a8;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;">' + t.area + '</span>' +
          '</div>';
        }).join("") +
      '</div>';

    const chatAndIdeiasHtml =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-bottom:16px;">' +
        '<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;">' +
          '<h3 style="margin:0 0 10px 0;font-size:15.5px;color:#1e1b4b;">💬 Chat Interno da Equipe</h3>' +
          '<div style="max-height:170px;overflow-y:auto;background:#f8fafc;padding:10px;border-radius:10px;margin-bottom:8px;font-size:12.5px;">' +
            chatMsgs.map(function(m) { return '<div style="margin-bottom:6px;"><b>' + m.autor + '</b> <span style="color:#7e22ce;font-size:11px;">(' + m.cargo + ' • ' + m.hora + ')</span>: ' + m.texto + '</div>'; }).join("") +
          '</div>' +
          '<div style="display:flex;gap:6px;"><input id="chat-equipe-inp" type="text" placeholder="Mensagem..." style="flex:1;padding:8px 10px;font-size:12.5px;"><button onclick="enviarChatEquipe()" style="background:#7e22ce;color:#fff;border:none;padding:8px 12px;border-radius:9px;font-weight:700;cursor:pointer;">Enviar</button></div>' +
        '</div>' +
        '<div style="background:#fff;border:1px solid #e2e8f0;padding:16px;border-radius:16px;">' +
          '<h3 style="margin:0 0 10px 0;font-size:15.5px;color:#1e1b4b;">💡 Caixa de Ideias & Inovação</h3>' +
          '<div style="max-height:170px;overflow-y:auto;background:#f8fafc;padding:10px;border-radius:10px;margin-bottom:8px;font-size:12.5px;">' +
            ideias.map(function(idItem) { return '<div style="padding:6px;border-bottom:1px solid #e2e8f0;"><b>' + idItem.autor + ':</b> ' + idItem.texto + '</div>'; }).join("") +
          '</div>' +
          '<div style="display:flex;gap:6px;"><input id="ideia-equipe-inp" type="text" placeholder="Sugerir ideia..." style="flex:1;padding:8px 10px;font-size:12.5px;"><button onclick="enviarIdeiaEquipe()" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 12px;border-radius:9px;font-weight:700;cursor:pointer;">Enviar</button></div>' +
        '</div>' +
      '</div>';
    const filaHtml = isLider ? (
      '<div style="background:#fff;border:1px solid #e2e8f0;padding:18px;border-radius:16px;">' +
        '<h3 style="margin:0 0 12px 0;font-size:17px;color:#1e1b4b;">📄 Gestão de Currículos Recebidos (' + lista.length + ')</h3>' +
        (lista.length === 0 ? "<p style='color:#64748b;font-size:13px;'>Nenhum currículo pendente na fila.</p>" :
          lista.map(function(i, idx) {
            return '<div style="display:flex;gap:12px;padding:12px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:8px;font-size:13px;background:#f8fafc;">' +
              '<img src="' + (i.foto || './logo-toryx.png') + '" style="width:50px;height:50px;border-radius:50%;object-fit:cover;border:2px solid #7e22ce;">' +
              '<div style="flex:1;"><b>' + i.nome + '</b> — <span style="color:#7e22ce;font-weight:700;">' + i.area + '</span> <span style="padding:2px 8px;border-radius:99px;font-size:11px;font-weight:700;background:' + (i.status === 'APROVADO' ? '#dcfce7' : '#fef9c3') + ';color:' + (i.status === 'APROVADO' ? '#166534' : '#854d0e') + ';">' + (i.status || 'PENDENTE') + '</span><br>' +
              'Contato: <b>' + i.contato + '</b> | ' + i.email + '<br><i>' + (i.bio || '') + '</i><br>' +
              '<button type="button" onclick="acaoCurriculoIdx(' + idx + ',\'APROVADO\')" style="margin-top:8px;background:#16a34a;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">✅ Aceitar</button> ' +
              '<button type="button" onclick="acaoCurriculoIdx(' + idx + ',\'RECUSADO\')" style="margin-top:8px;background:#fee2e2;color:#b91c1c;border:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">✕ Recusar e Apagar</button>' +
              '</div></div>';
          }).join("")) +
      '</div>'
    ) : "";

    painel.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-bottom:16px;border-bottom:1px solid #e2e8f0;margin-bottom:20px;">' +
        '<div><span style="background:#f3e8ff;color:#6b21a8;font-size:11px;font-weight:800;padding:4px 10px;border-radius:99px;">🏢 QUARTEL-GENERAL EXECUTIVO • TORYX LABS</span><h2 style="margin:6px 0 0 0;font-size:22px;color:#0f172a;">Painel Corporativo da Empresa</h2></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<a href="https://vercel.app" target="_blank" style="background:#f3e8ff;color:#6b21a8;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;text-decoration:none;">⚡ Toryx IA ↗</a>' +
          '<button type="button" onclick="emitirCertificadoToryx(\'' + user.nome + '\',\'' + user.cargo + '\')" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;">🎓 Certificado Oficial</button>' +
          '<button type="button" onclick="localStorage.removeItem(\'toryx_sessao_emp\');location.reload();" style="background:#fee2e2;color:#b91c1c;border:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;">Sair</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:22px;align-items:start;">' +
        '<div style="display:flex;justify-content:center;">' + crachaHtml + '</div>' +
        '<div style="grid-column:span 2;min-width:280px;">' + cofreCeo + metricasHtml + muralHtml + tarefasHtml + chatAndIdeiasHtml + filaHtml + '</div>' +
      '</div>';

    painel.scrollIntoView({ behavior: "smooth" });
    fetch("/api/balanco").then(function(r){ return r.json(); }).then(function(d){
      const val = Number(d.lucroDia || 0);
      const pos = val >= 0;
      const box = document.getElementById("box-balanco-auto");
      const txt = document.getElementById("valor-balanco-vivo");
      const det = document.getElementById("detalhe-balanco-vivo");
      if (box) {
        box.style.background = pos ? "linear-gradient(135deg,#14532d,#064e3b)" : "linear-gradient(135deg,#7f1d1d,#450a0a)";
        box.style.borderColor = pos ? "#10b981" : "#f87171";
      }
      if (txt) txt.textContent = (pos ? "🟢 Positivo: + R$ " : "🔴 Negativo: - R$ ") + Math.abs(val).toFixed(2).replace(".", ",") + " / dia";
      if (det) det.textContent = "Fonte: " + (d.fonte || "Mercado Pago") + " • " + (d.qtdHoje || 0) + " transação(ões) hoje • Automático";
    }).catch(function(){});
  };

  const modal = document.getElementById("modal-login-empresa");
  const btnConta = document.getElementById("btn-conta-empresa");
  const btnFechar = document.getElementById("fechar-login-emp");
  const btnConfirmar = document.getElementById("btn-confirmar-login-emp");

  if (btnConta && modal) btnConta.onclick = function() { modal.style.display = "flex"; };
  if (btnFechar && modal) btnFechar.onclick = function() { modal.style.display = "none"; };
  if (btnConfirmar) {
    btnConfirmar.onclick = function() {
      const email = document.getElementById("login-emp-email").value.toLowerCase().trim();
      const senha = document.getElementById("login-emp-senha").value.trim();
      const erro = document.getElementById("login-emp-erro");

      if (LIDERANCA[email] && LIDERANCA[email].senha === senha) {
        localStorage.setItem("toryx_sessao_emp", JSON.stringify(LIDERANCA[email]));
        if (modal) modal.style.display = "none";
        window.abrirPainelEmpresa(LIDERANCA[email]);
        return;
      }
      const inscritos = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
      const colab = inscritos.find(function(c) { return c.email.toLowerCase() === email; });
      if (colab) {
        if (colab.status !== "APROVADO") { if (erro) erro.textContent = "⏳ Aguardando aprovação do CEO."; return; }
        const p = { nome: colab.nome, cargo: "🤝 " + colab.area, nivel: "COLABORADOR", foto: colab.foto };
        localStorage.setItem("toryx_sessao_emp", JSON.stringify(p));
        if (modal) modal.style.display = "none";
        window.abrirPainelEmpresa(p);
        return;
      }
      if (erro) erro.textContent = "E-mail não encontrado ou senha incorreta.";
    };
  }

  try {
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s) window.abrirPainelEmpresa(s);
  } catch(e) {}
})();