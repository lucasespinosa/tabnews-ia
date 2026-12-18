import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const binarioDoNext = require.resolve("next/dist/bin/next");

const TEMPO_LIMITE_MS = 30_000;

function encontrarPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, "127.0.0.1", () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${processo.exitCode}).`,
      );
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

function desligar(processo) {
  return new Promise((resolve) => {
    if (processo.exitCode !== null || processo.signalCode !== null) {
      return resolve();
    }
    processo.once("exit", () => resolve());
    // Encerra o grupo inteiro, incluindo processos filhos do Next.
    process.kill(-processo.pid, "SIGTERM");
    setTimeout(() => {
      if (processo.exitCode === null && processo.signalCode === null) {
        process.kill(-processo.pid, "SIGKILL");
      }
    }, 5_000).unref();
  });
}

export default async function setup(project) {
  // O `next start` roda em modo produção e não lê o .env.development,
  // então as credenciais do banco local são carregadas aqui e herdadas pelo servidor.
  process.loadEnvFile(".env.development");

  const porta = await encontrarPortaLivre();
  const urlBase = `http://127.0.0.1:${porta}`;

  const processo = spawn(
    process.execPath,
    [
      binarioDoNext,
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(porta),
    ],
    { detached: true, stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await aguardarServidor(urlBase, processo);
  } catch (erro) {
    await desligar(processo);
    throw erro;
  }

  project.provide("urlBase", urlBase);

  return () => desligar(processo);
}
