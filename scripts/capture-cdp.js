import http from 'http';
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';

const distDir = path.resolve('dist');
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(distDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'text/plain' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(8085, () => {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const tempProfile = path.resolve('chrome_temp_profile');
  const outPath = path.resolve('mobile_preview.png');

  const args = [
    '--headless=new',
    `--user-data-dir=${tempProfile}`,
    '--disable-gpu',
    '--no-first-run',
    '--remote-debugging-port=9222',
    'about:blank'
  ];

  const cp = execFile(chromePath, args);

  setTimeout(async () => {
    try {
      const resp = await fetch('http://127.0.0.1:9222/json/new?http://localhost:8085', { method: 'PUT' });
      const tab = await resp.json();
      const ws = new WebSocket(tab.webSocketDebuggerUrl);

      let id = 1;
      const send = (method, params = {}) => new Promise((resolve) => {
        const curId = id++;
        const onMsg = (event) => {
          const data = JSON.parse(event.data);
          if (data.id === curId) {
            ws.removeEventListener('message', onMsg);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', onMsg);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });

      ws.addEventListener('open', async () => {
        // Set exact mobile viewport emulation
        await send('Emulation.setDeviceMetricsOverride', {
          width: 390,
          height: 844,
          deviceScaleFactor: 2,
          mobile: true
        });

        // Set user agent
        await send('Network.setUserAgentOverride', {
          userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
        });

        // Wait 1.5 seconds for fonts and animations to render
        await new Promise(r => setTimeout(r, 1500));

        // Capture screenshot
        const { data: base64Data } = await send('Page.captureScreenshot', {
          format: 'png',
          clip: {
            x: 0,
            y: 0,
            width: 390,
            height: 844,
            scale: 2
          }
        });

        fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
        console.log('Mobile screenshot saved via CDP! Size:', fs.statSync(outPath).size);

        ws.close();
        cp.kill();
        server.close();
        process.exit(0);
      });
    } catch (e) {
      console.error(e);
      cp.kill();
      server.close();
      process.exit(1);
    }
  }, 1000);
});
