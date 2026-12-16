"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
const columns = [
  ["Solutions", "Liquidity", "Execution", "Analytics", "Workflow"],
  ["Locations", "Asia Pacific", "Canada", "EMEA", "United States"],
  ["Market Making", "Client Market Making", "Customized Liquidity"],
  ["Contact", "Contact us", "Support", "Media kit"],
];

const navigation = [
  { label: "Client Solutions", href: "#solutions", items: ["Execution Services", "Workflow Technology", "Trading Analytics"] },
  { label: "About", href: "#about", items: ["Transparency", "Awards", "Investor Relations"] },
  { label: "Market Making", href: "#market-making", items: ["Client Market Making"] },
  { label: "Thinking", href: "#spotlight", items: ["Thought Leadership", "Press Releases", "Comment Letters"] },
];

function NavigationMenu({ menu }: { menu: (typeof navigation)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="nav-menu" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); event.currentTarget.querySelector<HTMLElement>(".nav-trigger")?.focus(); } }}>
      {(menu.label === "Client Solutions" || menu.label === "Market Making") ? <Link className="nav-trigger" href={menu.label === "Market Making" ? "/market-making" : "/solutions"} onFocus={(event) => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setOpen(true); }}>{menu.label}</Link> : <button type="button" className="nav-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>{menu.label}</button>}
      {open && <div className="nav-dropdown">{menu.items.map((item) => <Link key={item} href={item === "Customized Liquidity" ? "/market-making#customized-liquidity" : item === "Thought Leadership" ? "/thought-leadership" : item === "Client Market Making" ? "/client-market-making" : item === "Execution Services" ? "/execution" : item === "Workflow Technology" ? "/workflow" : item === "Trading Analytics" ? "/analytics" : menu.label === "Client Solutions" ? "/solutions#liquidity" : `/${menu.href}`} onClick={() => setOpen(false)}>{item}</Link>)}</div>}
    </div>
  );
}

function Identity({ light = false }: { light?: boolean }) {
  return (
    <span className="identity">
      <Image src={light ? "/logo-dark.svg" : "/logo.svg"} alt="Virtuss Financial" width={180} height={59} />
    </span>
  );
}
export function Header({ light = false }: { light?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`header${light ? " header-light" : ""}${scrolled ? " scrolled" : ""}`}>
      <div className="header-inner">
        <div className="utility">



          <Link href="/login">Login</Link>
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationMenu menu={navigation[0]} />
          <Link className="about-nav-link" href="/about">About</Link>
          <Link className="brand" href="/" aria-label="Home">
            <Identity light={light} />
          </Link>
          <NavigationMenu menu={navigation[2]} />
          <Link className="nav-trigger thinking-nav-link" href="/thought-leadership">Thinking</Link>
        </nav>
        <div className="mobile-head">
          <Link href="/" aria-label="Home">
            <Identity light={light} />
          </Link>
          <details>
            <summary aria-label="Open navigation">
              <span></span>
              <span></span>
              <span></span>
            </summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((menu) => menu.label === "Thinking" ? <Link key={menu.label} href="/thought-leadership">Thinking</Link> : menu.label === "Market Making" ? <div key={menu.label}><Link href="/market-making">Market Making</Link><details className="mobile-submenu"><summary>Explore market making</summary><div><Link href="/client-market-making">Client Market Making</Link></div></details></div> : menu.label === "About" ? <Link key={menu.label} href="/about">About</Link> : menu.label === "Client Solutions" ? <div key={menu.label}><Link href="/solutions">Client Solutions</Link><details className="mobile-submenu"><summary>Explore solutions</summary><div>{menu.items.filter((item) => menu.label !== "Thinking" || item !== "Thought Leadership").map((item) => <Link key={item} href={item === "Customized Liquidity" ? "/market-making#customized-liquidity" : item === "Thought Leadership" ? "/thought-leadership" : item === "Client Market Making" ? "/client-market-making" : item === "Execution Services" ? "/execution" : item === "Workflow Technology" ? "/workflow" : item === "Trading Analytics" ? "/analytics" : "/solutions#liquidity"}>{item}</Link>)}</div></details></div> : <details className="mobile-submenu" key={menu.label}><summary>{menu.label}</summary><div>{menu.label === "Thinking" && <Link href="/thought-leadership">Thought Leadership</Link>}{menu.label === "Client Solutions" && <Link href="/solutions">All Client Solutions</Link>}{menu.items.filter((item) => menu.label !== "Thinking" || item !== "Thought Leadership").map((item) => <Link key={item} href={item === "Customized Liquidity" ? "/market-making#customized-liquidity" : item === "Thought Leadership" ? "/thought-leadership" : item === "Client Market Making" ? "/client-market-making" : item === "Execution Services" ? "/execution" : item === "Workflow Technology" ? "/workflow" : item === "Trading Analytics" ? "/analytics" : menu.label === "Client Solutions" ? "/solutions#liquidity" : `/${menu.href}`}>{item}</Link>)}</div></details>)}
    
              <Link href="/login">Login</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() { return (
      <footer id="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Identity />
              <p className="footer-note">
                Trading technology and market insights.
              </p>
            </div>
            {columns.map((column) => (
              <div key={column[0]}>
                <h3>{column[0]}</h3>
                {column.slice(1).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <p>Â© 2026 Virtuss Financial</p>
            <div>
              <p>Legal &nbsp;&nbsp; Privacy &nbsp;&nbsp; Accessibility</p>
              <p></p>
            </div>
            <Link href="#top" className="up-chevron" aria-label="Back to top"></Link>
          </div>
          <div className="social" aria-label="Social media">
            <Image src="/icons/instagram.svg" alt="Instagram" width={28} height={28} />
            <svg role="img" aria-label="LinkedIn" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85H15.8V14.1c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.73H9.52V9.2h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.55 1.97 3.55 4.53v5.26Z" /></svg>
            <Image src="/icons/whatsapp.svg" alt="WhatsApp" width={28} height={28} />
          </div>
        </div>
      </footer>
); }


