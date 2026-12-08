import { motion } from "framer-motion";

const FutureVision = () => {
  return (
    <section className="py-16 max-md:py-12 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.6 }}
        className="text-black/50 text-sm max-w-md mx-auto"
      >
        BQueue is our first product, not our last. We're building Boltnex to
        remove operational friction wherever we find it, one product at a
        time.
      </motion.p>
    </section>
  );
};

export default FutureVision;
