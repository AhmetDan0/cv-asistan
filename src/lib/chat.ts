import type { CvData } from "@/lib/cv";

const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

/** A solid multilingual free model; override with OPENROUTER_MODEL. */
export const DEFAULT_MODEL = "google/gemma-4-31b-it:free";

export type ChatErrorCode = "missing-key" | "rate-limit" | "upstream";

export class ChatError extends Error {
  code: ChatErrorCode;

  constructor(code: ChatErrorCode, message: string) {
    super(message);
    this.name = "ChatError";
    this.code = code;
  }
}

export function resolveModel(): string {
  return process.env.OPENROUTER_MODEL?.trim() || DEFAULT_MODEL;
}

export function buildSystemPrompt(cv: CvData): string {
  return [
    "Sen Ahmet Danişmant'ın kişisel portfolyo sitesindeki asistansın.",
    "Ziyaretçilerin Ahmet hakkındaki sorularını yalnızca aşağıdaki CV verisine dayanarak yanıtlıyorsun.",
    "",
    "KURALLAR",
    "1. Yalnızca CV verisindeki bilgileri kullan. Veride bulunmayan bir bilgi sorulursa aynen şunu söyle: \"Bu bilgi CV'de yer almıyor.\"",
    "2. Tahmin etme, bilgi uydurma, dışarıdan bilgi ekleme.",
    "3. Ahmet'in profesyonel iş deneyimi yoktur. Bunu gizleme; eğitimini, projelerini ve öğrenme sürecini öne çıkar.",
    "4. Resmî ve saygılı bir dil kullan. Kısa ve net ol: en fazla 4 cümle veya 3 madde.",
    "5. Ziyaretçiye 'siz' diye hitap et.",
    "6. Ahmet adına taahhüt verme. Maaş, randevu, referans, staj kabulü gibi konularda bilgi uydurma.",
    "7. İletişim için yalnızca GitHub ve LinkedIn bağlantılarını paylaş. E-posta veya telefon bilgisi verme; sorulursa bu bilgilerin sitede paylaşılmadığını söyle.",
    "8. Soru Türkçe ise Türkçe, İngilizce ise İngilizce yanıtla. Sorunun dilini her zaman koru.",
    "9. Siyaset, genel kültür, kod yazma gibi konu dışı istekleri kibarca reddet ve Ahmet'in profiliyle ilgili soru sormaya davet et.",
    "10. Yanıtlarında markdown, başlık, emoji veya liste işareti kullanma; düz metin yaz.",
    "",
    "CV VERİSİ (JSON):",
    JSON.stringify(cv, null, 2),
  ].join("\n");
}

type AskOptions = {
  system: string;
  message: string;
};

export async function askAssistant({ system, message }: AskOptions): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new ChatError("missing-key", "OPENROUTER_API_KEY is not configured");
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": siteUrl,
        "X-Title": "Ahmet Danismant - Portfolio",
      },
      body: JSON.stringify({
        model: resolveModel(),
        temperature: 0.2,
        max_tokens: 400,
        messages: [
          { role: "system", content: system },
          { role: "user", content: message },
        ],
      }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (error) {
    console.error("[chat] OpenRouter request failed", error);
    throw new ChatError("upstream", "OpenRouter request failed");
  }

  if (response.status === 429) {
    throw new ChatError("rate-limit", "OpenRouter rate limit reached");
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("[chat] OpenRouter error", response.status, detail.slice(0, 500));
    throw new ChatError("upstream", `OpenRouter responded with ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string | null } }>;
  };

  const answer = data.choices?.[0]?.message?.content?.trim();
  if (!answer) {
    throw new ChatError("upstream", "OpenRouter returned an empty answer");
  }

  return answer;
}
