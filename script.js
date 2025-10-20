// Menunggu sampai semua konten halaman dimuat
document.addEventListener('DOMContentLoaded', () => {

    // Mengambil elemen-elemen yang kita butuhkan
    const noButton = document.getElementById('noButton');
    const yesButton = document.getElementById('yesButton');
    const container = document.getElementById('container');
    const questionText = document.getElementById('questionText');
    const questionGif = document.getElementById('questionGif');

    // Ukuran awal tombol 'Iya'
    let yesButtonFontSize = 18; 
    let yesButtonPaddingX = 25; 
    let yesButtonPaddingY = 12; 

    // === GANTI ARRAY INI ===
    const rejections = [
        "本気？",
        "もう一回",
        "考えてみて",
        "ええ？",
        "ダメ :p",
        "「はい」を押して",
        "お願い...",
        "お願い！",
        "もうちょっと"
    ];
    let rejectionIndex = 0;
    let hasMoved = false;

    function moveButton(event) {
        if (event && event.type === 'click') {
            event.preventDefault();
        }

        if (!hasMoved) {
            document.body.appendChild(noButton);
            noButton.style.position = 'absolute';
            hasMoved = true;
        }

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const buttonRect = noButton.getBoundingClientRect();
        let newX = Math.random() * (viewportWidth - buttonRect.width);
        let newY = Math.random() * (viewportHeight - buttonRect.height);

        noButton.style.left = `${newX}px`;
        noButton.style.top = `${newY}px`;

        if (rejectionIndex >= rejections.length) {
            rejectionIndex = 0;
        }
        noButton.innerText = rejections[rejectionIndex];
        rejectionIndex++;

        yesButtonFontSize += 4;
        yesButtonPaddingX += 6;
        yesButtonPaddingY += 3;
        yesButton.style.fontSize = `${yesButtonFontSize}px`;
        yesButton.style.padding = `${yesButtonPaddingY}px ${yesButtonPaddingX}px`;
    }

    noButton.addEventListener('mouseover', moveButton);
    noButton.addEventListener('click', moveButton);

    // Fungsi untuk saat tombol 'Iya' diklik
    yesButton.addEventListener('click', () => {
        container.classList.add('success');
        
        // === GANTI TEKS SUKSES INI ===
        questionText.innerText = 'やったー！僕も大好きだよ！❤️';
        
        // GANTI LINK GIF DI BAWAH INI (bisa pakai yang lama)
        questionGif.src = 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnRidDdleTZuZzE0MTFqcXJ2dzExbTd6amdqaDFmNTNkZmdqZzBvdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Lv2VhwHrt6ljhvZ6LF/giphy.gif';

        noButton.style.display = 'none';
    });
});