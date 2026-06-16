// 1. JavaScript Etkileşimi: Mobil Hamburger Menü Açma / Kapatma
function menuGoster() {
    var x = document.getElementById("navLinks");
    if (x.className === "nav-links") {
        x.className += " aktif";
    } else {
        x.className = "nav-links";
    }
}

// 2. JavaScript Etkileşimi: İletişim Formu Boşluk Denetimi (Zorunlu Alan Doğrulaması)
function formKontrol(event) {
    event.preventDefault(); // Formun sayfayı yenilemesini engeller
    
    var adSoyad = document.getElementById("adSoyad").value.trim();
    var mesaj = document.getElementById("mesaj").value.trim();
    var formBildirim = document.getElementById("formBildirim");

    // Alanlar boş mu kontrol ediliyor
    if (adSoyad === "" || mesaj === "") {
        formBildirim.style.color = "#E53935"; // Hata durumunda kırmızı uyarı
        formBildirim.innerHTML = "⚠️ Lütfen Ad Soyad ve Mesaj alanlarını boş bırakmayınız!";
        return false;
    } else {
        formBildirim.style.color = "#2E7D32"; // Başarılı durumunda yeşil bildirim
        formBildirim.innerHTML = "✅ Teşekkürler, mesajınız başarıyla simüle edilerek iletildi!";
        document.getElementById("iletisimFormu").reset(); // Formu sıfırlar
        return true;
    }
}