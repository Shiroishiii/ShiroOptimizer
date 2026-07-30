# Shiro Optimizer

Painel de otimização e controle do PC — Electron + React + Vite.

## Estrutura do projeto

```
shiro-optimizer/
├── electron/
│   ├── main.js          # Processo principal do Electron
│   ├── preload.js       # Bridge segura React ↔ Electron (contextBridge)
│   └── ipc/
│       ├── system.js    # CPU, RAM, disco, GPU — push a cada 2s
│       ├── optimizer.js # Limpeza de temp, DNS flush, prioridade de processos
│       ├── cleaning.js  # Scan de junk + limpeza seletiva
│       ├── network.js   # Ping, interfaces, reset TCP/IP
│       ├── gaming.js    # Power plans, modo jogo, overlays
│       └── history.js   # Log de ações em JSON no userData
│
├── src/
│   ├── App.jsx          # Inicializa SystemBootstrap (tick IPC)
│   ├── store/
│   │   └── systemStore.js   # Zustand — estado global ao vivo
│   ├── hooks/
│   │   └── useSystemInfo.js # Hooks de assinatura IPC
│   ├── Pages/           # Dashboard, Optimization, Gaming, Network, Cleaning, History, Monitoring...
│   └── Components/      # UI components
│
├── vite.config.js       # base: './' — obrigatório para build Electron
├── electron-builder.yml # Config de build para .exe
└── package.json         # Scripts unificados
```

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
# Inicia React em localhost:5173 e Electron apontando para ele
```

## Build para .exe

```bash
npm run build
# 1. Compila React → dist/
# 2. electron-builder empacota → release/
```

## IPC — como funciona

O `preload.js` expõe `window.shiro` com todas as funções.

No React:
```js
// Dados ao vivo (push automático do Electron a cada 2s via system:tick)
window.shiro.onSystemTick(callback)

// Chamadas diretas
const cpu = await window.shiro.getCpuUsage()
const ram = await window.shiro.getRamUsage()

// Otimização com progresso
window.shiro.onOptimizerProgress(({ step, label, percent }) => { ... })
await window.shiro.runOptimization()
```

## Segurança

- `contextIsolation: true` — React não acessa Node diretamente
- `nodeIntegration: false` — frontend isolado
- `sandbox: false` — preload pode usar Node APIs com segurança
- O executável pede privilégio de administrador (necessário para limpeza de temp e power plans)

## Funcionalidades

| Módulo       | Status | O que faz |
|--------------|--------|-----------|
| Dashboard    | ✅     | CPU/RAM ao vivo, gráfico histórico, saúde do sistema |
| Otimização   | ✅     | Limpeza de temp, DNS flush, prioridade de processos |
| Limpeza      | ✅     | Scan de junk com tamanhos reais, limpeza seletiva |
| Gaming       | ✅     | Power plans reais (Balanced/Performance/Ultimate), toggle modo jogo |
| Rede         | ✅     | Ping real, interfaces, reset TCP/IP/Winsock/DNS |
| Monitoramento| ✅     | CPU por núcleo, RAM, disco, GPU ao vivo |
| Histórico    | ✅     | Log persistente em JSON no userData |
| Reparo       | 🔜     | SFC scan, DISM — adicionar em ipc/repair.js |
| Drivers      | 🔜     | WMI query de drivers — adicionar em ipc/drivers.js |
| Benchmark    | 🔜     | Stress test CPU/RAM — adicionar em ipc/benchmark.js |
