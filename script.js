// Data Storage
let membros = JSON.parse(localStorage.getItem('membros')) || [];
let receitas = JSON.parse(localStorage.getItem('receitas')) || [];
let despesas = JSON.parse(localStorage.getItem('despesas')) || [];
let eventos = JSON.parse(localStorage.getItem('eventos')) || [];
let cadastros = JSON.parse(localStorage.getItem('cadastrosPendentes')) || [];
let currentUser = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada'); // Debug
    
    // Verificar se usuário já está logado
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser === 'admin') {
        // Mostrar sistema principal
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainSystem').classList.remove('d-none');
        
        // Carregar dados
        loadSampleData();
        
        // Mostrar Dashboard por padrão
        showSection('dashboard');
    }
    
    // Setup login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Formulário submetido'); // Debug
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            console.log('Dados:', username, password); // Debug
            
            if (username === 'admin' && password === 'admin123') {
                // Salvar usuário logado
                localStorage.setItem('currentUser', 'admin');
                
                // Esconder tela de login
                document.getElementById('loginScreen').style.display = 'none';
                // Mostrar sistema principal
                document.getElementById('mainSystem').classList.remove('d-none');
                
                alert('Login realizado com sucesso!');
                
                // Carregar dados
                loadSampleData();
                
                // Mostrar Dashboard por padrão
                showSection('dashboard');
            } else {
                alert('Usuário ou senha incorretos!\n\nUse: admin / admin123');
            }
        });
    }
});

// Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.remove('d-none');
    }
    
    // Update nav links in dropdown
    document.querySelectorAll('.dropdown-item').forEach(link => {
        link.classList.remove('active');
    });
    
    // Find and activate the corresponding dropdown item
    const activeLink = document.querySelector(`.dropdown-item[onclick*="${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Close the dropdown menu
    const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('sectionsMenu'));
    if (dropdown) {
        dropdown.hide();
    }
    
    // Load section data
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'membros':
            loadMembros();
            break;
        case 'cadastros':
            loadCadastros();
            break;
        case 'financas':
            loadReceitas();
            loadDespesas();
            loadFinanceTables();
            break;
        case 'eventos':
            loadEventos();
            break;
    }
}

// Dashboard
function loadDashboard() {
    // Dashboard simplificado - apenas tela de boas-vindas
    console.log('Dashboard carregado - tela de boas-vindas');
}

// Cadastros Management
function loadCadastros() {
    // Recarregar cadastros do localStorage
    cadastros = JSON.parse(localStorage.getItem('cadastrosPendentes')) || [];
    console.log('Cadastros carregados:', cadastros.length); // Debug
    updateCadastroStats();
    renderizarCadastros();
}

function updateCadastroStats() {
    const total = cadastros.length;
    const pendentes = cadastros.filter(c => c.status === 'pendente').length;
    const aprovados = cadastros.filter(c => c.status === 'aprovado').length;
    const rejeitados = cadastros.filter(c => c.status === 'rejeitado').length;
    
    console.log('Stats - Total:', total, 'Pendentes:', pendentes, 'Aprovados:', aprovados, 'Rejeitados:', rejeitados);
    
    document.getElementById('totalCadastros').textContent = total;
    document.getElementById('cadastrosPendentes').textContent = pendentes;
    document.getElementById('cadastrosAprovados').textContent = aprovados;
    document.getElementById('cadastrosRejeitados').textContent = rejeitados;
}

function renderizarCadastros() {
    const container = document.getElementById('listaCadastros');
    if (!container) return;
    
    console.log('Renderizando cadastros, total:', cadastros.length);
    
    if (cadastros.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-inbox" style="font-size: 3rem; color: #6c757d;"></i>
                <h4 class="mt-3">Nenhum cadastro encontrado</h4>
                <p class="text-muted">Não há cadastros registrados no sistema.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = cadastros.map(cadastro => `
        <div class="card mb-3">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <h5 class="card-title">
                            ${cadastro.nome}
                            <span class="badge status-${cadastro.status} ms-2">${cadastro.status}</span>
                        </h5>
                        <div class="row">
                            <div class="col-md-6">
                                <strong>Email:</strong> ${cadastro.email}<br>
                                <strong>Telefone:</strong> ${cadastro.telefone}<br>
                                ${cadastro.cpf ? `<strong>CPF:</strong> ${cadastro.cpf}<br>` : ''}
                            </div>
                            <div class="col-md-6">
                                ${cadastro.dataNascimento ? `<strong>Nascimento:</strong> ${formatDate(cadastro.dataNascimento)}<br>` : ''}
                                <strong>Cadastro:</strong> ${formatDate(cadastro.dataCadastro)}<br>
                                ${cadastro.estadoCivil ? `<strong>Estado Civil:</strong> ${cadastro.estadoCivil}<br>` : ''}
                            </div>
                        </div>
                        ${cadastro.endereco ? `
                            <div class="mt-2">
                                <strong>Endereço:</strong> ${cadastro.endereco}, ${cadastro.bairro || ''}, ${cadastro.cidade || ''}-${cadastro.estado || ''}<br>
                                ${cadastro.cep ? `<strong>CEP:</strong> ${cadastro.cep}` : ''}
                            </div>
                        ` : ''}
                        ${cadastro.profissao ? `<strong>Profissão:</strong> ${cadastro.profissao}<br>` : ''}
                        ${cadastro.comoConheceu ? `<strong>Como conheceu:</strong> ${cadastro.comoConheceu}` : ''}
                    </div>
                    <div class="d-flex flex-column">
                        ${cadastro.status === 'pendente' ? `
                            <button class="btn btn-success btn-sm mb-2" onclick="aprovarCadastro('${cadastro.id}')">
                                <i class="bi bi-check-circle"></i> Aprovar
                            </button>
                            <button class="btn btn-danger btn-sm mb-2" onclick="rejeitarCadastro('${cadastro.id}')">
                                <i class="bi bi-x-circle"></i> Rejeitar
                            </button>
                        ` : ''}
                        <button class="btn btn-info btn-sm" onclick="verDetalhesCadastro('${cadastro.id}')">
                            <i class="bi bi-eye"></i> Detalhes
                        </button>
                        ${cadastro.status === 'aprovado' ? `
                            <button class="btn btn-primary btn-sm mt-2" onclick="adicionarComoMembro('${cadastro.id}')">
                                <i class="bi bi-person-plus"></i> Adicionar como Membro
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function aprovarCadastro(id) {
    if (confirm('Tem certeza que deseja aprovar este cadastro?')) {
        const index = cadastros.findIndex(c => c.id === id);
        if (index !== -1) {
            cadastros[index].status = 'aprovado';
            cadastros[index].dataAprovacao = new Date().toISOString();
            salvarCadastros();
            alert('Cadastro aprovado com sucesso!');
        }
    }
}

function rejeitarCadastro(id) {
    if (confirm('Tem certeza que deseja rejeitar este cadastro?')) {
        const index = cadastros.findIndex(c => c.id === id);
        if (index !== -1) {
            cadastros[index].status = 'rejeitado';
            cadastros[index].dataRejeicao = new Date().toISOString();
            salvarCadastros();
            alert('Cadastro rejeitado com sucesso!');
        }
    }
}

function verDetalhesCadastro(id) {
    const cadastro = cadastros.find(c => c.id === id);
    if (cadastro) {
        let detalhes = `DADOS COMPLETOS\n\n`;
        detalhes += `Nome: ${cadastro.nome}\n`;
        detalhes += `Email: ${cadastro.email}\n`;
        detalhes += `Telefone: ${cadastro.telefone}\n`;
        if (cadastro.cpf) detalhes += `CPF: ${cadastro.cpf}\n`;
        if (cadastro.dataNascimento) detalhes += `Nascimento: ${formatDate(cadastro.dataNascimento)}\n`;
        if (cadastro.endereco) detalhes += `Endereço: ${cadastro.endereco}\n`;
        if (cadastro.bairro) detalhes += `Bairro: ${cadastro.bairro}\n`;
        if (cadastro.cidade) detalhes += `Cidade: ${cadastro.cidade}\n`;
        if (cadastro.estado) detalhes += `Estado: ${cadastro.estado}\n`;
        if (cadastro.cep) detalhes += `CEP: ${cadastro.cep}\n`;
        if (cadastro.estadoCivil) detalhes += `Estado Civil: ${cadastro.estadoCivil}\n`;
        if (cadastro.profissao) detalhes += `Profissão: ${cadastro.profissao}\n`;
        if (cadastro.comoConheceu) detalhes += `Como conheceu: ${cadastro.comoConheceu}\n`;
        detalhes += `Data Cadastro: ${formatDate(cadastro.dataCadastro)}\n`;
        detalhes += `Status: ${cadastro.status}\n`;
        if (cadastro.dataAprovacao) detalhes += `Data Aprovação: ${formatDate(cadastro.dataAprovacao)}\n`;
        if (cadastro.dataRejeicao) detalhes += `Data Rejeição: ${formatDate(cadastro.dataRejeicao)}\n`;
        
        alert(detalhes);
    }
}

function adicionarComoMembro(id) {
    const cadastro = cadastros.find(c => c.id === id);
    if (cadastro && cadastro.status === 'aprovado') {
        if (confirm(`Deseja adicionar ${cadastro.nome} como membro da igreja?`)) {
            const novoMembro = {
                id: Date.now().toString(),
                nome: cadastro.nome,
                email: cadastro.email,
                telefone: cadastro.telefone,
                cpf: cadastro.cpf || '',
                dataNascimento: cadastro.dataNascimento || '',
                endereco: cadastro.endereco || '',
                bairro: cadastro.bairro || '',
                cidade: cadastro.cidade || '',
                estado: cadastro.estado || '',
                cep: cadastro.cep || '',
                estadoCivil: cadastro.estadoCivil || '',
                profissao: cadastro.profissao || '',
                status: 'ativo',
                dataCadastro: cadastro.dataCadastro,
                dataAprovacao: cadastro.dataAprovacao
            };
            
            membros.push(novoMembro);
            localStorage.setItem('membros', JSON.stringify(membros));
            
            // Marcar cadastro como processado
            cadastro.status = 'processado';
            cadastro.dataProcessamento = new Date().toISOString();
            salvarCadastros();
            
            alert(`${cadastro.nome} foi adicionado como membro com sucesso!`);
            loadCadastros();
        }
    }
}

function aplicarFiltrosCadastros() {
    const statusFiltro = document.getElementById('filtroCadastroStatus').value;
    const buscaNome = document.getElementById('buscaCadastroNome').value.toLowerCase();
    const buscaEmail = document.getElementById('buscaCadastroEmail').value.toLowerCase();
    
    let cadastrosFiltrados = cadastros.filter(cadastro => {
        const statusMatch = statusFiltro === 'todos' || cadastro.status === statusFiltro;
        const nomeMatch = !buscaNome || cadastro.nome.toLowerCase().includes(buscaNome);
        const emailMatch = !buscaEmail || cadastro.email.toLowerCase().includes(buscaEmail);
        
        return statusMatch && nomeMatch && emailMatch;
    });
    
    renderizarCadastrosFiltrados(cadastrosFiltrados);
}

function limparFiltrosCadastros() {
    document.getElementById('filtroCadastroStatus').value = 'todos';
    document.getElementById('buscaCadastroNome').value = '';
    document.getElementById('buscaCadastroEmail').value = '';
    renderizarCadastros();
}

function renderizarCadastrosFiltrados(cadastrosFiltrados) {
    const container = document.getElementById('listaCadastros');
    if (!container) return;
    
    if (cadastrosFiltrados.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-inbox" style="font-size: 3rem; color: #7e8ba3;"></i>
                <h4 class="mt-3 text-white">Nenhum cadastro encontrado</h4>
                <p class="text-white">Não há cadastros com os filtros selecionados.</p>
            </div>
        `;
        return;
    }
    
    // Substituir temporariamente a array de cadastros
    const originalCadastros = cadastros;
    cadastros = cadastrosFiltrados;
    renderizarCadastros();
    cadastros = originalCadastros;
}

