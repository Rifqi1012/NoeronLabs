import TimelineCards from "@/components/TimeLineCard";

const items = [
  {
    title: "Analisis Kebutuhan yang Tepat",
    desc: "Kami menganalisis kebutuhan klien secara mendalam untuk merancang fitur yang efisien, relevan, dan memberikan kenyamanan maksimal bagi pengguna sistem.",
  },
  {
    title: "Komunikasi yang Transparan",
    desc: "Kami menjaga kepercayaan klien melalui komunikasi yang konsisten, memberikan pembaruan progres secara berkala agar setiap tahapan pengembangan berjalan jelas dan terkontrol.",
  },
  {
    title: "Solusi dengan Harga Kompetitif",
    desc: "Kami menyusun skema pengembangan dan harga berdasarkan analisis pasar, sehingga klien mendapatkan solusi berkualitas dengan biaya yang kompetitif.",
  },
];

const AboutPage = () => {
  return (
    <div className="">
      <h1 className="text-3xl md:text-5xl mb-14 font-semibold text-center">
        Mengapa Kami Menjadi Pilihan Tepat untuk Perusahaan Anda
      </h1>
      <TimelineCards items={items} />
    </div>
  );
};

export default AboutPage;
