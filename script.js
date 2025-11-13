document.addEventListener('DOMContentLoaded', () => {

    // --- SEÇÃO DE DADOS MOCKADOS ---
    let transactions = [
        { id: 1, descricao: "Salário Mensal", valor: 8000.00, tipo: "Receita", data: "2025-10-06" },
        { id: 2, descricao: "Aluguel", valor: 2000.00, tipo: "Despesa", data: "2025-11-15" },
        { id: 3, descricao: "Supermercado", valor: 1200.99, tipo: "Despesa", data: "2025-07-08" },
        { id: 4, descricao: "Venda de item usado", valor: 323.00, tipo: "Receita", data: "2025-11-19" }
    ];

    // --- SELEÇÃO DOS ELEMENTOS DO DOM ---
    const form = document.getElementById('transactionForm');
    const transactionIdInput = document.getElementById('transactionId');
    const descricaoInput = document.getElementById('descricao');
    const valorInput = document.getElementById('valor');
    const tipoInput = document.getElementById('tipo');
    const dataInput = document.getElementById('data');
    const tableBody = document.getElementById('transactionTableBody');
    const cancelButton = document.getElementById('cancelButton');

    // --- FUNÇÕES DO CRUD ---

    const adicionarTransacao = () => {
        const transacaoData = {
            descricao: descricaoInput.value.trim(),
            valor: parseFloat(valorInput.value),
            tipo: tipoInput.value,
            data: dataInput.value
        };
        /* PONTO CRÍTICO: Simulação de chamada fetch() POST. */
        /* fetch(...); */
        const newId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
        transactions.push({ id: newId, ...transacaoData });
    };

    const renderizarTabela = () => {
        /* PONTO CRÍTICO: Simulação de chamada fetch() GET. */
        /* fetch(...); */
        tableBody.innerHTML = '';
        if (transactions.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Nenhuma transação cadastrada.</td></tr>`;
        } else {
            transactions.forEach(transaction => {
                const row = document.createElement('tr');
                const valorFormatado = transaction.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
                const tipoClasse = transaction.tipo === 'Receita' ? 'receita' : 'despesa';
                const dataFormatada = new Date(transaction.data + 'T00:00:00').toLocaleDateString('pt-BR');

                row.innerHTML = `
                    <td>${transaction.descricao}</td>
                    <td class="${tipoClasse}">${valorFormatado}</td>
                    <td>${transaction.tipo}</td>
                    <td>${dataFormatada}</td>
                    <td class="action-buttons">
                        <button class="btn-edit" onclick="prepararEdicao(${transaction.id})">Editar</button>
                        <button class="btn-delete" onclick="deletarTransacao(${transaction.id})">Excluir</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }
        atualizarResumo();
    };

    const salvarEdicao = () => {
        const id = parseInt(transactionIdInput.value);
        const transacaoData = {
            descricao: descricaoInput.value.trim(),
            valor: parseFloat(valorInput.value),
            tipo: tipoInput.value,
            data: dataInput.value
        };
        /* PONTO CRÍTICO: Simulação de chamada fetch() PUT. */
        /* fetch(...); */
        const index = transactions.findIndex(t => t.id === id);
        if (index !== -1) {
            transactions[index] = { id, ...transacaoData };
        }
    };

    /*
     * CORREÇÃO APLICADA AQUI: Adicionando 'window.'
     * A função agora fica disponível globalmente para o 'onclick' do HTML.
     */
    window.deletarTransacao = (id) => {
        if (confirm('Tem certeza de que deseja excluir esta transação?')) {
            /* PONTO CRÍTICO: Simulação de chamada fetch() DELETE. */
            /* fetch(...); */
            transactions = transactions.filter(t => t.id !== id);
            renderizarTabela();
        }
    };

    // --- FUNÇÕES AUXILIARES ---

    const atualizarResumo = () => {
        const totalReceitas = transactions.filter(t => t.tipo === 'Receita').reduce((acc, t) => acc + t.valor, 0);
        const totalDespesas = transactions.filter(t => t.tipo === 'Despesa').reduce((acc, t) => acc + t.valor, 0);
        const saldoFinal = totalReceitas - totalDespesas;

        document.getElementById('totalReceitas').textContent = totalReceitas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        document.getElementById('totalDespesas').textContent = totalDespesas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        const saldoFinalEl = document.getElementById('saldoFinal');
        saldoFinalEl.textContent = saldoFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        saldoFinalEl.className = saldoFinal >= 0 ? 'positivo' : 'negativo';
    };

    /*
     * CORREÇÃO APLICADA AQUI: Adicionando 'window.'
     * A função agora fica disponível globalmente para o 'onclick' do HTML.
     */
    window.prepararEdicao = (id) => {
        const transaction = transactions.find(t => t.id === id);
        if (transaction) {
            transactionIdInput.value = transaction.id;
            descricaoInput.value = transaction.descricao;
            valorInput.value = transaction.valor;
            tipoInput.value = transaction.tipo;
            dataInput.value = transaction.data;
            cancelButton.style.display = 'inline-block';
            window.scrollTo(0, 0);
        }
    };
    
    const resetarFormulario = () => {
        form.reset();
        transactionIdInput.value = '';
        cancelButton.style.display = 'none';
    };
    
    // --- GERENCIADOR DE EVENTOS E EXECUÇÃO INICIAL ---

    const handleFormSubmit = (event) => {
        event.preventDefault();
        if (!descricaoInput.value || !valorInput.value || !tipoInput.value || !dataInput.value) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        if (transactionIdInput.value) {
            salvarEdicao();
        } else {
            adicionarTransacao();
        }

        resetarFormulario();
        renderizarTabela();
    };
    
    form.addEventListener('submit', handleFormSubmit);
    cancelButton.addEventListener('click', resetarFormulario);

    // Renderiza a tabela pela primeira vez ao carregar a página
    renderizarTabela();
});