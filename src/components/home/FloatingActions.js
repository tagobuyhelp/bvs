import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-3">
      <Link
        href="/"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-md ring-1 ring-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-lg"
      >
        <ArrowUp className="h-4 w-4" />
      </Link>
      <a
        href="https://wa.me/919993308129?text=Hello%20Blooming%20Valley%20School"
        target="_blank"
        rel="noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-md ring-1 ring-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-lg"
      >
        <Image
          src="/icons/whatsapp.png"
          alt="Chat on WhatsApp"
          width={20}
          height={20}
          className="h-6 w-6"
          priority={false}
        />
      </a>
    </div>
  );
}
