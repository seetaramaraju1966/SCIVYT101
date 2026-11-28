import { useState } from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { ProgressRail } from './components/ProgressRail';
import { Footer } from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import { PARTNER_LOGOS, PILLARS, PLATFORMS, STATS, VALUES } from './data/scivyt';

export function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [highlightedCluster, setHighlightedCluster] = useState<number | null>(null);

  useScrollReveal();

  return (
    <>
      <ParticleCanvas
        highlightedCluster={highlightedCluster}
        onSectionChange={setActiveSection}
      />

      <Navbar activeSection={activeSection} />
      <ProgressRail activeSection={activeSection} />

      <main>
        {/* 0 · HERO — particle ring */}
        <section id="hero" data-shape="0" data-x="1.1" data-y="-0.15" data-s="1">
          <div>
            <div className="eyebrow rv">Innovate · Educate · Empower</div>
            <h1 className="rv d1">
              Shaping the Future of <span className="grad">Education</span> &amp; Research
            </h1>
          </div>
          <div className="hero-foot">
            <p className="caps rv d2">
              Trusted academic infrastructure — data, intelligence and expertise — built for scale.
            </p>
            <div className="scroll-hint rv d3">
              SCROLL
              <i />
            </div>
            <div className="right rv d3">
              SCIVYT enables institutions, researchers, and educators with trusted academic
              infrastructure combining data, intelligence, and expertise at scale.
              <br />
              <a href="#who">Explore SCIVYT →</a>
            </div>
          </div>
        </section>

        {/* 1 · WHO WE ARE — knowledge core sphere */}
        <section id="who" data-shape="1" data-x="2.2" data-y="0.2" data-s="0.85">
          <div className="who-copy">
            <div className="eyebrow rv">01 — Who we are</div>
            <h2 className="rv d1">
              Academic rigor,
              <br />
              <span className="grad">real-world</span> impact.
            </h2>
            <p className="lead rv d2">
              SCIVYT is a global education and research technology company building integrated
              platforms for learning, mentorship, academic publishing, and research visibility. We
              bridge the gap between academic rigor and real-world application at scale.
            </p>
          </div>

          <div className="pillars">
            {PILLARS.map((pillar) => (
              <article key={pillar.num} className={`pillar glass rv ${pillar.delay}`}>
                <span className="n">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>

          <div className="partners rv d2">
            <div className="label">Trusted by institutions across three continents</div>
            <div className="marquee">
              <div className="track">
                {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                  <div key={`${logo.alt}-${idx}`} className="logo-tile">
                    <img src={logo.src} alt={logo.alt} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2 · ECOSYSTEM — five orbiting clusters */}
        <section id="ecosystem" data-shape="2" data-x="0" data-y="0.15" data-s="0.74">
          <div className="eco-head">
            <div className="eyebrow rv">02 — Our ecosystem</div>
            <h2 className="rv d1">
              One Vision.
              <br />
              <span className="grad">Five Platforms.</span>
            </h2>
            <p className="lead rv d2">
              A unified academic ecosystem of purpose-built platforms, each addressing a critical
              stage of learning, research, and scholarly impact.
            </p>
          </div>

          <div className="platforms">
            {PLATFORMS.map((plat) => (
              <a
                key={plat.num}
                className={`plat glass rv ${plat.delay}`}
                href="#partner"
                onPointerEnter={() => setHighlightedCluster(plat.index)}
                onPointerLeave={() => setHighlightedCluster(null)}
              >
                <div className="top">
                  <span>{plat.verb}</span>
                  <b>{plat.num}</b>
                </div>
                <h3>{plat.name}</h3>
                <span className="tag">{plat.tag}</span>
                <p>{plat.description}</p>
                <span className="go">
                  Explore <span>→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 3 · NUMBERS — DNA helix */}
        <section id="numbers" data-shape="3" data-x="0" data-y="0.1" data-s="1">
          <div>
            <div className="eyebrow rv">03 — By the numbers</div>
          </div>

          <div className="stats">
            {STATS.map((stat) => (
              <div key={stat.k} className={`stat rv ${stat.delay}`}>
                <div className="k">{stat.k}</div>
                <div className="v">
                  <span data-count={stat.count} data-suffix={stat.suffix}>
                    0
                  </span>
                </div>
                <div className="l">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="values">
            <h2 className="rv">
              Knowledge. Ethics. <span className="grad">Impact.</span>
            </h2>
            <div className="marquee rv d1">
              <div className="track">
                {[...VALUES, ...VALUES].map((value, idx) => (
                  <span key={`${value}-${idx}`} className="chip">
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4 · PARTNER — data horizon */}
        <section id="partner" data-shape="4" data-x="0" data-y="0" data-s="1">
          <article className="initiative glass rv">
            <img
              src="https://scivyt.com/images/campaign1.JPG"
              alt="SCIVYT team at a school during the COVID-19 awareness campaign in Warangal"
              loading="lazy"
            />
            <div className="body">
              <span className="date">INITIATIVE · OCT 2021 – 2022</span>
              <h3>COVID-19 Awareness Campaign</h3>
              <p>
                The world&apos;s first QR-code-based health awareness campaign — sanitizable,
                reusable QR cards that brought contactless, evidence-based COVID-19 education to
                schools across Warangal, Telangana.
              </p>
              <a href="mailto:support@scivyt.com">Read the case study →</a>
            </div>
          </article>

          <div className="cta">
            <div className="eyebrow rv">04 — Partner with us</div>
            <h2 className="rv d1" style={{ marginTop: 22 }}>
              Partner with SCIVYT.
              <br />
              <span className="grad">Shape the future</span> of knowledge.
            </h2>
            <div className="row rv d2">
              <a className="btn solid" href="mailto:support@scivyt.com">
                Book a Strategy Call <span className="dot" />
              </a>
              <a className="btn" href="#ecosystem">
                Explore the platforms
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
