// Backend/ipc/index.js
const { registerSystemHandlers } = require('./system.ipc')
const { registerOptimizerHandlers } = require('./optimizer.ipc')

function registerAllHandlers() {
  registerSystemHandlers()
  registerOptimizerHandlers()
}

module.exports = { registerAllHandlers }
