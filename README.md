<div align="center">

<img src="screenshots/tr/home.jpg" alt="Apple TV HTML Template" width="100%">

# Apple TV — HTML Template

Apple TV tarzı bir film ve dizi platformu için hazırlanmış, saf HTML, CSS ve JavaScript ile yazılmış responsive arayüz şablonu.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/t%C3%BCr-HTML%20template-111111?style=flat-square)
![Bağımlılık yok](https://img.shields.io/badge/ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-yok-111111?style=flat-square)

**[Canlı önizleme](https://canmedet.github.io/appletv-clone/)**

**Türkçe** · [English](README.en.md)

</div>

---

> [!IMPORTANT]
> **Bu proje bir uygulama değil, bir arayüz şablonudur.**
> Backend, veritabanı, kullanıcı hesabı, ödeme altyapısı ya da gerçek video yayını içermez. Sayfalardaki tüm içerik örnek veridir ve etkileşimler yalnızca arayüzü göstermek amacıyla tarayıcı içinde taklit edilir. Kendi projeniz için bir başlangıç noktası olarak kullanılmak üzere hazırlanmıştır.

## Hakkında

Bu şablon, bir film ve dizi yayın platformunun arayüzünü masaüstü ve mobil uyumlu statik sayfalar olarak sunar.

Şablonda neler var:

- Bir yayın platformunda ihtiyaç duyulan ekranları kapsayan **22 statik HTML sayfası**
- Ortak bir stil dosyası ve tekrar kullanılabilir arayüz bileşenleri
- Koyu ve açık tema
- İki dil: İngilizce (varsayılan) ve Türkçe — hesap menüsü / footer'daki dil seçici veya `?lang=tr` parametresi
- Masaüstü, tablet ve mobil uyumlu düzen
- Arayüzün nasıl çalışacağını gösteren örnek veri ve JavaScript etkileşimleri

Şablonda neler yok:

- Sunucu, API veya veritabanı
- Gerçek kayıt, giriş ve kimlik doğrulama
- Gerçek ödeme veya abonelik işlemleri
- Video oynatma ve indirme (oynatıcı ve indirme ekranları yalnızca arayüzdür)

## Ekran görüntüleri

| Film / dizi detayı | Katalog |
|:---:|:---:|
| ![Detay](screenshots/tr/title.jpg) | ![Katalog](screenshots/tr/catalog.jpg) |
| **Oynatıcı arayüzü** | **Kütüphane** |
| ![Oynatıcı](screenshots/tr/player.jpg) | ![Kütüphane](screenshots/tr/library.jpg) |
| **Hesap ayarları** | **Giriş** |
| ![Hesap](screenshots/tr/account.jpg) | ![Giriş](screenshots/tr/signin.jpg) |

<div align="center">
<img src="screenshots/tr/mobile.jpg" alt="Mobil görünüm" width="720">
</div>

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana sayfa | `index.html` | Öne çıkanlar alanı, içerik satırları, tür kartları |
| Tanıtım | `landing.html` | Ürün tanıtım sayfası, SSS, plan çağrısı |
| Katalog | `catalog.html` | Arama alanı, filtre paneli, sonuç ızgarası |
| Türler | `genres.html`, `genre.html` | Tür listesi ve tür detayı |
| Film / dizi detayı | `title.html` | Bölümler, fragmanlar, yorumlar, oyuncular |
| Kişi | `person.html` | Biyografi, filmografi |
| Oynatıcı | `player.html` | Video oynatıcı arayüzü ve ayar panelleri |
| Kütüphane | `library.html` | Son izlenenler, favoriler, indirilenler |
| Oynatma listesi | `playlist.html` | Liste detayı, çoklu seçim |
| Hesap | `account.html` | Profil, ayarlar, abonelik, faturalar, cihazlar, destek |
| Profiller | `profiles.html`, `profile-edit.html` | Profil seçimi ve düzenleme |
| Tercihler | `preferences.html` | İçerik tercihi seçimi |
| Planlar ve ödeme | `plans.html`, `checkout.html` | Fiyat kartları, ödeme formu |
| Giriş ve kayıt | `signin.html`, `signup.html`, `verify.html`, `forgot.html`, `newpass.html` | Form ekranları |
| Hata sayfası | `404.html` | Sayfa bulunamadı |

## Arayüz bileşenleri

Sayfalarda kullanılan bileşenler `css/style.css` ve `js/ui.js` içinde ortak olarak tanımlıdır:

- Header, mobil alt menü ve footer
- Hero slider, yatay içerik satırları, poster ve geniş kartlar
- Segment kontrol, sekmeler, etiketler, filtre çipleri
- Form alanları, anahtarlar (toggle), radyo ve onay kutuları, aralık kaydırıcı
- Modal, yan çekmece ve bildirim (toast)
- Oynatıcı kontrolleri, ilerleme çubuğu ve ayar paneli

## Kullanım

Kurulum gerektirmez; `index.html` dosyası doğrudan tarayıcıda açılabilir.

```bash
git clone https://github.com/canmedet/appletv-clone.git
cd appletv-clone
```

Yerel sunucu ile çalıştırmak için:

```bash
python -m http.server 8080
```

Proje göreceli yollar kullandığı için GitHub Pages veya herhangi bir statik barındırma hizmetinde ek ayar olmadan yayınlanabilir.

## Kendi projenize uyarlama

| Ne değiştirilecek | Nerede |
|---|---|
| Örnek film ve dizi verileri | `js/data.js` |
| Ana sayfa satırları | `js/data.js` → `shelves` |
| Renkler, tema ve yazı tipi | `css/style.css` başındaki değişkenler |
| Header, footer ve ortak bileşenler | `js/ui.js` |
| Çeviriler | `js/lang-tr.js` (birebir metinler + kalıp kuralları); yeni dil için aynı yapıda `lang-xx.js` ekleyin |
| Sayfaya özel davranışlar | `js/pages/` |

Gerçek bir ürüne dönüştürmek için örnek verinin bir API ile, `js/store.js` içindeki tarayıcı depolamasının bir backend ile, oynatıcıdaki simülasyonun da bir `<video>` elemanı veya video oynatıcı kütüphanesiyle değiştirilmesi gerekir.

> Sayfalar arasındaki geçişler ve kullanıcı işlemleri (favorilere ekleme, playlist oluşturma, ayarlar vb.) yalnızca `localStorage` üzerinde saklanır. Örnek veriler **Hesap → Ayarlar → Reset demo data** ile sıfırlanabilir.

## Proje yapısı

```
appletv-clone/
├── *.html                 Şablon sayfaları
├── css/style.css          Tasarım değişkenleri, bileşenler, responsive kurallar
├── js/
│   ├── icons.js           SVG ikon seti
│   ├── data.js            Örnek içerik verisi
│   ├── i18n.js            Hafif çeviri katmanı (dil seçimi)
│   ├── lang-tr.js         Türkçe sözlük
│   ├── store.js           Tarayıcı içi örnek durum (localStorage)
│   ├── ui.js              Ortak bileşenler
│   └── pages/             Sayfaya özel scriptler
├── assets/img/            Örnek görseller
└── screenshots/           README görselleri
```

## Tarayıcı desteği

Chrome, Edge, Safari ve Firefox'un güncel sürümleri; mobilde iOS Safari ve Android Chrome.

## Yasal uyarı

Bu şablon eğitim ve portfolyo amaçlıdır. Apple, Apple TV ve Apple logosu Apple Inc.'in ticari markalarıdır; bu proje Apple Inc. ile bağlantılı değildir ve Apple Inc. tarafından onaylanmamıştır. Örnek olarak kullanılan afiş, görsel ve içerik adları ilgili hak sahiplerine aittir. Şablon kendi projenizde kullanılacaksa bu görsellerin ve markaların kendi içeriklerinizle değiştirilmesi gerekir.
