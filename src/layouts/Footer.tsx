import { FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-transparent w-full text-white border-t border-t-primary-dark rounded-t-3xl">
      <div
        className="
          mx-auto w-full max-w-6xl
          px-5 py-8
          flex flex-col gap-10
          md:flex-row md:items-start md:justify-between
        "
      >
        {/* Brand */}
        <div className="md:max-w-sm">
          <h1 className="text-3xl sm:text-4xl font-medium">Noeron</h1>
          <h2 className="mt-3 text-white/80">IT Consulting & Digital Solutions</h2>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-3 md:gap-10">
          <div className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-medium text-primary-light">
              About
            </h1>
            <div className="space-y-2 flex flex-col text-white/80">
              <a className="hover:text-white transition" href="">
                About Us
              </a>
              <a className="hover:text-white transition" href="">
                Our Team
              </a>
              <a className="hover:text-white transition" href="">
                Vision & Mission
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-medium text-primary-light">
              Services
            </h1>
            <div className="space-y-2 flex flex-col text-white/80">
              <a className="hover:text-white transition" href="">
                Website
              </a>
              <a className="hover:text-white transition" href="">
                Maintenance
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-medium text-primary-light">
              Contact
            </h1>
            <div className="space-y-2 flex flex-col text-white/80">
              <a className="hover:text-white transition" href="">
                Email
              </a>
              <a className="hover:text-white transition" href="">
                Whatsapp
              </a>
              <a className="hover:text-white transition" href="">
                Instagram
              </a>
              <a className="hover:text-white transition" href="">
                Tiktok
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-5">
          <div className="flex space-x-3">
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.instagram.com/noeronlabs/"
              className="border transition-all duration-300 hover:text-paper-dark hover:bg-primary-light border-transparent text-primary-light/70 p-3 bg-paper-dark/55 rounded-full"
            >
              <FaInstagram className="text-2xl" />
            </a>
            <a
              href="#"
              className="border transition-all duration-300 hover:text-paper-dark hover:bg-primary-light border-transparent text-primary-light/70 p-3 bg-paper-dark/55 rounded-full"
            >
              <FaTiktok className="text-2xl" />
            </a>
            <a
              href="#"
              className="border transition-all duration-300 hover:text-paper-dark hover:bg-primary-light border-transparent text-primary-light/70 p-3 bg-paper-dark/55 rounded-full"
            >
              <FaTwitter className="text-2xl" />
            </a>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm sm:text-base">
              © {new Date().getFullYear()} Noeron Labs. All rights reserved.
            </p>
            <p className="text-white/50 text-sm">
              IT Consulting • Software • Solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
