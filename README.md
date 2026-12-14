# Kullanıcı Yönetimi Uygulaması

Web Geliştirme JavaScript eğitim programı kapsamında hazırlanmış bir CRUD projesidir.
Kullanıcılar ilk açılışta JSONPlaceholder API'sinden alınır, değişiklikler LocalStorage'da saklanır.

## Ekran Görüntüleri

### Listeleme

![Listeleme](screenshots/listele.png)

### Ekleme ve Güncelleme

![Ekleme ve güncelleme](screenshots/ekle&düzenle.png)

### Silme

![Silme](screenshots/sil.png)

## Bağlantılar

- Canlı demo (Netlify): https://kullanici-yonetimi.netlify.app
- GitHub: https://github.com/emirszgn/kullanici-yonetimi

## Kullanılan Teknolojiler

- ReactJS
- TypeScript
- Vite
- Pure CSS
- LocalStorage
- VS Code (IDE)

## Özellikler

- **Ekleme:** Form ile yeni kullanıcı eklenir.
- **Listeleme:** Kullanıcılar kartlar halinde gösterilir.
- **Güncelleme:** "Düzenle" butonu ile bilgiler değiştirilir.
- **Silme:** "Sil" butonu ile kullanıcı onay sonrası silinir.
- Toplam, API'den gelen ve lokal eklenen kullanıcı sayıları gösterilir.
- "API'den Yenile" ile veriler başlangıç haline döner.
- Mobil uyumlu tasarım.

## Klasör Yapısı

```
src/
├── components/   UserForm, UserList, UserCard
├── pages/        HomePage
├── interfaces/   User
├── utils/        api, storage
├── App.tsx
├── main.tsx
└── index.css
```

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/emirszgn/kullanici-yonetimi.git
cd kullanici-yonetimi
npm install
npm run dev
```

Yayın için derleme: `npm run build` (çıktı klasörü: `dist`)