import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock, EyeOff, ClipboardList, UserX } from "lucide-react";
import { Button } from "../../components/ui/button";
import BQueueMockup from "../../components/BQueueMockup";
import { AppRoutes } from "../../utils/route";
import Features from "./component/features";

const outcomes = [
  "Fewer walkaways during busy periods",
  "Real-time visibility for customers, before they arrive",
  "One simple view for staff to manage flow",
];

const frictionPoints = [
  {
    icon: Clock,
    title: "Long queues and no-shows",
    desc: "Customers wait without knowing how long for, and walk away before they're seen.",
  },
  {
    icon: EyeOff,
    title: "No visibility into wait times",
    desc: "Neither the business nor the customer has a clear, real-time picture of service flow.",
  },
  {
    icon: ClipboardList,
    title: "Manual booking admin",
    desc: "Staff spend hours a week juggling calls, paper lists and spreadsheets instead of customers.",
  },
  {
    icon: UserX,
    title: "Walkaways during busy periods",
    desc: "Peak-time congestion quietly costs revenue that never gets tracked or recovered.",
  },
];

const roadmap = [
  "Customer flow optimisation",
  "Smart scheduling",
  "Operational automation",
  "Customer relationship management",
  "Business intelligence",
  "Workflow integrations",
];

const BQueue = () => {
  return (
    <div>
      {/* HERO / PITCH */}
      <section className="pt-32 pb-24 max-lg:pt-28 max-lg:pb-20 max-md:pt-24 max-md:pb-16 px-24 max-xl:px-10 max-md:px-5 flex items-center justify-between gap-x-16 max-xl:flex-col max-xl:gap-y-14">
        <motion.article
          className="basis-1/2 max-xl:basis-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold text-bolts-blue uppercase tracking-wide mb-3">
            Flagship product
          </p>
          <h1 className="text-5xl max-md:text-4xl font-semibold text-black">
            BQueue
          </h1>
          <p className="mt-3 text-2xl max-md:text-xl font-semibold text-bolts-blue">
            Stop waiting. Know your time.
          </p>

          <div className="mt-6 space-y-4 text-black/60 leading-relaxed max-w-xl">
            <p>
              BQueue is a customer flow management platform built for service
              businesses like barbers, salons and spas. Customers wait without
              knowing how long for, and staff manage that flow from memory and
              guesswork. That operational friction shows up as a worse
              customer experience and, eventually, as walked-away revenue.
            </p>
            <p>
              BQueue turns that guesswork into a live, transparent queue.
              Instead of waiting blind, customers see real-time status and
              estimated wait times before they arrive. Instead of managing
              chaos, the business gets one clear view of its own flow.
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-x-3">
                <CheckCircle2 className="w-5 h-5 text-bolts-blue shrink-0 mt-0.5" />
                <span className="text-black/80">{outcome}</span>
              </li>
            ))}
          </ul>

          <Link to={AppRoutes.contactUs}>
            <Button className="mt-9">Join Early Access</Button>
          </Link>
        </motion.article>

        <motion.article
          className="basis-[45%] max-xl:basis-full flex justify-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <BQueueMockup variant="full" />
        </motion.article>
      </section>

      {/* THE PROBLEM BQUEUE SOLVES */}
      <section className="bg-bolts-blue py-24 max-lg:py-20 px-24 max-xl:px-10 max-md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-4xl max-md:text-3xl font-semibold text-white"
          >
            The problem BQueue solves
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mt-4 text-white/70 text-lg max-md:text-base"
          >
            Service businesses lose time and customers to the same
            operational friction, every day.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-4 max-xl:grid-cols-2 max-sm:grid-cols-1 gap-5 mt-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {frictionPoints.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-2xl bg-white/10 border border-white/10 p-6 text-left"
            >
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-white font-semibold text-lg">{title}</p>
              <p className="mt-2 text-white/70 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* WHAT BQUEUE DOES */}
      <section className="py-24 max-md:py-16 px-24 max-xl:px-10 max-md:px-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-4xl max-md:text-3xl font-semibold text-black">
            What BQueue does
          </h2>
          <p className="mt-3 text-black/60 text-lg max-md:text-base">
            One product, built to remove friction at every step of the
            customer visit.
          </p>
        </motion.div>

        <Features />
      </section>

      {/* WHAT'S NEXT FOR BQUEUE */}
      <section className="py-16 max-md:py-12 px-24 max-xl:px-10 max-md:px-5 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-black/50 text-sm max-w-md mx-auto"
        >
          BQueue isn't simply a booking app. Here's what we're building toward
          next.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          className="flex flex-wrap justify-center gap-2.5 mt-5"
        >
          {roadmap.map((label) => (
            <motion.span
              key={label}
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-xs font-medium text-black/50 border border-black/10 rounded-full px-3.5 py-1.5"
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* CLOSING CTA */}
      <div className="px-24 max-xl:px-10 max-md:px-5 pb-24 max-md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-bolts-blue to-[#1f3fc7] px-16 py-20 max-lg:px-10 max-lg:py-16 max-md:px-6 max-md:py-12"
        >
          <div
            aria-hidden
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl"
          />
          <div className="relative flex justify-between items-center max-xl:flex-col max-xl:gap-y-8 max-xl:text-center">
            <h2 className="text-5xl max-xl:text-4xl max-md:text-3xl font-semibold text-white max-w-xl leading-tight">
              Ready to stop the wait?
            </h2>

            <div className="max-w-sm max-xl:max-w-lg">
              <p className="text-white/80 text-lg max-md:text-base leading-relaxed">
                Join our early access list and be the first to bring BQueue to
                your business.
              </p>
              <Link to={AppRoutes.contactUs}>
                <Button variant="white" className="mt-7">
                  Join Early Access
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BQueue;
