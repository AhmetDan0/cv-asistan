# Ahmet Danişmant — Portfolyo + CV Asistanı

**Canlı site:** https://cv-asistan.onrender.com

Boğaziçi Üniversitesi Yönetim Bilişim Sistemleri öğrencisi Ahmet Danişmant için
hazırlanmış, CV bilgilerini estetik bir portfolyo olarak sunan ve bu bilgileri
kullanarak soruları yanıtlayan bir yapay zekâ asistanı içeren site.

## Özellikler

- **Türkçe / İngilizce** — `/[locale]` yönlendirmesi, dil değiştirici ve tam çeviri
- **Asistan** — OpenRouter üzerinden çalışır, yalnızca CV verisini kullanır
- **Önbellek** — aynı soru 24 saat boyunca veritabanından yanıtlanır (ücretsiz kota korunur)
- **Hız sınırı** — IP başına 10 dakikada 12 istek
- **Admin paneli** — `/[locale]/admin`, şifre + imzalı httpOnly cookie
- **Postgres** — içerik veritabanında; veritabanı yoksa `src/data/cv.seed.json` ile çalışır
- **Aydınlık / karanlık tema**, mobil uyumlu, erişilebilir odak stilleri

## Teknolojiler

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
Postgres (`pg`) · Zod · OpenRouter

## Yerel çalıştırma

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Ardından <http://localhost:3000> adresini açın; `/` otomatik olarak `/tr` veya
`/en` adresine yönlenir.

> Asistanı yerelde denemek için `.env.local` içine `OPENROUTER_API_KEY`
> girmeniz gerekir. Veritabanı olmadan da site seed içerikle çalışır; admin
> panelinden kaydetmek için `DATABASE_URL` gerekir.

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `OPENROUTER_API_KEY` | OpenRouter API anahtarı (yalnızca sunucuda) |
| `OPENROUTER_MODEL` | Model kimliği. Varsayılan: `nvidia/nemotron-3-ultra-550b-a55b:free` |
| `DATABASE_URL` | Postgres bağlantısı. Neon için `?sslmode=require` ekleyin |
| `ADMIN_PASSWORD` | Admin paneli şifresi |
| `AUTH_SECRET` | Oturum imzası için rastgele uzun dize |
| `NEXT_PUBLIC_SITE_URL` | Canlı site adresi (metadata ve canonical için) |

## Admin paneli

`/tr/admin` (veya `/en/admin`) adresine gidin, `ADMIN_PASSWORD` ile giriş yapın.
Kaydettiğiniz içerik Postgres'e yazılır ve site anında güncellenir.

Yerel varsayılan şifre: `admin1234` (`.env.local` içinde değiştirin).

## Veri modeli

Tüm içerik tek bir JSON dokümanında tutulur (`cv_document` tablosu):

- `name`, `title`, `tagline`, `about`, `location`, `status`
- `links` (GitHub, LinkedIn)
- `education`
- `skills` (gruplar + öğeler)
- `projects` (ad, açıklama, teknoloji listesi, opsiyonel bağlantı)
- `languages`

Alanların tamamı Zod ile doğrulanır. İlk çalıştırmada tablo boşsa
`src/data/cv.seed.json` içeriği otomatik olarak eklenir.

## Asistan davranışı

Sistem istemi `src/lib/chat.ts` içinde tanımlıdır:

- Yalnızca CV verisini kullanır, bilinmeyen soruda "Bu bilgi CV'de yer almıyor." der
- Profesyonel deneyim olmadığını gizlemez, projeleri ve öğrenimi öne çıkarır
- Resmî dil, kısa yanıt, e-posta/telefon paylaşmaz
- Sorunun dilinde yanıt verir (TR/EN)

## Render'a dağıtım

Repo kökündeki `render.yaml` bir Blueprint tanımlar: ücretsiz web servisi + ücretsiz
Postgres birlikte kurulur ve `DATABASE_URL` otomatik bağlanır.

1. Render → **New + → Blueprint** → `AhmetDan0/cv-asistan` reposunu seçin.
2. Blueprint'i onaylayın. İstenen gizli değerleri girin:
   - `OPENROUTER_API_KEY`
   - `ADMIN_PASSWORD`
   - `AUTH_SECRET` otomatik üretilir.
3. Deploy tamamlanınca servis URL'sini açın. Site adresi `RENDER_EXTERNAL_URL`
   üzerinden otomatik kullanılır; özel alan adı bağlarsanız `NEXT_PUBLIC_SITE_URL`
   değişkenine `https://alanadiniz.com` ekleyip yeniden deploy edin.
4. Kontrol: `/api/health` → `{"status":"ok"}`, `/tr` ve `/en` → 200.

> Alternatif: **New + → Postgres** ve **New + → Web Service** ile manuel kurulum.
> Build command `npm ci && npm run build`, start command `npm start`.

### GitHub CLI

```bash
git init
git add .
git commit -m "Portfolyo ve CV asistanı"
gh repo create cv-asistan --public --source=. --push
```

## Notlar

- **Render ücretsiz Postgres 30 gün sonra sona erer.** Veri kaybını önlemek için
  kalıcı bir sağlayıcıya (ör. Neon) geçin; `DATABASE_URL` dışında kod değişmez.
- **OpenRouter ücretsiz modeller**: dakikada 20, günde 50 istek (hesaba 10$
  yüklenirse 1.000). Önbellek bu kotayı önemli ölçüde azaltır.
- Hesapta **ZDR (zero data retention)** açıksa bazı ücretsiz modellerin uç
  noktaları elenir. Varsayılan model ZDR ile çalışacak şekilde seçildi;
  `OPENROUTER_MODEL` ile değiştirebilirsiniz.
- Render ücretsiz web servisi 15 dakika trafik olmazsa uyur; ilk istek ~1 dakika
  sürebilir.
