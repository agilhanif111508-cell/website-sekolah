document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Menandai Menu Navigasi Aktif Otomatis Berdasarkan URL
    const currentLocation = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentLocation || (currentLocation === "" && linkPath === "index.html")) {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        }
    });

    // 2. Konfirmasi Saat Menekan Tombol Logout
    const logoutBtn = document.querySelector("a[href='login.html'].btn-danger");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (event) {
            const yakin = confirm("Apakah Anda yakin ingin keluar dari akun admin?");
            if (!yakin) {
                event.preventDefault(); // Membatalkan proses logout
            }
        });
    }

    // 3. Efek Highlight pada Baris Tabel Jadwal Storing
    const tableRows = document.querySelectorAll(".table tbody tr");
    tableRows.forEach(row => {
        row.addEventListener("mouseenter", function () {
            this.style.backgroundColor = "#e9ecef";
            this.style.transition = "background-color 0.2s ease";
        });
        row.addEventListener("mouseleave", function () {
            this.style.backgroundColor = "";
        });
    });

    // 4. Menampilkan Jam Digital Realtime pada Footer (Jika ada elemen #jam-digital)
    const clockContainer = document.getElementById("jam-digital");
    if (clockContainer) {
        function updateClock() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('id-ID');
            clockContainer.textContent = ` Waktu: ${timeString} WIB`;
        }
        setInterval(updateClock, 1000);
        updateClock()
    }
});