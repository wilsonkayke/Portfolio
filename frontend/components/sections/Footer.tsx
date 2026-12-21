import Link from "next/link";
import { getServerMessages } from "@/lib/i18n/server";

const links = [
  { href: "#home", key: "home" },
  { href: "#sobre", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#projetos", key: "projects" },
  { href: "#contato", key: "contact" },
] as const;

export default async function Footer() {
  const messages = await getServerMessages();
  const t = messages.portfolio.footer;

  return (
    <footer className="w-full border-t border-green-900/50 bg-black px-6 py-10 text-white sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        
        {/* Nome / identidade */}
        <div>
          <h2 className="text-lg font-bold">
            Kayke <span className="text-green-500">Wilson.</span>
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {t.role}
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-5 text-sm text-gray-400">
          {links.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              className="transition hover:text-green-400"
            >
              {messages.portfolio.nav.links[key]}
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-8 w-full max-w-7xl border-t border-green-900/40 pt-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Kayke Wilson. {t.rights}
        {" · "}
        <Link href="/privacidade" className="transition hover:text-green-400">
          {t.privacy}
        </Link>
      </div>
    </footer>
  );
}