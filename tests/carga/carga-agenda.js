import http from "k6/http";
import { check, sleep } from "k6";

const API = __ENV.API_URL || "http://localhost:3000/api";

export const options = {
  stages: [
    { duration: "15s", target: 50 },
    { duration: "1m", target: 50 },
    { duration: "15s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<800"],
    http_req_failed: ["rate<0.01"],
  },
};

function iso(d) {
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

function proximoDiaUtil() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  return iso(d);
}

function login(email, senha) {
  const resp = http.post(`${API}/auth/login`, JSON.stringify({ email, senha }), {
    headers: { "Content-Type": "application/json" },
  });
  if (resp.status !== 200) throw new Error(`login falhou para ${email}: ${resp.status}`);
  return { Authorization: `Bearer ${resp.json("token")}` };
}

export function setup() {
  const recepcao = login("joana.lima@medagenda.dev", "Secretaria@2026");
  const medica = login("helena.costa@medagenda.dev", "Medico@2026");
  const medicos = http.get(`${API}/medicos`, { headers: recepcao }).json();
  const helena = medicos.find(m => m.nome.includes("Helena Costa"));
  return { recepcao, medica, medicoId: helena._id, dia: proximoDiaUtil(), hoje: iso(new Date()) };
}

export default function (dados) {
  const horarios = http.get(`${API}/medicos/${dados.medicoId}/horarios?data=${dados.dia}`, {
    headers: dados.recepcao,
    tags: { name: "horarios livres" },
  });
  check(horarios, { "horarios: status 200": r => r.status === 200 });

  const agenda = http.get(`${API}/consultas?data=${dados.hoje}`, {
    headers: dados.medica,
    tags: { name: "agenda do dia" },
  });
  check(agenda, { "agenda: status 200": r => r.status === 200 });

  sleep(1);
}