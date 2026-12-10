import Reveal from "../ui/Reveal";
import WhatsAppButton from "../ui/WhatsAppButton";

const Contact = () => {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="panel !rounded-[2rem]">
          <div className="panel-body relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -right-24 h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgb(192_164_98/0.3),transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-40 h-[460px] w-[460px] bg-[radial-gradient(closest-side,rgb(192_164_98/0.12),transparent)]"
            />
            <div
              aria-hidden="true"
              className="grid-backdrop pointer-events-none absolute inset-0 opacity-60"
            />
            <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-[clamp(2rem,1.2rem+3.6vw,3.75rem)] leading-[1.05] tracking-[-0.02em]">
                  Tell us what you are working on.
                </h2>
                <p className="mt-5 text-lg">
                  The first 30 minutes of consultation are free.
                </p>
              </div>
              <WhatsAppButton className="w-full shrink-0 sm:w-auto" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
