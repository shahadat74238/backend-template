interface HealthCheckData {
  status: string;
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  services: {
    database: string;
    server: string;
  };
  metrics: {
    memory: {
      rss: string;
      heapUsed: string;
    };
    port: number;
  };
  isConnected?: boolean;
}

export const healthCheckHtml = (data: HealthCheckData): string => {
  const isHealthy = data.isConnected ?? data.status === 'healthy';
  const statusColor = isHealthy ? '#00ff88' : '#ff4757';
  const statusBg = isHealthy
    ? 'rgba(0, 255, 136, 0.1)'
    : 'rgba(255, 71, 87, 0.1)';

  const formatUptime = (seconds: number): string => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${mins}m`;
  };

  const formatTimestamp = (iso: string): string => {
    return new Date(iso).toLocaleString();
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Backend Template API - Health Check</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      padding: 2rem;
    }
    
    .container {
      width: 100%;
      max-width: 700px;
    }
    
    .header {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .logo {
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }
    
    h1 {
      font-size: 2rem;
      background: linear-gradient(90deg, #00d9ff, #00ff88);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .status-card {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 2rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
    }
    
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.1rem;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }
    
    .status-badge::before {
      content: '';
      width: 12px;
      height: 12px;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(0.9); }
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
    
    .info-item {
      background: rgba(0, 0, 0, 0.2);
      padding: 1rem;
      border-radius: 12px;
    }
    
    .info-label {
      color: #718096;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
    }
    
    .info-value {
      color: #e2e8f0;
      font-size: 1.1rem;
      font-weight: 600;
    }
    
    .section-title {
      color: #00d9ff;
      font-size: 1rem;
      margin: 1.5rem 0 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .services-grid, .metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
    
    .service-item, .metric-item {
      background: rgba(0, 0, 0, 0.2);
      padding: 1rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    .service-name, .metric-name {
      color: #a0aec0;
      font-size: 0.9rem;
    }
    
    .service-status, .metric-value {
      font-weight: 600;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.85rem;
    }
    
    .running {
      background: rgba(0, 255, 136, 0.15);
      color: #00ff88;
    }
    
    .connected {
      background: rgba(0, 255, 136, 0.15);
      color: #00ff88;
    }
    
    .footer {
      text-align: center;
      color: #718096;
      font-size: 0.85rem;
      margin-top: 1.5rem;
    }
    
    .footer a {
      color: #00d9ff;
      text-decoration: none;
    }
    
    .footer a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">💚</div>
      <h1>Backend Template Health</h1>
    </div>
    
    <div class="status-card">
      <div class="status-badge" style="background: ${statusBg}; color: ${statusColor}; border: 1px solid ${statusColor};">
        <span style="color: ${statusColor};">●</span>
        ${data.status.toUpperCase()}
      </div>
      
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Timestamp</div>
          <div class="info-value">${formatTimestamp(data.timestamp)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Uptime</div>
          <div class="info-value">${formatUptime(data.uptime)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Environment</div>
          <div class="info-value">${data.environment}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Version</div>
          <div class="info-value">v${data.version}</div>
        </div>
      </div>
    </div>
    
    <div class="status-card">
      <div class="section-title">Services</div>
      <div class="services-grid">
        <div class="service-item">
          <span class="service-name">🗄️ Database</span>
          <span class="service-status ${data.services.database === 'connected' ? 'connected' : 'running'}">${data.services.database}</span>
        </div>
        <div class="service-item">
          <span class="service-name">🖥️ Server</span>
          <span class="service-status running">${data.services.server}</span>
        </div>
      </div>
    </div>
    
    <div class="status-card">
      <div class="section-title">Metrics</div>
      <div class="metrics-grid">
        <div class="metric-item">
          <span class="metric-name">💾 Memory RSS</span>
          <span class="metric-value" style="background: rgba(0, 217, 255, 0.15); color: #00d9ff; padding: 0.25rem 0.75rem; border-radius: 20px;">${data.metrics.memory.rss}</span>
        </div>
        <div class="metric-item">
          <span class="metric-name">🔥 Heap Used</span>
          <span class="metric-value" style="background: rgba(255, 165, 2, 0.15); color: #ffa502; padding: 0.25rem 0.75rem; border-radius: 20px;">${data.metrics.memory.heapUsed}</span>
        </div>
        <div class="metric-item">
          <span class="metric-name">🚪 Port</span>
          <span class="metric-value" style="background: rgba(138, 43, 226, 0.15); color: #8a2be2; padding: 0.25rem 0.75rem; border-radius: 20px;">${data.metrics.port}</span>
        </div>
        <div class="metric-item">
          <span class="metric-name">🌐 Status Code</span>
          <span class="metric-value" style="background: ${statusBg}; color: ${statusColor}; padding: 0.25rem 0.75rem; border-radius: 20px;">${isHealthy ? '200 OK' : '503'}</span>
        </div>
      </div>
    </div>
    
    <p class="footer">
      <a href="/">← Back to Home</a> | Backend Template API v${data.version}
    </p>
  </div>
</body>
</html>`;
};
