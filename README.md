# 🚀 QueueCTL

**QueueCTL** is a CLI-based background job queue system built with **Node.js**.

It supports:
- Persistent job storage
- Multiple workers
- Automatic retries with exponential backoff
- Dead Letter Queue (DLQ)
- Configurable retry policies
- Easy CLI interface

---

## 🧠 Tech Stack
- Node.js
- Commander (CLI)
- Chalk (Logging)
- UUID (Job IDs)
- JSON-based persistence (extendable to SQLite)

---

## ⚙️ Setup

```bash
git clone https://github.com/<your-username>/queuectl.git
cd queuectl
npm install