function exportarCadastros() {
    let csv = 'Nome,Email,Telefone,CPF,Data Nascimento,Endereço,Bairro,Cidade,Estado,CEP,Estado Civil,Profissão,Como Conheceu,Data Cadastro,Status,Data Aprovação,Data Rejeição\n';
    
    cadastros.forEach(cadastro => {
        csv += `"${cadastro.nome}","${cadastro.email}","${cadastro.telefone}","${cadastro.cpf || ''}","${cadastro.dataNascimento || ''}","${cadastro.endereco || ''}","${cadastro.bairro || ''}","${cadastro.cidade || ''}","${cadastro.estado || ''}","${cadastro.cep || ''}","${cadastro.estadoCivil || ''}","${cadastro.profissao || ''}","${cadastro.comoConheceu || ''}","${formatDate(cadastro.dataCadastro)}","${cadastro.status}","${cadastro.dataAprovacao || ''}","${cadastro.dataRejeicao || ''}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `cadastros_icb_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function salvarCadastros() {
    localStorage.setItem('cadastrosPendentes', JSON.stringify(cadastros));
    loadCadastros();
}

// Função para gerar link de cadastro
function gerarLinkCadastro() {
    const urlBase = 'https://cadastrosicb.vercel.app/';
    
    // Copiar para área de transferência
    navigator.clipboard.writeText(urlBase).then(() => {
        alert('Link de cadastro copiado para área de transferência!\n\n' +
              'Compartilhe este link com os membros da igreja:\n\n' +
              urlBase + '\n\n' +
              'Os membros poderão se cadastrar usando qualquer navegador.');
    }).catch(err => {
        // Fallback: método antigo
        const textArea = document.createElement('textarea');
        textArea.value = urlBase;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        textArea.style.left = '0';
        textArea.style.top = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        alert('Link de cadastro copiado!\n\n' +
              'Compartilhe: ' + urlBase);
    });
}

// Função para enviar link por WhatsApp
function enviarLinkWhatsApp() {
    const urlBase = 'https://cadastrosicb.vercel.app/';
    const mensagem = `Olá! 🙏‍♂️\n\nFaça seu cadastro na igreja usando este link:\n\n${urlBase}\n\nPreencha seus dados e aguarde a aprovação. 📱️\n\nDeus abençoe! 🙏`;
    
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
}

// Função para enviar link por email
function enviarLinkEmail() {
    const urlBase = 'https://cadastrosicb.vercel.app/';
    
    const assunto = encodeURIComponent('Link de Cadastro - Igreja ICB');
    const corpo = encodeURIComponent(`Olá!\n\nAcesse o link abaixo para fazer seu cadastro na igreja:\n\n${urlBase}\n\nPreencha todos os dados e aguarde a aprovação da liderança.\n\nAtencios,\nEquipe ICB`);
    
    window.location.href = `mailto:?subject=${assunto}&body=${corpo}`;
}

// Função para exibir opções de compartilhamento
function mostrarOpcoesCompartilhamento() {
    const urlBase = 'https://cadastrosicb.vercel.app/';
    
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div class="modal fade show d-block" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center;">
            <div class="modal-content" style="background: white; padding: 2rem; border-radius: 15px; max-width: 400px; width: 90%;">
                <div class="modal-header">
                    <h5 class="modal-title">Compartilhar Link de Cadastro</h5>
                    <button type="button" class="btn-close" onclick="this.parentElement.parentElement.parentElement.parentElement.remove()" style="background: none; border: none; font-size: 24px; float: right;">&times;</button>
                </div>
                <div class="modal-body">
                    <p><strong>Link de Cadastro:</strong></p>
                    <div class="input-group mb-3">
                        <input type="text" class="form-control" value="${urlBase}" id="linkCadastroInput" readonly>
                        <button class="btn btn-outline-secondary" onclick="copiarLinkCadastro()">
                            <i class="bi bi-clipboard"></i> Copiar
                        </button>
                    </div>
                    <div class="d-grid gap-2">
                        <button class="btn btn-success" onclick="enviarLinkWhatsApp()">
                            <i class="bi bi-whatsapp"></i> WhatsApp
                        </button>
                        <button class="btn btn-info" onclick="enviarLinkEmail()">
                            <i class="bi bi-envelope"></i> Email
                        </button>
                        <button class="btn btn-primary" onclick="copiarLinkCadastro()">
                            <i class="bi bi-clipboard"></i> Copiar Link
                        </button>
                    </div>
                    <div class="mt-3">
                        <small class="text-muted">Compartilhe este link com os membros para que possam se cadastrar.</small>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Auto-remove após 10 segundos se não fechar nada
    setTimeout(() => {
        if (document.body.contains(modal)) {
            modal.remove();
        }
    }, 10000);
}

function copiarLinkCadastro() {
    const input = document.getElementById('linkCadastroInput');
    if (input) {
        input.select();
        document.execCommand('copy');
        alert('Link copiado com sucesso!');
    }
}

// Função para debug do localStorage
function debugLocalStorage() {
    console.log('=== DEBUG LOCALSTORAGE ===');
    console.log('currentUser:', localStorage.getItem('currentUser'));
    console.log('membros:', JSON.parse(localStorage.getItem('membros')));
    console.log('cadastrosPendentes:', JSON.parse(localStorage.getItem('cadastrosPendentes')));
    console.log('receitas:', JSON.parse(localStorage.getItem('receitas')));
    console.log('despesas:', JSON.parse(localStorage.getItem('despesas')));
    console.log('eventos:', JSON.parse(localStorage.getItem('eventos')));
    console.log('=== FIM DEBUG ===');
}

// Função para mostrar formulário de cadastro integrado
function showCadastroForm() {
    const modal = new bootstrap.Modal(document.getElementById('cadastroIntegradoModal'));
    modal.show();
}

// Função para salvar cadastro integrado
function saveCadastroIntegrado() {
    const nome = document.getElementById('cadastroNome').value;
    const email = document.getElementById('cadastroEmail').value;
    const telefone = document.getElementById('cadastroTelefone').value;
    
    if (!nome || !email || !telefone) {
        alert('Por favor, preencha os campos obrigatórios (*).');
        return;
    }
    
    const cadastro = {
        id: Date.now().toString(),
        nome: nome,
        email: email,
        telefone: telefone,
        cpf: document.getElementById('cadastroCpf').value,
        dataNascimento: document.getElementById('cadastroDataNascimento').value,
        endereco: document.getElementById('cadastroEndereco').value,
        bairro: document.getElementById('cadastroBairro').value,
        cidade: document.getElementById('cadastroCidade').value,
        estado: document.getElementById('cadastroEstado').value,
        cep: document.getElementById('cadastroCep').value,
        estadoCivil: document.getElementById('cadastroEstadoCivil').value,
        profissao: document.getElementById('cadastroProfissao').value,
        comoConheceu: document.getElementById('cadastroComoConheceu').value,
        dataCadastro: new Date().toISOString(),
        status: 'pendente'
    };
    
    // Salvar no localStorage
    let cadastros = JSON.parse(localStorage.getItem('cadastrosPendentes')) || [];
    cadastros.push(cadastro);
    localStorage.setItem('cadastrosPendentes', JSON.stringify(cadastros));
    
    // Fechar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('cadastroIntegradoModal'));
    modal.hide();
    
    // Limpar formulário
    document.getElementById('cadastroIntegradoForm').reset();
    
    // Mostrar mensagem de sucesso
    alert('Cadastro recebido com sucesso!\n\nO administrador irá analisar seu cadastro em breve.');
    
    // Atualizar lista se estiver na seção de cadastros
    if (document.getElementById('cadastros').classList.contains('d-none') === false) {
        loadCadastros();
    }
}

// Adicionar botão de reset ao formulário
document.addEventListener('DOMContentLoaded', function() {
    const cadastroForm = document.getElementById('cadastroIntegradoForm');
    if (cadastroForm) {
        // Adicionar botão de reset
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'btn btn-outline-secondary mt-2';
        resetBtn.innerHTML = '<i class="bi bi-arrow-clockwise"></i> Limpar Formulário';
        resetBtn.onclick = function() {
            cadastroForm.reset();
        };
        
        // Adicionar antes do modal-footer
        const modalBody = document.querySelector('#cadastroIntegradoModal .modal-body');
        if (modalBody) {
            modalBody.appendChild(resetBtn);
        }
    }
});

function loadRecentActivities() {
    const activities = [];
    
    // Add recent receitas
    receitas.slice(-3).reverse().forEach(r => {
        activities.push({
            type: 'receita',
            description: `Receita: ${r.tipo} - ${formatCurrency(r.valor)}`,
            date: r.data,
            icon: 'bi-cash-stack',
            color: 'text-success'
        });
    });
    
    // Add recent despesas
    despesas.slice(-3).reverse().forEach(d => {
        activities.push({
            type: 'despesa',
            description: `Despesa: ${d.categoria} - ${formatCurrency(d.valor)}`,
            date: d.data,
            icon: 'bi-receipt',
            color: 'text-danger'
        });
    });
    
    // Add new membros
    membros.slice(-2).reverse().forEach(m => {
        activities.push({
            type: 'membro',
            description: `Novo membro: ${m.nome}`,
            date: m.dataCadastro,
            icon: 'bi-person-plus',
            color: 'text-primary'
        });
    });
    
    // Sort by date
    activities.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const activitiesHtml = activities.slice(0, 5).map(activity => `
        <div class="activity-item">
            <div class="d-flex align-items-center">
                <i class="bi ${activity.icon} ${activity.color} me-2"></i>
                <div>
                    <small class="text-muted">${formatDate(activity.date)}</small>
                    <div>${activity.description}</div>
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('atividadesRecentes').innerHTML = activitiesHtml || '<p class="text-muted">Nenhuma atividade recente</p>';
}

function loadFinanceTable() {
    const tbody = document.getElementById('financeTable');
    if (!tbody) return;
    
    // Get last 6 months data
    const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const currentDate = new Date();
    const tableData = [];
    
    for (let i = 5; i >= 0; i--) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
        const month = date.getMonth();
        const year = date.getFullYear();
        
        const monthReceitas = receitas.filter(r => {
            const rDate = new Date(r.data);
            return rDate.getMonth() === month && rDate.getFullYear() === year;
        }).reduce((sum, r) => sum + parseFloat(r.valor), 0);
        
        const monthDespesas = despesas.filter(d => {
            const dDate = new Date(d.data);
            return dDate.getMonth() === month && dDate.getFullYear() === year;
        }).reduce((sum, d) => sum + parseFloat(d.valor), 0);
        
        const saldo = monthReceitas - monthDespesas;
        
        tableData.push({
            month: months[month],
            receitas: monthReceitas,
            despesas: monthDespesas,
            saldo: saldo
        });
    }
    
    tbody.innerHTML = tableData.map(data => `
        <tr>
            <td>${data.month}</td>
            <td class="text-success">${formatCurrency(data.receitas)}</td>
            <td class="text-danger">${formatCurrency(data.despesas)}</td>
            <td class="${data.saldo >= 0 ? 'text-primary' : 'text-danger'}">${formatCurrency(data.saldo)}</td>
        </tr>
    `).join('');
}

// Membros Management
function loadMembros() {
    const tbody = document.getElementById('membrosTable');
    if (!tbody) return;
    
    const filteredMembros = getFilteredMembros();
    
    tbody.innerHTML = filteredMembros.map(membro => `
        <tr>
            <td>${membro.id}</td>
            <td>${membro.nome}</td>
            <td>${membro.telefone || '-'}</td>
            <td>${formatDate(membro.nascimento)}</td>
            <td><span class="badge bg-${getStatusColor(membro.status)}">${membro.status}</span></td>
            <td>${formatDate(membro.dataCadastro)}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editMembro(${membro.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteMembro(${membro.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getFilteredMembros() {
    const searchTerm = document.getElementById('searchMembro')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('filterStatus')?.value || '';
    
    return membros.filter(membro => {
        const matchesSearch = membro.nome.toLowerCase().includes(searchTerm) ||
                             (membro.telefone && membro.telefone.includes(searchTerm)) ||
                             (membro.email && membro.email.toLowerCase().includes(searchTerm));
        const matchesStatus = !statusFilter || membro.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });
}

function filterMembros() {
    loadMembros();
}

function saveMembro() {
    const membro = {
        id: Date.now(),
        nome: document.getElementById('membroNome').value,
        nascimento: document.getElementById('membroNascimento').value,
        telefone: document.getElementById('membroTelefone').value,
        email: document.getElementById('membroEmail').value,
        endereco: document.getElementById('membroEndereco').value,
        status: document.getElementById('membroStatus').value,
        observacoes: document.getElementById('membroObservacoes').value,
        dataCadastro: new Date().toISOString()
    };
    
    membros.push(membro);
    localStorage.setItem('membros', JSON.stringify(membros));
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('membroModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('membroForm').reset();
    
    // Reload data
    loadMembros();
    updateMembrosSelect();
    
    showAlert('Membro cadastrado com sucesso!', 'success');
}

function editMembro(id) {
    const membro = membros.find(m => m.id === id);
    if (!membro) return;
    
    // Populate form
    document.getElementById('membroNome').value = membro.nome;
    document.getElementById('membroNascimento').value = membro.nascimento;
    document.getElementById('membroTelefone').value = membro.telefone;
    document.getElementById('membroEmail').value = membro.email;
    document.getElementById('membroEndereco').value = membro.endereco;
    document.getElementById('membroStatus').value = membro.status;
    document.getElementById('membroObservacoes').value = membro.observacoes;
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('membroModal'));
    modal.show();
    
    // Update save function for edit
    window.editingMembroId = id;
}

function deleteMembro(id) {
    if (confirm('Tem certeza que deseja excluir este membro?')) {
        membros = membros.filter(m => m.id !== id);
        localStorage.setItem('membros', JSON.stringify(membros));
        loadMembros();
        updateMembrosSelect();
        showAlert('Membro excluído com sucesso!', 'success');
    }
}

function updateMembrosSelect() {
    const select = document.getElementById('receitaMembro');
    if (!select) return;
    
    select.innerHTML = '<option value="">Selecione</option>' + 
        membros.filter(m => m.status === 'ativo').map(membro => 
            `<option value="${membro.id}">${membro.nome}</option>`
        ).join('');
}

// Finanças Management
function loadReceitas() {
    const tbody = document.getElementById('receitasTable');
    if (!tbody) return;
    
    const filteredReceitas = getFilteredReceitas();
    
    tbody.innerHTML = filteredReceitas.map(receita => {
        const membro = membros.find(m => m.id == receita.membroId);
        return `
            <tr>
                <td>${formatDate(receita.data)}</td>
                <td>${receita.tipo}</td>
                <td>${membro ? membro.nome : '-'}</td>
                <td>${formatCurrency(receita.valor)}</td>
                <td>${receita.descricao || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="editReceita(${receita.id})">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteReceita(${receita.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function getFilteredReceitas() {
    const dateFilter = document.getElementById('filterReceitasDate')?.value;
    const typeFilter = document.getElementById('filterReceitasType')?.value;
    
    return receitas.filter(receita => {
        const matchesDate = !dateFilter || receita.data === dateFilter;
        const matchesType = !typeFilter || receita.tipo === typeFilter;
        
        return matchesDate && matchesType;
    });
}

function filterReceitas() {
    loadReceitas();
}

function saveReceita() {
    const receita = {
        id: Date.now(),
        data: document.getElementById('receitaData').value,
        tipo: document.getElementById('receitaTipo').value,
        membroId: document.getElementById('receitaMembro').value,
        valor: document.getElementById('receitaValor').value,
        descricao: document.getElementById('receitaDescricao').value
    };
    
    receitas.push(receita);
    localStorage.setItem('receitas', JSON.stringify(receitas));
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('receitaModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('receitaForm').reset();
    
    // Reload data
    loadReceitas();
    
    showAlert('Receita cadastrada com sucesso!', 'success');
}

function deleteReceita(id) {
    if (confirm('Tem certeza que deseja excluir esta receita?')) {
        receitas = receitas.filter(r => r.id !== id);
        localStorage.setItem('receitas', JSON.stringify(receitas));
        loadReceitas();
        showAlert('Receita excluída com sucesso!', 'success');
    }
}

function loadDespesas() {
    const tbody = document.getElementById('despesasTable');
    if (!tbody) return;
    
    const filteredDespesas = getFilteredDespesas();
    
    tbody.innerHTML = filteredDespesas.map(despesa => `
        <tr>
            <td>${formatDate(despesa.data)}</td>
            <td>${despesa.categoria}</td>
            <td>${despesa.fornecedor || '-'}</td>
            <td>${formatCurrency(despesa.valor)}</td>
            <td>${despesa.descricao || '-'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editDespesa(${despesa.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteDespesa(${despesa.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getFilteredDespesas() {
    const dateFilter = document.getElementById('filterDespesasDate')?.value;
    const categoryFilter = document.getElementById('filterDespesasCategory')?.value;
    
    return despesas.filter(despesa => {
        const matchesDate = !dateFilter || despesa.data === dateFilter;
        const matchesCategory = !categoryFilter || despesa.categoria === categoryFilter;
        
        return matchesDate && matchesCategory;
    });
}

function filterDespesas() {
    loadDespesas();
}

function saveDespesa() {
    const despesa = {
        id: Date.now(),
        data: document.getElementById('despesaData').value,
        categoria: document.getElementById('despesaCategoria').value,
        fornecedor: document.getElementById('despesaFornecedor').value,
        valor: document.getElementById('despesaValor').value,
        descricao: document.getElementById('despesaDescricao').value
    };
    
    despesas.push(despesa);
    localStorage.setItem('despesas', JSON.stringify(despesas));
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('despesaModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('despesaForm').reset();
    
    // Reload data
    loadDespesas();
    
    showAlert('Despesa cadastrada com sucesso!', 'success');
}

function deleteDespesa(id) {
    if (confirm('Tem certeza que deseja excluir esta despesa?')) {
        despesas = despesas.filter(d => d.id !== id);
        localStorage.setItem('despesas', JSON.stringify(despesas));
        loadDespesas();
        showAlert('Despesa excluída com sucesso!', 'success');
    }
}

function loadFinanceTables() {
    loadMonthlyDetailTable();
    loadCategoryTable();
}

function loadMonthlyDetailTable() {
    const tbody = document.getElementById('monthlyDetailTable');
    if (!tbody) return;
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyReceitas = receitas.filter(r => {
        const date = new Date(r.data);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).reduce((sum, r) => sum + parseFloat(r.valor), 0);
    
    const monthlyDespesas = despesas.filter(d => {
        const date = new Date(d.data);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).reduce((sum, d) => sum + parseFloat(d.valor), 0);
    
    const saldo = monthlyReceitas - monthlyDespesas;
    const total = Math.abs(monthlyReceitas) + Math.abs(monthlyDespesas);
    
    tbody.innerHTML = `
        <tr>
            <td class="text-success">Receitas</td>
            <td class="text-success">${formatCurrency(monthlyReceitas)}</td>
            <td>${total > 0 ? ((monthlyReceitas / total) * 100).toFixed(1) : 0}%</td>
        </tr>
        <tr>
            <td class="text-danger">Despesas</td>
            <td class="text-danger">${formatCurrency(monthlyDespesas)}</td>
            <td>${total > 0 ? ((monthlyDespesas / total) * 100).toFixed(1) : 0}%</td>
        </tr>
        <tr class="table-primary">
            <td><strong>Saldo</strong></td>
            <td><strong>${formatCurrency(saldo)}</strong></td>
            <td><strong>${total > 0 ? ((Math.abs(saldo) / total) * 100).toFixed(1) : 0}%</strong></td>
        </tr>
    `;
}

function loadCategoryTable() {
    const tbody = document.getElementById('categoryTable');
    if (!tbody) return;
    
    const categories = {
        'Contas': 0,
        'Manutenção': 0,
        'Eventos': 0,
        'Missão': 0,
        'Outros': 0
    };
    
    despesas.forEach(despesa => {
        if (categories.hasOwnProperty(despesa.categoria)) {
            categories[despesa.categoria] += parseFloat(despesa.valor);
        }
    });
    
    const total = Object.values(categories).reduce((sum, val) => sum + val, 0);
    
    tbody.innerHTML = Object.entries(categories).map(([category, value]) => `
        <tr>
            <td>${category}</td>
            <td>${formatCurrency(value)}</td>
            <td>${total > 0 ? ((value / total) * 100).toFixed(1) : 0}%</td>
        </tr>
    `).join('');
}

// Eventos Management
function loadEventos() {
    const tbody = document.getElementById('eventosTable');
    if (!tbody) return;
    
    const filteredEventos = getFilteredEventos();
    
    tbody.innerHTML = filteredEventos.map(evento => `
        <tr>
            <td>${formatDate(evento.data)}</td>
            <td>${evento.hora}</td>
            <td>${evento.tipo}</td>
            <td>${evento.titulo}</td>
            <td>${evento.descricao || '-'}</td>
            <td>${evento.local || '-'}</td>
            <td>${evento.participantes || '-'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editEvento(${evento.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteEvento(${evento.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getFilteredEventos() {
    const dateFilter = document.getElementById('filterEventosDate')?.value;
    const typeFilter = document.getElementById('filterEventosType')?.value;
    
    return eventos.filter(evento => {
        const matchesDate = !dateFilter || evento.data === dateFilter;
        const matchesType = !typeFilter || evento.tipo === typeFilter;
        
        return matchesDate && matchesType;
    });
}

function filterEventos() {
    loadEventos();
}

function saveEvento() {
    const evento = {
        id: Date.now(),
        data: document.getElementById('eventoData').value,
        hora: document.getElementById('eventoHora').value,
        tipo: document.getElementById('eventoTipo').value,
        titulo: document.getElementById('eventoTitulo').value,
        descricao: document.getElementById('eventoDescricao').value,
        local: document.getElementById('eventoLocal').value,
        participantes: document.getElementById('eventoParticipantes').value
    };
    
    eventos.push(evento);
    localStorage.setItem('eventos', JSON.stringify(eventos));
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('eventoModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('eventoForm').reset();
    
    // Reload data
    loadEventos();
    
    showAlert('Evento cadastrado com sucesso!', 'success');
}

function deleteEvento(id) {
    if (confirm('Tem certeza que deseja excluir este evento?')) {
        eventos = eventos.filter(e => e.id !== id);
        localStorage.setItem('eventos', JSON.stringify(eventos));
        loadEventos();
        showAlert('Evento excluído com sucesso!', 'success');
    }
}

// PDF Generation Functions
function generateFinancePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get user selections
    const period = document.getElementById('financePeriod').value;
    const includeReceitas = document.getElementById('includeReceitas').checked;
    const includeDespesas = document.getElementById('includeDespesas').checked;
    const includeSummary = document.getElementById('includeSummary').checked;
    
    // Filter data based on period
    const filteredReceitas = filterDataByPeriod(receitas, period);
    const filteredDespesas = filterDataByPeriod(despesas, period);
    
    // Add header
    doc.setFontSize(20);
    doc.text('Relatorio Financeiro', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Periodo: ${getPeriodDescription(period)}`, 105, 30, { align: 'center' });
    doc.text(`Gerado em: ${formatDate(new Date().toISOString())}`, 105, 40, { align: 'center' });
    
    let yPosition = 60;
    
    // Summary section
    if (includeSummary) {
        const totalReceitas = filteredReceitas.reduce((sum, r) => sum + parseFloat(r.valor), 0);
        const totalDespesas = filteredDespesas.reduce((sum, d) => sum + parseFloat(d.valor), 0);
        const saldo = totalReceitas - totalDespesas;
        
        doc.setFontSize(14);
        doc.text('Resumo', 20, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        doc.text(`Total Receitas: ${formatCurrency(totalReceitas)}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Total Despesas: ${formatCurrency(totalDespesas)}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Saldo: ${formatCurrency(saldo)}`, 20, yPosition);
        yPosition += 15;
    }
    
    // Receitas section
    if (includeReceitas && filteredReceitas.length > 0) {
        doc.setFontSize(14);
        doc.text('Receitas', 20, yPosition);
        yPosition += 10;
        
        const receitasData = filteredReceitas.map(r => [
            formatDate(r.data),
            r.tipo,
            r.membroId ? membros.find(m => m.id == r.membroId)?.nome || '-' : '-',
            formatCurrency(r.valor),
            r.descricao || '-'
        ]);
        
        doc.autoTable({
            head: [['Data', 'Tipo', 'Membro', 'Valor', 'Descricao']],
            body: receitasData,
            startY: yPosition,
            theme: 'grid',
            styles: { fontSize: 9 }
        });
        
        yPosition = doc.lastAutoTable.finalY + 15;
    }
    
    // Despesas section
    if (includeDespesas && filteredDespesas.length > 0) {
        if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Despesas', 20, yPosition);
        yPosition += 10;
        
        const despesasData = filteredDespesas.map(d => [
            formatDate(d.data),
            d.categoria,
            d.fornecedor || '-',
            formatCurrency(d.valor),
            d.descricao || '-'
        ]);
        
        doc.autoTable({
            head: [['Data', 'Categoria', 'Fornecedor', 'Valor', 'Descricao']],
            body: despesasData,
            startY: yPosition,
            theme: 'grid',
            styles: { fontSize: 9 }
        });
    }
    
    // Save PDF
    doc.save(`relatorio_financeiro_${formatDate(new Date().toISOString())}.pdf`);
    showAlert('Relatório financeiro gerado com sucesso!', 'success');
}

function generateMembersPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get user selections
    const filter = document.getElementById('membersFilter').value;
    const includeContact = document.getElementById('includeContact').checked;
    const includeStats = document.getElementById('includeStats').checked;
    const includeDates = document.getElementById('includeDates').checked;
    
    // Filter members
    const filteredMembros = filterMembersByStatus(membros, filter);
    
    // Add header
    doc.setFontSize(20);
    doc.text('Relatorio de Membros', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Filtro: ${getFilterDescription(filter)}`, 105, 30, { align: 'center' });
    doc.text(`Gerado em: ${formatDate(new Date().toISOString())}`, 105, 40, { align: 'center' });
    
    // Statistics
    if (includeStats) {
        const stats = calculateMemberStats(filteredMembros);
        
        doc.setFontSize(14);
        doc.text('Estatisticas', 20, 60);
        
        doc.setFontSize(11);
        let yPosition = 70;
        doc.text(`Total de Membros: ${stats.total}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Membros Ativos: ${stats.ativos}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Membros Inativos: ${stats.inativos}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Visitantes: ${stats.visitantes}`, 20, yPosition);
        yPosition += 15;
    } else {
        var yPosition = 60;
    }
    
    // Members table
    const membersData = filteredMembros.map(m => {
        const row = [m.nome, m.status];
        
        if (includeContact) {
            row.push(m.telefone || '-', m.email || '-');
        }
        
        if (includeDates) {
            row.push(formatDate(m.dataCadastro));
            if (m.nascimento) {
                row.push(formatDate(m.nascimento));
            }
        }
        
        return row;
    });
    
    // Build headers based on selections
    const headers = ['Nome', 'Status'];
    if (includeContact) {
        headers.push('Telefone', 'Email');
    }
    if (includeDates) {
        headers.push('Data Cadastro');
        headers.push('Data Nascimento');
    }
    
    doc.autoTable({
        head: [headers],
        body: membersData,
        startY: yPosition,
        theme: 'grid',
        styles: { fontSize: 9 }
    });
    
    // Save PDF
    doc.save(`relatorio_membros_${formatDate(new Date().toISOString())}.pdf`);
    showAlert('Relatório de membros gerado com sucesso!', 'success');
}

function generateEventsPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get user selections
    const period = document.getElementById('eventsPeriod').value;
    const includeCultos = document.getElementById('includeCultos').checked;
    const includeEstudos = document.getElementById('includeEstudos').checked;
    const includeEventos = document.getElementById('includeEventos').checked;
    
    // Filter events
    let filteredEventos = filterDataByPeriod(eventos, period);
    
    // Filter by type
    if (!includeCultos || !includeEstudos || !includeEventos) {
        const allowedTypes = [];
        if (includeCultos) allowedTypes.push('culto');
        if (includeEstudos) allowedTypes.push('estudo');
        if (includeEventos) allowedTypes.push('reuniao', 'evento');
        
        filteredEventos = filteredEventos.filter(e => allowedTypes.includes(e.tipo));
    }
    
    // Add header
    doc.setFontSize(20);
    doc.text('Relatorio de Eventos', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Periodo: ${getPeriodDescription(period)}`, 105, 30, { align: 'center' });
    doc.text(`Gerado em: ${formatDate(new Date().toISOString())}`, 105, 40, { align: 'center' });
    
    // Events table
    const eventsData = filteredEventos.map(e => [
        formatDate(e.data),
        e.hora || '-',
        e.tipo,
        e.titulo,
        e.local || '-',
        e.participantes || '-',
        e.descricao || '-'
    ]);
    
    doc.autoTable({
        head: [['Data', 'Hora', 'Tipo', 'Titulo', 'Local', 'Participantes', 'Descricao']],
        body: eventsData,
        startY: 60,
        theme: 'grid',
        styles: { fontSize: 9 }
    });
    
    // Save PDF
    doc.save(`relatorio_eventos_${formatDate(new Date().toISOString())}.pdf`);
    showAlert('Relatório de eventos gerado com sucesso!', 'success');
}

function generateAnnualPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get user selections
    const year = document.getElementById('annualYear').value;
    const includeFinance = document.getElementById('includeAnnualFinance').checked;
    const includeMembers = document.getElementById('includeAnnualMembers').checked;
    const includeEvents = document.getElementById('includeAnnualEvents').checked;
    const includeGrowth = document.getElementById('includeAnnualGrowth').checked;
    
    // Add header
    doc.setFontSize(20);
    doc.text(`Relatorio Anual - ${year}`, 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Gerado em: ${formatDate(new Date().toISOString())}`, 105, 30, { align: 'center' });
    
    let yPosition = 50;
    
    // Finance section
    if (includeFinance) {
        const yearReceitas = receitas.filter(r => new Date(r.data).getFullYear() == parseInt(year));
        const yearDespesas = despesas.filter(d => new Date(d.data).getFullYear() == parseInt(year));
        
        const totalReceitas = yearReceitas.reduce((sum, r) => sum + parseFloat(r.valor), 0);
        const totalDespesas = yearDespesas.reduce((sum, d) => sum + parseFloat(d.valor), 0);
        const saldo = totalReceitas - totalDespesas;
        
        doc.setFontSize(14);
        doc.text('Resumo Financeiro Anual', 20, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        doc.text(`Total Receitas: ${formatCurrency(totalReceitas)}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Total Despesas: ${formatCurrency(totalDespesas)}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Saldo Anual: ${formatCurrency(saldo)}`, 20, yPosition);
        yPosition += 15;
    }
    
    // Members section
    if (includeMembers) {
        if (yPosition > 230) {
            doc.addPage();
            yPosition = 20;
        }
        
        const memberStats = calculateMemberStats(membros);
        
        doc.setFontSize(14);
        doc.text('Estatisticas de Membros', 20, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        doc.text(`Total de Membros: ${memberStats.total}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Membros Ativos: ${memberStats.ativos}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Taxa de Crescimento: ${calculateGrowthRate(year)}%`, 20, yPosition);
        yPosition += 15;
    }
    
    // Events section
    if (includeEvents) {
        if (yPosition > 230) {
            doc.addPage();
            yPosition = 20;
        }
        
        const yearEvents = eventos.filter(e => new Date(e.data).getFullYear() == parseInt(year));
        
        doc.setFontSize(14);
        doc.text('Resumo de Eventos', 20, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        doc.text(`Total de Eventos: ${yearEvents.length}`, 20, yPosition);
        yPosition += 7;
        
        const eventTypes = {};
        yearEvents.forEach(e => {
            eventTypes[e.tipo] = (eventTypes[e.tipo] || 0) + 1;
        });
        
        Object.entries(eventTypes).forEach(([type, count]) => {
            doc.text(`${type}: ${count}`, 20, yPosition);
            yPosition += 7;
        });
        yPosition += 15;
    }
    
    // Growth analysis
    if (includeGrowth) {
        if (yPosition > 200) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Analise de Crescimento', 20, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        const growthData = calculateGrowthData(year);
        
        growthData.forEach(month => {
            doc.text(`${month.month}: ${month.members} membros (${month.growth}%)`, 20, yPosition);
            yPosition += 7;
        });
    }
    
    // Save PDF
    doc.save(`relatorio_anual_${year}.pdf`);
    showAlert(`Relatório anual de ${year} gerado com sucesso!`, 'success');
}

// Helper functions for PDF generation
function filterDataByPeriod(data, period) {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    switch(period) {
        case 'current':
            return data.filter(item => {
                const date = new Date(item.data);
                return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
            });
        case 'last3':
            return data.filter(item => {
                const date = new Date(item.data);
                const monthsDiff = (currentYear - date.getFullYear()) * 12 + (currentMonth - date.getMonth());
                return monthsDiff >= 0 && monthsDiff < 3;
            });
        case 'last6':
            return data.filter(item => {
                const date = new Date(item.data);
                const monthsDiff = (currentYear - date.getFullYear()) * 12 + (currentMonth - date.getMonth());
                return monthsDiff >= 0 && monthsDiff < 6;
            });
        case 'year':
            return data.filter(item => new Date(item.data).getFullYear() === currentYear);
        case 'all':
        default:
            return data;
    }
}

function filterMembersByStatus(members, filter) {
    switch(filter) {
        case 'active':
            return members.filter(m => m.status === 'ativo');
        case 'inactive':
            return members.filter(m => m.status === 'inativo');
        case 'visitors':
            return members.filter(m => m.status === 'visitante');
        case 'all':
        default:
            return members;
    }
}

function calculateMemberStats(members) {
    return {
        total: members.length,
        ativos: members.filter(m => m.status === 'ativo').length,
        inativos: members.filter(m => m.status === 'inativo').length,
        visitantes: members.filter(m => m.status === 'visitante').length
    };
}

function calculateGrowthRate(year) {
    const yearStart = new Date(year, 0, 1);
    const yearEnd = new Date(year, 11, 31);
    
    const membersAtStart = membros.filter(m => new Date(m.dataCadastro) <= yearStart).length;
    const membersAtEnd = membros.filter(m => new Date(m.dataCadastro) <= yearEnd).length;
    
    if (membersAtStart === 0) return 0;
    return (((membersAtEnd - membersAtStart) / membersAtStart) * 100).toFixed(1);
}

function calculateGrowthData(year) {
    const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 
                   'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    
    return months.map((month, index) => {
        const monthEnd = new Date(year, index, 31);
        const membersCount = membros.filter(m => new Date(m.dataCadastro) <= monthEnd).length;
        
        const prevMonthEnd = index > 0 ? new Date(year, index - 1, 31) : new Date(year - 1, 11, 31);
        const prevCount = membros.filter(m => new Date(m.dataCadastro) <= prevMonthEnd).length;
        
        const growth = prevCount > 0 ? (((membersCount - prevCount) / prevCount) * 100).toFixed(1) : 0;
        
        return { month, members: membersCount, growth };
    });
}

function getPeriodDescription(period) {
    switch(period) {
        case 'current': return 'Mês Atual';
        case 'last3': return 'Últimos 3 Meses';
        case 'last6': return 'Últimos 6 Meses';
        case 'year': return 'Ano Inteiro';
        case 'all': return 'Todo o Período';
        default: return period;
    }
}

function getFilterDescription(filter) {
    switch(filter) {
        case 'active': return 'Apenas Ativos';
        case 'inactive': return 'Apenas Inativos';
        case 'visitors': return 'Apenas Visitantes';
        case 'all': return 'Todos os Membros';
        default: return filter;
    }
}

// Reports
function generateFinanceReport() {
    generateFinancePDF();
}

function generateMembersReport() {
    generateMembersPDF();
}

function generateEventsReport() {
    generateEventsPDF();
}

function generateAnnualReport() {
    generateAnnualPDF();
}

// Export functions
function exportMembros() {
    const csv = convertToCSV(membros);
    downloadCSV(csv, 'membros.csv');
    showAlert('Dados exportados com sucesso!', 'success');
}

function exportReceitas() {
    const csv = convertToCSV(receitas);
    downloadCSV(csv, 'receitas.csv');
    showAlert('Dados exportados com sucesso!', 'success');
}

function exportDespesas() {
    const csv = convertToCSV(despesas);
    downloadCSV(csv, 'despesas.csv');
    showAlert('Dados exportados com sucesso!', 'success');
}

function exportEventos() {
    const csv = convertToCSV(eventos);
    downloadCSV(csv, 'eventos.csv');
    showAlert('Dados exportados com sucesso!', 'success');
}

// Utility Functions
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('pt-BR');
}

function formatMonth(date) {
    return date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
}

function getStatusColor(status) {
    switch(status) {
        case 'ativo': return 'success';
        case 'inativo': return 'danger';
        case 'visitante': return 'warning';
        default: return 'secondary';
    }
}

function showAlert(message, type) {
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    const alertContainer = document.createElement('div');
    alertContainer.innerHTML = alertHtml;
    alertContainer.style.position = 'fixed';
    alertContainer.style.top = '20px';
    alertContainer.style.right = '20px';
    alertContainer.style.zIndex = '9999';
    alertContainer.style.maxWidth = '300px';
    
    document.body.appendChild(alertContainer);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alertContainer.parentNode) {
            alertContainer.parentNode.removeChild(alertContainer);
        }
    }, 3000);
}

function convertToCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvHeaders = headers.join(',');
    
    const csvRows = data.map(row => {
        return headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') 
                ? `"${value}"` 
                : value;
        }).join(',');
    });
    
    return [csvHeaders, ...csvRows].join('\n');
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function loadSampleData() {
    // Sample members
    const sampleMembros = [
        {
            id: 1,
            nome: 'João Silva',
            nascimento: '1980-05-15',
            telefone: '(11) 98765-4321',
            email: 'joao@email.com',
            endereco: 'Rua das Flores, 123',
            status: 'ativo',
            observacoes: 'Membro ativo',
            dataCadastro: new Date().toISOString()
        },
        {
            id: 2,
            nome: 'Maria Santos',
            nascimento: '1985-08-22',
            telefone: '(11) 91234-5678',
            email: 'maria@email.com',
            endereco: 'Avenida Principal, 456',
            status: 'ativo',
            observacoes: 'Líder de grupo pequeno',
            dataCadastro: new Date().toISOString()
        }
    ];
    
    // Sample receitas
    const sampleReceitas = [
        {
            id: 1,
            data: new Date().toISOString().split('T')[0],
            tipo: 'dizimo',
            membroId: '1',
            valor: '200.00',
            descricao: 'Dízimo mensal'
        },
        {
            id: 2,
            data: new Date().toISOString().split('T')[0],
            tipo: 'oferta',
            membroId: '2',
            valor: '50.00',
            descricao: 'Oferta de culto'
        }
    ];
    
    // Sample despesas
    const sampleDespesas = [
        {
            id: 1,
            data: new Date().toISOString().split('T')[0],
            categoria: 'contas',
            fornecedor: 'Companhia Energética',
            valor: '150.00',
            descricao: 'Conta de luz'
        }
    ];
    
    // Sample eventos
    const sampleEventos = [
        {
            id: 1,
            data: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            hora: '19:00',
            tipo: 'culto',
            titulo: 'Culto de Celebração',
            descricao: 'Culto dominical especial',
            local: 'Igreja Principal',
            participantes: '100'
        }
    ];
    
    membros = sampleMembros;
    receitas = sampleReceitas;
    despesas = sampleDespesas;
    eventos = sampleEventos;
    
    localStorage.setItem('membros', JSON.stringify(membros));
    localStorage.setItem('receitas', JSON.stringify(receitas));
    localStorage.setItem('despesas', JSON.stringify(despesas));
    localStorage.setItem('eventos', JSON.stringify(eventos));
}

// Função de logout
function logout() {
    // Limpar todos os dados do localStorage
    localStorage.removeItem('currentUser');
    localStorage.removeItem('membros');
    localStorage.removeItem('receitas');
    localStorage.removeItem('despesas');
    localStorage.removeItem('eventos');
    localStorage.removeItem('cadastrosPendentes');
    
    // Limpar sessionStorage também
    sessionStorage.clear();
    
    // Mostrar tela de login e esconder sistema
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainSystem').classList.add('d-none');
    
    // Limpar formulário de login
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    
    // Forçar reload para limpar cache
    setTimeout(() => {
        window.location.reload();
    }, 100);
}
