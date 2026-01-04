# 🎮 Tetris Oyunu

GitHub Copilot ile geliştirilmiş basit ve eğlenceli bir Tetris oyunu.

## 📋 Özellikler

- ✨ Klasik Tetris oyun mekaniği
- 🎨 Modern ve renkli arayüz (Tailwind CSS)
- 💾 SQLite veritabanı ile skor kaydetme
- 🏆 En yüksek skorlar tablosu
- 📊 Seviye sistemi ve puan hesaplama
- ⌨️ Kolay klavye kontrolleri

## 🛠️ Kullanılan Teknolojiler

- **Backend**: Python 3 + Flask
- **Frontend**: HTML5 Canvas + JavaScript + Tailwind CSS
- **Veritabanı**: SQLite
- **Geliştirme**: GitHub Copilot ile geliştirildi

## 📦 Kurulum

### Gereksinimler

- Python 3.7 veya üzeri
- pip (Python paket yöneticisi)

### Adımlar

1. Projeyi klonlayın veya indirin:
```bash
git clone <repository-url>
cd tetris-game-with-ai
```

2. Python sanal ortamı (virtual environment) oluşturun:
```bash
python3 -m venv venv
```

3. Sanal ortamı aktif edin:
```bash
source venv/bin/activate  # macOS/Linux
# veya
venv\Scripts\activate     # Windows
```

4. Gerekli Python paketlerini yükleyin:
```bash
pip install -r requirements.txt
```

5. Uygulamayı başlatın:
```bash
python app.py
```

4. Tarayıcınızda şu adresi açın:
```
http://localhost:5001
```

### Hızlı Başlatma (macOS/Linux)

Alternatif olarak hazır script'i kullanabilirsiniz:
```bash
./run.sh
```

## 🎮 Nasıl Oynanır?

### Kontroller

- **← →** : Bloğu sola/sağa hareket ettir
- **↑** : Bloğu döndür
- **↓** : Bloğu hızlı indir
- **Space** : Oyunu başlat/duraklat

### Oyun Kuralları

1. Yukarıdan düşen blokları yerleştirin
2. Tam bir satır oluşturduğunuzda o satır yok olur
3. Her 10 satırda bir seviye artar
4. Bloklar ekranın üstüne ulaşırsa oyun biter

### Puanlama

- Her temizlenen satır: 100 puan × seviye
- Daha yüksek seviyelerde daha fazla puan kazanırsınız

## 📁 Proje Yapısı

```
tetris-game-with-ai/
│
├── app.py                  # Flask backend
├── requirements.txt        # Python bağımlılıkları
├── tetris_scores.db       # SQLite veritabanı (otomatik oluşturulur)
│
├── templates/
│   └── index.html         # Ana HTML sayfası
│
└── static/
    └── game.js            # Tetris oyun mantığı
```

## 💾 Veritabanı

Oyun, skorları SQLite veritabanında saklar. Veritabanı ilk çalıştırmada otomatik olarak oluşturulur.

### Skor Tablosu Yapısı

| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INTEGER | Benzersiz ID |
| player_name | TEXT | Oyuncu adı |
| score | INTEGER | Toplam puan |
| lines | INTEGER | Temizlenen satır sayısı |
| level | INTEGER | Ulaşılan seviye |
| created_at | TIMESTAMP | Kayıt tarihi |

## 🎨 Özelleştirme

### Renkleri Değiştirmek

`static/game.js` dosyasındaki `COLORS` nesnesini düzenleyerek blok renklerini değiştirebilirsiniz.

### Oyun Hızını Ayarlamak

`static/game.js` dosyasındaki `dropSpeed` değişkenini düzenleyerek başlangıç hızını ayarlayabilirsiniz.

## 🐛 Bilinen Sorunlar

- Mobil cihazlarda klavye kontrolü çalışmaz (touch kontrolleri eklenebilir)

## 📝 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 👨‍💻 Geliştirici

GitHub Copilot ile geliştirilmiştir.

---

**Not**: Bu proje GitHub Copilot kullanımı için eğitim ödevi kapsamında geliştirilmiştir.

