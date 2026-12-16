import { useState } from "react";
import heroBackground from "./assets/hero-background.jpg";
import zenithLogo from "./assets/zenith-logo.png";
import healthVisual from "./assets/zoho-health-visual.png";
import ToolPage, { getToolConfig } from "./ToolPage";

type IconName =
  | "arrow"
  | "chart"
  | "check"
  | "database"
  | "menu"
  | "refresh"
  | "shield"
  | "spark"
  | "users"
  | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19H2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 11a8 8 0 1 0-2.3 5.7" />
        <path d="M20 4v7h-7" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.4 4.1L17.5 8l-4.1 1.4L12 13.5l-1.4-4.1L6.5 8l4.1-.9L12 3Z" />
        <path d="m18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const questions = [
  {
    question: "How would you describe your Zoho setup?",
    options: [
      ["Simple", "One or two apps with basic configuration"],
      ["Growing", "Several apps supporting multiple teams"],
      ["Complex", "Many apps, integrations, and workflows"],
      ["Not sure", "We inherited the setup or lack visibility"],
    ],
  },
  {
    question: "How much of your routine work is automated?",
    options: [
      ["Mostly manual", "Teams repeat many tasks by hand"],
      ["Partly automated", "Some workflows are in place"],
      ["Well automated", "Most routine steps run automatically"],
      ["Unsure", "Automation is difficult to track"],
    ],
  },
  {
    question: "How confident are you in your Zoho data quality?",
    options: [
      ["Low confidence", "Duplicates or missing fields are common"],
      ["Some concerns", "Data needs periodic cleanup"],
      ["Confident", "Data is consistent and well governed"],
      ["Not sure", "We haven’t reviewed it recently"],
    ],
  },
  {
    question: "How well is Zoho adopted across your team?",
    options: [
      ["Low adoption", "Most people work around the system"],
      ["Mixed adoption", "Usage varies across teams"],
      ["Strong adoption", "Zoho is part of everyday work"],
      ["Not sure", "We don’t measure adoption"],
    ],
  },
];

const opportunities = [
  {
    icon: "spark" as IconName,
    title: "Smarter automation",
    text: "Reduce repetitive work with reliable workflows and clear ownership.",
  },
  {
    icon: "database" as IconName,
    title: "Cleaner, trusted data",
    text: "Improve field standards, deduplication, and reporting confidence.",
  },
  {
    icon: "chart" as IconName,
    title: "Actionable reporting",
    text: "Turn your operational data into dashboards your team can use.",
  },
];

function HealthCheckPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [complete, setComplete] = useState(false);

  const scrollToCheck = () => {
    document.getElementById("health-check")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setComplete(false);
    setStep(0);
    setAnswers([]);
    setSelected(null);
    setTimeout(scrollToCheck, 50);
  };

  const nextQuestion = () => {
    if (selected === null) return;
    const nextAnswers = [...answers, selected];
    setAnswers(nextAnswers);
    if (step === questions.length - 1) {
      setComplete(true);
      setQuizStarted(false);
    } else {
      setStep(step + 1);
      setSelected(null);
    }
  };

  const resetQuiz = () => {
    setComplete(false);
    setQuizStarted(false);
    setStep(0);
    setSelected(null);
    setAnswers([]);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbfaf8] text-[#222429]">
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10">
        <div className="mx-auto flex h-[84px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <a aria-label="Zenith Innovations home" href="#">
            <img className="h-auto w-[180px] md:w-[205px]" src={zenithLogo} alt="Zenith Innovation" />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {["Home", "Services", "Zoho Solutions", "Products", "Resources"].map((item) => (
              <a className="nav-link text-sm font-medium text-white/85" href="#" key={item}>
                {item}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a className="text-sm font-semibold text-white" href="#contact">
              Contact
            </a>
            <button className="button-primary min-h-11 px-5 py-3" onClick={scrollToCheck}>
              Get your free check
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#101827] px-5 py-5 lg:hidden">
            <nav className="mx-auto flex max-w-[1240px] flex-col gap-1" aria-label="Mobile navigation">
              {["Home", "Services", "Zoho Solutions", "Products", "Resources", "Contact"].map((item) => (
                <a
                  className="rounded-md px-3 py-3 text-sm font-semibold text-white/90 hover:bg-white/5"
                  href="#"
                  key={item}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="button-primary mt-3 min-h-12" onClick={scrollToCheck}>
                Get your free check
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section
          className="relative isolate min-h-[760px] overflow-hidden bg-[#101827] pt-[84px]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(12,20,35,.97) 0%, rgba(12,20,35,.88) 48%, rgba(12,20,35,.64) 100%), url(${heroBackground})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="hero-glow absolute -left-32 top-44 h-96 w-96 rounded-full bg-[#a72049]/25 blur-[100px]" />
          <div className="absolute right-[-100px] top-40 h-[420px] w-[420px] rounded-full border border-white/[0.06]" />
          <div className="absolute right-[-30px] top-56 h-[280px] w-[280px] rounded-full border border-white/[0.06]" />
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-20 md:py-24 lg:grid-cols-[1.04fr_.96fr] lg:px-8 lg:py-28">
            <div className="relative z-10 max-w-[670px]">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c56a84]/45 bg-[#a72049]/15 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#f3c8d5]">
                <Icon name="spark" className="h-4 w-4" />
                Free Zoho diagnostic
              </div>
              <h1 className="text-balance text-[42px] font-semibold leading-[1.08] tracking-[-.03em] text-white sm:text-[55px] lg:text-[66px]">
                Is your Zoho setup working as hard as you are?
              </h1>
              <p className="mt-6 max-w-[620px] text-lg leading-8 text-[#cbd3df]">
                Get a clear view of your Zoho environment in just 60 seconds. Spot performance gaps,
                uncover untapped opportunities, and learn where to focus next.
              </p>
              <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <button className="button-primary min-h-[54px] px-7 py-4 text-[15px]" onClick={startQuiz}>
                  Start your health check
                  <Icon name="arrow" />
                </button>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white">
                    <Icon name="shield" className="h-[18px] w-[18px]" />
                  </span>
                  No sign-up. Instant results.
                </div>
              </div>
              <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-sm font-semibold text-white/80">
                <span className="flex -space-x-2">
                  {["AO", "LK", "SM"].map((initials, index) => (
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#101827] bg-[#f4efe9] text-[9px] font-bold text-[#8e1b3e]"
                      key={initials}
                      style={{ zIndex: 3 - index }}
                    >
                      {initials}
                    </span>
                  ))}
                </span>
                Trusted by 500+ businesses running Zoho
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[510px] lg:justify-self-end">
              <div className="absolute -inset-5 rotate-3 rounded-[32px] border border-white/10 bg-white/[0.03]" />
              <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#e8e6e1] p-3 shadow-2xl shadow-black/40">
                <img
                  className="aspect-square w-full rounded-[17px] object-cover"
                  src={healthVisual}
                  alt="Connected Zoho applications and system health overview"
                />
                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between rounded-xl border border-white/60 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#edf7f1] text-[#26724b]">
                      <Icon name="check" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#64748b]">System status</p>
                      <p className="text-sm font-bold text-[#17202d]">Ready to assess</p>
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#31a46c] shadow-[0_0_0_4px_rgba(49,164,108,.12)]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#e8e2dc] bg-white">
          <div className="mx-auto grid max-w-[1240px] grid-cols-2 divide-x divide-[#ebe6e1] px-5 md:grid-cols-4 lg:px-8">
            {[
              ["60 sec", "to complete"],
              ["7 areas", "of your setup"],
              ["Instant", "practical insights"],
              ["100%", "free assessment"],
            ].map(([value, label]) => (
              <div className="px-4 py-7 text-center md:py-8" key={label}>
                <p className="text-xl font-semibold text-[#a72049] md:text-2xl">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-[#777]">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden py-20 md:py-28" id="health-check">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-bl-full bg-[#f4efe9]" />
          <div className="relative mx-auto max-w-[1100px] px-5 lg:px-8">
            <div className="mb-12 grid items-end gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <p className="eyebrow">Your free assessment</p>
                <h2 className="mt-3 max-w-[680px] text-[34px] font-semibold leading-tight tracking-[-.025em] text-[#17202d] md:text-[46px]">
                  See what’s really happening inside your Zoho environment.
                </h2>
              </div>
              <p className="max-w-[330px] text-[15px] leading-7 text-[#64748b]">
                Answer a few focused questions and receive clear, practical areas to review.
              </p>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-[#e5ded6] bg-white shadow-[0_24px_70px_rgba(25,28,35,.08)]">
              <div className="grid lg:grid-cols-[.36fr_.64fr]">
                <aside className="relative overflow-hidden bg-[#171d29] p-7 text-white md:p-10">
                  <div className="absolute -bottom-20 -right-24 h-64 w-64 rounded-full bg-[#a72049]/35 blur-[70px]" />
                  <div className="relative">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#a72049] shadow-[5px_5px_0_rgba(255,255,255,.12)]">
                      <Icon name="chart" className="h-6 w-6" />
                    </span>
                    <h3 className="mt-8 text-2xl font-semibold">Zoho Health Check</h3>
                    <p className="mt-3 text-sm leading-6 text-[#b9c1ce]">
                      A quick check across the systems that shape your team’s performance.
                    </p>
                    <ul className="mt-8 space-y-4">
                      {["Configuration", "Automation", "Data quality", "Integrations", "Reporting", "User adoption"].map(
                        (item, index) => (
                          <li className="flex items-center gap-3 text-sm text-white/85" key={item}>
                            <span
                              className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold ${
                                complete || (quizStarted && index <= step)
                                  ? "bg-[#a72049] text-white"
                                  : "bg-white/10 text-white/55"
                              }`}
                            >
                              {complete || (quizStarted && index < step) ? (
                                <Icon name="check" className="h-3.5 w-3.5" />
                              ) : (
                                index + 1
                              )}
                            </span>
                            {item}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </aside>

                <div className="flex min-h-[590px] flex-col justify-center p-6 sm:p-10 md:p-14">
                  {!quizStarted && !complete && (
                    <div>
                      <p className="eyebrow">Start here</p>
                      <h3 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-.02em] text-[#17202d] md:text-[38px]">
                        How healthy is your Zoho setup?
                      </h3>
                      <p className="mt-5 max-w-[580px] text-[15px] leading-7 text-[#64748b]">
                        This indicative assessment looks at the foundations of a high-performing Zoho
                        environment. Your answers stay in your browser and no contact details are required.
                      </p>
                      <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {[
                          ["shield", "Private by design", "No data is submitted"],
                          ["spark", "Useful guidance", "Clear next steps"],
                        ].map(([icon, title, text]) => (
                          <div className="rounded-xl border border-[#e7e2dc] bg-[#faf8f5] p-4" key={title}>
                            <Icon name={icon as IconName} className="h-5 w-5 text-[#a72049]" />
                            <p className="mt-3 text-sm font-bold text-[#222429]">{title}</p>
                            <p className="mt-1 text-xs text-[#777]">{text}</p>
                          </div>
                        ))}
                      </div>
                      <button className="button-primary mt-8 min-h-[52px] px-7" onClick={startQuiz}>
                        Begin assessment
                        <Icon name="arrow" />
                      </button>
                      <p className="mt-4 text-xs text-[#8a8a8a]">Takes approximately 60 seconds</p>
                    </div>
                  )}

                  {quizStarted && (
                    <div>
                      <div className="mb-10">
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.12em]">
                          <span className="text-[#a72049]">Question {step + 1}</span>
                          <span className="text-[#8a8a8a]">{questions.length} total</span>
                        </div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#eeeae5]">
                          <div
                            className="h-full rounded-full bg-[#a72049] transition-all duration-300"
                            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                          />
                        </div>
                      </div>
                      <fieldset>
                        <legend className="text-[26px] font-semibold leading-tight tracking-[-.02em] text-[#17202d] md:text-[32px]">
                          {questions[step].question}
                        </legend>
                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                          {questions[step].options.map(([title, help], index) => (
                            <label
                              className={`quiz-option ${selected === index ? "quiz-option--selected" : ""}`}
                              key={title}
                            >
                              <input
                                className="sr-only"
                                type="radio"
                                name={`question-${step}`}
                                checked={selected === index}
                                onChange={() => setSelected(index)}
                              />
                              <span className="flex items-start justify-between gap-3">
                                <span>
                                  <span className="block text-sm font-bold text-[#252832]">{title}</span>
                                  <span className="mt-1 block text-xs leading-5 text-[#707887]">{help}</span>
                                </span>
                                <span className="option-check mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#d7d3cd] text-white">
                                  <Icon name="check" className="h-3 w-3" />
                                </span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <div className="mt-8 flex items-center justify-between gap-4">
                        <button
                          className="text-sm font-semibold text-[#6d7480] underline decoration-[#c8c4be] underline-offset-4"
                          onClick={resetQuiz}
                        >
                          Start over
                        </button>
                        <button
                          className="button-primary min-h-[50px] px-6 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                          disabled={selected === null}
                          onClick={nextQuestion}
                        >
                          {step === questions.length - 1 ? "View results" : "Continue"}
                          <Icon name="arrow" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {complete && (
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#edf7f1] text-[#26724b]">
                          <Icon name="check" className="h-6 w-6" />
                        </span>
                        <p className="eyebrow">Assessment complete</p>
                      </div>
                      <h3 className="mt-6 text-[30px] font-semibold leading-tight tracking-[-.02em] text-[#17202d] md:text-[38px]">
                        Your setup has a solid base — with room to perform better.
                      </h3>
                      <p className="mt-4 text-[15px] leading-7 text-[#64748b]">
                        Based on your answers, focus first on automation consistency, data quality, and
                        team adoption. A structured review could uncover several quick wins.
                      </p>
                      <div className="mt-7 grid gap-3 sm:grid-cols-3">
                        {["Automation", "Data quality", "Adoption"].map((item, index) => (
                          <div className="rounded-xl border border-[#e5ded6] p-4" key={item}>
                            <p className="text-xs text-[#777]">{item}</p>
                            <p className="mt-1 text-sm font-bold text-[#a72049]">
                              {index === 1 ? "Review" : "Opportunity"}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a className="button-primary min-h-[50px] px-6" href="#contact">
                          Talk to a Zoho expert
                          <Icon name="arrow" className="h-4 w-4" />
                        </a>
                        <button className="button-secondary min-h-[50px] px-6" onClick={resetQuiz}>
                          <Icon name="refresh" className="h-4 w-4" />
                          Retake check
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-5 text-center text-xs leading-5 text-[#8a8a8a]">
              This is an indicative assessment, not a technical audit. No information is stored.
            </p>
          </div>
        </section>

        <section className="bg-[#f3eee8] py-20 md:py-28">
          <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
              <div>
                <p className="eyebrow">Why it matters</p>
                <h2 className="mt-3 text-[34px] font-semibold leading-tight tracking-[-.025em] text-[#17202d] md:text-[44px]">
                  Small gaps can quietly slow down your whole business.
                </h2>
                <p className="mt-5 text-[15px] leading-7 text-[#64748b]">
                  The right improvements make Zoho easier to use, easier to trust, and easier to scale.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {opportunities.map((item, index) => (
                  <article className="group rounded-2xl border border-[#e2dad1] bg-white p-6 transition-transform duration-300 hover:-translate-y-1" key={item.title}>
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f7e9ed] text-[#a72049]">
                        <Icon name={item.icon} />
                      </span>
                      <span className="text-xs font-bold text-[#b7aea6]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-8 text-xl font-semibold text-[#222429]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#6d7480]">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28" id="contact">
          <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="relative overflow-hidden rounded-[24px] bg-[#171d29] px-6 py-12 md:px-14 md:py-16">
              <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/[0.07]" />
              <div className="absolute -right-2 -top-12 h-56 w-56 rounded-full border border-white/[0.07]" />
              <div className="relative flex flex-col justify-between gap-9 lg:flex-row lg:items-center">
                <div className="max-w-[680px]">
                  <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d889a2]">A healthier Zoho setup starts here</p>
                  <h2 className="mt-4 text-[32px] font-semibold leading-tight tracking-[-.025em] text-white md:text-[44px]">
                    Ready to turn your findings into practical improvements?
                  </h2>
                  <p className="mt-4 text-[15px] leading-7 text-[#b9c1ce]">
                    Our certified consultants will review your priorities and recommend the most effective next steps.
                  </p>
                </div>
                <a
                  className="button-primary min-h-[54px] shrink-0 self-start px-7 py-4 lg:self-auto"
                  href="mailto:info@zenithinnovations.net"
                >
                  Book a consultation
                  <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#10141d] pt-16 text-white">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr] lg:px-8">
          <div className="max-w-[360px]">
            <img className="w-[205px]" src={zenithLogo} alt="Zenith Innovation" />
            <p className="mt-6 text-sm leading-7 text-[#9fa8b6]">
              Strategic Zoho solutions designed to make your teams faster, smarter, and ready to scale.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold">Solutions</p>
            <ul className="mt-5 space-y-3 text-sm text-[#9fa8b6]">
              <li><a href="#">Zoho consulting</a></li>
              <li><a href="#">Implementation</a></li>
              <li><a href="#">Migration</a></li>
              <li><a href="#">Development</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold">Company</p>
            <ul className="mt-5 space-y-3 text-sm text-[#9fa8b6]">
              <li><a href="#">About us</a></li>
              <li><a href="#">Products</a></li>
              <li><a href="#">Insights</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold">Let’s talk</p>
            <a className="mt-5 block text-sm text-[#d889a2]" href="mailto:info@zenithinnovations.net">
              info@zenithinnovations.net
            </a>
            <p className="mt-3 text-sm text-[#9fa8b6]">+1 351 217 3441</p>
            <p className="mt-1 text-sm text-[#9fa8b6]">+92 51 614 2276</p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 text-xs text-[#7f8998] sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>© {new Date().getFullYear()} Zenith Innovations. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#">Privacy policy</a>
              <a href="#">Terms & conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const toolConfig = getToolConfig(window.location.pathname);
  return toolConfig ? <ToolPage config={toolConfig} /> : <HealthCheckPage />;
}

export default App;
