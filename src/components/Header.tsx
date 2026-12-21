import Link from "next/link";
import { NAV, SITE } from "../lib/site.ts";
import { LogoMark } from "./Logo.tsx";
import { SearchDialog } from "./SearchDialog.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";

export function Header() {
  return (
    <header className="relative z-30 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label={`${SITE.name}, página inicial`}>
          <LogoMark className="h-7 w-auto text-ink dark:text-paper" />
          <span className="font-serif text-xl font-semibold tracking-tight">{SITE.name}</span>
        </Link>

        <nav aria-label="Principal" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-full px-3 py-1.5 text-sm font-medium text-foreground/70 hover:bg-foreground/[0.07] hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <SearchDialog />
          <ThemeToggle />
          <details className="relative lg:hidden">
            <summary className="inline-flex h-9 cursor-pointer list-none items-center rounded-full px-3 text-sm font-medium hover:bg-foreground/10 [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav aria-label="Principal (celular)" className="absolute right-0 mt-2 w-60 rounded-xl border border-line bg-background p-2 shadow-xl">
              <ul>
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block rounded-lg px-3 py-2.5 text-[15px] hover:bg-foreground/[0.07]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
