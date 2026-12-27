window.mudarStatusCurriculo = function(id, status) {
  let lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
  if (status === "RECUSADO") {
    lista = lista.filter(function(x) { return String(x.id) !== String(id); });
  } else {
    const idx = lista.findIndex(function(x) { return String(x.id) === String(id); });
    if (idx >= 0) lista[idx].status = status;
  }
  localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
  const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
  if (s && window.abrirPainelEmpresa) window.abrirPainelEmpresa(s);
};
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
      const imgTopo = document.getElementById("ceo-foto-img");
      if (imgTopo) imgTopo.src = dataUrl;
      const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
      if (s) window.abrirPainelEmpresa(s);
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

  window.mudarStatusCurriculo = function(id, status) {
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    const idx = lista.findIndex(function(x) { return x.id === id; });
    if (idx >= 0) {
      lista[idx].status = status;
      localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
      const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
      if (s) window.abrirPainelEmpresa(s);
    }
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

  window.alternarTarefa = function(id) {
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || "[]");
    const t = tarefas.find(function(x) { return x.id === id; });
    if (t) t.feita = !t.feita;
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

  window.emitirCertificadoToryx = function(nome, cargo) {
    const w = window.open("", "_blank");
    w.document.write('<html><head><title>Certificado Oficial - Toryx Labs</title></head><body style="font-family:Inter,sans-serif;text-align:center;padding:50px;background:#f8fafc;"><div style="max-width:760px;margin:auto;background:#fff;border:6px double #7e22ce;border-radius:24px;padding:44px;"><h2 style="color:#6b21a8;letter-spacing:2px;">CERTIFICADO OFICIAL • TORYX LABS</h2><p style="font-size:16px;color:#475569;margin-top:24px;">Certificamos que</p><h1 style="font-size:32px;color:#0f172a;margin:10px 0;">' + nome + '</h1><p style="font-size:16px;color:#334155;line-height:1.6;">integra oficialmente a <b>Equipe Fundadora da Toryx Labs</b> na função de <b>' + cargo + '</b>, contribuindo ativamente no desenvolvimento de soluções digitais e inteligência artificial.</p><div style="margin-top:44px;border-top:1px solid #cbd5e1;display:inline-block;padding-top:8px;min-width:260px;"><b>Inácio Carvalho de Barros</b><br><span style="font-size:12px;color:#64748b;">CEO & Fundador • Toryx Labs</span></div></div><script>window.print();<\/script></body></html>');
  };
    window.salvarBalancoCeo = function() {
    const val = Number(document.getElementById("ceo-input-lucro-dia").value || 0);
    localStorage.setItem("toryx_lucro_dia", String(val));
    const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
    if (s) window.abrirPainelEmpresa(s);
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
    const pendentes = lista.filter(function(x) { return x.status !== "APROVADO" && x.status !== "RECUSADO"; });
    const tarefas = JSON.parse(localStorage.getItem("toryx_tarefas_emp") || '[{"id":"t1","texto":"Divulgar Toryx IA 100% Gratuita no TikTok e Reels","area":"Divulgação","feita":false},{"id":"t2","texto":"Testar Toryx Browser 2.0.3 e reportar ideias visuais","area":"Testes & QA","feita":false}]');
    const avisoOficial = localStorage.getItem("toryx_aviso_oficial") || "Bem-vindos à Toryx Labs! Foco total em melhorias visuais e divulgação.";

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

        const lucroDia = Number(localStorage.getItem("toryx_lucro_dia") || "0");
    const positivo = lucroDia >= 0;
    const valorFormatado = (positivo ? "+ R$ " : "- R$ ") + Math.abs(lucroDia).toFixed(2).replace(".", ",");

    const cofreCeo =
      '<div style="background:' + (positivo ? 'linear-gradient(135deg,#14532d,#064e3b)' : 'linear-gradient(135deg,#7f1d1d,#450a0a)') + ';color:#fff;padding:18px;border-radius:18px;border:1px solid ' + (positivo ? '#10b981' : '#f87171') + ';margin-bottom:18px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div>' +
            '<div style="font-size:11px;font-weight:800;opacity:0.9;letter-spacing:0.5px;">📊 BALANÇO DIÁRIO • FINS LUCRATIVOS (SOMENTE LEITURA PARA EQUIPE)</div>' +
            '<div style="font-size:24px;font-weight:800;margin-top:4px;">' + (positivo ? '🟢 Positivo: ' : '🔴 Negativo: ') + valorFormatado + ' / dia</div>' +
          '</div>' +
          '<span style="background:rgba(255,255,255,0.16);padding:5px 12px;border-radius:99px;font-size:11.5px;font-weight:700;">' + (isCeo ? '👑 Controle Total CEO' : '👁️ Visualização da Equipe') + '</span>' +
        '</div>' +
        (isCeo ? (
          '<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.2);">' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
              '<input id="ceo-input-lucro-dia" type="number" step="0.01" value="' + lucroDia + '" placeholder="Ex: 25.50 ou -10.00" style="width:180px;padding:8px 12px;border-radius:10px;border:none;font-size:13px;color:#0f172a;">' +
              '<button onclick="salvarBalancoCeo()" style="background:#facc15;color:#0f172a;border:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer;">💾 Atualizar Valor do Dia</button>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
              '<a href="https://mercadopago.com.br" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">💠 Mercado Pago ↗</a>' +
              '<a href="https://adsterra.com" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">📈 Adsterra ↗</a>' +
              '<a href="https://shopee.com.br" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;">🛍️ Afiliados ↗</a>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</div>';
    const metricasHtml =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px;">' +
        '<div style="background:#faf5ff;border:1px solid #e9d5ff;padding:14px;border-radius:16px;"><div style="font-size:11.5px;color:#6b21a8;font-weight:700;">EQUIPE ATIVA</div><div style="font-size:24px;font-weight:800;color:#1e1b4b;">' + (aprovados.length + 2) + '</div><div style="font-size:11.5px;color:#64748b;">Membros aprovados</div></div>' +
        '<div style="background:#fefce8;border:1px solid #fef08a;padding:14px;border-radius:16px;"><div style="font-size:11.5px;color:#854d0e;font-weight:700;">CURRÍCULOS NA FILA</div><div style="font-size:24px;font-weight:800;color:#1e1b4b;">' + pendentes.length + '</div><div style="font-size:11.5px;color:#64748b;">Aguardando análise</div></div>' +
        '<div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:14px;border-radius:16px;"><div style="font-size:11.5px;color:#166534;font-weight:700;">PRODUTOS NO AR</div><div style="font-size:24px;font-weight:800;color:#1e1b4b;">3 Ativos</div><div style="font-size:11.5px;color:#64748b;">IA • Browser • Site</div></div>' +
        '<div style="background:#eff6ff;border:1px solid #bfdbfe;padding:14px;border-radius:16px;"><div style="font-size:11.5px;color:#1e40af;font-weight:700;">TAREFAS ABERTAS</div><div style="font-size:24px;font-weight:800;color:#1e1b4b;">' + tarefas.filter(function(t){return !t.feita;}).length + '</div><div style="font-size:11.5px;color:#64748b;">Em execução</div></div>' +
      '</div>';

    const muralHtml =
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;padding:16px;border-radius:16px;margin-bottom:18px;">' +
        '<div style="font-size:12px;font-weight:800;color:#7e22ce;margin-bottom:4px;">📢 COMUNICADO OFICIAL DA DIRETORIA</div>' +
        '<div style="font-size:14px;color:#0f172a;font-weight:600;">' + avisoOficial + '</div>' +
        (isLider ? '<div style="display:flex;gap:8px;margin-top:10px;"><input id="novo-aviso-ceo" type="text" placeholder="Escrever novo aviso oficial..." style="flex:1;padding:9px 12px;font-size:13px;"><button onclick="publicarAvisoCeo()" style="background:#7e22ce;color:#fff;border:none;padding:9px 16px;border-radius:10px;font-weight:700;cursor:pointer;">Publicar</button></div>' : '') +
      '</div>';

    const tarefasHtml =
      '<div style="background:#fff;border:1px solid #e2e8f0;padding:18px;border-radius:16px;margin-bottom:18px;">' +
        '<h3 style="margin:0 0 12px 0;font-size:17px;color:#1e1b4b;">📋 Quadro de Missões & Tarefas da Equipe</h3>' +
        (isLider ? '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;"><input id="nova-tarefa-txt" type="text" placeholder="Nova missão..." style="flex:2;min-width:200px;padding:9px 12px;font-size:13px;"><select id="nova-tarefa-area" style="flex:1;min-width:140px;padding:9px;font-size:13px;"><option>Design & Visual</option><option>Programação</option><option>Divulgação & Vídeos</option><option>Testes & QA</option></select><button onclick="criarTarefaEmpresa()" style="background:#1e1b4b;color:#fde047;border:none;padding:9px 16px;border-radius:10px;font-weight:700;cursor:pointer;">+ Criar</button></div>' : '') +
        tarefas.map(function(t) {
          return '<div onclick="alternarTarefa(\'' + t.id + '\')" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid #e2e8f0;border-radius:11px;margin-bottom:6px;cursor:pointer;background:' + (t.feita ? '#f0fdf4' : '#ffffff') + ';">' +
            '<span style="font-size:13.5px;' + (t.feita ? 'text-decoration:line-through;color:#64748b;' : 'color:#0f172a;font-weight:600;') + '">' + (t.feita ? '✅ ' : '⬜ ') + t.texto + '</span>' +
            '<span style="background:#f3e8ff;color:#6b21a8;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;">' + t.area + '</span>' +
          '</div>';
        }).join("") +
      '</div>';

    const filaHtml = isLider ? (
      '<div style="background:#fff;border:1px solid #e2e8f0;padding:18px;border-radius:16px;">' +
        '<h3 style="margin:0 0 12px 0;font-size:17px;color:#1e1b4b;">📄 Gestão de Currículos Recebidos (' + lista.length + ')</h3>' +
        (lista.length === 0 ? "<p style='color:#64748b;font-size:13px;'>Nenhum currículo recebido ainda.</p>" :
          lista.map(function(i) {
            return '<div style="display:flex;gap:12px;padding:12px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:8px;font-size:13px;background:#f8fafc;">' +
              '<img src="' + (i.foto || './logo-toryx.png') + '" style="width:50px;height:50px;border-radius:50%;object-fit:cover;border:2px solid #7e22ce;">' +
              '<div style="flex:1;"><b>' + i.nome + '</b> — <span style="color:#7e22ce;font-weight:700;">' + i.area + '</span> <span style="padding:2px 8px;border-radius:99px;font-size:11px;font-weight:700;background:' + (i.status === 'APROVADO' ? '#dcfce7' : '#fef9c3') + ';color:' + (i.status === 'APROVADO' ? '#166534' : '#854d0e') + ';">' + (i.status || 'PENDENTE') + '</span><br>' +
              'Contato: <b>' + i.contato + '</b> | ' + i.email + '<br><i>' + (i.bio || '') + '</i><br>' +
              '<button onclick="mudarStatusCurriculo(\'' + i.id + '\',\'APROVADO\')" style="margin-top:8px;background:#16a34a;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">✅ Aceitar</button> ' +
              '<button onclick="mudarStatusCurriculo(\'' + i.id + '\',\'RECUSADO\')" style="margin-top:8px;background:#e2e8f0;color:#475569;border:none;padding:6px 12px;border-radius:8px;font-size:12px;cursor:pointer;">✕ Recusar</button>' +
              '</div></div>';
          }).join("")) +
      '</div>'
    ) : "";

    painel.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-bottom:16px;border-bottom:1px solid #e2e8f0;margin-bottom:20px;">' +
        '<div><span style="background:#f3e8ff;color:#6b21a8;font-size:11px;font-weight:800;padding:4px 10px;border-radius:99px;">🏢 QUARTEL-GENERAL EXECUTIVO • TORYX LABS</span><h2 style="margin:6px 0 0 0;font-size:22px;color:#0f172a;">Painel Corporativo da Empresa</h2></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<a href="https://vercel.app" target="_blank" style="background:#f3e8ff;color:#6b21a8;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;text-decoration:none;">⚡ Abrir Toryx IA ↗</a>' +
          '<button onclick="emitirCertificadoToryx(\'' + user.nome + '\',\'' + user.cargo + '\')" style="background:#1e1b4b;color:#fde047;border:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;">🎓 Emitir Certificado Oficial</button>' +
          '<button onclick="localStorage.removeItem(\'toryx_sessao_emp\');location.reload();" style="background:#fee2e2;color:#b91c1c;border:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;">Sair</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:22px;align-items:start;">' +
        '<div style="display:flex;justify-content:center;">' + crachaHtml + '</div>' +
        '<div style="grid-column:span 2;min-width:280px;">' + cofreCeo + metricasHtml + muralHtml + tarefasHtml + filaHtml + '</div>' +
      '</div>';

    painel.scrollIntoView({ behavior: "smooth" });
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