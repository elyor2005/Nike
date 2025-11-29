
import { columns } from "@/const/Footer";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-dark-900 text-light-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Logo */}
          <div className="flex items-start justify-center md:justify-start md:col-span-3">
            <Image src="/logo.svg" alt="Nike" width={48} height={48} />
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 md:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-heading-3">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link href="#" className="text-body text-light-400 hover:text-light-300">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 md:justify-end md:col-span-2">
            {[
              { src: "/x.svg", alt: "X" },
              { src: "/facebook.svg", alt: "Facebook" },
              { src: "/instagram.svg", alt: "Instagram" },
            ].map((s) => (
              <Link key={s.alt} href="#" aria-label={s.alt} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-light-100">
                <Image src={s.src} alt={s.alt} width={18} height={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col items-center sm:flex-row justify-between gap-4 text-light-400 text-caption">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <Image src="/Frame.svg" alt="" width={16} height={16} />
            <span>Croatia</span>
            <span>© 2025 Nike, Inc. All Rights Reserved</span>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {["Guides", "Terms of Sale", "Terms of Use", "Nike Privacy Policy"].map((t) => (
              <li key={t}>
                <Link href="#">{t}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
