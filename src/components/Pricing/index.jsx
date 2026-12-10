import iconData from "../../assets/optimized/icon-data.png";
import iconTutoring from "../../assets/optimized/icon-tutoring.png";
import iconWriting from "../../assets/optimized/icon-writing.png";
import Reveal from "../ui/Reveal";
import WhatsAppButton from "../ui/WhatsAppButton";

const packages = [
  {
    name: "Advanced data analysis",
    icon: iconData,
    items: [{ label: "Discussion and dissertation", ngn: "50,000", usd: "40" }],
  },
  {
    name: "Academic online tutoring",
    icon: iconTutoring,
    items: [
      { label: "Online classes, 12 weeks", ngn: "500,000", usd: "600" },
      { label: "Online classes, 7 weeks", ngn: "300,000", usd: "450" },
    ],
  },
  {
    name: "Academic writing",
    icon: iconWriting,
    items: [
      { label: "Essay writing", ngn: "40,000", usd: "30", unit: "per page" },
      { label: "PowerPoint presentation", ngn: "70,000", usd: "50" },
      {
        label: "Literature review",
        ngn: "30,000",
        usd: "20",
        unit: "per page",
      },
    ],
  },
];

// Feeds the pointer position to the CSS glow on each panel.
const trackPointer = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="section border-y border-line bg-surface/60"
    >
      <div className="container">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="section-title">Packages and pricing</h2>
            <p className="mt-5 max-w-xl text-lg">
              Every package comes with a free 30-minute consultation. Book a
              session and we will work out what you need.
            </p>
          </div>
          <WhatsAppButton
            className="self-start lg:self-auto"
            message="Hi, I'd like to book a free 30-minute consultation with Sheya Solutions LLC."
          >
            Book a free consultation
          </WhatsAppButton>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages.map(({ name, icon, items }, i) => (
            <Reveal
              key={name}
              delay={i * 90}
              className={`card ${
                i === packages.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="panel">
                <div
                  onPointerMove={trackPointer}
                  className="panel-body glow flex flex-col p-5 min-[380px]:p-6 sm:p-8 lg:p-6 xl:p-8"
                >
                  <div className="flex items-center gap-4">
                    <span className="card-icon icon-tile">
                      <span
                        aria-hidden="true"
                        className="icon-mask h-8 w-8 text-gold"
                        style={{ "--icon": `url(${icon})` }}
                      />
                    </span>
                    <h3 className="text-xl leading-tight">{name}</h3>
                  </div>

                  <dl className="mt-7">
                    {items.map(({ label, ngn, usd, unit }) => (
                      <div key={label} className="border-t border-line py-5">
                        <dt className="text-[0.9375rem] text-muted">{label}</dt>
                        <dd className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-display text-[1.875rem] font-semibold leading-none tabular-nums text-ink">
                            <span className="mr-1.5 text-sm font-medium text-gold">
                              NGN
                            </span>
                            {ngn}
                          </span>
                          <span className="text-[0.9375rem] text-muted">
                            ${usd} equivalent{unit ? `, ${unit}` : ""}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto border-t border-line pt-6">
                    <WhatsAppButton
                      message={`Hi, I'd like to ask about the ${name.toLowerCase()} package.`}
                      className="btn-ghost btn-sm w-full"
                    >
                      Ask about this package
                    </WhatsAppButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
