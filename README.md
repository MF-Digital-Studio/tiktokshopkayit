# tiktokshopkayit.com

Marka ve creator ön kayıt sitesi (Next.js App Router, TypeScript, Tailwind CSS). Bağımsız ajans sitesidir.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Ortam değişkenleri

| Ad | Gerekli | Açıklama |
| --- | --- | --- |
| `RESEND_API_KEY` | yayında evet | Başvuru e-postasını gönderir. |
| `APPLICATION_TO_EMAIL` | yayında evet | Başvuruların gideceği adres. |
| `MAIL_FROM` | hayır | Doğrulanmış alan adından gönderici. |
| `NEXT_PUBLIC_SITE_URL` | hayır | Varsayılan `https://tiktokshopkayit.com`. |
| `NEXT_PUBLIC_GA_ID` | hayır | Boşsa analitik ve çerez bandı çalışmaz. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | hayır | Search Console doğrulama kodu. |

Yerelde anahtar yoksa gönderim taklit edilir.

İçerik: `src/content/`. Aydınlatma metni (`src/content/legal.ts`) hukukçu onayından geçmeli.
