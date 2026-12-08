import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AppRoutes } from "../../../utils/route";
import BQueueMockup from "../../../components/BQueueMockup";

const products = [
  {
    name: "BQueue",
    tagline: "Customer flow management for service businesses.",
    desc: "Live queues, real-time wait times, and one clear view for staff, so fewer customers walk away.",
    href: AppRoutes.bqueue,
  },
];

const Products = () => {
  return (
    <section className="py-24 max-lg:py-20 max-md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-semibold text-bolts-blue uppercase tracking-wide mb-3">
          Our products
        </p>
        <h2 className="text-4xl max-md:text-3xl font-semibold text-black">
          Built to remove friction, one product at a time
        </h2>
        <p className="mt-4 text-black/60 text-lg max-md:text-base">
          BQueue is where we started. It's the first of what we're building,
          not the whole of it.
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        {products.map((product) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Link
              to={product.href}
              className="group flex items-center justify-between gap-x-10 max-lg:flex-col max-lg:items-start max-lg:gap-y-8 rounded-3xl border border-black/5 bg-white shadow-sm p-10 max-md:p-6 transition-shadow duration-300 hover:shadow-md"
            >
              <div className="max-w-md">
                <p className="text-2xl font-semibold text-black">{product.name}</p>
                <p className="mt-2 text-bolts-blue font-medium">{product.tagline}</p>
                <p className="mt-3 text-black/60 leading-relaxed">{product.desc}</p>
                <span className="mt-6 inline-flex items-center gap-x-2 text-black font-semibold group-hover:text-bolts-blue transition-colors duration-200">
                  Learn more
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
              <div className="shrink-0">
                <BQueueMockup variant="compact" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;
