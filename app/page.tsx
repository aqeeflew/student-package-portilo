import { config } from "@/portfolio.config";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import RotatingRole from "@/components/RotatingRole";
import Fx from "@/components/Fx";

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="reveal mb-10">
      <p className="kicker mb-2 text-sm font-semibold tracking-widest text-accent uppercase">{kicker}</p>
      <h2 className="section-title text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

const whatsappUrl = config.whatsapp
  ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hi ${config.name}! I saw your portfolio.`)}`
  : "";
const socials = config.socials.filter((s) => s.url);
const initials = config.fullName
  .split(/\s+/)
  .filter((w) => /^[A-Za-z]/.test(w) && !/^(bin|binti|bt|b|a\/l|a\/p)$/i.test(w))
  .slice(0, 2)
  .map((w) => w[0])
  .join("")
  .toUpperCase();

export default function Home() {
  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <div aria-hidden className="ambient" />
      <Nav name={config.name} />
      <Reveal />
      <Fx />

      <main id="top" className="overflow-x-hidden">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="glow pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/25 via-accent-2/10 to-transparent blur-3xl"
          />
          <div className="relative mx-auto grid min-h-[88vh] max-w-6xl items-center gap-12 px-4 pt-28 pb-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              {config.status && (
                <p className="reveal mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-mute">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> {config.status}
                </p>
              )}
              <h1 className="hero-title reveal text-5xl font-extrabold tracking-tight sm:text-7xl">
                {config.theme.preset === "clarity" ? (
                  config.fullName
                ) : (
                  <>
                    Hi, I&apos;m <span className="grad-text">{config.name}</span>
                  </>
                )}
              </h1>
              <p className="reveal mt-4 min-h-9 text-2xl font-semibold text-fg-2 sm:text-3xl">
                <RotatingRole roles={config.roles} />
              </p>
              <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-mute">{config.tagline}</p>
              <div className="reveal mt-10 grid gap-3 sm:flex sm:flex-wrap">
                <a
                  href="#projects"
                  className="rounded-full bg-accent px-6 py-3 text-center font-semibold text-on-accent transition hover:brightness-110"
                >
                  View my projects
                </a>
                {config.cvUrl && (
                  <a
                    href={config.cvUrl}
                    download
                    className="rounded-full border border-line bg-surface px-6 py-3 text-center font-semibold transition hover:bg-surface-2"
                  >
                    Download CV ↓
                  </a>
                )}
              </div>
            </div>

            {/* Photo */}
            <div className="photo-wrap reveal mx-auto w-full max-w-xs lg:max-w-sm">
              <div className="relative">
                <div
                  aria-hidden
                  className="glow absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/50 to-accent-2/40 opacity-60 blur-2xl"
                />
                <div className="photo-frame card relative overflow-hidden rounded-[2rem] p-2">
                  {config.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={config.photo}
                      alt={`Photo of ${config.fullName}`}
                      className="photo aspect-[4/5] w-full rounded-[1.6rem] object-cover"
                    />
                  ) : (
                    <div className="grid aspect-[4/5] w-full place-items-center rounded-[1.6rem] bg-ink-2">
                      <span className="grad-text text-8xl font-extrabold">{initials}</span>
                    </div>
                  )}
                </div>
                <div className="loc-pill glass-nav whitespace-nowrap absolute -bottom-5 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full px-5 py-2 text-center text-sm font-semibold">
                  📍 {config.location}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead kicker="About" title="A bit about me" />
          <div className="grid items-start gap-10 md:grid-cols-[1.6fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-fg-2">
              {config.about.map((p) => (
                <p key={p} className="reveal">
                  {p}
                </p>
              ))}
            </div>
            {config.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
                {config.stats.map((s) => (
                  <div key={s.label} className="stat card reveal p-5">
                    <p className="stat-value text-3xl font-extrabold" data-count={s.value}>
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-mute">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="border-y border-line bg-ink-2/60">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <SectionHead kicker="Skills" title="What I work with" />
            <div className="grid gap-5 md:grid-cols-3">
              {config.skills.map((g) => (
                <div key={g.group} className="card reveal p-6">
                  <h3 className="mb-4 font-bold">{g.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg-2">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead kicker="Projects" title="Things I've built" />
          <div className="grid gap-5 md:grid-cols-2">
            {config.projects.map((p, idx) => (
              <article
                key={p.title + idx}
                data-tilt={idx === 0 ? undefined : ""}
                className={`project card reveal group flex flex-col overflow-hidden ${
                  idx === 0 ? "project-featured md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]" : ""
                }`}
              >
                {p.image ? (
                  <div className="project-media overflow-hidden border-b border-line lg:border-b-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={`Screenshot of ${p.title}`}
                      className="aspect-video h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-6">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/20 font-bold text-accent">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                  </div>
                )}
                <div className={`flex flex-1 flex-col p-6 ${idx === 0 ? "lg:p-10" : ""}`}>
                  {idx === 0 && <p className="mb-2 text-sm font-semibold text-accent">Featured project</p>}
                  <h3 className={`font-bold ${idx === 0 ? "text-2xl lg:text-3xl" : "text-xl"}`}>{p.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-mute">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="tag text-xs font-semibold text-accent-2">
                        <span className="hash">#</span>
                        {t}
                      </span>
                    ))}
                  </div>
                  {(p.live || p.code) && (
                    <div className="mt-5 flex gap-4 border-t border-line pt-4 text-sm font-semibold">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="hover:text-accent">
                          Live ↗
                        </a>
                      )}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noreferrer" className="text-mute hover:text-fg">
                          Code ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <div className="card reveal relative overflow-hidden p-8 text-center sm:p-14">
            <div
              aria-hidden
              className="glow pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative">
              <h2 className="contact-title text-3xl font-extrabold tracking-tight sm:text-5xl">
                Let&apos;s <span className="grad-text">connect</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-mute">
                Got an internship, a role or a project in mind? I&apos;d love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {config.email && (
                  <a
                    href={`mailto:${config.email}`}
                    className="max-w-full rounded-full bg-accent px-6 py-3 font-semibold break-all text-on-accent transition hover:brightness-110"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                      {config.email}
                    </span>
                  </a>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-surface px-6 py-3 font-semibold transition hover:bg-surface-2"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" /></svg>
                      WhatsApp
                    </span>
                  </a>
                )}
              </div>
              {socials.length > 0 && (
                <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-mute">
                  {socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 hover:bg-surface hover:text-fg">
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-mute">
        © {new Date().getFullYear()} {config.fullName}
        {config.showPortiloCredit && (
          <>
            {" · "}Website by <span className="font-semibold text-fg-2">Portilo</span>
          </>
        )}
      </footer>
    </>
  );
}
