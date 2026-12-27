// MODULO FINANCEIRO MERCADO PAGO PROTEGIDO PELO CEO
(function(){
  function criarModalMercadoPago() {
    if (document.getElementById("toryx-support-btn")) return;

    const btn = document.createElement("button");
    btn.id = "toryx-support-btn";
    btn.type = "button";
    btn.innerHTML = "💜 Apoiar / Support";
    btn.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9990;background:#ffffff;color:#6b21a8;border:1px solid #d8b4fe;border-radius:99px;padding:8px 14px;font-family:Inter,sans-serif;font-size:12.5px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px rgba(107,33,168,0.14);";
    document.body.appendChild(btn);

    const modal = document.createElement("div");
    modal.id = "toryx-support-modal";
    modal.style.cssText = "display:none;position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.55);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    modal.innerHTML = `
      <div style="background:#ffffff;color:#1e293b;max-width:400px;width:100%;border-radius:22px;padding:22px;box-shadow:0 20px 40px rgba(0,0,0,0.2);position:relative;">
        <button id="toryx-sup-close" style="position:absolute;top:14px;right:14px;border:none;background:#f1f5f9;color:#475569;width:30px;height:30px;border-radius:99px;cursor:pointer;font-weight:bold;">✕</button>
        <div style="font-size:18px;font-weight:700;color:#581c87;margin-bottom:6px;">💜 Apoiar a Toryx Labs</div>
        <p style="font-size:13px;color:#475569;margin:0 0 12px 0;line-height:1.45;">Apoie via <b>Pix</b> (QR Code / Copia e Cola) ou <b>Cartão</b> (Brasil e Internacional) pelo Mercado Pago:</p>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px;">
          <button class="tx-val" data-v="2" style="padding:10px 0;border-radius:12px;border:1px solid #d8b4fe;background:#faf5ff;color:#6b21a8;font-weight:700;cursor:pointer;">R$ 2</button>
          <button class="tx-val" data-v="5" style="padding:10px 0;border-radius:12px;border:1px solid #d8b4fe;background:#faf5ff;color:#6b21a8;font-weight:700;cursor:pointer;">R$ 5</button>
          <button class="tx-val" data-v="10" style="padding:10px 0;border-radius:12px;border:1px solid #d8b4fe;background:#faf5ff;color:#6b21a8;font-weight:700;cursor:pointer;">R$ 10</button>
          <button class="tx-val" data-v="25" style="padding:10px 0;border-radius:12px;border:1px solid #d8b4fe;background:#faf5ff;color:#6b21a8;font-weight:700;cursor:pointer;">R$ 25</button>
        </div>
        <div style="margin-bottom:10px;">
          <input id="tx-custom-val" type="number" min="1" step="1" value="5" placeholder="Valor em R$" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid #cbd5e1;font-size:14px;">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
          <button id="tx-btn-pix" style="padding:11px 10px;border-radius:12px;border:none;background:#7e22ce;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">💠 Pagar com Pix</button>
          <button id="tx-btn-card" style="padding:11px 10px;border-radius:12px;border:none;background:#0284c7;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">💳 Cartão (BR / Global)</button>
        </div>
        <div id="tx-pix-area" style="text-align:center;font-size:13px;color:#475569;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    btn.onclick = () => { modal.style.display = "flex"; };
    document.getElementById("toryx-sup-close").onclick = () => { modal.style.display = "none"; };
    modal.querySelectorAll(".tx-val").forEach(b => {
      b.onclick = () => { document.getElementById("tx-custom-val").value = b.dataset.v; gerarPix(b.dataset.v); };
    });

    async function gerarPix(valor) {
      const area = document.getElementById("tx-pix-area");
      const vNum = Math.max(1, Number(valor || 5));
      area.innerHTML = "Gerando QR Code e Pix Copia e Cola...";
      try {
        const res = await fetch("/api/pix", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ valor: vNum, price: vNum, amount: vNum, plano: "Apoio ao Criador", email: localStorage.getItem("toryx_email") || "apoiador@toryxlabs.com" })
        });
        const data = await res.json();
        const qrImg = data.qr_code_base64 || data.qrCodeBase64 || data.qr_image || "";
        const copiaCola = data.qr_code || data.copia_e_cola || data.pixCopiaECola || "";
        if (qrImg || copiaCola) {
          area.innerHTML = `
            ${qrImg ? `<img src="${qrImg.startsWith("data:") ? qrImg : "data:image/png;base64," + qrImg}" style="width:170px;height:170px;margin:8px auto;display:block;border-radius:12px;border:1px solid #e2e8f0;">` : ""}
            <textarea readonly style="width:100%;height:54px;font-size:11px;padding:6px;border-radius:8px;border:1px solid #cbd5e1;margin-top:6px;">${copiaCola}</textarea>
            <button id="tx-copy-pix" style="margin-top:6px;width:100%;padding:9px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:600;cursor:pointer;">📋 Copiar Código Pix</button>
          `;
          const copyBtn = document.getElementById("tx-copy-pix");
          if (copyBtn) copyBtn.onclick = () => { navigator.clipboard.writeText(copiaCola); copyBtn.textContent = "Código Pix Copiado! ✔"; };
        } else {
          area.innerHTML = "<span style='color:#dc2626;'>Não foi possível gerar o Pix agora.</span>";
        }
      } catch (e) { area.innerHTML = "<span style='color:#dc2626;'>Erro ao gerar Pix.</span>"; }
    }

    async function pagarCartao() {
      const area = document.getElementById("tx-pix-area");
      const vNum = Math.max(1, Number(document.getElementById("tx-custom-val").value || 5));
      area.innerHTML = "Abrindo Checkout Mercado Pago (Cartão)...";
      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ valor: vNum })
        });
        const data = await res.json();
        if (data.init_point) {
          window.open(data.init_point, "_blank");
          area.innerHTML = `<a href="${data.init_point}" target="_blank" style="color:#0284c7;font-weight:700;">Abrir página de pagamento com Cartão ↗</a>`;
        } else { area.innerHTML = "<span style='color:#dc2626;'>Erro ao iniciar checkout.</span>"; }
      } catch (e) { area.innerHTML = "<span style='color:#dc2626;'>Erro de conexão.</span>"; }
    }

    document.getElementById("tx-btn-pix").onclick = () => gerarPix(document.getElementById("tx-custom-val").value);
    document.getElementById("tx-btn-card").onclick = pagarCartao;
  }
  if (document.readyState === "loading") { window.addEventListener("DOMContentLoaded", criarModalMercadoPago); } else { criarModalMercadoPago(); }
})();

