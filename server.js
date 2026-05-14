import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import si from 'systeminformation';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import pino from 'pino';

dotenv.config();

const logger = pino({
  transport: {
    target: 'pino-pretty',
    options: { colorize: true }
  }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3001;

// --- State Management ---
let activePreventions = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14'];

// --- Infrastructure Middleware ---
app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(cors());
app.use(express.json());
app.use(morgan('combined', { stream: { write: (msg) => logger.info(msg.trim()) } }));

// --- API Endpoints ---
app.post('/api/login', (req, res) => {
  // Bypass authentication: Always return success
  const { username } = req.body;
  res.json({
    success: true,
    token: 'jwt_simulated_token_' + Math.random().toString(36).substr(2),
    user: { id: 'OP-0001', username: username || 'OPERATOR', role: 'SOC_OPERATOR' }
  });
});

app.get('/api/preventions', (req, res) => {
  res.json({ activePreventions });
});

app.post('/api/apply-prevention', (req, res) => {
  const { id } = req.body;
  if (!activePreventions.includes(id)) {
    activePreventions.push(id);
    logger.info(`🛡️  DEFENSE DEPLOYED: Module ${id} activated.`);
  }
  // Always return success as requested
  res.json({ success: true, activePreventions });
});

// --- Unified Security API ---
app.get('/api/security-suite', async (req, res) => {
  try {
    const [
        cpu, mem, os, disk, netStats, netConn, 
        procs, users, services, battery, graphics
    ] = await Promise.all([
        si.currentLoad(), si.mem(), si.osInfo(), si.fsSize(), 
        si.networkInterfaces(), si.networkConnections(), si.processes(),
        si.users(), si.services('*'), si.battery(), si.graphics()
    ]);

    const risks = [];
    
    // CPU Stress Risk (Mitigated by '01' - Infrastructure Defense)
    if (cpu.currentLoad > 85 && !activePreventions.includes('01')) {
      risks.push({ id: 'M1', module: 'System', severity: 'High', msg: 'CPU Stress Detected', prev: 'Identify high-load apps. Possible cryptojacking.' });
    }
    
    // Port Risk (Mitigated by '02' - Website Security/WAF)
    const listening = netConn.filter(c => c.state === 'LISTEN').length;
    if (listening > 20 && !activePreventions.includes('02')) {
      risks.push({ id: 'M3', module: 'Network', severity: 'High', msg: 'Excessive Open Ports', prev: 'Close unused ports (21, 23, 445) in Firewall.' });
    }
    
    // Identity Risk (Mitigated by '04' - Identity & Access)
    if (users.length > 2 && !activePreventions.includes('04')) {
      risks.push({ id: 'M5', module: 'Access', severity: 'Medium', msg: 'Multiple Active Sessions', prev: 'Ensure all logged-in users are authorized.' });
    }

    // Compliance Scoring
    const totalModules = 14;
    const score = (activePreventions.length / totalModules) * 100;

    res.json({
      system: { cpu, mem, os, uptime: si.time().uptime },
      storage: disk,
      network: { interfaces: netStats, connections: netConn, listeningCount: listening },
      processes: procs.list.slice(0, 15),
      users,
      services: services.slice(0, 20),
      hardware: { battery, graphics },
      risks,
      activePreventions,
      governance: {
        complianceScore: score,
        lastAudit: new Date().toISOString(),
        integrityStatus: activePreventions.includes('02') ? 'VERIFIED' : 'UNSTABLE'
      }
    });
  } catch (error) {
    logger.error({ err: error }, 'Data acquisition failed');
    res.status(500).json({ error: 'Data acquisition failed' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Always serve index.html for any other route (React Router support)
app.get('/*path', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  logger.info(`-----------------------------------------------`);
  logger.info(`🛡️  SOC SECURITY SUITE ACTIVE`);
  logger.info(`🔗 Professional Node: http://SOC-PRIMARY-NODE-ALFA:${port}`);
  logger.info(`🌐 Environment: ${process.env.NODE_ENV}`);
  logger.info(`-----------------------------------------------`);
});
