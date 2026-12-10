import { useEffect, useState } from "react";
import logo from "../../assets/optimized/logo-112.webp";
import DarkMode from "./DarkMode";
import WhatsAppButton from "../ui/WhatsAppButton";

const links = [
  { id: "services", name: "Services" },
  { id: "pricing", name: "Pricing" },
  { id: "testimonials", name: "Testimonials" },
  { id: "blog", name: "Blog" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "border-line bg-bg/[0.85] backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="container flex h-16 items-center justify-between gap-3 sm:gap-6 md:h-[4.5rem]">
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2.5 min-[380px]:gap-3"
          >
            <img
              src={logo}
              alt=""
              width="40"
              height="40"
              className="h-9 w-9 shrink-0 rounded-full min-[380px]:h-10 min-[380px]:w-10"
            />
            <span className="truncate font-display text-[0.9375rem] font-semibold text-ink min-[380px]:text-lg">
              Sheya Solutions
              <span className="hidden min-[380px]:inline"> LLC</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {links.map(({ id, name }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className="link-line text-[0.9375rem]"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center sm:gap-3">
            <DarkMode />
            <WhatsAppButton className="btn-sm hidden lg:inline-flex">
              Get in touch
            </WhatsAppButton>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center lg:hidden"
            >
              <span
                className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-out ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-out ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>
        <div className="scroll-progress absolute inset-x-0 bottom-[-1px] h-px bg-primary" />
      </header>

      <div
        id="mobile-menu"
        inert={open ? undefined : ""}
        className={`fixed inset-0 z-30 flex flex-col bg-bg px-5 pb-8 pt-24 transition-[opacity,visibility] duration-300 sm:px-8 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <ul>
            {links.map(({ id, name }, i) => (
              <li key={id} className="overflow-hidden border-b border-line">
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                  className={`block py-5 font-display text-3xl font-semibold text-ink transition-transform duration-500 ease-out ${
                    open ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppButton
          className="mt-auto w-full"
          onClick={() => setOpen(false)}
        >
          Get in touch
        </WhatsAppButton>
      </div>
    </>
  );
};

export default Navbar;
