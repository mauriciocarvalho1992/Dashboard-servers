from flask import Flask, render_template, jsonify
from datetime import datetime
import random

app = Flask(__name__)

# Dados base dos servidores (vindos do seu HTML)
servers_data = [
    {"id": 1, "name": "Coyote", "domain": "coyote.seap.ma.br", "ip": "10.34.7.120", "os": "pfSense", "services": ["Firewall Server"]},
    {"id": 2, "name": "Duck", "domain": "duck.seap.ma.br", "ip": "10.34.7.130", "os": "Server ESXi", "services": ["Ad-02", "Velti"]},
    {"id": 3, "name": "Speedy", "domain": "speedy.seap.ma.br", "ip": "10.34.7.140", "os": "Server ESXi", "services": ["Fs-01", "Velti Web"]},
    {"id": 4, "name": "Frangolino", "domain": "frangolino.seap.ma.br", "ip": "10.34.7.150", "os": "Server ESXi", "services": ["Ad-01", "domboat"]},
    {"id": 5, "name": "Mac Tosh", "domain": "mac-tosh.seap.ma.br", "ip": "10.34.7.160", "os": "Server ESXi", "services": ["Dns", "Isa-Voip", "proxy"]},
    {"id": 6, "name": "Henery Halk", "domain": "henery-halk.seap.ma.br", "ip": "10.34.7.170", "os": "Server ESXi", "services": ["defense", "srv-node-01"]},
    {"id": 7, "name": "Tweety", "domain": "tweety.seap.ma.br", "ip": "10.34.7.200", "os": "Server ESXi", "services": ["srv-ntp", "nas-srv-fs-01"]},
    {"id": 8, "name": "Porky Pig", "domain": "porky-pig.seap.ma.br", "ip": "10.34.7.210", "os": "Server ESXi", "services": ["srv-fs-02", "srv-rustdesk"]},
    {"id": 9, "name": "Frajola", "domain": "frajola.seap.ma.br", "ip": "10.34.7.110", "os": "Server ESXi", "services": ["null"]}
]

def generate_metrics():
    """Gera métricas simuladas em tempo real"""
    metrics = []
    for server in servers_data:
        cpu = random.randint(15, 95)
        memory = random.randint(20, 90)
        disk = random.randint(25, 95)
        network = random.randint(20, 150)
        response_time = random.randint(10, 300)
        
        # Determinar status
        if cpu > 90 or memory > 95 or disk > 95 or response_time > 300:
            status = "critical"
        elif cpu > 80 or memory > 85 or disk > 90 or response_time > 100:
            status = "warning"
        else:
            status = "online"
        
        metrics.append({
            **server,
            "status": status,
            "cpu": round(cpu, 1),
            "memory": round(memory, 1),
            "disk": round(disk, 1),
            "network": round(network, 1),
            "responseTime": response_time,
            "uptime": f"{random.randint(1, 60)} dias"
        })
    return metrics

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/servers')
def get_servers():
    """Endpoint JSON para os dados atualizados"""
    return jsonify({
        "servers": generate_metrics(),
        "last_update": datetime.now().strftime("%d/%m/%Y %H:%M:%S")
    })

if __name__ == '__main__':
    app.run(debug=True)