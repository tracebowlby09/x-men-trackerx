import Link from "next/link";
import { Github, Twitter } from "lucide-react";

const footerLinks = [
  { title: "Comics", links: [{ label: "All Comics", href: "/comics" }, { label: "By Series", href: "/comics" }, { label: "By Era", href: "/eras" }] },
  { title: "Reference", links: [{ label: "Timeline", href: "/timeline" }, { label: "Characters", href: "/characters" }, { label: "Events", href: "/events" }] },
  { title: "Collections", links: [{ label: "Reading Lists", href: "/collections" }, { label: "Every Event", href: "/collections" }, { label: "Krakoa Age", href: "/collections" }] },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">X</div>
              <span className="font-bold text-white">X-Men Reading Order</span>
            </div>
            <p className="mt-4 text-sm text-neutral-400">
              The complete reading order guide for X-Men comics, spanning over 60 years of mutant history.
            </p>
            <div className="mt-4 flex gap-4">
              <a href="#" className="text-neutral-400 hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-neutral-400 hover:text-white"><Github className="h-5 w-5" /></a>
            </div>
          </div>

          {footerLinks.map(group => (
            <div key={group.title}>
              <h3 className="font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 flex flex-col gap-2">
                {group.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-neutral-400 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500">
          <p>Fan-made guide. X-Men and all related characters are trademarks of Marvel Comics.</p>
        </div>
      </div>
    </footer>
  );
}
