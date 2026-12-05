
/*
 * =====================================================
 * GLOBAL LAYOUT - WEBSITE SEKOLAH ARYA
 * =====================================================
 *
 * Fungsi:
 * 1. Memuat navbar dan footer global.
 * 2. Menggunakan cache agar komponen lebih cepat muncul.
 * 3. Menyesuaikan tautan berdasarkan lokasi halaman.
 * 4. Menandai menu sesuai halaman yang sedang dibuka.
 * 5. Mengatur tahun copyright secara otomatis.
 *
 * Struktur:
 * Halaman utama  : <html data-root="./">
 * Halaman pages/ : <html data-root="../">
 *
 * Jalankan menggunakan Live Server.
 */

// Membungkus kode agar variabel tidak berbenturan
// dengan JavaScript milik halaman anggota kelompok.
(() => {

    'use strict';

    // =================================================
    // 1. PENGATURAN GLOBAL
    // =================================================

    // Menentukan lokasi folder utama website.
    const akarSitus = document.documentElement.dataset.root || './';

    // Menentukan halaman yang sedang dibuka.
    const halamanAktif = document.body.dataset.page || '';


    // =================================================
// MENGATUR TAUTAN DAN GAMBAR KOMPONEN
// =================================================

function aturTautanKomponen(wadahKomponen) {

    // Mengatur alamat tujuan menu.
    wadahKomponen.querySelectorAll('[data-root-href]').forEach((tautan) => {

        const alamatTujuan = tautan.dataset.rootHref;

        tautan.setAttribute(
            'href',
            `${akarSitus}${alamatTujuan}`
        );

    });

    // Mengatur alamat gambar logo.
    wadahKomponen.querySelectorAll('[data-root-src]').forEach((gambar) => {

        const lokasiGambar = gambar.dataset.rootSrc;

        gambar.setAttribute(
            'src',
            `${akarSitus}${lokasiGambar}`
        );

    });

}

    // =================================================
    // 5. MENANDAI MENU YANG SEDANG AKTIF
    // =================================================

    function tandaiMenuAktif(wadahKomponen) {

        // Hanya berlaku untuk navbar.
        if (wadahKomponen.id !== 'global-navbar') return;

        if (!halamanAktif) return;

        const daftarMenu = wadahKomponen.querySelectorAll('[data-page]');

        daftarMenu.forEach((menu) => {

            const menuAktif = menu.dataset.page === halamanAktif;

            menu.classList.toggle('active', menuAktif);

            if (menuAktif) {
                menu.setAttribute('aria-current', 'page');
            } else {
                menu.removeAttribute('aria-current');
            }

        });

    }


    // =================================================
    // 6. MENAMPILKAN KOMPONEN
    // =================================================

    function tampilkanKomponen(wadahKomponen, isiKomponen) {

        wadahKomponen.innerHTML = isiKomponen;

        // Atur tautan setelah HTML dimasukkan.
        aturTautanKomponen(wadahKomponen);

        // Tandai menu aktif.
        tandaiMenuAktif(wadahKomponen);

    }


    // =================================================
// MEMUAT KOMPONEN GLOBAL TANPA CACHE HTML
// =================================================

async function muatKomponen(idTarget, namaFile) {

    const wadahKomponen = document.getElementById(idTarget);

    if (!wadahKomponen) return;

    try {

        const alamatFile =
            `${akarSitus}components/${namaFile}`;

        const respons = await fetch(alamatFile, {
            cache: 'no-store'
        });

        if (!respons.ok) {
            throw new Error(
                `Gagal memuat ${namaFile}: HTTP ${respons.status}`
            );
        }

        const isiKomponen = await respons.text();

        // Memasukkan komponen terbaru ke halaman.
        tampilkanKomponen(wadahKomponen, isiKomponen);

    } catch (kesalahan) {

        console.error(kesalahan);

        wadahKomponen.innerHTML = `
            <div class="container py-3">
                <p class="mb-0 text-danger">
                    Komponen ${namaFile} tidak dapat dimuat.
                    Pastikan Live Server aktif dan struktur folder benar.
                </p>
            </div>
        `;

    }

}

// =================================================
// 8. MENGATUR NAVBAR KHUSUS index
// =================================================
function aturTampilanNavbar() {

    // Efek khusus index saja.
    if (halamanAktif !== 'index') return;

    const batasScroll = 25;
    let statusSebelumnya = null;

    function perbaruiNavbar() {

        const sedangScroll = window.scrollY > batasScroll;

        if (sedangScroll === statusSebelumnya) return;

        statusSebelumnya = sedangScroll;

        document.body.classList.toggle(
            'navbar-scrolled',
            sedangScroll
        );

    }

    perbaruiNavbar();

    window.addEventListener(
        'scroll',
        perbaruiNavbar,
        { passive: true }
    );

}

    async function mulaiLayoutGlobal() {

    // Memuat navbar dan footer secara bersamaan.
    await Promise.all([

        muatKomponen('global-navbar', 'navbar.html'),

        muatKomponen('global-footer', 'footer.html')

    ]);

    // Mengaktifkan efek navbar saat scrolling.
    aturTampilanNavbar();


        // Mengatur tahun copyright secara otomatis.
        const elemenTahun =
            document.getElementById('schoolCurrentYear');

        if (elemenTahun) {

            elemenTahun.textContent = new Date().getFullYear();

        }

    }


    // =================================================
    // 9. MENJALANKAN PROGRAM
    // =================================================

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            mulaiLayoutGlobal,
            { once: true }
        );

    } else {

        mulaiLayoutGlobal();

    }

})();
