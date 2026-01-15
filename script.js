(function () {
  const formOrc = document.getElementById('form-orcamento');
  const formRec = document.getElementById('form-recibo');

  const tempoEntregaInput = document.getElementById('tempoEntrega');
  const valorVTInput = document.getElementById('valorVT');
  const tempoEntregaReciboInput = document.getElementById('tempoEntregaRecibo');
  const valorPagoInput = document.getElementById('valorPago');

  const statusOrcamento = document.getElementById('status-orcamento');
  const statusRecibo = document.getElementById('status-recibo');

  const btnConcluirOrc = document.getElementById('concluir-orcamento');
  const btnGerarDocs = document.getElementById('gerar-documentos');
  const btnLimparOrc = document.getElementById('limpar-orcamento');
  const btnLimparRec = document.getElementById('limpar-recibo');
  const btnVoltarEditar = document.getElementById('voltar-editar');
  const btnImprimir = document.getElementById('btn-imprimir');

  const resultsWrapper = document.getElementById('results-wrapper');
  const resultsActions = document.getElementById('results-actions');
  const formsSection = document.getElementById('forms-section');

  const numReciboInput = document.getElementById('numRecibo');
  const dataReciboOut = document.getElementById('out-dataRecibo');

  /**
   * Sincroniza valores do orçamento para o recibo
   */
  function syncFromOrcamento() {
    tempoEntregaReciboInput.value = tempoEntregaInput.value;
    valorPagoInput.value = valorVTInput.value;
  }

  /**
   * Atualiza o status do orçamento como concluído
   */
  function marcarOrcamentoConcluido() {
    statusOrcamento.textContent = 'Concluído';
    statusOrcamento.style.borderColor = 'rgba(52,211,153,0.9)';
    statusOrcamento.style.background = 'rgba(6,78,59,0.7)';
    statusRecibo.classList.remove('inactive');
    statusRecibo.textContent = 'Em edição';
  }

  /**
   * Gera número de recibo baseado na data e hora
   */
  function gerarNumRecibo() {
    const now = new Date();
    return [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
      String(now.getHours()).padStart(2, '0'),
      String(now.getMinutes()).padStart(2, '0'),
      String(now.getSeconds()).padStart(2, '0')
    ].join('');
  }

  /**
   * Formata a data para exibição
   */
  function formatarDataRecibo(now) {
    const dateStr = now.toLocaleDateString('pt-BR');
    const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return `Emitido em ${dateStr} às ${timeStr}`;
  }

  /**
   * Preenche os campos de output com os dados do formulário
   */
  function preencherSaidaDados() {
    document.getElementById('out-empresa').textContent = document.getElementById('empresa').value;
    document.getElementById('out-tema').textContent = document.getElementById('tema').value;
    document.getElementById('out-tempoVT').textContent = document.getElementById('tempoVT').value;
    document.getElementById('out-modeloProducao').textContent = document.getElementById('modeloProducao').value;
    document.getElementById('out-estiloProducao').textContent = document.getElementById('estiloProducao').value;
    document.getElementById('out-locutor').textContent = document.getElementById('locutor').value;
    document.getElementById('out-tempoEntrega').textContent = document.getElementById('tempoEntrega').value;
    document.getElementById('out-valorVT').textContent = document.getElementById('valorVT').value;

    document.getElementById('out-numRecibo').textContent = numReciboInput.value;
    document.getElementById('out-empresaSolicitante').textContent = document.getElementById('empresaSolicitante').value;
    document.getElementById('out-cpfCnpj').textContent = document.getElementById('cpfCnpj').value;
    document.getElementById('out-tempoEntregaRecibo').textContent = tempoEntregaReciboInput.value;
    document.getElementById('out-valorPago').textContent = valorPagoInput.value;
  }

  /**
   * Atualiza o status do recibo como concluído
   */
  function marcarReciboConcluido() {
    statusRecibo.textContent = 'Concluído';
    statusRecibo.style.borderColor = 'rgba(52,211,153,0.9)';
    statusRecibo.style.background = 'rgba(6,78,59,0.7)';
  }

  /**
   * Exibe os documentos gerados
   */
  function exibirDocumentosGerados() {
    formsSection.style.display = 'none';
    resultsWrapper.classList.add('visible');
    resultsActions.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Retorna para a tela de edição
   */
  function voltarParaEdicao() {
    formsSection.style.display = 'grid';
    resultsWrapper.classList.remove('visible');
    resultsActions.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Reseta o status do orçamento
   */
  function resetarStatusOrcamento() {
    statusOrcamento.textContent = 'Em edição';
    statusOrcamento.style.borderColor = 'rgba(52,211,153,0.6)';
    statusOrcamento.style.background = 'rgba(6,78,59,0.4)';
  }

  /**
   * Reseta o status do recibo
   */
  function resetarStatusRecibo() {
    statusRecibo.textContent = 'Em edição';
    statusRecibo.classList.remove('inactive');
    statusRecibo.style.borderColor = 'rgba(148,163,184,0.7)';
    statusRecibo.style.background = 'rgba(31,41,55,0.8)';
  }

  // Event Listeners
  tempoEntregaInput.addEventListener('input', syncFromOrcamento);
  valorVTInput.addEventListener('input', syncFromOrcamento);

  btnConcluirOrc.addEventListener('click', function () {
    if (!formOrc.reportValidity()) return;
    syncFromOrcamento();
    marcarOrcamentoConcluido();
  });

  btnGerarDocs.addEventListener('click', function () {
    if (!formOrc.reportValidity()) {
      alert('Preencha todos os campos do orçamento antes de gerar os documentos.');
      return;
    }
    if (!formRec.reportValidity()) {
      alert('Preencha todos os campos do comprovante de pagamento antes de gerar os documentos.');
      return;
    }

    const now = new Date();
    const numRecibo = gerarNumRecibo();
    numReciboInput.value = numRecibo;
    dataReciboOut.textContent = formatarDataRecibo(now);

    marcarReciboConcluido();
    preencherSaidaDados();
    exibirDocumentosGerados();
  });

  btnVoltarEditar.addEventListener('click', function () {
    voltarParaEdicao();
  });

  btnImprimir.addEventListener('click', function () {
    window.print();
  });

  btnLimparOrc.addEventListener('click', function () {
    if (!confirm('Deseja realmente limpar todos os campos do orçamento?')) return;
    formOrc.reset();
    syncFromOrcamento();
    resetarStatusOrcamento();
  });

  btnLimparRec.addEventListener('click', function () {
    if (!confirm('Deseja realmente limpar todos os campos do comprovante?')) return;
    const empresaSolicitante = document.getElementById('empresaSolicitante');
    const cpfCnpj = document.getElementById('cpfCnpj');
    const currentTempoEntrega = tempoEntregaReciboInput.value;
    const currentValorPago = valorPagoInput.value;
    formRec.reset();
    tempoEntregaReciboInput.value = currentTempoEntrega;
    valorPagoInput.value = currentValorPago;
    numReciboInput.value = '';
    empresaSolicitante.value = '';
    cpfCnpj.value = '';
    resetarStatusRecibo();
  });
})();
