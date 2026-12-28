(function(){
  const SENHA_CEO = "supersecreta";
  const SENHA_GER = "gerente2026";
  let autorizado = (sessionStorage.getItem("toryx_lider_ok") === "1");

  function el(tag, css, text) {
    const d = document.createElement(tag);
    if (css) d.style.cssText = css;
    if (text !== undefined) d.textContent = text;
    return d;
  }

  function verificarLider() {
    if (autorizado) return true;
    const s = prompt("Digite a senha do CEO ou Gerência para aprovar/recusar:");
    if (s === SENHA_CEO || s === SENHA_GER) {
      autorizado = true;
      sessionStorage.setItem("toryx_lider_ok", "1");
      return true;
    }
    if (s !== null) alert("Senha incorreta!");
    return false;
  }

  window.renderListaCurriculos = function() {
    const box = document.getElementById("painel-empresa-ativo");
    if (!box) return;
    box.style.display = "block";
    box.innerHTML = "";

    const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");

    const header = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;");
    header.appendChild(el("h3", "margin:0;font-size:18px;color:#1e1b4b;", "📄 Currículos Recebidos (" + lista.length + ")"));

    const btnLider = el("button", "background:#1e1b4b;color:#fde047;border:none;padding:7px 14px;border-radius:99px;font-size:12px;font-weight:700;cursor:pointer;", autorizado ? "👑 Modo CEO Ativo" : "🔐 Desbloquear Modo CEO");
    btnLider.type = "button";
    btnLider.onclick = function() {
      if (verificarLider()) window.renderListaCurriculos();
    };
    header.appendChild(btnLider);
    box.appendChild(header);

    if (lista.length === 0) {
      box.appendChild(el("p", "color:#64748b;font-size:13.5px;margin:0;", "Nenhum currículo enviado ainda. Preencha o formulário acima para testar!"));
      return;
    }

    lista.forEach(function(c, idx) {
      const card = el("div", "display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid #e2e8f0;border-radius:14px;margin-bottom:10px;background:#f8fafc;");
      const img = el("img", "width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #7e22ce;flex-shrink:0;");
      img.src = c.foto || "./logo-toryx.png";

      const info = el("div", "flex:1;");
      const linha1 = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;");
      linha1.appendChild(el("strong", "font-size:14.5px;color:#0f172a;", c.nome + " — " + c.area));

      const aprovado = (c.status === "APROVADO");
      const badge = el("span", "padding:3px 10px;border-radius:99px;font-size:11px;font-weight:800;background:" + (aprovado ? "#dcfce7" : "#fef9c3") + ";color:" + (aprovado ? "#166534" : "#854d0e") + ";", aprovado ? "✅ APROVADO" : "⏳ AGUARDANDO CEO");
      linha1.appendChild(badge);
      info.appendChild(linha1);

      info.appendChild(el("div", "font-size:12.5px;color:#475569;margin-top:4px;", "Contato: " + c.contato + " | E-mail: " + c.email));
      if (c.bio) info.appendChild(el("div", "font-size:12.5px;color:#334155;font-style:italic;margin-top:4px;", c.bio));

      const acoes = el("div", "display:flex;gap:8px;margin-top:10px;");
      const btnOk = el("button", "background:#16a34a;color:#fff;border:none;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;", "✅ Aceitar Currículo");
      btnOk.type = "button";
      btnOk.onclick = function() {
        if (!verificarLider()) return;
        lista[idx].status = "APROVADO";
        localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
        window.renderListaCurriculos();
      };

      const btnNo = el("button", "background:#dc2626;color:#fff;border:none;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;", "✕ Recusar e Apagar");
      btnNo.type = "button";
      btnNo.onclick = function() {
        if (!verificarLider()) return;
        lista.splice(idx, 1);
        localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
        window.renderListaCurriculos();
      };

      acoes.appendChild(btnOk);
      acoes.appendChild(btnNo);
      info.appendChild(acoes);

      card.appendChild(img);
      card.appendChild(info);
      box.appendChild(card);
    });
  };

  // Preview da foto no formulario
  let fotoColab = "";
  const inpFoto = document.getElementById("c-foto");
  if (inpFoto) {
    inpFoto.onchange = function(e) {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function(ev) {
        fotoColab = ev.target.result;
        const prev = document.getElementById("preview-foto-colab");
        if (prev) prev.src = fotoColab;
      };
      r.readAsDataURL(f);
    };
  }

  // Envio do formulario
  const form = document.getElementById("form-cadastro-empresa");
  if (form) {
    form.onsubmit = function(e) {
      e.preventDefault();
      const lista = JSON.parse(localStorage.getItem("toryx_inscritos_empresa") || "[]");
      lista.push({
        foto: fotoColab || "./logo-toryx.png",
        nome: document.getElementById("c-nome").value.trim(),
        email: document.getElementById("c-email").value.toLowerCase().trim(),
        area: document.getElementById("c-cargo").value,
        contato: document.getElementById("c-contato").value.trim(),
        bio: document.getElementById("c-bio") ? document.getElementById("c-bio").value.trim() : "",
        status: "PENDENTE"
      });
      localStorage.setItem("toryx_inscritos_empresa", JSON.stringify(lista));
      const msg = document.getElementById("c-msg");
      if (msg) {
        msg.style.color = "#16a34a";
        msg.textContent = "✅ Currículo enviado com sucesso! Veja abaixo na lista de aprovação do CEO.";
      }
      form.reset();
      const prev = document.getElementById("preview-foto-colab");
      if (prev) prev.src = "./logo-toryx.png";
      fotoColab = "";
      window.renderListaCurriculos();
    };
  }

  // Esconde o botao antigo de abrir painel separado e renderiza a lista direto na pagina
  const btnTopo = document.getElementById("btn-conta-empresa");
  if (btnTopo) btnTopo.style.display = "none";

  window.renderListaCurriculos();
})();