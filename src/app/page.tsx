"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-foreground px-4 sm:px-6 md:px-8 lg:px-12">
      {/* Top Section */}
      <section className="w-full max-w-4xl text-center pt-30 pb-20">
        <motion.h1
          className="text-5xl font-bold tracking-wide text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I&apos;m <span className="text-blue-400">David Varela</span>
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          I’m a <span className="font-semibold" style={{ color: "#51a2ff" }}>Technology Lead</span> at{" "}
          <span className="font-bold" style={{ color: "#51a2ff" }}>Merlin Entertainments</span>, shaping the technology vision behind{" "}
          <span className="font-semibold">140+ global attraction and accommodation websites</span>. I help lead the evolution of our{" "}
          <span className="font-semibold">booking platforms and Single Web Platform (SWP)</span>, ensuring they are{" "}
          <span className="font-semibold">scalable, high-performing, and commercially impactful</span>.
          <br /><br />
          With a background in <span className="font-semibold">frontend engineering, ecommerce architecture, and digital platforms</span>, I work across strategy and delivery{" "}
          <span className="font-semibold">leading teams, setting engineering standards, and aligning technology with business goals</span>. I’m passionate about{" "}
          <span className="font-semibold">building platforms that scale, empowering engineers, and creating seamless digital guest experiences</span>.
        </motion.p>

        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Link href="/contact">
            <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg shadow-md transition" aria-label="Contact David Varela">
              Contact Me
            </button>
          </Link>
        </motion.div>

      </section>

      {/* Portfolio Preview section */}
      <section className="w-full max-w-4xl" aria-labelledby="work-experience-heading">
        <h2 id="work-experience-heading" className="text-3xl font-bold text-center text-white">Work Experience</h2>
        <p className="text-gray-400 text-center mt-2">A snapshot of my career journey and projects.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <motion.div
            className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition flex flex-col items-center text-center"
            whileHover={{ scale: 1.05 }}
            role="region"
            aria-labelledby="merlin-title"
          >
            {/* White logo on dark card */}
            <Image
              src="/assets/logo-white.webp"
              alt="Merlin Entertainments logo"
              width={70}
              height={30}
              className="mb-4"
              priority
            />

            <h3 id="merlin-title" className="text-xl font-semibold text-no-theme">
              Technology Lead
            </h3>

            <p className="text-lg font-bold text-blue-400">Merlin Entertainments</p>
            <p className="text-gray-400 mt-1 text-sm">2025 — Present</p>

            <p className="text-gray-400 mt-2 text-sm">
              Leading technology strategy and engineering standards across 140+ global attraction & accommodation sites.
            </p>

            <ul className="mt-3 text-sm text-gray-400 text-left space-y-1">
              <li>✅ Owns booking platforms and our Single Web Platform (SWP) for scalable, consistent delivery.</li>
              <li>✅ Sets FE/BE standards, code quality, CI/CD and observability practices.</li>
              <li>✅ Partners with product & SEO to drive KPIs through experimentation and performance improvements.</li>
              <li>✅ Mentors engineers and leads cross-functional squads to ship measurable outcomes.</li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition flex flex-col items-center text-center"
            whileHover={{ scale: 1.05 }}
            role="region"
            aria-labelledby="dr-martens-title"
          >
            <Image 
              src="/assets/drm-logo-mobile.svg" 
              alt="Dr. Martens Logo" 
              width={96}
              height={40}
              className="w-24 h-auto mb-4" 
            />
            <h3 id="dr-martens-title" className="text-xl font-semibold text-no-theme">Lead Frontend Engineer</h3>
            <p className="text-lg font-bold" style={{ color: "#FEDB02" }}>Dr. Martens</p>
            <p className="text-gray-400 mt-1 text-sm">2023 - 2025</p>
            <p className="text-gray-400 mt-2 text-sm">
              Progressed from <span className="font-semibold" style={{ color: "#FEDB02" }}>Senior</span> to <span className="font-semibold" style={{ color: "#FEDB02" }}>Lead Frontend Engineer</span>,
              driving technical innovation and team growth.
            </p>

            <ul className="mt-3 text-sm text-gray-400 text-left">
              <li>✅ Mentored junior developers, boosting team efficiency.</li>
              <li>✅ Led key projects: global header revamp, rebrand, React migration.</li>
              <li>✅ Improved Core Web Vitals & accessibility.</li>
            </ul>

            <ul className="mt-3 text-sm text-gray-400 text-left">
              <li>🚀 Managed & upskilled frontend team, fostering innovation.</li>
              <li>🚀 Led the Frontend Guild, Dev Days, and process improvements.</li>
              <li>🚀 Spearheaded full website revamp, React transition, and team growth.</li>
            </ul>
          </motion.div>

        </div>

        <div className="text-center mt-4">
          <Link 
            href="/work-experience" 
            className="inline-block px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg shadow-md transition"
            aria-label="Learn more about my work experience"
          >
            View more
          </Link>
        </div>
      </section>

      {/* Skills section */}
      <section className="w-full max-w-4xl py-16" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="text-3xl font-bold text-center text-white">Skills</h2>
      <p className="text-gray-400 text-center mt-2">A fun mix of technical & leadership skills.</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {[
          "Leadership",
          "React, Vue.js & JavaScript",
          "Technical Strategy",
          "Project Management",
          "Team Building & Mentorship",
          "Strong Communication",
          "Collaboration & Stakeholder Management",
          "QA & Performance Optimisation",
          "Architectural Decision-Making",
          "Expertise in UI/UX",
          "Agile Methodologies",
          "Problem Solving",
        ].map((skill, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 p-3 rounded-lg shadow-md text-center text-white font-semibold text-sm transition-all transform hover:scale-110 hover:bg-white hover:text-gray-900 focus:outline-none focus:ring-4 focus:ring-white"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            tabIndex={0}
            role="button"
            aria-label={`Skill: ${skill}`}
          >
            {skill}
          </motion.div>
        ))}
      </div>
      </section>
    </main>
  );
}
