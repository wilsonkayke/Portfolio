#!/usr/bin/env node
/**
 * Gera o valor de ADMIN_PASSWORD_HASH para a área /metricas.
 * Uso: npm run admin:hash-password
 * A senha é digitada sem eco e não fica no histórico do terminal.
 */
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const MIN_LENGTH = 12;

function ask(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (text) => {
      if (text.includes(question)) process.stdout.write(text);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const password = process.stdin.isTTY
  ? await ask("Senha do administrador: ")
  : (await new Promise((resolve) => {
      let data = "";
      process.stdin.on("data", (chunk) => (data += chunk));
      process.stdin.on("end", () => resolve(data));
    })).trim();

if (password.length < MIN_LENGTH) {
  console.error(`A senha precisa ter pelo menos ${MIN_LENGTH} caracteres.`);
  process.exit(1);
}

if (process.stdin.isTTY) {
  const confirmation = await ask("Confirme a senha: ");
  if (confirmation !== password) {
    console.error("As senhas não conferem.");
    process.exit(1);
  }
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64);
console.log(`\nADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
console.log(`AUTH_SECRET sugerido=${randomBytes(48).toString("base64url")}`);
