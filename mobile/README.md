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

## Kendi derlemesi (TestFlight ve Android)

Mac gerekmez: [EAS Build](https://docs.expo.dev/build/introduction/) paketleri bulutta derler. Expo hesabı (`saintkepha`) ve iOS için Apple Developer hesabı gerekir. Uygulama kimliği iki platformda da `com.saintkepha.ritim`.

```bash
npx eas-cli login
npx eas-cli init
npx eas-cli build --platform ios --profile production --auto-submit
```

İlk derlemede EAS Apple hesabına giriş ister ve sertifikaları kendisi oluşturur. Derleme bitince TestFlight'a gönderilir; telefona TestFlight uygulamasından kurulur. Sürüm numarası her derlemede kendiliğinden artar.

Android'de telefona doğrudan kurulabilen bir APK için:

```bash
npx eas-cli build --platform android --profile preview
```

Uygulama ikonu ve açılış ekranı `assets/images` altında; kaynağı `assets/images/ritim-mark.svg`.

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

### Own builds (TestFlight and Android)

No Mac needed: [EAS Build](https://docs.expo.dev/build/introduction/) builds in the cloud. You need the Expo account (`saintkepha`) and, for iOS, an Apple Developer account. The app identifier is `com.saintkepha.ritim` on both platforms.

- `npx eas-cli login`, then `npx eas-cli init`
- iOS to TestFlight: `npx eas-cli build --platform ios --profile production --auto-submit`
- Android APK to install directly: `npx eas-cli build --platform android --profile preview`

The build number increases automatically on each build. The app icon and splash image live in `assets/images`; the source is `assets/images/ritim-mark.svg`.

The state is one plain JSON document, so the Apple Watch app in the next phase can receive the same document over WatchConnectivity.

### Authors

Uğurcan Metin
