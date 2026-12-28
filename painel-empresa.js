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