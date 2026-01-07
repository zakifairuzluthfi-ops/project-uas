/* ================= JAM + HARI + TANGGAL ================= */
function startTime() {
    setInterval(() => {
        const now = new Date();

        const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
        const tanggal = now.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const jam = now.toLocaleTimeString("id-ID");

        document.getElementById("clock").innerHTML =
            `${hari}, ${tanggal} | ${jam}`;
    }, 1000);
}
// ================= JAM REALTIME =================
function startTime() {
    const clock = document.getElementById("clock");
    if (!clock) return;

    setInterval(() => {
        const now = new Date();
        const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
        const tanggal = now.toLocaleDateString("id-ID");
        const jam = now.toLocaleTimeString("id-ID");

        clock.innerHTML = `${hari}, ${tanggal} | ${jam}`;
    }, 1000);
}

// ================= FORM KONTAK =================
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const message = document.getElementById("thankYouMessage");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // cegah reload

            form.reset();
            message.classList.remove("d-none");

            // pesan hilang otomatis (opsional, tapi keren)
            setTimeout(() => {
                message.classList.add("d-none");
            }, 4000);
        });
    }
});
// ================= JAM REALTIME =================
function startTime() {
    const clock = document.getElementById("clock");
    if (!clock) return;

    setInterval(() => {
        const now = new Date();
        const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
        const tanggal = now.toLocaleDateString("id-ID");
        const jam = now.toLocaleTimeString("id-ID");

        clock.innerHTML = `${hari}, ${tanggal} | ${jam}`;
    }, 1000);
}

// ================= MODAL IMAGE =================
function showImage(img) {
    document.getElementById("modalImage").src = img.src;
}
