import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AppRoutes } from "../../../utils/route";
import { Button } from "../../../components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Abstract cluster of squares echoing the logo's pixel-block "B" mark —
// a brand mark rather than a specific product's UI, since the hero speaks
// for Boltnex as a whole, not just BQueue.
const squares = [
  { x: 40, y: 20, size: 56, opacity: 0.95 },
  { x: 118, y: 6, size: 26, opacity: 0.45 },
  { x: 168, y: 56, size: 42, opacity: 0.7 },
  { x: 34, y: 108, size: 20, opacity: 0.3 },
  { x: 232, y: 24, size: 16, opacity: 0.25 },
  { x: 206, y: 128, size: 64, opacity: 0.85 },
  { x: 86, y: 178, size: 34, opacity: 0.55 },
  { x: 280, y: 96, size: 22, opacity: 0.4 },
  { x: 148, y: 216, size: 46, opacity: 0.65 },
  { x: 258, y: 218, size: 18, opacity: 0.3 },
  { x: 8, y: 196, size: 14, opacity: 0.2 },
  { x: 316, y: 166, size: 28, opacity: 0.45 },
];

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-12 max-lg:px-8 max-md:px-6 pt-24 pb-16">
      <motion.div
        className="flex justify-between items-center gap-x-10 max-xl:flex-col max-xl:gap-y-14"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        {/* LEFT — copy */}
        <article className="basis-1/2 max-xl:basis-full max-xl:text-center">
          <div className="max-w-xl max-xl:mx-auto">
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-6xl max-xl:text-5xl max-md:text-4xl font-semibold leading-[1.1] tracking-tight text-black"
            >
              Building software that removes operational friction from service businesses.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-6 text-lg max-md:text-base text-black/60 leading-relaxed"
            >
              We create intelligent business software that simplifies daily
              operations, automates repetitive work and helps businesses
              deliver better customer experiences.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex items-center gap-x-4 mt-10 max-xl:justify-center max-md:flex-col max-md:w-full max-md:gap-y-3"
            >
              <Link to={AppRoutes.bqueue} className="max-md:w-full">
                <Button className="max-md:w-full">Explore BQueue</Button>
              </Link>
              <Link to={AppRoutes.aboutUs} className="max-md:w-full">
                <Button variant="secondary" className="max-md:w-full">
                  Learn About Boltnex Technology
                </Button>
              </Link>
            </motion.div>
          </div>
        </article>

        {/* RIGHT — visual */}
        <motion.article
          variants={fadeUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="basis-1/2 max-xl:basis-full flex justify-center items-center relative w-full max-w-md"
        >
          <div
            aria-hidden
            className="absolute -inset-10 rounded-full bg-gradient-to-br from-bolts-blue/25 via-bolts-blue/10 to-transparent blur-2xl"
          />
          <motion.div
            aria-hidden
            className="relative w-full max-w-[360px] aspect-square"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } } }}
          >
            {squares.map((square, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.6 },
                  visible: { opacity: square.opacity, scale: 1 },
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute bg-bolts-blue rounded-[24%]"
                style={{
                  left: square.x,
                  top: square.y,
                  width: square.size,
                  height: square.size,
                }}
              />
            ))}
          </motion.div>
        </motion.article>
      </motion.div>
    </section>
  );
};

export default Hero;
