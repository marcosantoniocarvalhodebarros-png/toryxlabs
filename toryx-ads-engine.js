// ARQUIVO PROTEGIDO PELO CEO - PROIBIDO ALTERACAO POR FUNCIONARIOS OU CTOS
(function(){
  const PARCEIROS_PATROCINADOS = [
    { titulo: "Ofertas Tech do Dia • Frete Rápido", desc: "Fones, carregadores turbo, acessórios e eletrônicos com desconto.", url: "https://mercadolivre.com.br", tag: "Patrocinado" },
    { titulo: "Achadinhos em Alta • Promoções Relâmpago", desc: "Os produtos mais vendidos da semana selecionados para você.", url: "https://shopee.com.br", tag: "Patrocinado" }
  ];

  function montarMotorGoogle() {
    if (document.getElementById("toryx-google-engine")) return;
    const box = document.createElement("section");
    box.id = "toryx-google-engine";
    box.style.cssText = "max-width:720px;margin:28px auto;padding:20px;background:#ffffff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 6px 24px rgba(0,0,0,0.06);font-family:Inter,sans-serif;color:#1f1f1f;";
    box.innerHTML = `
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;">
        <input id="toryx-q" type="text" placeholder="Pesquisar na web ou buscar ofertas..." style="flex:1;padding:12px 18px;border-radius:99px;border:1px solid #cbd5e1;font-size:15px;outline:none;background:#f8fafc;color:#0f172a;">
        <button id="toryx-btn-q" style="padding:12px 22px;border-radius:99px;border:none;background:#7e22ce;color:#fff;font-weight:600;cursor:pointer;">Buscar</button>
      </div>
      <div id="toryx-sponsored-results" style="display:grid;gap:10px;"></div>
      <div id="toryx-ad-slot" style="margin-top:14px;padding:10px;border-radius:12px;background:#f8fafc;border:1px dashed #cbd5e1;text-align:center;font-size:12px;color:#64748b;">
        Espaço Oficial de Anúncios Toryx Ads (Cole aqui seu script Adsterra / Monetag)
      </div>
    `;

    const main = document.querySelector("main, .container, body");
    if (main) main.appendChild(box);

    const renderAds = (termo) => {
      const cont = document.getElementById("toryx-sponsored-results");
      if (!cont) return;
      cont.innerHTML = PARCEIROS_PATROCINADOS.map(p => `
        <a href="${p.url}" target="_blank" rel="noopener" style="display:block;padding:12px 14px;border-radius:12px;background:#faf5ff;border:1px solid #e9d5ff;text-decoration:none;color:inherit;">
          <div style="font-size:11px;font-weight:700;color:#7e22ce;text-transform:uppercase;margin-bottom:2px;">${p.tag} • Toryx Ads</div>
          <div style="font-size:15px;font-weight:700;color:#1e1b4b;">${termo ? p.titulo + " — " + termo : p.titulo}</div>
          <div style="font-size:13px;color:#475569;margin-top:2px;">${p.desc}</div>
        </a>
      `).join("");
    };

    renderAds("");
    document.getElementById("toryx-btn-q").onclick = () => {
      const q = document.getElementById("toryx-q").value.trim();
      renderAds(q);
      if (q) window.open("https://google.com" + encodeURIComponent(q), "_blank");
    };
  }

  window.addEventListener("DOMContentLoaded", montarMotorGoogle);
})();

