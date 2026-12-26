const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Main HTML page endpoint
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Sandbox - Active workspace</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          background: #0f172a;
          color: #f8fafc;
          margin: 0;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }
        .container {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 48px;
          max-width: 600px;
          width: 90%;
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.5);
          text-align: center;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 16px;
          background: linear-gradient(to right, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p {
          color: #94a3b8;
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 32px;
        }
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #34d399;
          padding: 8px 16px;
          border-radius: 9999px;
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 24px;
        }
        .status-pulse {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 32px;
        }
        .link-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 16px;
          text-decoration: none;
          color: #f8fafc;
          transition: all 0.2s;
        }
        .link-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: #38bdf8;
          transform: translateY(-2px);
        }
        .link-card h3 {
          margin: 0 0 8px 0;
          font-size: 1rem;
          color: #38bdf8;
        }
        .link-card p {
          margin: 0;
          font-size: 0.85rem;
          color: #94a3b8;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="status-badge">
          <span class="status-pulse"></span>
          Workspace Active
        </div>
        <h1>Deployment Successful!</h1>
        <p>Your workspace is running inside an isolated Docker container configured and managed dynamically by the API Sandbox platform.</p>
        
        <div class="links">
          <a href="./api/hello" class="link-card">
            <h3>GET /api/hello</h3>
            <p>Simple JSON greeting response.</p>
          </a>
          <a href="./api/info" class="link-card">
            <h3>GET /api/info</h3>
            <p>System metrics & uptime stats.</p>
          </a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// JSON hello endpoint
app.get('/api/hello', (req, res) => {
  res.json({
    message: "Hello from API Sandbox container!",
    timestamp: new Date().toISOString(),
    status: "success"
  });
});

// JSON info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    platform: process.platform,
    arch: process.arch,
    nodeVersion: process.version,
    uptime: `${process.uptime().toFixed(2)} seconds`,
    memoryUsage: process.memoryUsage(),
    env: {
      PORT: process.env.PORT,
      NODE_ENV: process.env.NODE_ENV
    }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${port}`);
});
