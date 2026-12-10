import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../../assets/optimized/logo-112.webp";
import { WHATSAPP_URL } from "../../utils/whatsapp";

const pageLinks = [
  { title: "Services", link: "#services" },
  { title: "Pricing", link: "#pricing" },
  { title: "Testimonials", link: "#testimonials" },
  { title: "Blog", link: "#blog" },
];

const contactLinks = [
  { title: "Chat on WhatsApp", link: WHATSAPP_URL },
  { title: "Read us on Medium", link: "https://medium.com/@sheyasolutionsllc" },
];

const socials = [
  {
    name: "Instagram",
    Icon: FaInstagram,
    link: "https://www.instagram.com/sheyasolutionsllc?igsh=ODI2NmE4dno1cjNx",
  },
  {
    name: "Facebook",
    Icon: FaFacebook,
    link: "https://www.facebook.com/profile.php?id=61568394731616&mibextid=ZbWKwL",
  },
  {
    name: "LinkedIn",
    Icon: FaLinkedin,
    link: "https://www.linkedin.com/company/sheya-solutions-llc/",
  },
  {
    name: "X",
    Icon: FaXTwitter,
    link: "https://x.com/sheyasolutions?t=n7_Z5CJx4KKxQuhbZBxZnw&s=09",
  },
];

const LinkList = ({ title, links, external }) => (
  <div>
    <h2 className="font-sans text-sm font-normal text-muted">{title}</h2>
    <ul className="mt-4 space-y-3">
      {links.map(({ title, link }) => (
        <li key={title}>
          <a
            href={link}
            className="link-line"
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="container grid gap-12 py-16 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,3fr)]">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <img
              src={logo}
              alt=""
              width="48"
              height="48"
              loading="lazy"
              className="h-12 w-12 rounded-full"
            />
            <span className="font-display text-xl font-semibold text-ink">
              Sheya Solutions LLC
            </span>
          </a>
          <p className="mt-5 max-w-sm">
            We pride ourselves on making quality education and research
            accessible to the world, at your fingertips.
          </p>
          <p className="mt-3 font-display font-medium text-gold">
            If there is a will, there is success.
          </p>
          <ul className="mt-7 flex items-center gap-1">
            {socials.map(({ name, Icon, link }) => (
              <li key={name}>
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Sheya Solutions on ${name}`}
                  className="grid h-11 w-11 place-items-center text-xl text-ink transition-colors duration-200 hover:text-gold"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <LinkList title="On this page" links={pageLinks} />
        <LinkList title="Contact" links={contactLinks} external />
      </div>

      <div className="border-t border-line">
        <div className="container flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Sheya Solutions LLC</p>
          <p>
            Developed by{" "}
            <a
              href="https://Usohps.github.io/"
              target="_blank"
              rel="noreferrer"
              className="link-line !font-normal !text-muted hover:!text-gold"
            >
              CozyDev Group
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
