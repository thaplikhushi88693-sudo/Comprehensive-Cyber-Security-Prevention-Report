# 🛡️ System Guard: Operation sindoor prevention keys Tool

System Guard is a real-time cybersecurity and system health monitoring dashboard. It provides a "single pane of glass" view into your machine's security posture by analyzing active processes, network interfaces, and resource consumption.

---

## 🚀 How to Use System Guard

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### 2. Installation
Open your terminal in the project directory and run:
```bash
npm install
```

### 3. Running the Software
To start both the security agent (backend) and the dashboard (frontend) simultaneously:
```bash
npm start
```
*   **Backend:** Runs on `http://localhost:3001` (System Agent)
*   **Frontend:** Runs on `http://localhost:5173` (Security Dashboard)

---

## 🌍 Real-World Challenges & Solutions

### 1. 🕵️ Detecting Stealthy Malware & Miners
**The Challenge:** Malware or crypto-miners often run in the background, consuming significant CPU resources while trying to remain hidden.
**The Solution:** Use the **"Top Resource Consuming Processes"** table. System Guard highlights processes with abnormally high CPU/Memory usage. If you see an unknown process consuming 80%+ CPU, it may be a malicious agent or an unauthorized miner.

### 2. 📡 Network Intrusion & Unauthorized Access
**The Challenge:** Unauthorized devices or software might create hidden network bridges or listen on unauthorized interfaces.
**The Solution:** The **"Network Audit"** module lists all active IPv4 interfaces and their MAC addresses. If you see an interface you don't recognize (e.g., a virtual bridge or a suspicious IP), it could indicate a network compromise or a rogue VPN.

### 3. 🛡️ System Hardening & Denial of Service (DoS) Prevention
**The Challenge:** A system running out of disk space or memory can become unresponsive, leading to a self-inflicted Denial of Service.
**The Solution:** The **"System Guard Audit"** automatically checks for critical disk usage (90%+) and flags it as a high-severity risk. By monitoring the "Live Data" pulses, admins can proactively prevent crashes before they occur.

---

## 🛠️ Combined Module Architecture

System Guard is designed with a lightweight, two-tier architecture:

1.  **Security Agent (`server.js`)**: A Node.js service using `systeminformation` to gather hardware-level data safely.
2.  **Security Dashboard (`App.tsx`)**: A high-performance React application using `recharts` for visualization and `lucide-react` for a professional security interface.

---
*Created for proactive cybersecurity protection and real-time network defense.*
