import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-secondary/20 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-darkText/70">
              Blooming Valley School © 2026 • Blooming Minds, Rooted in Nature
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61588382995063"
                target="_blank"
                rel="noopener noreferrer"
                className="text-darkText/60 transition-colors hover:text-primary"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/bloomingvalleyschoolbsp?igsh=MXAyaTJ4YmVzZnAxbw=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-darkText/60 transition-colors hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="text-darkText/60 transition-colors hover:text-primary"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="#home"
              className="transition-colors duration-200 hover:text-primary"
            >
              Home
            </Link>
            <Link
              href="#about"
              className="transition-colors duration-200 hover:text-primary"
            >
              About
            </Link>
            <Link
              href="#programs"
              className="transition-colors duration-200 hover:text-primary"
            >
              Programs
            </Link>
            <Link
              href="#gallery"
              className="transition-colors duration-200 hover:text-primary"
            >
              Gallery
            </Link>
            <Link
              href="#contact"
              className="transition-colors duration-200 hover:text-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

