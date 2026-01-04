import Accordion from "@/components/Accordion";

const FaqSection = () => {
  return (
    <div>
      <Accordion
        allowMultiple
        items={[
          {
            title:
              "Apakah saya akan mendapatkan source code (kode mentah) aplikasinya?",
            content: (
              <p>
                Ya, source code sepenuhnya menjadi milik klien setelah
                pembayaran lunas. Kami akan menyerahkan seluruh aset digital,
                dokumentasi, dan akses server kepada Anda saat serah terima.
              </p>
            ),
          },
          {
            title:
              "Apa syarat yang diperlukan untuk mendapatkan layanan pembuatan website dengan desain yang persis seperti yang Anda inginkan (customized design)?",
            content: (
              <p>
                Anda hanya butuh menyiapkan konten berupa teks, gambar, maupun
                materi-materi lain yang Anda ingin tampilkan di website Anda.
                Selanjutnya, kami yang akan menyiapkan website tersebut untuk
                Anda.
              </p>
            ),
          },
          {
            title:
              "Berapa waktu yang dibutuhkan untuk membuat website di NoeronLabs?",
            content: (
              <p>
                Pada prinsipnya, pembuatan website di NoeronLabs tidak akan
                memakan waktu lebih lama dari 3 minggu (tergantung pada
                kompleksipitas website yang diinginkan).
              </p>
            ),
          },
          {
            title:
              "Apakah aplikasi/website ini bisa dibuka di HP (Mobile Friendly)?",
            content: (
              <p>
                Ya, wajib. Semua website dan aplikasi berbasis web yang kami
                bangun sudah Responsive Design, artinya tampilan akan otomatis
                menyesuaikan dengan rapi baik dibuka di Laptop, Tablet, maupun
                Smartphone
              </p>
            ),
          },
          {
            title:
              "Apa yang terjadi jika ada bug atau error setelah masa garansi habis?",
            content: (
              <p>
                Jangan khawatir, kami tidak akan meninggalkan Anda. Kami
                menawarkan paket Maintenance Contract (Bulanan/Tahunan) dengan
                biaya terjangkau. Paket ini mencakup monitoring server, backup
                data rutin, dan perbaikan error teknis jika terjadi masalah di
                kemudian hari
              </p>
            ),
          },
          {
            title:
              "Bisakah Anda melanjutkan pengerjaan aplikasi dari programmer sebelumnya yang gagal/kabur? ",
            content: (
              <p>
                Kami perlu melakukan Audit Code terlebih dahulu. Jika kode
                sebelumnya ditulis dengan standar yang baik, kami bisa
                melanjutkannya. Namun, jika kodenya berantakan (spaghetti code),
                seringkali lebih efisien dan hemat biaya untuk membangun ulang
                dari awal demi kestabilan jangka panjang
              </p>
            ),
          },
          {
            title: "Siapa yang memiliki hak cipta desain dan kodenya nanti? ",
            content: (
              <p>
                Setelah pelunasan pembayaran, seluruh Hak Kekayaan Intelektual
                (HAKI) atas kode, desain, dan database sepenuhnya menjadi milik
                Anda. Kami tidak akan menjual ulang aplikasi yang sama persis
                (custom) kepada kompetitor Anda
              </p>
            ),
          },
          {
            title:
              "Bagaimana jika saya ingin menambah fitur di tengah proses pengerjaan",
            content: (
              <p>
                Kami sangat terbuka terhadap perubahan. Namun, jika fitur
                tersebut berada di luar kesepakatan awal (Scope of Work), maka
                akan dikategorikan sebagai Change Request. Kami akan menghitung
                estimasi biaya dan waktu tambahan untuk fitur baru tersebut
                sebelum dikerjakan
              </p>
            ),
          },
          {
            title: "Bagaimana saya bisa memantau perkembangan proyek?",
            content: (
              <p>
                Kami mengutamakan transparansi. Kami akan memberikan update
                berkala (mingguan/dua mingguan). Jika diperlukan, kami bisa
                memberikan akses ke staging server (server uji coba) sehingga
                Anda bisa melihat langsung aplikasi yang sedang dibangun secara
                real-time
              </p>
            ),
          },
        ]}
      />
    </div>
  );
};

export default FaqSection;
