
/*
 * ==========================================
 * EFEK MENGETIK SLOGAN - index ARYA
 * ==========================================
 */

(() => {

    'use strict';

    const elemenAkhiran = document.getElementById('teksAkhiran');

    if (!elemenAkhiran) return;

    // Daftar akhiran slogan.
    const daftarAkhiran = [
        'jaya',
        'unggul',
        'berprestasi',
        'berkarakter',
        'berintegritas'
    ];

    let indeksAkhiran = 0;
    let jumlahHuruf = 0;
    let sedangMenghapus = false;

    const kecepatanMengetik = 100;
    const kecepatanMenghapus = 55;
    const jedaSlogan = 1400;

    function jalankanEfekMengetik() {

        const sloganSekarang = daftarAkhiran[indeksAkhiran];

        if (sedangMenghapus) {
            jumlahHuruf--;
        } else {
            jumlahHuruf++;
        }

        // Mengubah akhiran tanpa mengubah #sman4.
        elemenAkhiran.textContent =
            sloganSekarang.substring(0, jumlahHuruf);

        let waktuTunggu = sedangMenghapus
            ? kecepatanMenghapus
            : kecepatanMengetik;

        // Ketika tulisan selesai diketik.
        if (!sedangMenghapus && jumlahHuruf === sloganSekarang.length) {

            sedangMenghapus = true;
            waktuTunggu = jedaSlogan;

        }

        // Ketika tulisan selesai dihapus.
        else if (sedangMenghapus && jumlahHuruf === 0) {

            sedangMenghapus = false;

            indeksAkhiran =
                (indeksAkhiran + 1) % daftarAkhiran.length;

        }

        setTimeout(jalankanEfekMengetik, waktuTunggu);

    }

    // Menghormati pengaturan pengguna yang mengurangi animasi.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

        elemenAkhiran.textContent = 'jaya';
        return;

    }

    jalankanEfekMengetik();

})();
