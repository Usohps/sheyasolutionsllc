import iconResearch from "../../assets/optimized/icon-research.png";
import iconData from "../../assets/optimized/icon-data.png";
import iconTutoring from "../../assets/optimized/icon-tutoring.png";
import iconWriting from "../../assets/optimized/icon-writing.png";
import Reveal from "../ui/Reveal";
import WhatsAppButton from "../ui/WhatsAppButton";

const services = [
  {
    name: "High-quality research services",
    icon: iconResearch,
    description:
      "We deliver academic and business research that meets the varied needs of clients around the world. Our commitment to excellence means we consistently exceed expectations, and that is how we earn trust and loyalty.",
  },
  {
    name: "Advanced data analysis techniques",
    icon: iconData,
    description:
      "Cutting-edge data analysis makes our research findings more reliable and gives them more depth. It sets us apart from other consultancies and positions us as thought leaders in research.",
  },
  {
    name: "Academic online tutoring",
    icon: iconTutoring,
    description:
      "Proven, reliable tutoring and assignment help for students at every level, delivered online anywhere in the world. We guarantee a 100% success rate in your academic work, without the hurdles.",
  },
  {
    name: "Fail-proof academic writing services",
    icon: iconWriting,
    description:
      "Our experts are among the best at delivering tailored research papers, essays, resumes, business proposals and presentations. We keep your details and goals in mind at every step, so the whole process goes smoothly.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section relative [overflow-x:clip]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-1/3 h-[620px] w-[620px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(192_164_98/0.1),transparent)]"
      />
      <div className="container relative grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">Our services</h2>
          <p className="mt-5 max-w-md text-lg">
            A transformative business that aims to redefine the landscape of
            academic and business research.
          </p>
          <WhatsAppButton className="mt-8" />
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map(({ name, icon, description }, i) => (
            <Reveal as="li" key={name} delay={i * 80} className="card">
              <div className="panel">
                <div className="panel-body flex flex-col p-6 sm:p-7">
                  <span className="card-icon icon-tile">
                    <span
                      aria-hidden="true"
                      className="icon-mask h-8 w-8 text-gold"
                      style={{ "--icon": `url(${icon})` }}
                    />
                  </span>
                  <h3 className="mt-6 text-xl leading-snug">{name}</h3>
                  <p className="mt-3 text-[0.98rem]">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
