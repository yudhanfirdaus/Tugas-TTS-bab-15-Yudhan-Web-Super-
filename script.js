// script.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website profil Yudhan berhasil dimuat dan siap berinteraksi!');

    // Contoh Interaktivitas: Memberi efek scroll halus ke semua link navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});