import { Facebook, Instagram, Mail, MapPin, Phone, PhoneCall, Youtube } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-secondary/10 bg-gradient-to-b from-white to-success/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
              Contact Us
            </h2>
            <p className="mt-4 flex items-start gap-2 text-darkText/80">
              <MapPin className="mt-1 h-4 w-4 text-primary" />
              <span>
                Model Town, Chilhati Road, <strong>Mopka</strong>, Bilaspur – 495006, C.G.
              </span>
            </p>
            <p className="mt-2">
              <a
                href="tel:+919993308129"
                className="inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/90"
              >
                <Phone className="h-4 w-4" />
                <span>+91 9993308129</span>
              </a>
            </p>
            <p className="mt-1">
              <a
                href="mailto:contact@bloomingvalleyschools.in"
                className="inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/90"
              >
                <Mail className="h-4 w-4" />
                <span>contact@bloomingvalleyschools.in</span>
              </a>
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61588382995063"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-darkText transition-colors hover:text-primary"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/bloomingvalleyschoolbsp?igsh=MXAyaTJ4YmVzZnAxbw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-darkText transition-colors hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium text-darkText transition-colors hover:text-primary"
              >
                <Youtube className="h-4 w-4" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-success/30 bg-white p-6">
            <h3 className="text-lg font-heading font-semibold text-darkText">
              Book a Visit or Free Screening
            </h3>
            <p className="mt-2 text-darkText/80">
              We’ll connect with you to schedule a convenient time.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+919993308129"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href="mailto:contact@bloomingvalleyschools.in"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
              >
                <Mail className="h-4 w-4" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

