// Urutan pesan dari video
const messages = [
    { main: "Ada Tiga Cara Untuk Menjadi Cantik.. 👀", sub: "" },
    { main: "Kok Ditungguin? |", sub: "" },
    { main: "Kan Kamu Udah Cantik 😆", sub: "啦! (Panda expression)" },
    { main: "Cantik Banget Malahan 😍💕", sub: "Ahahaha~ 🥰" },
    { main: "Cantik Banget Malahan 😍💕", sub: "Lariiii~ 🏃‍♀️🏃" },
    { main: "I Lvyyoouu! 🤯🥰", sub: "" },
    // Anda bisa menambahkan lebih banyak pesan di sini
];

let currentIndex = 0;
const mainMessageElement = document.getElementById('main-message');
const subMessageElement = document.getElementById('sub-message');
const pandaIconElement = document.getElementById('panda-icon');

// Fungsi untuk menampilkan pesan berikutnya
function nextMessage() {
    // Sembunyikan pesan saat ini untuk efek transisi
    mainMessageElement.style.opacity = 0;
    subMessageElement.style.opacity = 0;
    pandaIconElement.style.transform = 'scale(0.9)'; // Efek klik pada ikon

    setTimeout(() => {
        // Pindah ke pesan berikutnya
        currentIndex = (currentIndex + 1) % messages.length;
        const currentMessage = messages[currentIndex];

        // Update teks
        mainMessageElement.textContent = currentMessage.main;
        subMessageElement.textContent = currentMessage.sub;
        
        // Tampilkan kembali pesan
        mainMessageElement.style.opacity = 1;
        subMessageElement.style.opacity = 1;
        pandaIconElement.style.transform = 'scale(1.0)'; // Kembalikan ikon
    }, 200); // Tunggu 0.2 detik untuk transisi
}

// Inisialisasi pesan pertama saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    mainMessageElement.textContent = messages[currentIndex].main;
    subMessageElement.textContent = messages[currentIndex].sub;
});
