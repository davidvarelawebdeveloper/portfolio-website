"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "Leadership Training",
    subtitle: "Ongoing (People Unboxed)",
    details: "A comprehensive leadership training program focused on effective management, communication, and team motivation strategies. Covers agile leadership principles and real-world case studies."
  },
  {
    title: "Managers Essentials Programme",
    subtitle: "People Unboxed",
    details: "An in-depth course covering essential managerial skills, including conflict resolution, performance management, and strategic decision-making."
  },
  {
    title: "SAFe 5 Agile Scrum Master",
    subtitle: "Certified",
    details: "Certified in SAFe 5 Agile framework, mastering Scrum principles, facilitating team interactions, and driving Agile transformation within an enterprise."
  },
  {
    title: "SAFe 5 Agilist",
    subtitle: "Certified",
    details: "Expertise in Lean-Agile principles, value stream management, and enterprise agility strategies."
  },
  {
    title: "Digital Accessibility Foundations",
    subtitle: "Certified",
    details: "Deep knowledge of web accessibility standards (WCAG), inclusive design principles, and tools to improve accessibility compliance."
  }
];

const interests = [
  { title: "Boxing Exercise", icon: "🥊", effect: { x: [0, 20, -20, 0] } },
  { title: "Drone Flying", icon: "🚁", effect: { y: [-10, 10, -10] } },
  { title: "Motorbike Riding", icon: "🏍️", effect: { x: [-30, 30, -30] } },
  { title: "Travelling", icon: "✈️", effect: { rotate: [0, 10, -10, 0] } },
  { title: "Financial Markets", icon: "📈", effect: { scale: [1, 1.2, 1] } },
  { title: "Supporting Startups", icon: "🚀", effect: { y: [0, -20, 0] } }
];

export default function CertificationsInterests() {
  const [flipped, setFlipped] = useState(Array(certifications.length).fill(false));

  const toggleFlip = (index: number) => {
    setFlipped((prev) => {
      const newFlipped = [...prev];
      newFlipped[index] = !newFlipped[index];
      return newFlipped;
    });
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4 sm:px-6 md:px-8 lg:px-12">  
      <section className="w-full max-w-4xl text-center pt-30 pb-20 px-6" aria-labelledby="certs-interests-heading">
        <motion.h1
          id="certs-interests-heading"
          className="text-4xl font-bold tracking-wide text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Certifications & Interests
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
        Below, you&apos;ll find my certifications with interactive flip cards revealing more details, along with my interests, each brought to life with subtle animations!
        </motion.p>
      </section>

      {/* Certifications Section */}
      <section className="w-full max-w-5xl" aria-labelledby="certifications-heading">
        <h2 id="certifications-heading" className="text-2xl font-semibold mb-4 text-left text-white">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              onClick={() => toggleFlip(index)}
              className="relative cursor-pointer rounded-xl shadow-md p-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white transform perspective-1000 h-40 flex items-center justify-center"
              role="button"
              aria-label={`Click to flip certification card for ${cert.title}`}
              tabIndex={0}
            >
              <motion.div
                animate={{ rotateY: flipped[index] ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex flex-col items-center justify-center w-full h-full backface-hidden"
                style={{ transformStyle: "preserve-3d" }}
              >
                {!flipped[index] ? (
                  <>
                    <h2 className="text-lg font-semibold text-center">{cert.title}</h2>
                    <p className="text-sm opacity-90 text-center">{cert.subtitle}</p>
                    <p className="text-gray-400 text-sm text-white mt-4">{flipped[index] ? "" : "Click to view more"}</p>
                  </>
                ) : (
                  <div className="text-center w-full p-4" style={{ transform: "rotateY(180deg)" }} role="region" aria-live="polite">
                    <p className="text-sm">{cert.details}</p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interests Section */}
      <section className="w-full max-w-5xl" aria-labelledby="interests-heading">
        <h2 id="interests-heading" className="text-2xl font-semibold mb-4 text-left text-white pt-20">Interests</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 pb-20">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 rounded-xl bg-gradient-to-r from-yellow-400 to-red-400 text-white shadow-lg text-lg"
              role="region"
              aria-labelledby={`interest-${index}`}
            >
              <motion.div 
                animate={interest.effect}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl mb-2"
                aria-label={`Icon representing ${interest.title}`}
              >
                {interest.icon}
              </motion.div>
              <p>{interest.title}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
