import { useState } from "react";
import Reveal from "../ui/Reveal";

const testimonials = [
  {
    name: "David Calathan",
    role: "Student, New York",
    text: "I was struggling with my math coursework, but Sheya Solutions' online tutoring helped me grasp the concepts quickly. My tutor was patient, knowledgeable and gave me personalized attention. I highly recommend their services.",
  },
  {
    name: "David Osita",
    role: "Student, Nigeria",
    text: "Sheya Solutions' online tutoring helped me improve my grades significantly. My tutor identified the areas where I needed to improve and gave me targeted support. I'm now more confident in my academic abilities, thanks to their expert guidance.",
  },
  {
    name: "Mary Smith",
    role: "Researcher, Canada",
    text: "I was impressed with the research paper Sheya Solutions delivered. The writer showed in-depth knowledge of the topic, and the paper was well structured and free of errors. I highly recommend their academic writing services.",
  },
  {
    name: "Pius Love",
    role: "Student, New Jersey",
    text: "Sheya Solutions' academic writing services are top-notch. They delivered my essay on time, and their support team was responsive and helpful throughout. I appreciate their commitment to quality and customer satisfaction.",
  },
];

const Testimonial = () => {
  const [active, setActive] = useState(0);
  const next = () => setActive((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">What our clients say</h2>
        </Reveal>

        <Reveal
          delay={100}
          className="quotes mt-12 grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-8"
        >
          <div className="panel">
            <div className="panel-body p-7 sm:p-10 lg:p-12">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-0 select-none font-display text-[9rem] leading-none text-gold/[0.14] sm:right-10 sm:text-[12rem]"
              >
                ”
              </span>
              {/* All quotes share one grid cell, so the height never jumps. */}
              <div className="relative grid">
                {testimonials.map(({ name, role, text }, i) => (
                  <figure
                    key={name}
                    id={`quote-${i}`}
                    role="tabpanel"
                    aria-labelledby={`quote-tab-${i}`}
                    aria-hidden={i !== active}
                    className={`col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-out ${
                      i === active
                        ? "opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <blockquote className="font-display text-[clamp(1.25rem,0.95rem+1.4vw,2rem)] font-medium leading-[1.35] text-ink">
                      “{text}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#dcc68e] to-[#a98d4d] font-display text-lg font-semibold text-dark"
                      >
                        {name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <span>
                        <span className="block font-display font-semibold text-ink">
                          {name}
                        </span>
                        <span className="block text-sm text-muted">{role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Client testimonials"
            className="grid gap-2 self-start sm:grid-cols-2 lg:grid-cols-1"
          >
            {testimonials.map(({ name, role }, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                id={`quote-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`quote-${i}`}
                onClick={() => setActive(i)}
                className={`relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition-[background-color,border-color,color] duration-300 ${
                  i === active
                    ? "border-gold/40 bg-primary/10 text-ink"
                    : "border-line text-muted hover:border-gold/30 hover:text-ink"
                }`}
              >
                <span className="block font-display text-lg font-semibold">
                  {name}
                </span>
                <span className="block text-sm">{role}</span>
                {i === active && (
                  <span
                    key={active}
                    aria-hidden="true"
                    onAnimationEnd={next}
                    className="quote-timer absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonial;
