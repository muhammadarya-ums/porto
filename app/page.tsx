import CopyEmail from "@/components/CopyEmail";
import Design from "@/components/Design";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Work from "@/components/Work";
import { EMAIL, EXPERIENCE, GITHUB, RECOGNITION, RESEARCHGATE, SKILLS, TICKER } from "@/lib/data";

function Rows({ items }: { items: [string, string, string][] }) {
  return (
    <div className="rows">
      {items.map(([d, t, p]) => (
        <div className="row rv" key={t}><div className="d">{d}</div><div><b>{t}</b><p>{p}</p></div></div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <Motion />
      <nav>
        <div className="wrap">
          <b>Muhammad Arya</b>
          <a href="#work">Work</a>
          <a href="#design">Design</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <Hero />

      <main>
        <Work />
        <Design />

        <section id="experience" className="band">
          <div className="wrap cols">
            <div>
              <h2 className="rv">Experience</h2>
              <p className="lead rv">Roles where I built and shipped for other people.</p>
              <Rows items={EXPERIENCE} />
            </div>
            <div>
              <h3 className="sub rv">Competitions and publication</h3>
              <Rows items={RECOGNITION} />
              <h3 className="sub rv" style={{ marginTop: 36 }}>Education</h3>
              <Rows
                items={[
                  ["2024 to 2028", "Universitas Muhammadiyah Surabaya", "B.S. in Informatics, Faculty of Engineering (expected 2028)"],
                  ["2025 to 2026", "Programs", "Google Student Ambassador 2026, DBS Coding Camp (Generative AI Engineer), Dicoding Bangun Negeri (ML), IBM SkillsBuild via Pijak, AWS AI Academy, Digital Talent Scholarship"],
                ]}
              />
            </div>
          </div>
        </section>

        <section id="skills" className="band more">
          <div className="wrap">
            <h2 className="rv">Skills</h2>
            <p className="lead rv">The tools behind the projects above.</p>
          </div>
          <div className="marq">
            {TICKER.map((row, i) => (
              <div className={`track${i ? " rev" : ""}`} key={i}>
                {row.map((x) => <span key={x}>{x}</span>)}
                {row.map((x) => <span key={`${x}-2`} aria-hidden="true">{x}</span>)}
              </div>
            ))}
          </div>
          <div className="wrap">
            <div className="skills">
              {SKILLS.map(([t, d]) => <div className="rv" key={t}><b>{t}</b><span>{d}</span></div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="band contact">
          <div className="wrap">
            <div>
              <h2 className="rv">Let&apos;s work together</h2>
              <p className="rv">
                I&apos;m open to remote part-time roles as a software engineer or developer: full-stack, front-end or
                back-end, plus AI engineering and freelance web projects. Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
              <div className="cta rv">
                <CopyEmail />
                <a className="btn s" href={GITHUB}>GitHub</a>
                <a className="btn s" href={RESEARCHGATE}>ResearchGate</a>
              </div>
            </div>
            <figure className="pic rv">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="img/me/portrait.jpg" alt="Muhammad Arya, arms crossed, smiling" width={800} height={1000} />
              <figcaption>Surabaya, Indonesia · UTC+7</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer><div className="wrap">Muhammad Arya Putra Rhiswanto · Surabaya, Indonesia · Founder of Cognitix Space</div></footer>
    </>
  );
}
