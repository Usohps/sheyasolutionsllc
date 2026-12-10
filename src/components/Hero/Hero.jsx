import avif640 from "../../assets/optimized/hero-640.avif";
import avif960 from "../../assets/optimized/hero-960.avif";
import avif1280 from "../../assets/optimized/hero-1280.avif";
import webp640 from "../../assets/optimized/hero-640.webp";
import webp960 from "../../assets/optimized/hero-960.webp";
import webp1280 from "../../assets/optimized/hero-1280.webp";
import WhatsAppButton from "../ui/WhatsAppButton";

const headline = "Rigorous research for academia and business.";
const sizes = "(min-width: 1024px) 46vw, 100vw";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16 md:pt-[4.5rem]"
    >
      <div aria-hidden="true" className="grid-backdrop absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] h-[760px] w-[760px] bg-[radial-gradient(closest-side,rgb(192_164_98/0.16),transparent)]"
      />

      <div className="container relative grid items-center gap-12 py-14 md:py-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <h1
            aria-label={headline}
            className="text-[clamp(2.25rem,1.2rem+5vw,4.25rem)] lg:text-[clamp(3rem,0.6rem+4vw,4.75rem)] leading-[1.02] tracking-[-0.02em]"
          >
            {headline.split(" ").map((word, i) => (
              <span key={i} aria-hidden="true">
                <span className="hero-word">
                  <span style={{ "--i": i }}>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>

          <p
            className="hero-fade mt-7 max-w-[34rem] text-lg"
            style={{ "--d": "650ms" }}
          >
            Sheya Solutions LLC is building a transformative business that aims
            to redefine the landscape of academic and business research. We
            provide high-quality research consultancy tailored to academic
            institutions, researchers and businesses around the world.
          </p>

          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            style={{ "--d": "800ms" }}
          >
            <WhatsAppButton className="w-full sm:w-auto" />
            <a href="#pricing" className="btn btn-ghost w-full sm:w-auto">
              See packages and pricing
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[640px] lg:mx-0">
          <div
            aria-hidden="true"
            className="hero-fade absolute inset-0 rounded-[1.75rem] border border-gold/40 [translate:12px_12px] sm:rounded-[2.25rem] sm:[translate:20px_20px]"
            style={{ "--d": "900ms" }}
          />
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-32px_rgb(0_0_0/0.6)] ring-1 ring-line sm:rounded-[2.25rem]">
            <div className="hero-photo relative aspect-[7/5] bg-surface">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${avif640} 640w, ${avif960} 960w, ${avif1280} 1280w`}
                  sizes={sizes}
                />
                <img
                  src={webp960}
                  srcSet={`${webp640} 640w, ${webp960} 960w, ${webp1280} 1280w`}
                  sizes={sizes}
                  width="1280"
                  height="905"
                  alt="A group of students celebrating together in a library"
                  fetchpriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/[0.45] via-transparent to-transparent"
              />
            </div>
          </div>

          <div
            className="hero-fade absolute bottom-6 left-[-0.25rem] sm:bottom-10 sm:left-[-1.5rem]"
            style={{ "--d": "1300ms" }}
          >
            <div className="float panel !rounded-2xl backdrop-blur-md">
              <div className="panel-body flex items-center gap-3 px-4 py-3 sm:px-5">
                <span className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                  600+
                </span>
                <span className="text-sm leading-tight text-ink">
                  projects and
                  <br />
                  businesses served
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
