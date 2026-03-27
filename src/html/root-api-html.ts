export const rootApiHtml = (): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Backend Template API - Server Running</title>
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
    }
    
    .container {
      text-align: center;
      padding: 3rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
      max-width: 600px;
    }
    
    .logo {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    
    h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(90deg, #00d9ff, #00ff88);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .subtitle {
      font-size: 1.2rem;
      color: #a0aec0;
      margin-bottom: 2rem;
    }
    
    .status {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1.5rem;
      background: rgba(0, 255, 136, 0.1);
      border: 1px solid #00ff88;
      border-radius: 50px;
      color: #00ff88;
      font-weight: 600;
      margin-bottom: 2rem;
    }
    
    .status::before {
      content: '';
      width: 10px;
      height: 10px;
      background: #00ff88;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    .endpoints {
      text-align: left;
      background: rgba(0, 0, 0, 0.2);
      border-radius: 12px;
      padding: 1.5rem;
      margin-top: 1.5rem;
    }
    
    .endpoints h3 {
      color: #00d9ff;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }
    
    .endpoint {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .endpoint:last-child {
      border-bottom: none;
    }
    
    .method {
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      min-width: 60px;
      text-align: center;
    }
    
    .method.get {
      background: rgba(0, 217, 255, 0.2);
      color: #00d9ff;
    }
    
    .method.post {
      background: rgba(0, 255, 136, 0.2);
      color: #00ff88;
    }
    
    .path {
      color: #e2e8f0;
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
    }
    
    .footer {
      margin-top: 2rem;
      color: #718096;
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">✈️</div>
    <h1>Backend Template</h1>
    <p class="subtitle">API Server is Running</p>
    
    <div class="status">
      Server Online
    </div>
    
   
    
    <p class="footer">
      Backend Template API v1.0 | Node.js + Express + MongoDB + Redis
    </p>
  </div>
</body>
</html>`;
};
