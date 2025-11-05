# Dokuma Tezgahı Yönetim Sistemi

Dokuma fabrikası tezgahlarının floor plan üzerinde görsel takibi ve yönetimi için geliştirilmiş modern web uygulaması.

## ✨ Özellikler

- 🎯 **İnteraktif Floor Plan Editörü**: React-Konva ile güçlü drag-drop arayüzü
- 🏭 **Tezgah Yönetimi**: Dikdörtgen tezgahları sürükle-bırak ile yerleştirme
- 📊 **Detay Bilgi Drawer'ı**: Tezgah bilgilerini görüntüleme ve düzenleme
- 📱 **Grid Snap**: Otomatik grid'e hizalama özelliği
- 🔍 **Zoom/Pan**: Büyük fabrika alanlarını görüntüleme
- 🎨 **Modern UI**: Material-UI ile profesyonel tasarım
- ⚡ **Hızlı Performans**: Vite ile optimize edilmiş geliştirme

## 🚀 Başlangıç

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Kurulum

```bash
# Projeyi klonlayın
git clone <repository-url>
cd planlama

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## 🛠️ Geliştirme

### Proje Yapısı

```
src/
├── components/
│   ├── FloorPlanEditor.tsx    # Ana floor plan editörü
│   ├── LoomComponent.tsx      # Tekil tezgah bileşeni
│   └── LoomDetailsDrawer.tsx  # Detay bilgi drawer'ı
├── types/
│   └── loom.ts               # Tezgah veri modeli
├── App.tsx                   # Ana uygulama bileşeni
└── main.tsx                  # Uygulama başlangıç noktası
```

### Kullanılan Teknolojiler

- **React 18** - Modern React framework
- **TypeScript** - Tip güvenli JavaScript
- **Vite** - Hızlı build tool
- **React-Konva** - 2D canvas kütüphanesi
- **Material-UI (MUI)** - React component kütüphanesi
- **Konva.js** - 2D görselleştirme motoru

## 🎮 Kullanım

1. **Tezgah Ekleme**: 
   - "Yeni Tezgah Ekle" butonu veya sağ alt köşedeki + butonu ile
   
2. **Tezgah Taşıma**: 
   - Tezgahları sürükleyerek istediğiniz konuma yerleştirin
   - Otomatik grid'e hizalanır

3. **Tezgah Detayları**: 
   - Tezgaha tıklayarak sağ tarafta detay bilgileri görüntüleyin
   - Durum, kumaş tipi, iplik uzunluğu gibi bilgileri takip edin

4. **Durum Renkleri**:
   - 🟢 Yeşil: Çalışıyor
   - 🟡 Sarı: Boşta  
   - 🔴 Kırmızı: Bakımda

## 🔮 Gelecek Özellikler

- [ ] İplik stok entegrasyonu
- [ ] Gerçek zamanlı durum güncellemeleri
- [ ] Performans istatistikleri
- [ ] Üretim planlaması
- [ ] Mobil responsive tasarım
- [ ] Backend API entegrasyonu
- [ ] Kullanıcı yetkilendirmesi
- [ ] Veri export/import
- [ ] Alarm sistemleri
- [ ] Raporlama modülü

## 📱 Mobil Uyumluluk

Uygulama gelecekte mobil tarayıcılar için optimize edilecektir. Şu anda desktop kullanım için tasarlanmıştır.

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

## 🏭 Dokuma Sektörü için Özel Tasarım

Bu uygulama dokuma fabrikalarının özel ihtiyaçları göz önünde bulundurularak geliştirilmiştir:

- Tezgah kapasitesi ve üretim takibi
- İplik stok entegrasyonu
- Kumaş kalitesi ve sıklık hesaplamaları
- Verimlilik raporları
- Bakım planlaması

**Geliştirici**: Dokuma Teknoloji Çözümleri
**Versiyon**: 1.0.0
**Son Güncelleme**: Kasım 2025