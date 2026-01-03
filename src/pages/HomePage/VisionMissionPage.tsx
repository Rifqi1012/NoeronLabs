import Carousel from "@/components/Carousel";

const slides = [
  {
    title: "VISI",
    description:
      "Menjadi mitra teknologi strategis yang terpercaya dalam mengakselerasi pertumbuhan bisnis, melalui solusi web yang profesional, berstandar tinggi, dan berdampak nyata pada kesuksesan klien,dan  menjunjung tinggi integritas yang nyata.",
  },
  {
    title: "MISI",
    description: [
      "Menyediakan layanan pembuatan website yang berkualitas, inovatif.",
      "Mendukung penuh usaha UMKM dan Perusahaan besar untuk mencapai visibilitas digital.",
    ],
  },
  {
    title: "MISI",
    description: [
      "Menjaga integritas dan transparasi dalam setiap tahap pengembangan, mulai dari perencanaan arsitektur hingga implementasi, guna menjamin ketepatan waktu dan kualitas",
      "Mendampingi klien secara berkelanjutan melalui dukungan teknis yang responsive dan pemeliharaan system, memastikan aset digital terus relevan seiring pertumbuhan bisnis klien dengan kemitraan jangka panjang.",
    ],
  },
];

const VisionMissionPage = () => {
  return (
    <div>
      <Carousel slides={slides}/>
    </div>
  );
};

export default VisionMissionPage;
