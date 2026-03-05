import { ArrowRight, PhoneCall } from "lucide-react";

export default function BottomCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-primary text-primary-foreground shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
        <p className="hidden text-xs font-medium sm:block md:text-sm">
          Admissions open • Book a free screening or campus visit today.
        </p>
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
          <a
            href="tel:+919993308129"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/40 bg-primary/20 px-4 py-2 text-xs font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/30 hover:shadow-md sm:w-auto sm:text-sm"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-xs font-semibold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg sm:w-auto sm:text-sm"
          >
            Book Free Screening
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
