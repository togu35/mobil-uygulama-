# DOT311 - 9. Hafta: React Navigation ile Ekranlar Arası Gezinme

| Klasör | Yöntem | Ders notu |
|---|---|---|
| `oyun-gezinme` | React Navigation (JavaScript) | Bölüm 2-8 |
| `oyun-router` | Expo Router (TypeScript) | Bölüm 9-12 |

## Çalıştırma

```
cd oyun-router
npm install
npx expo start
```

`oyun-gezinme` için de aynı komutlar geçerlidir. Tarayıcıda açmak için terminalde `w` tuşuna bas.

## oyun-gezinme

Her uygulama `uygulamalar` klasöründe ayrı bir dosyadır. Hangisinin açılacağı `App.js` içinden seçilir.

- `IlkStack.js`: Bölüm 3
- `OyunMenusu.js`: Bölüm 6, Uygulama 1
- `BolumSecimi.js`: Bölüm 7, Uygulama 2
- `SekmeliOyun.js`: Bölüm 8, Uygulama 3

## oyun-router

Üç uygulama tek projede birleşiktir:

- `src/app/(tabs)` ve `play.tsx`: Uygulama 1, oyun menüsü
- `src/app/oyun/(bolumler)`: Uygulama 2, bölüm listesi ve dinamik detay ekranı
- `src/app/oyun`: Uygulama 3, Bölümler / Başarımlar / Profil sekmeleri
