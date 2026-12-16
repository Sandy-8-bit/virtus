import Image from "next/image";
import { Header, Footer } from "../components/SiteChrome";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const regions = ["Canada", "EMEA", "US", "APAC", "FX"];
const entries: { date: string; quarter?: boolean; year: number; month?: number }[] = [];
for (let year = 2026; year >= 2022; year--) {
  for (let month = year === 2026 ? 9 : 11; month >= 0; month--) {
    if ((month === 9 || month === 6 || month === 3 || month === 0) && !(year === 2022 && month === 0)) {
      const quarter = month === 9 ? 3 : month === 6 ? 2 : month === 3 ? 1 : 4;
      entries.push({ date: `${quarter}Q ${month === 0 ? year - 1 : year}`, quarter: true, year: month === 0 ? year - 1 : year });
    }
    entries.push({ date: `${months[month]} ${year}`, year, month });
  }
}

export default function ThoughtLeadershipPage() {
  return <><Header /><main id="top" className="thought-page">
    <div className="container thought-heading"><h1>Thought Leadership</h1></div>
    <section className="thought-reports" aria-label="Thought leadership reports"><div className="container">
      {entries.map((entry) => <article className="thought-report" key={entry.date}>
        <div className="thought-image"><Image src="/thought-leadership/mkt-structure.jpg" width={800} height={446} alt="" /></div>
        <div><h2>{entry.date}</h2><h3>{entry.quarter ? "Equity and FX Global Cost Review" : "Global Equities and FX Market Structure Monthly"}</h3>
          {!entry.quarter && <p>Recapping major events from the prior month, featuring a collection of current and historical data for the APAC, CAN, EMEA and US equity markets.</p>}
          {entry.quarter && entry.date === "1Q 2022" && <p>Equity and FX trading costs rise to highest levels since the beginning of the pandemic</p>}
          <div className="thought-report-labels">{entry.quarter ? <><span>Access the equity report &gt;</span>{entry.date === "1Q 2022" && <span>Read the full FX report &gt;</span>}</> : regions.filter(region => !(entry.date === "January 2025" && region === "FX")).map(region => <span key={region}>Read the {region} report &gt;{entry.date === "October 2026" && region !== "FX" && <small> (COMING SOON)</small>}</span>)}</div>
        </div>
      </article>)}
    </div></section>
    <section className="contact" id="contact"><h2>Learn more about Virtuss</h2><a className="button button-dark" href="/#contact">Contact</a></section>
  </main><Footer /></>;
}
