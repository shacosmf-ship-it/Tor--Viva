// Servidor de IA do Torá Viva (Cloudflare Worker).
// Recebe o sonho do app, chama a API do Claude e devolve a leitura em JSON.
// Variáveis: ANTHROPIC_API_KEY (segredo) e, opcionalmente, MODEL.

const PROMPT = (dream, hints) => `Você é um estudioso da tradição judaica e da fé judaico-messiânica (que crê em Yeshua como Messias), escrevendo em português do Brasil para o app "Torá Viva". Faça uma leitura reflexiva do sonho abaixo, usando:
- O tratado dos sonhos do Talmud (Berakhot 55a–57b) quando houver ensino real sobre o símbolo;
- Textos do Tanakh e da Brit Chadashá;
- Ideias da cabalá (sefirot, tikun, kelipot, centelhas) como reflexão simbólica.
Regras: cite apenas fontes de que tenha certeza (livro, capítulo e versículo, ou folha do Talmud); se não existir ensino clássico sobre um símbolo, diga isso. Não preveja o futuro nem afirme o que vai acontecer; ofereça reflexões e perguntas. Tom acolhedor e respeitoso. Se o sonho indicar sofrimento intenso, sugira com carinho conversar com alguém de confiança.
Símbolos que o dicionário do app já encontrou (use se fizer sentido): ${hints || "nenhum"}.
Responda SOMENTE com JSON válido neste formato:
{"resumo":"1 frase","simbolos":[{"nome":"","fontes":"","significado":"2 a 4 frases"}],"correlacao":"3 a 5 frases ligando os símbolos numa leitura única","sefirot":"1 a 2 frases","versiculo":{"texto":"","ref":""},"perguntas":["","",""],"oracao":"1 a 2 frases"}
Sonho: """${dream}"""`;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (request.method !== "POST") return new Response("Use POST", { status: 405, headers: CORS });

    let body;
    try { body = await request.json(); } catch { return json({ error: "JSON inválido" }, 400); }
    const dream = String(body.dream || "").slice(0, 2000).trim();
    const hints = String(body.hints || "").slice(0, 600);
    if (dream.length < 5) return json({ error: "Sonho muito curto" }, 400);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: env.MODEL || "claude-haiku-5-5",
        max_tokens: 1500,
        messages: [{ role: "user", content: PROMPT(dream, hints) }],
      }),
    });
    if (!r.ok) return json({ error: "IA indisponível", status: r.status }, 502);
    const data = await r.json();
    const text = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("");
    return json({ text });
  },
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}
