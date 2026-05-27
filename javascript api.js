// Versão atualizada que consome a API Python
let currentFilter = 'all';

async function fetchServers() {
    try {
        const response = await fetch('/api/servers');
        const data = await response.json();
        updateStats(data.servers);
        renderServers(data.servers, currentFilter);
        document.getElementById('update-time').textContent = data.last_update;
    } catch (error) {
        console.error('Erro ao buscar dados:', error);
    }
}

function updateStats(servers) {
    const total = servers.length;
    const online = servers.filter(s => s.status === 'online').length;
    const warning = servers.filter(s => s.status === 'warning').length;
    const critical = servers.filter(s => s.status === 'critical').length;
    
    document.getElementById('total-servers').textContent = total;
    document.getElementById('online-servers').textContent = online;
    document.getElementById('warning-servers').textContent = warning;
    document.getElementById('critical-servers').textContent = critical;
}

function renderServers(servers, filter = 'all') {
    const container = document.getElementById('servers-container');
    container.innerHTML = '';
    
    const filteredServers = filter === 'all' 
        ? servers 
        : servers.filter(server => server.status === filter);
    
    filteredServers.forEach(server => {
        const serverCard = document.createElement('div');
        serverCard.className = `server-card ${server.status === 'critical' ? 'critical' : server.status === 'warning' ? 'warning' : ''}`;
        
        let statusClass = server.status === 'online' ? 'status-ok' : (server.status === 'warning' ? 'status-warning' : 'status-critical');
        let statusText = server.status === 'online' ? 'Online' : (server.status === 'warning' ? 'Atenção' : 'Crítico');
        
        const hasAlerts = server.cpu > 80 || server.memory > 85 || server.disk > 90 || server.responseTime > 100;
        
        serverCard.innerHTML = `
            <div class="server-header">
                <div>
                    <div class="server-name">${server.name}</div>
                    <div class="server-domain">${server.domain}</div>
                </div>
                <div class="server-status ${statusClass}">${statusText}</div>
            </div>
            <div class="server-info">
                <div class="info-row"><span class="info-label">IP:</span><span class="info-value">${server.ip}</span></div>
                <div class="info-row"><span class="info-label">Sistema:</span><span class="info-value">${server.os}</span></div>
                <div class="info-row"><span class="info-label">Uptime:</span><span class="info-value">${server.uptime}</span></div>
                <div class="info-row"><span class="info-label">Tempo de Resposta:</span><span class="info-value">${server.responseTime} ms</span></div>
                <div class="info-row"><span class="info-label">Serviços:</span><span class="info-value">${server.services.join(', ')}</span></div>
            </div>
            <div class="metrics">
                <div class="metric"><div class="metric-label"><span>CPU</span><span>${server.cpu}%</span></div><div class="progress-bar"><div class="progress-fill cpu-fill" style="width: ${server.cpu}%"></div></div></div>
                <div class="metric"><div class="metric-label"><span>Memória</span><span>${server.memory}%</span></div><div class="progress-bar"><div class="progress-fill memory-fill" style="width: ${server.memory}%"></div></div></div>
                <div class="metric"><div class="metric-label"><span>Disco</span><span>${server.disk}%</span></div><div class="progress-bar"><div class="progress-fill disk-fill" style="width: ${server.disk}%"></div></div></div>
                <div class="metric"><div class="metric-label"><span>Rede</span><span>${server.network} Mbps</span></div><div class="progress-bar"><div class="progress-fill network-fill" style="width: ${Math.min(server.network, 100)}%"></div></div></div>
            </div>
            ${hasAlerts ? '<div class="alert"><i class="fas fa-exclamation-triangle"></i> Atenção: Alto consumo de recursos</div>' : ''}
        `;
        container.appendChild(serverCard);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    fetchServers();
    
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            fetchServers(); // Recarrega com o filtro
        });
    });
    
    setInterval(fetchServers, 30000);
});