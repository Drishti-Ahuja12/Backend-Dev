const os = require('os');
const fs = require('fs');

function logSystemInfo() {
  const info = `
Time: ${new Date().toLocaleString()}
Platform: ${os.platform()}
CPU Cores: ${os.cpus().length}
Total Memory: ${(os.totalmem() / 1024 ** 3).toFixed(2)} GB
Free Memory: ${(os.freemem() / 1024 ** 3).toFixed(2)} GB
-----------------------------\n`;

  fs.appendFile('systemLog.txt', info, (err) => {
    if (err) console.error('Error writing log:', err);
  });
}

setInterval(logSystemInfo, 5000);
