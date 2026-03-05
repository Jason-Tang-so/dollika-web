import Link from "next/link";

const footerLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-1 text-right md:text-left">
          <p className="text-zinc-800">© {new Date().getFullYear()} Dollika</p>
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            UK Boutique Ragdoll Cattery
          </p>
        </div>
      </div>
    </footer>
  );
}

