const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const root = __dirname;
const port = Number(process.env.PORT || 8000);
const apiHost = "127.0.0.1";
const apiPort = Number(process.env.CNN_API_PORT || 8001);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".onnx": "application/octet-stream",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

const apiAgent = new http.Agent({ keepAlive: true, maxSockets: 8 });
let apiProcess = null;

function resolvePythonExecutable() {
  const venvWin = path.resolve(root, "..", ".venv", "Scripts", "python.exe");
  const venvPosix = path.resolve(root, "..", ".venv", "bin", "python");
  if (fs.existsSync(venvWin)) return venvWin;
  if (fs.existsSync(venvPosix)) return venvPosix;
  return "python";
}

function checkApiHealth() {
  return new Promise((resolve) => {
    const req = http.get(
      { host: apiHost, port: apiPort, path: "/api/health", agent: apiAgent, timeout: 1200 },
      (res) => {
        res.resume();
        resolve(res.statusCode === 200);
      }
    );
    req.on("error", () => resolve(false));
    req.on("timeout", () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensurePythonWorker() {
  if (await checkApiHealth()) {
    console.log(`CNN inference worker already running on http://${apiHost}:${apiPort}`);
    return;
  }

  const pythonBin = resolvePythonExecutable();
  const workerScript = path.join(root, "server.py");
  console.log(`Starting CNN inference worker via ${pythonBin}...`);
  apiProcess = spawn(
    pythonBin,
    [workerScript, "--host", apiHost, "--port", String(apiPort), "--api-only"],
    { cwd: root, stdio: ["ignore", "pipe", "pipe"] }
  );

  apiProcess.stdout.on("data", (chunk) => process.stdout.write(`[cnn] ${chunk}`));
  apiProcess.stderr.on("data", (chunk) => process.stderr.write(`[cnn] ${chunk}`));
  apiProcess.on("exit", (code) => {
    if (code !== null && code !== 0) {
      console.error(`CNN worker exited with code ${code}`);
    }
    apiProcess = null;
  });
}

function proxyApiRequest(request, response, pathname) {
  const proxyReq = http.request(
    {
      host: apiHost,
      port: apiPort,
      path: pathname,
      method: request.method,
      agent: apiAgent,
      headers: {
        ...request.headers,
        host: `${apiHost}:${apiPort}`
      }
    },
    (proxyRes) => {
      response.writeHead(proxyRes.statusCode || 502, {
        ...proxyRes.headers,
        "Cache-Control": "no-store"
      });
      proxyRes.pipe(response);
    }
  );

  proxyReq.on("error", () => {
    if (!response.headersSent) {
      response.writeHead(503, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      });
    }
    response.end(
      JSON.stringify({
        error: "CNN inference worker is starting or unavailable. Wait a few seconds and retry."
      })
    );
  });

  request.pipe(proxyReq);
}

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  if (pathname.startsWith("/api/")) {
    if (
      (pathname === "/api/health" && request.method === "GET") ||
      (pathname === "/api/predict" && request.method === "POST")
    ) {
      proxyApiRequest(request, response, pathname);
      return;
    }
    response.writeHead(405, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  const filePath = path.resolve(root, pathname === "/" ? "index.html" : `.${pathname}`);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const cacheControl = pathname.startsWith("/model/")
      ? "public, max-age=31536000, immutable"
      : "no-store";

    response.writeHead(200, {
      "Cache-Control": cacheControl,
      "Content-Length": stats.size,
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream"
    });

    if (request.method === "HEAD") {
      response.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
      if (!response.headersSent) response.writeHead(500);
      response.end("Could not read file");
    });
    stream.pipe(response);
  });
});

function shutdown() {
  if (apiProcess) {
    apiProcess.kill();
    apiProcess = null;
  }
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

ensurePythonWorker().finally(() => {
  server.listen(port, "0.0.0.0", () => {
    console.log(`Kisan Lens: http://localhost:${port}`);
    const networkAddresses = Object.values(os.networkInterfaces())
      .flat()
      .filter((address) => address && address.family === "IPv4" && !address.internal)
      .map((address) => address.address);
    networkAddresses.forEach((address) => console.log(`Same Wi-Fi network: http://${address}:${port}`));
    console.log("Press Ctrl+C to stop the server.");
  });
});
