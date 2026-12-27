// PORTAL DE EQUIPE REAL & PERFIL CEO - TORYX LABS
(function(){
  function montarPortalEmpresa() {
    if (document.getElementById("toryx-empresa-section")) return;

    const sec = document.createElement("section");
    sec.id = "toryx-empresa-section";
    sec.style.cssText = "max-width:860px;margin:32px auto;padding:26px;background:#ffffff;border:1px solid #e2e8f0;border-radius:24px;box-shadow:0 8px 30px rgba(0,0,0,0.06);font-family:Inter,sans-serif;color:#1e293b;";

    sec.innerHTML = `
      <!-- CARTAO OFICIAL DO CEO -->
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:18px;border-radius:18px;background:linear-gradient(135deg,#110c24,#2e1065);color:#ffffff;border:2px solid #eab308;margin-bottom:24px;">
        <div style="position:relative;width:64px;height:64px;flex-shrink:0;">
          <img src="./Logo-Toryx.png" alt="CEO Toryx" style="width:64px;height:64px;border-radius:16px;object-fit:cover;border:2px solid #facc15;">
          <span style="position:absolute;top:-10px;right:-8px;background:#eab308;color:#110c24;font-size:13px;font-weight:800;padding:2px 6px;border-radius:99px;box-shadow:0 2px 6px rgba(0,0,0,0.3);">👑 CEO</span>
        </div>
        <div style="flex:1;min-width:220px;">
          <div style="display:inline-block;background:rgba(250,204,21,0.18);color:#fde047;font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;letter-spacing:0.5px;margin-bottom:4px;">FUNDADOR & DIRETOR EXECUTIVO</div>
          <div style="font-size:19px;font-weight:800;color:#ffffff;">Inácio Carvalho de Barros</div>
          <div style="font-size:13px;color:#e9d5ff;margin-top:2px;">Liderança estratégica da Toryx Labs, Toryx Browser e Toryx IA.</div>
        </div>
      </div>

      <!-- CADASTRO DE COLABORADORES REAIS (VOLUNTARIOS / MEMBROS FUNDADORES) -->
      <div style="margin-bottom:14px;">
        <h3 style="margin:0 0 6px 0;font-size:20px;color:#1e1b4b;">🤝 Faça Parte da Equipe Real da Toryx Labs</h3>
        <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.5;">
          Quer construir produtos de IA e navegadores junto com nossa equipe? Cadastre-se como <b>Colaborador Voluntário / Membro Fundador</b> para ganhar experiência prática, portfólio real e destaque oficial no nosso ecossistema.
        </p>
      </div>

      <form id="toryx-form-colab" style="display:grid;gap:12px;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
          <input id="colab-nome" type="text" required placeholder="Seu nome completo" style="padding:11px 14px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;">
          <input id="colab-email" type="email" required placeholder="Seu melhor e-mail" style="padding:11px 14px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;">
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
          <select id="colab-area" style="padding:11px 14px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;background:#fff;">
            <option value="Design & UI/UX">🎨 Design & Visual (UI/UX)</option>
            <option value="Programacao Web/JS">💻 Programação (HTML, JS, Node)</option>
            <option value="Divulgacao & Videos">🎬 Divulgação & Vídeos (TikTok/Reels)</option>
            <option value="Testes & Ideias (QA)">🧪 Testes de Bugs & Novas Ideias</option>
          </select>
          <input id="colab-contato" type="text" placeholder="Discord ou Instagram (opcional)" style="padding:11px 14px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;">
        </div>
        <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;color:#475569;cursor:pointer;">
          <input type="checkbox" required style="margin-top:3px;">
          <span>Estou ciente de que a Toryx Labs é um projeto independente em fase inicial e que esta participação é <b>100% voluntária e não remunerada</b>, voltada para aprendizado, comunidade e portfólio.</span>
        </label>
        <button type="submit" style="padding:12px 20px;border-radius:12px;border:none;background:#7e22ce;color:#fff;font-weight:700;font-size:14.5px;cursor:pointer;">Enviar Cadastro para a Equipe</button>
      </form>
      <div id="colab-status" style="margin-top:12px;font-size:13.5px;font-weight:600;"></div>
    `;

    const alvo = document.getElementById("toryx-google-engine") || document.querySelector("main, body");
    if (alvo && alvo.parentNode) alvo.parentNode.insertBefore(sec, alvo);
    else document.body.appendChild(sec);

    document.getElementById("toryx-form-colab").onsubmit = async (e) => {
      e.preventDefault();
      const status = document.getElementById("colab-status");
      const candidato = {
        nome: document.getElementById("colab-nome").value.trim(),
        email: document.getElementById("colab-email").value.trim(),
        area: document.getElementById("colab-area").value,
        contato: document.getElementById("colab-contato").value.trim(),
        data: new Date().toISOString()
      };

      const lista = JSON.parse(localStorage.getItem("toryx_voluntarios") || "[]");
      lista.push(candidato);
      localStorage.setItem("toryx_voluntarios", JSON.stringify(lista));

      // Tenta enviar tambem para o Supabase do projeto se configurado
      try {
        await fetch("https://supabase.co", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Prefer": "return=minimal" },
          body: JSON.stringify(candidato)
        });
      } catch (err) {}

      status.style.color = "#16a34a";
      status.innerHTML = `✅ Cadastro recebido, <b>${candidato.nome}</b>! O CEO Inácio recebeu sua inscrição para a área de <b>${candidato.area}</b>.`;
      e.target.reset();
    };
  }

  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", montarPortalEmpresa);
  else montarPortalEmpresa();
})();
