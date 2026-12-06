# Ritim — Mobil Uygulama / Mobile App

**Türkçe** · [English](#english)

Ritim alışkanlık takipçisinin Android ve iOS uygulaması. Expo (React Native) ile yazıldı; hesap ve sunucu yok, tüm veriler telefonda kalır.

## Özellikler

- **Bugün:** günün alışkanlıklarını tek dokunuşla işaretle, ilerleme halkası, seri sayısı, titreşim geri bildirimi
- **İstatistik:** son 5 haftanın ısı haritası, her alışkanlık için mevcut/en uzun seri ve son 7 gün oranı
- **Hazır alışkanlıklar:** en yaygın 10 alışkanlık; dokununca ad, hedef ve önerilen hatırlatma saati dolar
- **Ayarlar:** dil (telefon dili / Türkçe / English), verileri JSON olarak dışa aktarma, tümünü silme
- **Hatırlatıcılar:** alışkanlık başına günlük bildirim; o gün işaretlendiyse bildirim gelmez
- Açık ve koyu tema, ekran okuyucu etiketleri, en az 48 pt dokunma alanları

## Çalıştırma

```bash
cd mobile
npm install
npx expo start
```

Telefonuna **Expo Go** uygulamasını kur ve terminaldeki QR kodu okut (iOS'ta Kamera, Android'de Expo Go ile).

Kontroller:

```bash
npm test          # alışkanlık hesaplarının birim testleri
npm run typecheck # TypeScript
npm run lint      # ESLint
```

## Mağaza derlemesi

Mac gerekmez: [EAS Build](https://docs.expo.dev/build/introduction/) iOS ve Android paketlerini bulutta derler (Expo hesabı gerekir; iOS için Apple Developer hesabı).

```bash
npx eas-cli build --platform all
```

Yayından önce: `app.json` içindeki `com.ritim.app` kimliğini kendi alan adınla değiştir ve `assets/images` altındaki şablon ikonları Ritim ikonlarıyla değiştir.

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/app/(tabs)/` | Bugün, İstatistik, Ayarlar ekranları (yerel sekme çubuğu) |
| `src/app/habit/[id].tsx` | Alışkanlık ekleme/düzenleme formu |
| `src/lib/habits.ts` | Seri ve oran hesapları (saf fonksiyonlar, testli) |
| `src/lib/store.tsx` | Uygulama durumu, tek JSON belge olarak saklanır |
| `src/lib/reminders.ts` | Bildirim planlama |
| `src/lib/i18n.ts` | Türkçe ve İngilizce metinler |
| `src/constants/theme.ts` | Renk, yazı tipi ve köşe değerleri (`design-system/ritim/MASTER.md` ile aynı) |

Durum belgesi düz JSON olduğu için Apple Watch uygulaması sonraki aşamada aynı belgeyi WatchConnectivity ile alabilecek.

## Yazarlar

Uğurcan Metin

---

## English

The Android and iOS app for the Ritim habit tracker. Built with Expo (React Native); no account or server, all data stays on the phone.

### Features

- **Today:** check off habits with one tap, progress ring, streak count, haptic feedback
- **Stats:** 5-week heat map, current/longest streak and last-7-days rate per habit
- **Suggested habits:** the 10 most common habits; one tap fills in the name, goal and a suggested reminder time
- **Settings:** language (phone language / Türkçe / English), export data as JSON, delete everything
- **Reminders:** one daily notification per habit; skipped if the habit is already done that day
- Light and dark themes, screen reader labels, touch targets of at least 48 pt

### Running

```bash
cd mobile
npm install
npx expo start
```

Install **Expo Go** on your phone and scan the QR code from the terminal (Camera on iOS, Expo Go on Android).

Checks: `npm test`, `npm run typecheck`, `npm run lint`.

### Store builds

No Mac needed: [EAS Build](https://docs.expo.dev/build/introduction/) builds iOS and Android packages in the cloud (needs an Expo account, plus an Apple Developer account for iOS): `npx eas-cli build --platform all`.

Before release, replace the `com.ritim.app` identifier in `app.json` with your own domain and swap the template icons in `assets/images` for Ritim icons.

The state is one plain JSON document, so the Apple Watch app in the next phase can receive the same document over WatchConnectivity.

### Authors

Uğurcan Metin
