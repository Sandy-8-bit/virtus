import Image from "next/image";
import { Header, Footer } from "../components/SiteChrome";

const highlights = [
  { title: "Quality order execution", icon: "globe", body: "We provide superior order execution to clients globally, across multiple asset classes." },
  { title: "Deep liquidity", icon: "liquidity", body: "Hundreds of broker-dealers in the marketplace rely on Virtuss’s market-making capabilities because of our deep liquidity. We handle ~25% of market orders placed by retail investors in the US.¹ In small- and mid-cap securities where liquidity is harder to find, our leading market share helps you find the other side of the trade.", note: "¹ Based on Rule 605 Market Share, June 2019" },
  { title: "Expertise in block trading", icon: "trading", body: "Virtuss maintains a specialized market-making desk staffed with traders who are experts in handling harder-to-trade orders such as oversized blocks, specialized client order types and stocks affected by breaking news or events." },
  { title: "Renowned client service", icon: "service", body: "Virtuss provides personal service to build strong relationships, quickly answer inquiries and resolve trading issues. Our market makers, relationship managers and operations specialists serve as a single point of contact for meeting your demands and helping determine the right strategy or service for your needs." },
];

function HighlightIcon({ type }: { type: string }) {
  return <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    {type === "globe" && <><circle cx="60" cy="60" r="34"/><ellipse cx="60" cy="60" rx="16" ry="34"/><path d="M27 60h66M32 44h56M32 76h56M20 38a48 48 0 0 1 65-18M100 82a48 48 0 0 1-65 18"/><circle cx="94" cy="23" r="14" fill="#00c99a"/><circle cx="25" cy="97" r="14" fill="#00c99a"/><path d="M94 14v18m5-15h-8a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8h-8M25 88v18m5-15h-8a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8h-8"/></>}
    {type === "liquidity" && <><path d="M12 82c10-8 17-7 26 0l13 8h24M12 82l21 20c6 5 13 6 21 6h28l25-15c5-4 2-11-4-9L77 94M40 80l-8-7c-5-4-10 0-7 4M48 77l-9-8c-5-4-10 0-7 4M56 74l-9-8c-5-4-10 0-7 4M59 12h33v13H59zM64 25v10L52 48v24M88 25v35"/><circle cx="72" cy="60" r="17" fill="#50cbb1"/><path d="M72 49v22m6-18h-9a5 5 0 0 0 0 10h6a5 5 0 0 1 0 10h-9"/></>}
    {type === "trading" && <><path d="M10 88h45v16H10zM15 72h45v16H15zM63 88h45v16H63zM68 72h45v16H68zM63 56h45v16H63zM20 37l62-31m-12 1 12-1-3 12"/><circle cx="36" cy="57" r="12" fill="#50cbb1"/><circle cx="84" cy="37" r="16" fill="#50cbb1"/><path d="M36 49v16m48-39v22M31 53h9m-9 7h9m38-29h12m-12 10h12"/></>}
    {type === "service" && <><path d="M7 39 32 10h56l25 29-53 70zM7 39h106M32 10l28 99L88 10M32 10l28 29L88 10M60 39v70"/><path d="M32 10h28L38 36zM60 10h28L82 36zM38 40h16l6 58zM82 40H66l-6 58z" fill="#50cbb1" stroke="none"/></>}
  </svg>;
}

export default function ClientMarketMakingPage() {
  return <><Header /><main id="top" className="market-client-page">
    <section className="market-client-hero"><div className="container market-client-intro"><h1>Client Market Making</h1><h2>Delivering best-in-class service and execution</h2><p>Our global footprint combined with our deep market making expertise uniquely positions us to help clients meet their liquidity needs.</p></div><Image className="market-client-art" src="/third%20section.svg" width={600} height={534} alt="" priority /><a className="down-chevron" href="#market-client-highlights" aria-label="Explore client market making" /></section>
    <section id="market-client-highlights" className="market-client-highlights"><div className="container">{highlights.map(item => <article className="market-client-row" key={item.title}><HighlightIcon type={item.icon}/><div><h2>{item.title}</h2><p>{item.body}</p>{item.note && <small>{item.note}</small>}</div></article>)}</div></section>
  </main><Footer /></>;
}
