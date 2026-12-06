# Ritim

**Türkçe** · [English](#english)

Ritim, hayali bir alışkanlık takip uygulaması için hazırlanmış, Türkçe ve İngilizce iki dilli bir tanıtım sayfasıdır (landing page). Tasarım, depoya kurulu **UI/UX Pro Max** skill'iyle oluşturuldu.

> Ritim gerçek bir ürün değildir. Sayfadaki ad, fiyat, kişi ve iletişim bilgileri örnektir.

## İçerik

| Yol | Ne |
|-----|----|
| `landing/index.html` | Tanıtım sayfası. Tek HTML dosyası; derleme adımı ve bağımlılık yok. |
| `design-system/ritim/MASTER.md` | Ritim tasarım sistemi: renkler, yazı tipleri, bileşenler, dil ve içerik kuralları. |
| `.claude/skills/ui-ux-pro-max/` | Claude Code için UI/UX Pro Max skill'i. |

## Sayfayı açmak

`landing/index.html` dosyasını tarayıcıda aç. İstersen yerel bir sunucuyla:

```bash
python3 -m http.server 8000 --directory landing
```

Sonra `http://localhost:8000` adresine git.

## Sayfadaki bölümler

- **Giriş:** Başlık, mağaza butonları, son haftaların seri panosu ve tıklanabilir telefon demosu. Telefondaki alışkanlıklara dokununca halka, seri sayıları ve pano birlikte güncellenir.
- **Nasıl çalışır:** Üç adım: alışkanlık seç, her gün işaretle, seri uzasın.
- **Özellikler**, **ekran galerisi**, **fiyatlar** ve **sık sorulanlar** (9 soru).
- **Bilimsel dayanak:** Lally ve arkadaşlarının (2010) alışkanlık oluşumu çalışması; kaynak ve DOI sayfada.

## Diller

Sağ üstteki **TR / EN** düğmesiyle dil değişir. Seçim tarayıcıda hatırlanır; ilk ziyarette tarayıcının dili esas alınır.

- Türkçe metin doğrudan HTML'de yazılıdır ve arama motorları için varsayılan dildir.
- İngilizce metinler sayfa betiğindeki `EN` ve `DATA.en` içindedir. Sayfaya yeni bir metin eklerken İngilizce karşılığını da eklemen gerekir.

## Erişilebilirlik ve kalite

- Açık ve koyu tema, metinlerde en az 4.5:1 kontrast.
- 44px dokunma alanları, görünür klavye odağı, ekran okuyucu etiketleri.
- Hareket azaltma tercihine uyum.
- 375px'ten geniş ekranlara kadar yatay kaydırma yok.
- Arama motorları ve sosyal medya için açıklama ve önizleme bilgileri, uygulama ve sık sorulanlar için yapılandırılmış veri (JSON-LD).

## Tasarım sistemine göre çalışmak

Yeni bir sayfa ya da bileşen yaparken önce `design-system/ritim/MASTER.md` dosyasını oku. Sayfaya özel kurallar gerekirse `design-system/ritim/pages/<sayfa>.md` olarak eklenir ve o sayfa için MASTER'ın önüne geçer.

## Yazarlar

Uğurcan Metin

---

<a id="english"></a>

# Ritim

[Türkçe](#ritim) · **English**

Ritim is a bilingual (Turkish and English) landing page for a fictional habit tracker app. The design was made with the **UI/UX Pro Max** skill installed in this repository.

> Ritim is not a real product. The names, prices, people and contact details on the page are samples.

## Contents

| Path | What |
|------|------|
| `landing/index.html` | The landing page. A single HTML file; no build step or dependencies. |
| `design-system/ritim/MASTER.md` | The Ritim design system: colours, fonts, components, language and content rules. |
| `.claude/skills/ui-ux-pro-max/` | The UI/UX Pro Max skill for Claude Code. |

## Opening the page

Open `landing/index.html` in a browser. Or serve it locally:

```bash
python3 -m http.server 8000 --directory landing
```

Then go to `http://localhost:8000`.

## Sections

- **Hero:** Title, store buttons, a streak board of recent weeks and a clickable phone demo. Tapping a habit on the phone updates the ring, the streak counts and the board together.
- **How it works:** Three steps: pick habits, tick them off daily, watch the streak grow.
- **Features**, **screens carousel**, **pricing** and **FAQ** (9 questions).
- **Research:** The habit formation study by Lally and colleagues (2010), with the source and DOI on the page.

## Languages

The **TR / EN** switch at the top right changes the language. The choice is remembered in the browser; on the first visit the browser language decides.

- Turkish text is written directly in the HTML and is the default language for search engines.
- English text lives in `EN` and `DATA.en` in the page script. When you add new text to the page, add its English version too.

## Accessibility and quality

- Light and dark themes, text contrast of at least 4.5:1.
- 44px touch targets, visible keyboard focus, screen reader labels.
- Respects the reduced motion preference.
- No horizontal scrolling from 375px up.
- Description and preview tags for search and social sharing, and structured data (JSON-LD) for the app and its FAQ.

## Working with the design system

Before building a new page or component, read `design-system/ritim/MASTER.md`. Page-specific rules go in `design-system/ritim/pages/<page>.md` and override MASTER for that page.

## Authors

Uğurcan Metin
