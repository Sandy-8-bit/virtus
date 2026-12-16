"use client";
import { Header, Footer } from "./components/SiteChrome";
import Image from "next/image";

function Button({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <a className={`button${dark ? " button-dark" : ""}`} href={href}>
      {children}
    </a>
  );
}
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 650 480" aria-hidden="true">
      <polygon points="0,70 170,240 0,410" fill="#00679c" />
      <polygon points="100,135 205,240 100,345" fill="#0087b9" opacity=".8" />
      <polygon points="150,0 390,240 150,480" fill="#00679c" />
      <polygon points="470,0 230,240 470,480" fill="#087a77" opacity=".75" />
      <polygon points="650,70 480,240 650,410" fill="#087a77" />
      <polygon points="520,135 415,240 520,345" fill="#13867e" opacity=".8" />
      <polygon points="310,155 395,240 310,325 225,240" fill="#00c99a" />
    </svg>
  );
}
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1>Transparent trading solutions meet advanced technology</h1>
              <p>
                As a leading financial services firm, we leverage cutting-edge technology to provide execution services and data, analytics and connectivity products to our clients and deliver liquidity to the global markets. Leveraging our global market making expertise and infrastructure, Virtuss provides a robust product suite including offerings in execution, liquidity sourcing, analytics and broker- neutral, multi-dealer platforms in workflow technology.
              </p>
            </div>
          </div>
          <HeroArt />
          <a
            className="down-chevron"
            href="#spotlight"
            aria-label="Explore the page"
          ></a>
        </section>
        <section className="feature spotlight" id="spotlight">
          <div className="container feature-grid">
            <div className="art-wrap spotlight-art">
              <Image
                src="/second%20section.svg"
                width="346"
                height="384"
                alt="Circular teal geometric illustration"
              />
            </div>
            <div className="feature-copy">
              <p className="eyebrow">Spotlight</p>
              <h2>Open Technology Platform</h2>
              <p>
                <strong>Bolster your data. Enrich your intelligence.</strong>
                <br />
                Powered by Virtuss, the new Open Technology platform leverages our global and multi-asset class foundational products and client-focused offerings into a data-as-a-service solution. The platform offers a growing library of application programing interfaces (APIs) and other tools to supply you with your Virtuss data.
              </p>
              <Button href="#contact">Contact Us</Button>
            </div>
          </div>
        </section>
        <section className="feature alt" id="solutions">
          <div className="container feature-grid">
            <div className="feature-copy">
              <p className="eyebrow">Client Solutions</p>
              <h2>
                A suite of innovative,
                <br /> transparent solutions
              </h2>
              <p>
                We offer customizable solutions with superior trading technologies that empower you to improve investment returns and effectively mitigate risk across asset classes.
              </p>
              <Button href="#market-making">Read More</Button>
            </div>
            <div className="art-wrap solutions-art">
              <Image
                src="/third%20section.svg"
                width="600"
                height="534"
                loading="lazy"
                alt="Interlocking geometric shapes in shades of green"
              />
            </div>
          </div>
        </section>
        <section className="feature" id="market-making">
          <div className="container feature-grid">
            <div className="art-wrap market-art">
              <Image
                src="/4th%20section.png"
                width="800"
                height="449"
                loading="lazy"
                alt="Geometric forms connected by green ribbons"
              />
            </div>
            <div className="feature-copy">
              <p className="eyebrow">Market Making</p>
              <h2>
                At our core, we explore
                <br /> market-making technology
              </h2>
              <p>
                As a leading global market maker, Virtuss generates deep liquidity that helps to create more efficient markets around the world. We combine our market structure expertise and execution technology to provide competitive bids and offers in over 25,000 securities, at over 235 venues, in 50+ countries worldwide
              </p>
              <Button href="#about">See How</Button>
            </div>
          </div>
        </section>
        <section className="about alt" id="about">
          <div className="container">
            <h2>
              We combine our market structure expertise and execution technology to provide deep liquidity to our clients while creating more efficient and stable markets worldwide.
            </h2>
            <Button href="#contact">Learn More</Button>
          </div>
        </section>
        <section className="contact" id="contact">
          <h2>Learn more about Virtuss</h2>
          <Button href="#footer" dark>
            Contact Us
          </Button>
        </section>
      </main>
      <Footer />
    </>
  );
}

