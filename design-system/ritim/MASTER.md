# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Ritim
**Generated:** 2026-12-06 08:51:51
**Category:** Habit Tracker

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#D97706` | `--color-primary` |
| On Primary | `#000000` | `--color-on-primary` |
| Secondary | `#F59E0B` | `--color-secondary` |
| On Secondary | `#0F172A` | `--color-on-secondary` |
| Accent/CTA | `#059669` | `--color-accent` |
| On Accent/CTA | `#000000` | `--color-on-accent` |
| Background | `#FFFBEB` | `--color-background` |
| Foreground | `#0F172A` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#0F172A` | `--color-card-foreground` |
| Muted | `#FCF6F0` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border | `#FAEEE1` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#D97706` | `--color-ring` |

**Color Notes:** Streak amber + habit green

### Typography

- **Heading Font:** Varela Round
- **Body Font:** Nunito Sans
- **Mood:** soft, rounded, friendly, approachable, warm, gentle
- **Google Fonts:** [Varela Round + Nunito Sans](https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;500;600;700&family=Varela+Round&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;500;600;700&family=Varela+Round&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #059669;
  color: #000000;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #0F172A;
  border: 2px solid #D97706;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFFBEB;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #D97706;
  outline: none;
  box-shadow: 0 0 0 3px #D9770620;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Claymorphism

**Keywords:** Soft 3D, chunky, playful, toy-like, bubbly, thick borders (3-4px), double shadows, rounded (16-24px)

**Best For:** Educational apps, children's apps, SaaS platforms, creative tools, fun-focused, onboarding, casual games

**Key Effects:** Inner+outer shadows (subtle, no hard lines), soft press (200ms ease-out), fluffy elements, smooth transitions

### Page Pattern

**Pattern Name:** Product Demo + Features

- **Conversion Strategy:** Use an interactive demo only when it explains value better than static media. Provide captions, transcript, visible play/pause controls, and a non-video fallback; do not autoplay under reduced motion. Pause media when offscreen or hidden and keep the final product state available as static content.
- **CTA Placement:** Video center + CTA right/bottom
- **Section Order:** Hero > Product video/mockup (center) > Feature breakdown per section > Comparison (optional) > CTA

---

## Anti-Patterns (Do NOT Use)

- ❌ Muted colors
- ❌ Low energy

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile

---

## Ritim Landing Page: Applied Values / Uygulanan Değerler

> The sections above were generated by the UI/UX Pro Max skill. This section records what `landing/index.html` actually uses and where it deliberately differs. When the two disagree, **this section wins** for Ritim.
>
> Yukarıdaki bölümler UI/UX Pro Max skill'i tarafından üretildi. Bu bölüm `landing/index.html` dosyasında gerçekte kullanılan değerleri ve bilinçli farkları kaydeder. İkisi çeliştiğinde Ritim için **bu bölüm geçerlidir**.

### Color Tokens (light / dark) / Renk Değişkenleri (açık / koyu)

| Token | Light | Dark | Role / Rol |
|-------|-------|------|------------|
| `--bg` | `#FFFBEB` | `#16110A` | Page background / Sayfa zemini |
| `--ink` | `#0F172A` | `#FDF3E1` | Text / Metin |
| `--mute` | `#475569` | `#CDBFA8` | Secondary text / İkincil metin |
| `--amber` | `#F59E0B` | `#3A2706` | Hero and nav field / Giriş ve menü zemini |
| `--amberInk` | `#0F172A` | `#FDE9C2` | Text on amber / Kehribar üzerindeki metin |
| `--deep` | `#B45309` | `#F59E0B` | Icons, chart lines / İkonlar, grafik çizgileri |
| `--green` | `#047857` | `#34D399` | "Done", streaks, CTA band / Tamamlandı, seriler, kapanış bandı |
| `--onGreen` | `#FFFFFF` | `#052E22` | Text on green / Yeşil üzerindeki metin |
| `--card` | `#FFFFFF` | `#221A10` | Cards / Kartlar |
| `--line` | `#F3E3C9` | `#3B2D1A` | Borders, clay shadow / Kenarlar, kil gölgesi |
| `--track` | `#FDE7B0` | `#4A3410` | Empty days, chips / Boş günler, etiketler |
| `--frame` | `#0F172A` | `#6B5330` | Phone frame, board edge / Telefon çerçevesi, pano kenarı |

### Deliberate Differences / Bilinçli Farklar

- **Green is darker:** `#047857` instead of `#059669`, so white text on green passes 4.5:1. **Yeşil daha koyu:** Yeşil zeminde beyaz metin 4.5:1 kontrastı geçsin diye `#059669` yerine `#047857`.
- **Text on green is white, not black** (dark theme: deep green ink). **Yeşil üzerindeki metin siyah değil beyaz** (koyu temada koyu yeşil).
- **Clay shape:** 3px borders, 18–28px radius, a flat offset shadow (`0 6px 0 var(--line)`) instead of blurred shadows. **Kil biçimi:** 3px kenar, 18–28px köşe yarıçapı, bulanık gölge yerine düz kaydırılmış gölge.
- **Buttons** are 52px tall with a 3px ink border and press down 3px on tap; no layout shift. **Butonlar** 52px yüksekliğinde, 3px kenarlı; basınca 3px aşağı iner, yerleşim kaymaz.
- **Cards are not clickable**, so they have no hover lift or `cursor: pointer`. **Kartlar tıklanmadığı** için üzerine gelince yükselmez.

### Page Structure / Sayfa Yapısı

Nav (TR/EN switch) → Hero (title, store buttons, streak board, live phone demo) → How it works → Features → Habit research (Lally et al., 2010) → Screens carousel → Pricing → FAQ (9 questions, from JSON-LD) → Download band → Footer.

Menü (TR/EN seçici) → Giriş (başlık, mağaza butonları, seri panosu, canlı telefon demosu) → Nasıl çalışır → Özellikler → Alışkanlık araştırması (Lally ve ark., 2010) → Ekran galerisi → Fiyatlar → Sık sorulanlar (9 soru, JSON-LD'den) → İndirme bandı → Altbilgi.

### Language Rules / Dil Kuralları

- Turkish is written in the HTML and is the default for search engines; English comes from the `EN` map and `DATA.en` in the page script. **Türkçe HTML'de yazılıdır ve arama motorları için varsayılandır; İngilizce sayfa betiğindeki `EN` ve `DATA.en` içinden gelir.**
- Every new visible string needs an English entry, or it stays Turkish in English mode. **Her yeni görünür metne İngilizce karşılık eklenmeli**, yoksa İngilizce modda Türkçe kalır.
- Turkish voice: informal "sen". English voice: plain, friendly "you". **Türkçede "sen" hitabı, İngilizcede sade ve samimi "you".**
- The choice is remembered in `localStorage` (`ritim-lang`); first visit follows the browser language. **Seçim `localStorage`'da saklanır; ilk ziyarette tarayıcı dili esas alınır.**

### Content Rules / İçerik Kuralları

- No invented reviews, ratings or user counts. **Uydurma yorum, puan veya kullanıcı sayısı yok.**
- Research claims carry their source on the page. **Araştırma iddiaları kaynağıyla birlikte verilir.**
- Sample data is marked once in the footer. **Örnek veriler altbilgide bir kez belirtilir.**

**Yazarlar / Authors:** Uğurcan Metin
