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
    "inaciocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "toryx2026" },
    "marcosantoniocarvalhodebarros@gmail.com": { nome: "Inácio Carvalho (CEO)", cargo: "👑 CEO & Fundador", nivel: "CEO", senha: "toryx2026" },
    "gerencia@toryxlabs.com": { nome: "Gerência Geral", cargo: "💼 Gerente Oficial", nivel: "GERENTE", senha: "gerente2026" }
  };

  const inputFotoCeo = document.getElementById("input-foto-ceo");
  if (inputFotoCeo) {
    inputFotoCeo.onchange = function(e) {
      const f = e.target.files[0];
      if (!f) return;
      comprimirFoto(f, function(dataUrl) {
        localStorage.setItem("toryx_foto_ceo", dataUrl);
        const imgTopo = document.getElementById("ceo-foto-img");
        if (imgTopo) imgTopo.src = dataUrl;
        const s = JSON.parse(localStorage.getItem("toryx_sessao_emp") || "null");
        if (s) window.abrirPainelEmpresa(s);
      });
    };
  }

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
  window.abrirPainelEmpresa = function(user) {
    const isCeo = (user.nivel === "CEO");
    const fotoPerfil = isCeo ? (localStorage.getItem("toryx_foto_ceo") || "./logo-toryx.png") : (user.foto || "./logo-toryx.png");
    const lblCeo = document.getElementById("label-foto-ceo-secreto");
    if (lblCeo) lblCeo.style.display = isCeo ? "inline-block" : "none";
    const imgTopoCeo = document.getElementById("ceo-foto-img");
    if (imgTopoCeo) imgTopoCeo.src = isCeo ? fotoPerfil : "./logo-toryx.png";

    const btnConta = document.getElementById("btn-conta-empresa");
    if (btnConta) btnConta.textContent = user.cargo + " • " + user.nome.split(" ")[0];

    const painel = document.getElementById("painel-empresa-ativo");
    if (!painel) return;
    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
    painel.style.display = "block";

    const crachaHtml =
      '<div class="cracha-real ' + (isCeo ? 'ceo-badge' : '') + '">' +
        '<div class="cracha-fenda"></div>' +
        '<div class="cracha-topo-marca"><img src="./logo-toryx.png" alt="Logo"><span>TORYX LABS</span></div>' +
        '<img class="cracha-foto" src="' + fotoPerfil + '" alt="Foto">' +
        '<div class="cracha-nome">' + user.nome + '</div>' +
        '<div class="cracha-funcao">' + user.cargo + '</div>' +
        '<div class="cracha-rodape">' + (isCeo ? 'ID #0001 • DIRETORIA EXECUTIVA' : 'MEMBRO OFICIAL • EQUIPE FUNDADORA') + '</div>' +
      '</div>';

    const cofreCeo = isCeo ? (
      '<div style="background:linear-gradient(135deg,#14532d,#064e3b);color:#ecfdf5;padding:16px;border-radius:16px;border:1px solid #10b981;margin-bottom:18px;">' +
        '<div style="font-size:11.5px;font-weight:800;color:#6ee7b7;">🔒 ÁREA RESTRITA DO CEO • FINS LUCRATIVOS</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">' +
          '<a href="https://mercadopago.com" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;text-decoration:none;">💠 Mercado Pago ↗</a>' +
          '<a href="https://adsterra.com" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;text-decoration:none;">📈 Adsterra ↗</a>' +
          '<a href="https://shopee.com.br" target="_blank" style="background:#fff;color:#065f46;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;text-decoration:none;">🛍️ Afiliados ↗</a>' +
        '</div>' +
      '</div>'
    ) : "";

    const filaHtml = (user.nivel === "CEO" || user.nivel === "GERENTE") ? (
      '<div style="margin-top:16px;padding-top:14px;border-top:1px solid #e2e8f0;">' +
        '<h4 style="margin:0 0 10px 0;">📄 Currículos Recebidos (' + lista.length + ')</h4>' +
        (lista.length === 0 ? "<p style='color:#64748b;font-size:13px;'>Nenhum currículo enviado ainda.</p>" :
          lista.map(function(i) {
            return '<div style="display:flex;gap:12px;padding:12px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:8px;font-size:13px;background:#f8fafc;">' +
              '<img src="' + (i.foto || './logo-toryx.png') + '" style="width:46px;height:46px;border-radius:50%;object-fit:cover;">' +
              '<div style="flex:1;"><b>' + i.nome + '</b> (' + i.area + ') — <b>' + (i.status || 'PENDENTE') + '</b><br>' + i.contato + ' | ' + i.email + '<br>' +
                '<button onclick="mudarStatusCurriculo(\'' + i.id + '\',\'APROVADO\')" style="margin-top:6px;background:#16a34a;color:#fff;border:none;padding:5px 10px;border-radius:8px;font-size:12px;cursor:pointer;">✅ Aceitar</button> ' +
                '<button onclick="mudarStatusCurriculo(\'' + i.id + '\',\'RECUSADO\')" style="margin-top:6px;background:#e2e8f0;border:none;padding:5px 10px;border-radius:8px;font-size:12px;cursor:pointer;">✕ Recusar</button>' +
              '</div></div>';
          }).join("")) +
      '</div>'
    ) : "";

    painel.innerHTML = '<div style="display:flex;justify-content:space-between;margin-bottom:12px;"><b>PAINEL INTERNO • TORYX LABS</b><button onclick="localStorage.removeItem(\'toryx_sessao_emp\');location.reload();" style="background:#fee2e2;color:#b91c1c;border:none;padding:6px 10px;border-radius:8px;cursor:pointer;">Sair</button></div>' + crachaHtml + cofreCeo + filaHtml;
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

            if (/inaciocarvalhodebarros|marcosantoniocarvalhodebarros/i.test(email)) {
        if (senha && senha !== "toryx2026") { if (erro) erro.textContent = "Senha de CEO incorreta."; return; }
        const ceoUser = { nome: "Inácio Carvalho de Barros", cargo: "👑 CEO & Fundador", nivel: "CEO" };
        localStorage.setItem("toryx_sessao_emp", JSON.stringify(ceoUser));
        if (modal) modal.style.display = "none";
        window.abrirPainelEmpresa(ceoUser);
        return;
      }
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