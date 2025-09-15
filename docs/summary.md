# Next.js: Dasar Routing

---

## 1. Struktur Dasar

- Setiap folder di dalam `src/app/` (yang berisi `page.tsx` atau `page.jsx`) otomatis menjadi sebuah route.
- Contoh: `src/app/testimonials/page.tsx` dapat diakses di browser lewat `/testimonials`.

## 2. Static vs Dynamic Route

- Static segment: nama folder biasa.
- Dynamic segment: gunakan tanda kurung siku `[param]`. - Contoh: `src/app/[slug]/page.tsx` - Akses: `/artikel-1`, `/profile`, dll. - Di dalam komponen bisa dibaca lewat `params.slug`.

## 3. Route Group (Tidak Masuk ke URL)

- Untuk mengelompokkan tanpa mempengaruhi URL gunakan tanda kurung biasa `(...)`. - Contoh struktur:
  `                  src/app/(front)/testimonials/page.tsx
                 `
  Route tetap: `/testimonials`
- Berguna untuk memisahkan layout, misal `(auth)`, `(dashboard)`, dll.

## 4. Contoh Perbandingan

Struktur:

```
src/app/
 ├─ testimonials/
 │   └─ page.tsx          -> /testimonials
 ├─ [slug]/
 │   └─ page.tsx          -> /:slug  (dinamis)
 └─ (front)/
                     └─ testimonials/
                                         └─ page.tsx      -> /testimonials
```

## 5. Kesalahan Umum

- Mengira `[folder]` untuk grouping. Padahal: - `[folder]` = dynamic segment. - `(folder)` = route group (tidak muncul di URL).

## 6. Ringkasan Cepat

- Folder + `page.tsx` = route.
- `[nama]` = param dinamis.
- `(nama)` = pengelompokan (tidak memengaruhi URL).
- File khusus lain: - `layout.tsx` = layout per segment - `loading.tsx` = UI sementara (suspense) - `error.tsx` = penanganan error - `not-found.tsx` = 404 khusus segment

Selesai. Fokus pahami perbedaan: static, dynamic, grouping.
