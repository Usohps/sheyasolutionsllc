import { FaArrowRight, FaMedium } from "react-icons/fa6";
import img1Small from "../../assets/optimized/blog1-640.webp";
import img1Large from "../../assets/optimized/blog1-1120.webp";
import img2Small from "../../assets/optimized/blog2-640.webp";
import img2Large from "../../assets/optimized/blog2-1120.webp";
import img3Small from "../../assets/optimized/blog3-640.webp";
import img3Large from "../../assets/optimized/blog3-1120.webp";
import Reveal from "../ui/Reveal";

const MEDIUM_URL = "https://medium.com/@sheyasolutionsllc";

const posts = [
  {
    image: [img3Small, img3Large],
    link: `${MEDIUM_URL}/learning-from-home-a-better-option-b8cfe0537055`,
    title: "Learning from home: a better option?",
    description:
      "Learning from home, also known as distance learning or homeschooling, has a long and evolving history. Here are some key events.",
  },
  {
    image: [img2Small, img2Large],
    link: `${MEDIUM_URL}/scaling-through-academic-journey-successfully-49aaf2a43217`,
    title: "Scaling through the academic journey successfully",
    description:
      "Every student dreams of reaching a point of academic ease and excellence, but a wish is never enough.",
  },
  {
    image: [img1Small, img1Large],
    link: `${MEDIUM_URL}/unlocking-the-key-to-career-growth-5560f8ce5c9b`,
    title: "Unlocking the key to your career growth",
    description:
      "After investing so much time and so many resources in your education, one question lingers on your mind.",
  },
];

const BlogsComp = () => {
  return (
    <section id="blog" className="section border-t border-line bg-surface/60">
      <div className="container">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">From our blog</h2>
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm"
          >
            <span className="btn-icon" aria-hidden="true">
              <FaMedium />
            </span>
            View all posts
          </a>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(({ image, link, title, description }, i) => (
            <Reveal
              as="article"
              key={title}
              delay={i * 90}
              className={`card ${
                i === posts.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="panel">
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-body group flex flex-col"
                >
                  <div className="m-2 overflow-hidden rounded-[1.125rem]">
                    <img
                      src={image[0]}
                      srcSet={`${image[0]} 640w, ${image[1]} 1120w`}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                      width="640"
                      height="360"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 min-[380px]:p-6 sm:p-7">
                    <h3 className="text-xl leading-snug transition-colors duration-300 group-hover:text-gold sm:text-[1.375rem]">
                      {title}
                    </h3>
                    <p className="mb-6 mt-3">{description}</p>
                    <span className="mt-auto flex items-center justify-between border-t border-line pt-5 font-display font-medium text-gold">
                      Read on Medium
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-dark"
                      >
                        <FaArrowRight className="text-sm transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </div>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogsComp;
