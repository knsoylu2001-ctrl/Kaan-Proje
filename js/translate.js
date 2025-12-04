var translations = {
  'anasayfa': 'home',
  'hakkımda': 'about',
  'projeler': 'projects',
  'galeri': 'gallery',
  'iletişim': 'contact',
  'projeler/galeri': 'projects/gallery',
  'Kişisel Tanıtım': 'About Me',
  'Ben Kaan Nuri Soylu. Antalya doğa koleji mezunuyum ve şu anda Akdeniz Üniversitesi\'nde Bilgisayar Programcılığı bölümünde eğitimime devam ediyorum. ': 'I am Kaan Nuri Soylu. I graduated from Antalya Nature College and I am currently continuing my education in the Computer Programming department at Akdeniz University.',
  'Deneyim': 'Experience',
  'Automotive Software Intern': 'Automotive Software Intern',
  'Ecumax Chip Tuning\'de 6 ay "Automotive Software Intern" olarak çalıştım. Takım çalışması iş birliği becerileri edindim. İşletme prensipleri ve kurumsal operasyonlar hakkında bilgi ve deneyim edindim. ': 'I worked as an "Automotive Software Intern" at Ecumax Chip Tuning for 6 months. I gained teamwork and collaboration skills. I learned about business principles and corporate operations.',
  'Teknik Beceriler': 'Technical Skills',
  'İletişim': 'Contact',
  'Merhaba, bu iletişim formu aracılığıyla benimle iletişime geçin.': 'Say hello using this contact form.',
  'Ad': 'Name',
  'Email Adresi': 'Email Address',
  'Mesaj': 'Message',
  'Spam\'ı önlemeye yardımcı olmak için bu soruya cevap verin:': 'To help prevent spam, please answer this question:',
  'Portfolio One': 'Portfolio One',
  '"Image Stack projesi: Hareketli nesneleri(arabalar) kaldırma"': '"Image Stack project: Removing moving objects (cars)"',
  '"History Brush: resmi siyah beyaz yapıp öne çıkarılacak kısmı history brush tool ile renklendirme"': '"History Brush: Making image black and white and coloring highlighted part with history brush tool"',
  '"Ürün tanıtımı..."': '"Product introduction..."',
  '"Karakalem Renklendirme..."': '"Sketch Coloring..."',
  '"Smart Object: Tek bir layerı değiştirerek tüm resimlerde aynı değişikliği yapma"': '"Smart Object: Changing a single layer to make same changes in all images"',
  '"Web sitesi arayüzü tasarlama"': '"Web interface design"',
  '"Ben: :)"': '"Me: :)"',
  '"baBalık"': '"Fish"',
  '"..."': '"..."',
  '"Ecu Tuner:"': '"Ecu Tuner:"',
  '"C++"': '"C++"',
  '"Pyhton..."': '"Python..."'
};

var currentLang = localStorage.getItem('siteLanguage') || 'tr';

function toggleLanguage() {
  if (currentLang === 'tr') {
    currentLang = 'en';
  } else {
    currentLang = 'tr';
  }
  localStorage.setItem('siteLanguage', currentLang);
  applyTranslations();
}

function applyTranslations() {
  if (currentLang === 'tr') {
    // Türkçeye geri döndür
    location.reload();
  } else {
    // İngilizceye çevir
    $('p, div, span, li, h1, h2, h3, h4, h5, h6, label, .image-title').each(function() {
      var $el = $(this);
      var text = $el.html();
      var originalText = text;
      
      // Her bir translation key'i kontrol et
      for (var trKey in translations) {
        // Hem plain text hem de &quot; ile sarılı versiyonunu kontrol et
        var quotedKey = '&quot;' + trKey + '&quot;';
        var englishValue = translations[trKey];
        var quotedValue = '&quot;' + englishValue + '&quot;';
        
        if (text.includes(trKey)) {
          text = text.replace(trKey, englishValue);
        }
        if (text.includes(quotedKey)) {
          text = text.replace(quotedKey, quotedValue);
        }
      }
      
      if (text !== originalText) {
        $el.html(text);
      }
    });
  }
}

$(document).ready(function() {
  // Page yüklendiğinde eğer EN seçiliyse çevir
  if (currentLang === 'en') {
    setTimeout(function() {
      applyTranslations();
    }, 500);
  }
});
