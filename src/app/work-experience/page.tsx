"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";

const experience = [
  {
  title: "Technology Lead",
  company: "Merlin Entertainments",
  years: "2025 - Present",
  color: "#4A90E2", // Merlin Blue
  details: [
    "Leading technology strategy across 140+ global attraction and accommodation websites, ensuring scalability, consistency, and commercial impact.",
    "Driving a 4-month proof of concept (POC) to increase revenue and conversion by forming a dedicated agile squad focused on rapid delivery, experiment-led improvements, and data-driven decision making.",
    "Defining engineering standards and best practices for frontend, backend, and platform development across Merlin’s digital ecosystem.",
    "Implementing observability and performance monitoring by spearheading Datadog adoption across booking platforms, running workshops, and aligning teams on logging, metrics, tracing, and alerting.",
    "Improving booking platforms for short-stay hotels and attractions by optimising APIs, enhancing system architecture, and preparing for future integration into mobile platforms such as Attractions.io.",
    "Collaborating with product, engineering, SEO, and commercial teams to align delivery with KPIs, ensuring technical delivery directly contributes to revenue, stability, and guest experience.",
    "Creating documentation and architectural mapping to identify bottlenecks, streamline delivery processes, and inform future technical roadmaps.",
    "Championing clean code, accessibility, performance optimisation, modular architecture, and sustainable scaling across all development teams."
  ],
},

  {
    title: "Lead Frontend Engineer",
    company: "Dr. Martens",
    years: "2024 - 2025", // changed from Present
    color: "#FEDB02",
    details: [
      "Managed a team of frontend developers, fostering a culture of collaboration, innovation, and continuous learning.",
      "Led the Frontend Guild and organised Dev Days to drive technical innovation, best practices, and knowledge-sharing across teams.",
      "Implemented a point-based capacity planning system, improving project estimations, sprint velocity, and workload distribution.",
      "Introduced a Pull Request checklist focusing on accessibility, performance, and code quality, ensuring high development standards.",
      "Spearheaded a full website revamp, leading the transition to React and upskilling the team to adopt modern frontend development practices.",
      "Managed developer growth using the SFIA framework, providing structured career development paths and skill progression plans.",
      "Drove cross-functional collaboration, working closely with product managers, designers, and backend engineers to align technical solutions with business objectives.",
      "Refined engineering processes and improved team efficiency by introducing documentation standards, enhancing onboarding workflows, and optimising sprint planning.",
      "Advocated for frontend excellence, improving CI/CD pipelines, reducing technical debt, and ensuring scalable, maintainable codebases.",
      "Developed strategies for performance optimisation, accessibility compliance, and SEO enhancements to improve user experience and Core Web Vitals.",
    ],
  },
  {
    title: "Senior Frontend Engineer",
    company: "Dr. Martens",
    years: "2023 - 2024",
    color: "#FEDB02",
    details: [
      "Supervised and mentored junior developers, improving team efficiency and fostering a culture of knowledge sharing and technical growth.",
      "Led multiple high-impact projects, including the global header revamp, full website rebrand, and a strategic migration from legacy architecture to React.",
      "Streamlined frontend development processes, introducing best practices and optimising CI/CD pipelines for improved collaboration and deployment efficiency.",
      "Worked cross-functionally with UX, design, and backend teams to refine frontend architecture, ensuring seamless performance and user experience.",
      "Implemented advanced accessibility techniques and frontend performance optimisations, significantly improving Core Web Vitals and enhancing overall website speed and usability.",
      "Drove innovation by evaluating and integrating modern technologies, ensuring Dr. Martens’ digital platforms remained scalable and forward-thinking."
    ],
  },
  {
    title: "Senior Frontend Engineer",
    company: "TJX Europe",
    years: "2021 - 2023",
    color: "#9C1C26",
    details: [
      "Developed Vue.js applications, implementing German locale functionality for seamless internationalisation across multiple European markets.",
      "Led the transition from legacy jQuery codebase to a modern, component-based Vue.js architecture, significantly improving maintainability and performance.",
      "Built a library of reusable Vue.js components, ensuring consistency, efficiency, and faster development cycles across various teams.",
      "Led code refactoring initiatives and conducted in-depth spike investigations, proactively addressing technical debt and optimising frontend performance.",
      "Ran frontend guild sessions, fostering collaboration, sharing best practices, and upskilling developers in modern JavaScript frameworks.",
      "Mentored junior developers, providing technical guidance, reviewing pull requests, and establishing coding standards to improve overall team efficiency.",
      "Worked closely with backend teams to optimise API integrations, enhancing data flow and improving application responsiveness and scalability."
    ],
  },
  {
    title: "Senior Frontend Engineer",
    company: "Cath Kidston",
    years: "2018 - 2020",
    color: "#E91E63",
    details: [
      "Sole frontend developer, owning all frontend work and making key technical decisions.",
      "Managed an external agency, acting as the main technical liaison, ensuring seamless collaboration and timely project delivery.",
      "Led a 9-month Salesforce migration, rebuilding the entire frontend with React & TypeScript, improving stability, scalability, and maintainability.",
      "Developed a structured frontend roadmap, driving A/B testing strategies to enhance user experience and performance.",
      "Worked closely with CRM, merchandising, and business teams to align frontend developments with key business objectives and customer engagement strategies.",
      "Ensured frontend stability and rapid responsiveness during the COVID-19 transition to 100% online operations, collaborating directly with leadership, including the CEO.",
      "Transitioned into a leadership role, mentoring junior developers and shaping technical direction, but company-wide redundancies prevented the opportunity from materialising."
    ],
  },

  {
    title: "Mid to Senior Frontend Developer",
    company: "QVC",
    years: "2016 - 2018",
    color: "#D32F2F",
    details: [
      "Led CMS migration to Adobe Experience Manager, enhancing performance and efficiency.",
      "Revamped WordPress blog, improving UX and content management using jQuery and vanilla JavaScript.",
      "Collaborated on developing a mobile app powered by Adobe Experience Manager (AEM).",
      "Worked with Monetate for A/B testing, optimising conversions and user engagement.",
      "Mentored junior developers, improving code quality and fostering team growth.",
      "Optimised frontend performance, ensuring faster load times and better accessibility.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    company: "Cordant Group",
    years: "2015 - 2016",
    color: "#4A90E2",
    details: [
      "Sole full-stack developer, working closely with stakeholders to design, develop, and refine business solutions.",
      "Built a web portal used by hundreds of cleaners across Arriva, Stagecoach, Metroline, First Bus, and more.",
      "Developed a reporting system for fleet cleanliness and maintenance, generating detailed analytical reports.",
      "Built the platform using PHP, HTML, CSS, JavaScript, LESS, and PHPMyAdmin.",
      "Integrated BT Cloud Phone APIs for call tracking and analysis in recruitment.",
      "Designed complex user permissions for different management levels.",
      "Applied Google services (Google Login, Material Design Lite, APIs, cloud servers) for workflow automation.",
      "Led training programmes, preparing documentation, video tutorials, and support materials.",
      "Developed a support page for real-time issue resolution and user feedback.",
    ],
  },
  {
    title: "Full Stack Web Developer & Co-Founder",
    company: "Deal Me Good",
    years: "2014 - 2015",
    color: "#27AE60",
    details: [
      "Co-founded Deal Me Good, a website and mobile app helping small businesses market services, promote deals, and engage with customers through a rewards scheme.",
      "Designed & built the platform from scratch, developing test websites for refinement.",
      "Led R&D, competitor analysis, and USP development.",
      "Developed the website using HTML, CSS, JavaScript, PHP, MySQL, and Java.",
      "Managed business setup, trademarks, and daily operations.",
      "Ran Google Ads, Facebook, and Twitter campaigns while optimising SEO.",
      "Designed branding materials, including logos and marketing assets.",
      "Recruited and managed a sales team.",
    ],
  },
];

const recommendations = [
  {
    name: "Helena Knightley",
    title: "Leader | Technology Product Ownership | Commercial Strategy | Ecommerce | DTC Innovation",
    company: "Dr Martens",
    recommendation:
      "David is a joy to work with his willingness to help, his exceptional problem solving and determination as well as a calm unflappability when under pressure. David was a an excellent mentor and leader to those around him and helping others was when he shone brightest. David was always positive and smiling and brought an energy into the office that was infectious. He is greatly missed at DMs and will be an asset wherever he goes next.",
  },
  {
    name: "Ivaylo Stoichkov",
    title: "Engineering Manager",
    company: "TKMaxx",
    recommendation:
      "David is an exceptionally skilled senior frontend engineer with a keen eye for detail and a strong analytical mindset. His ability to break down complex problems, find efficient solutions, and deliver high-quality code made a significant impact on our projects.",
  },
  {
    name: "Laura Bailey",
    title: "Head of E-Commerce",
    company: "Cath Kidston",
    recommendation:
      "David was a pleasure to work with. He’s a really creative developer with a can-do attitude. He works really collaboratively with Designers, as well as other key stakeholders and is good at communicating challenges and solutions.",
  },
  {
    name: "Guy Pakenham",
    title: "Managing Director",
    company: "Cordant Group",
    recommendation:
      "We had a need to develop a bespoke Reporting Portal and David embraced this challenge admirably. His enthusiasm and obvious technical know-how enabled us to deliver the project within budget and on time.",
  },
  {
    name: "Gareth Nichol",
    title: "Cloud Solutions Architect",
    company: "Cordant Group",
    recommendation:
      "David was a real pleasure to work with. His approach to new technologies and changing business requirements was refreshing.",
  },
  {
    name: "Vina Jesani",
    title: "Lead Digital Designer",
    company: "QVC",
    recommendation:
      "David's a very valuable and enthusiastic member of the team, always coming up with fresh ideas and working with the team to implement projects in the best possible way.",
  },
  {
    name: "Ceri Provis-Evans",
    title: "Creative Director",
    company: "Country Tipis",
    recommendation:
      "Highly recommend David as a developer, he managed to custom code an invoice on a relatively restrictive piece of software so it visually tied in with the rest of our documents. Always quick to respond and happy to help, would definitely use again.",
  },
  {
    name: "David O'Sullivan",
    title: "Business Owner",
    company: "London Storefront",
    recommendation:
      "I used David’s web developing services around five months ago, in which he was able to launch a fully functional website in under two months. The work was completed in the time frame I had requested, and he was transparent and clear what the cost was going to be.",
  },
];

export default function WorkExperience() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [api, setApi] = useState<CarouselApi | null>(null);

  useEffect(() => {
    if (!api) return;
  
    const handleSelect = () => {
      setActive(api.selectedScrollSnap());
    };
  
    api.on("select", handleSelect);
    
    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);  

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4 sm:px-6 md:px-8 lg:px-12">
      {/* Title */}
      <section className="w-full max-w-4xl text-center pt-30 pb-4" aria-labelledby="work-experience-heading">
        <motion.h1
          id="work-experience-heading"
          className="text-4xl font-bold tracking-wide"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Work Experience
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          A timeline of my professional journey, key projects, and leadership roles.
        </motion.p>
      </section>

      {/* Timeline section */}
      <section className="w-full max-w-4xl relative flex flex-col items-center" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="sr-only">Career Timeline</h2>  
        <div className="absolute w-1 bg-gray-600 h-full left-1/2 transform -translate-x-1/2"></div>
        {experience.map((job, index) => (
          <motion.div
            key={index}
            className={`relative flex w-full max-w-3xl items-center my-3 ${
              index % 2 === 0 ? "flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            role="region"
            aria-labelledby={`job-title-${index}`}
          >
            <div
              className={`absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center transition-all duration-300 ${
                expanded === index ? "opacity-0" : "opacity-100"
              }`}
            >
              <div
                className="w-6 h-6 rounded-full border-4 bg-white"
                style={{ backgroundColor: job.color, borderColor: "#fff" }}
              ></div>
            </div>

            <div
              className={`w-1/2 p-3 transition-all duration-300 ${
                expanded === index ? "w-full z-10 relative text-center" : "w-1/2"
              }`}
            >
              <div
                className="cursor-pointer bg-gray-800 p-6 rounded-lg shadow-lg relative z-20"
                onClick={() => setExpanded(expanded === index ? null : index)}
                role="button"
                aria-expanded={expanded === index ? "true" : "false"}
                aria-controls={`job-details-${index}`}
                aria-label={`Toggle job details for ${job.title} at ${job.company}`}
                tabIndex={0}
              >
                <div className={`flex items-center ${expanded === index ? "justify-center" : "justify-between"}`}>
                  {index % 2 === 0 ? (
                    <>
                      <motion.span
                        className="text-xl pr-4"
                        animate={{ rotate: expanded === index ? 180 : 0 }}
                      >
                        ◀
                      </motion.span>
                      <div
                        className={`${
                          expanded === index ? "text-center" : "text-left w-full pr-4"
                        }`}
                      >
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <p className="text-lg font-bold" style={{ color: job.color }}>
                          {job.company}
                        </p>
                        <p className="text-gray-400 text-sm">{job.years}</p>
                        <p className="text-gray-400 text-sm mt-2">{expanded === index ? "Click to view less" : "Click to view more"}</p>
                        </div>
                    </>
                  ) : (
                    <>
                      <div
                        className={`${
                          expanded === index ? "text-center" : "text-right w-full pl-4"
                        }`}
                      >
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <p className="text-lg font-bold" style={{ color: job.color }}>
                          {job.company}
                        </p>
                        <p className="text-gray-400 text-sm">{job.years}</p>
                        <p className="text-gray-400 text-sm mt-2">{expanded === index ? "Click to view less" : "Click to view more"}</p>
                        </div>
                      <motion.span
                        className="text-xl pl-4"
                        animate={{ rotate: expanded === index ? 180 : 0 }}
                      >
                        ▶
                      </motion.span>
                    </>
                  )}
                </div>

                {expanded === index && (
                  <motion.ul
                    id={`job-details-${index}`}
                    className="mt-3 text-sm text-gray-400 text-left pl-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.4 }}
                    aria-live="polite"
                  >
                    {job.details.map((detail, i) => (
                      <li key={i} className="mb-2">✅ {detail}</li>
                    ))}
                  </motion.ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="w-full max-w-4xl text-center pt-20 pb-10" aria-labelledby="recommendations-heading">
        <motion.h1
          id="recommendations-heading"
          className="text-4xl font-bold tracking-wide"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Recommendations
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          What my colleagues and managers say about my work.
        </motion.p>
      </section>

      <section className="w-full max-w-4xl px-16 relative mb-20">
        <Carousel className="relative w-full" setApi={setApi} aria-roledescription="carousel" aria-label="Recommendations carousel">
          <CarouselPrevious className="absolute left-0 -translate-x-full top-1/2 transform -translate-y-1/2 bg-transparent p-4 text-white hover:text-gray-300  hover:text-[#101828] transition-all z-20 left-[-10px]" aria-label="Previous recommendation">
            <ChevronLeft size={32} />
          </CarouselPrevious>

          <CarouselContent className="-ml-0 items-stretch">
            {recommendations.map((rec, index) => (
              <CarouselItem key={index} className="p-6 bg-gray-800 rounded-lg shadow-lg h-auto" role="group" aria-roledescription="slide" aria-label={`Slide ${index + 1} of ${recommendations.length}`}>
                <h3 className="text-xl font-semibold">{rec.name}</h3>
                <p className="text-gray-300">{rec.title} at {rec.company}</p>
                <p className="text-gray-400 mt-2">&quot;{rec.recommendation}&quot;</p>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselNext className="absolute right-0 translate-x-full top-1/2 transform -translate-y-1/2 bg-transparent p-4 text-white hover:text-gray-300  hover:text-[#101828] transition-all z-20 right-[-10px]" aria-label="Next recommendation">
            <ChevronRight size={32} />
          </CarouselNext>
        </Carousel>

        <div className="flex gap-2 justify-center mt-4">
          {recommendations.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${active === index ? "bg-white" : "bg-gray-500"}`}
              onClick={() => api && api.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? "true" : "false"}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
