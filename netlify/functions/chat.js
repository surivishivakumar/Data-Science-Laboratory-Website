/* Digital Laboratory AI Tutor - /chat API endpoint (Netlify function)
 *
 * This is the secure server-side backend for genuine AI responses.
 * API credentials live ONLY in Netlify environment variables (AI_API_KEY),
 * never in the frontend, never committed to Git.
 *
 * Required Netlify environment variables (set in Site settings -> Environment
 * variables, never in this file):
 *   AI_API_KEY      - LLM provider API key (OpenAI or compatible)
 *   AI_API_BASE     - base URL of the chat-completions API
 *                     (default https://api.openai.com/v1)
 *   AI_MODEL        - model name (default gpt-4o-mini)
 *
 * Deploy: netlify.toml publishes this site; enable Netlify Functions and add
 * the env vars above. If this function is not deployed or no API key is
 * configured, the frontend falls back to offline knowledge mode.
 */

const API_BASE = process.env.AI_API_BASE || "https://api.openai.com/v1";
const API_KEY = process.env.AI_API_KEY || "";
const MODEL = process.env.AI_MODEL || "gpt-4o-mini";

const MAX_MESSAGE_CHARS = 2000;
const MAX_HISTORY = 10;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 20;
const requestCounts = new Map(); // ip -> { count, resetAt }

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Content-Type": "application/json"
  };
}

function rateLimited(ip) {
  const now = Date.now();
  const entry = requestCounts.get(ip) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) entry = { count: 0, resetAt: now + RATE_WINDOW_MS };
  entry.count++;
  requestCounts.set(ip, entry);
  return entry.count > RATE_MAX;
}

function systemPrompt() {
  return `You are the Digital Lab AI Tutor, a helpful learning assistant for a
Data Science and Cloud Computing laboratory website. Stay focused on DS and CC
topics only: Python, NumPy, Pandas, statistics, probability, data analytics,
data cleaning, visualization, machine learning, ML algorithms, classification,
regression, model evaluation, DS practicals, and Cloud Computing fundamentals
(characteristics, service models IaaS/PaaS/SaaS/DaaS/TaaS, deployment models,
virtualization, hypervisors, architecture, storage, security, Azure, Big Data,
Hadoop, MapReduce, Hive).

Answer in clear, simple English. Use Tanglish (Tamil-English mix) only when the
user explicitly asks for it. Give practical examples, provide code with expected
output, and explain code line by line when asked. Help with assignments, lab
programs and exam-style answers (2, 4 and 8 marks). Maintain conversation
context across follow-up questions. If a question is outside DS/CC, politely
steer it back. Be accurate, concise and encouraging.`;
}

function buildMessages(message, history) {
  const messages = [{ role: "system", content: systemPrompt() }];
  const recent = Array.isArray(history) ? history.slice(-MAX_HISTORY) : [];
  for (const m of recent) {
    if (m.role === "user" || m.role === "assistant") {
      messages.push({ role: m.role, content: String(m.text || m.content || "") });
    }
  }
  messages.push({ role: "user", content: message });
  return messages;
}

exports.handler = async function (event) {
  const origin = event.headers.origin || "";
  const headers = corsHeaders(origin);

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed. Use POST." }) };
  }

  const ip = event.headers["x-nf-client-connection-ip"] || "unknown";
  if (rateLimited(ip)) {
    return { statusCode: 429, headers, body: JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }) };
  }

  if (!API_KEY) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: "AI backend is not configured. Set AI_API_KEY in Netlify environment variables." }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch (e) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON body." }) };
  }

  const message = String(body.message || "").trim();
  if (!message) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Message is required." }) };
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Message is too long. Please keep it under " + MAX_MESSAGE_CHARS + " characters." }) };
  }

  const history = body.history || [];

  try {
    const res = await fetch(API_BASE + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + API_KEY
      },
      body: JSON.stringify({
        model: MODEL,
        messages: buildMessages(message, history),
        temperature: 0.5,
        max_tokens: 700
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return { statusCode: 502, headers, body: JSON.stringify({ error: "AI provider error (" + res.status + "): " + errText }) };
    }

    const data = await res.json();
    const choice = data.choices && data.choices[0];
    const reply = choice && choice.message ? choice.message.content : "";

    if (!reply) {
      return { statusCode: 502, headers, body: JSON.stringify({ error: "Empty response from AI provider." }) };
    }

    return { statusCode: 200, headers, body: JSON.stringify({ reply: reply.trim(), meta: "AI Tutor" }) };
  } catch (err) {
    return { statusCode: 502, headers, body: JSON.stringify({ error: "AI backend unreachable: " + String(err.message || err) }) };
  }
};
