import { motion, useScroll, useTransform } from "motion/react";
import {
  Target,
  Zap,
  Briefcase,
  ArrowRight,
  Mail,
  Linkedin,
} from "lucide-react";
import { BrandMarquee } from "./components/BrandMarquee";
import { CaseStudyCard } from "./components/CaseStudyCard";
import { ProjectCard } from "./components/ProjectCard";
import { ServiceCard } from "./components/ServiceCard";
import { ExperienceItem } from "./components/ExperienceItem";
import { CapabilitySection } from "./components/CapabilitySection";
// Replace with your actual image path
const heroImage = "/hero-image.jpg";

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white overflow-x-hidden relative">
      {/* Tech grid background layer */}
      <div className="fixed inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.03) 1px, transparent 1px), linear-gradient(180deg, rgba(251,146,60,0.03) 1px, transparent 1px)',
        backgroundSize: '100px 100px',
        zIndex: 0
      }}></div>
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Floating gradient orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

        <div className="max-w-7xl mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-orange-400 mb-6 tracking-[0.3em] text-xs uppercase font-light"
            >
              Arian Jecoliah Alamba
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-6xl md:text-7xl mb-8 leading-tight font-light tracking-tight"
            >
              Project Manager ·<br />
              <span className="bg-gradient-to-r from-white to-orange-300 bg-clip-text text-transparent">
                Content Marketing Strategist
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-white/60 mb-12 leading-relaxed font-light"
            >
              I Build Content Systems That Turn Visibility Into Revenue
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollToSection("work")}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-full transition-all duration-300 flex items-center gap-2 group shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105"
              >
                View Selected Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 backdrop-blur-xl bg-white/5 border border-white/20 hover:bg-white/10 hover:border-white/30 rounded-full transition-all duration-300 hover:scale-105"
              >
                Work With Me
              </button>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[600px] hidden lg:block"
          >
            {/* Frame border with glow */}
            <div className="absolute inset-0 rounded-3xl border-2 border-orange-500/50 z-20 shadow-lg shadow-orange-500/30"></div>
            
            {/* Image with clean rounded frame */}
            <img
              src={heroImage}
              alt="Arian Jecoliah Alamba"
              className="w-full h-full object-cover rounded-3xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Brand Marquee */}
      <BrandMarquee />

      {/* About Section */}
      <section className="px-6 py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-12 md:p-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light">
              About
            </span>
            <h2 className="text-4xl md:text-5xl mt-6 mb-8 font-light tracking-tight">
              Not Just Content.<br />Strategy, Execution, Results.
            </h2>
            <div className="text-white/60 leading-relaxed space-y-6 text-lg font-light">
              <p>
                Arian Jecoliah Alamba is a Project Manager and Content Marketing
                Strategist with over four years of experience delivering
                structured, high-performing content systems across digital
                platforms and media environments.
              </p>
              <p>
                Her work sits at the intersection of creativity and
                execution—ensuring that content is not only seen, but
                strategically deployed to drive engagement, improve operations,
                and increase revenue.
              </p>
              <p>
                From managing production pipelines to building campaign frameworks
                and leading content teams, she brings clarity to fast-moving
                environments and ensures consistent delivery at scale.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies - Futuristic */}
      <section id="work" className="px-6 py-32 relative overflow-hidden">
        {/* Animated tech grid background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.1) 1px, transparent 1px), linear-gradient(180deg, rgba(251,146,60,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-orange-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 left-10 w-64 h-64 bg-orange-600/15 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '0.7s'}}></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Case Studies
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 font-light tracking-tight bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent">Featured Work</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <CaseStudyCard
              index={0}
              tag="Case Study"
              title="Scaling Papiees Meatro from Operational Gaps to ₦12M Monthly Revenue"
              role="Project Manager · Creative Director"
              problem="Papiees Meatro was experiencing operational inefficiencies that directly affected revenue across its outlets. The online delivery system lacked structure, staff were not properly trained to manage digital orders, and content execution was inconsistent."
              results={[
                "Revenue growth from ₦3M → ₦9M in Month One",
                "Scaled further to ₦12M in Month Two",
                "Improved operational efficiency across outlets",
                "Established a repeatable system for content-driven sales",
              ]}
            />

            <CaseStudyCard
              index={1}
              tag="Current Role"
              title="Optimising Campaign Production at Wacky Pixels"
              role="Project Manager"
              problem="At Wacky Pixels, Arian oversees the coordination and execution of content production across multiple campaigns—ensuring that creative ideas are translated into structured, timely, and high-quality deliverables."
              results={[
                "Reduced production delays across campaigns",
                "Improved efficiency in content delivery",
                "Enabled scalable execution for multiple client projects",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Campaign Work - Futuristic */}
      <section className="px-6 py-32 relative overflow-hidden">
        {/* Tech elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Selected Campaign Work
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 mb-6 font-light tracking-tight bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent">
              Campaign Portfolio
            </h2>
            <p className="text-white/60 text-lg font-light">
              A curated selection of brand campaigns and visual storytelling
              projects across fashion, tech, and media.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <ProjectCard
              index={0}
              title="SP Luxury Abuja – Fashion Campaign"
              description="High-conversion visual storytelling for a luxury fashion audience."
              link="https://www.instagram.com/reel/DUk_NaWiE_b/?igsh=ZmtodWZlemNxc3ly"
            />
            <ProjectCard
              index={1}
              title="Wacky Pixels – Brand Campaign"
              description="Creative campaign execution combining storytelling and production precision."
              link="https://www.instagram.com/reel/DWlcgSrCEV7/?igsh=MTFkdDRtc21vcGMxaQ=="
            />
            <ProjectCard
              index={2}
              title="Steona – Fashion Campaign"
              description="Stylised content direction focused on brand identity and audience appeal."
              link="https://www.instagram.com/reel/DU0nOWeCDTD/?igsh=MWI2djJvNm93cXk3eQ=="
            />
            <ProjectCard
              index={3}
              title="Papiees Meatro – Promotional Campaign"
              description="Sales-driven content aligned with product visibility and customer engagement."
              link="https://vt.tiktok.com/ZSHsQ1VtJ/"
            />
          </div>
        </div>
      </section>

      {/* Brands & Organizations */}
      <section className="px-6 py-32 relative overflow-hidden">
        {/* Tech elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-600 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Brands & Organizations
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 mb-6 font-light tracking-tight bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent">
              Organizations I've Worked With
            </h2>
            <p className="text-white/60 text-lg font-light">
              Strategic content management for leading brands and organizations across multiple sectors.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <ProjectCard
              index={0}
              title="HumanSquad, Canada"
              description="Travooly & Schooliply - Multi-platform content strategy and execution."
              link="https://www.instagram.com/humansquadca?igsh=Y2pkdXp5dW1zMXRj"
            />
            <ProjectCard
              index={1}
              title="Xiaomi Nigeria"
              description="Tech product marketing and audience engagement campaigns."
              link="https://www.instagram.com/xiaomi.nigeria?igsh=MW1qank3bzBlYW45OA=="
            />
            <ProjectCard
              index={2}
              title="Wacky Pixels"
              description="Creative studio brand management and campaign production."
              link="https://www.instagram.com/wackypixels?igsh=azlzMW0yajUxcmN6"
            />
            <ProjectCard
              index={3}
              title="Papiees Meatro"
              description="Food & beverage brand with focus on revenue-driven content systems."
              link="https://www.instagram.com/papiees_meatro?igsh=MWxrbWw5MWJuMWV0eQ=="
            />
          </div>
        </div>
      </section>

      {/* Services - Tech-Savvy */}
      <section className="px-6 py-32 relative overflow-hidden">
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.2) 1px, transparent 1px), linear-gradient(180deg, rgba(251,146,60,0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-orange-500/15 rounded-full blur-[120px] animate-pulse"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Services
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 font-light tracking-tight bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">What I Do</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              index={0}
              icon={Target}
              title="Content Strategy & Campaign Planning"
              description="Developing structured content systems aligned with brand positioning, audience behaviour, and revenue goals."
            />
            <ServiceCard
              index={1}
              icon={Briefcase}
              title="Project Management"
              description="Coordinating teams, timelines, and workflows to ensure efficient execution and consistent delivery across campaigns."
            />
            <ServiceCard
              index={2}
              icon={Zap}
              title="Content Production & Direction"
              description="Creating and overseeing content—from scripting to execution—ensuring clarity, quality, and alignment with brand identity."
            />
          </div>
        </div>
      </section>

      {/* Capabilities - Tech-Forward */}
      <section className="px-6 py-32 relative overflow-hidden">
        {/* Tech grid background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.1) 1px, transparent 1px), linear-gradient(180deg, rgba(251,146,60,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-orange-600/10 rounded-full blur-[120px]"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Core Capabilities
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 font-light tracking-tight bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent">Capabilities</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="backdrop-blur-2xl bg-white/3 border border-orange-500/30 rounded-3xl p-12 md:p-16 hover:border-orange-500/50 transition-all duration-300 shadow-lg shadow-orange-500/10"
          >
            <div className="grid md:grid-cols-3 gap-12">
              <CapabilitySection
                index={0}
                title="Strategy"
                items={[
                  "Content Marketing Strategy",
                  "Campaign Planning",
                  "SEO & Trend Research",
                ]}
              />
              <CapabilitySection
                index={1}
                title="Execution"
                items={[
                  "Social Media Management",
                  "Content Creation (Reels, Carousels, Video)",
                  "Video Editing (CapCut, Premiere Pro)",
                ]}
              />
              <CapabilitySection
                index={2}
                title="Performance"
                items={[
                  "Analytics & Reporting (Meta, Google Analytics)",
                  "Growth Optimisation",
                  "Audience Engagement Strategy",
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience - Tech Timeline */}
      <section className="px-6 py-32 relative overflow-hidden">
        {/* Tech visualization */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.15) 1px, transparent 1px)',
            backgroundSize: '80px 100%'
          }}></div>
        </div>
        
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              Experience Snapshot
            </span>
            <h2 className="text-5xl md:text-6xl mt-6 font-light tracking-tight bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">Experience</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="backdrop-blur-2xl bg-white/3 border border-orange-500/30 rounded-3xl p-12 md:p-16 hover:border-orange-500/50 transition-all duration-300 shadow-lg shadow-orange-500/10"
          >
            <div className="space-y-0">
              <ExperienceItem
                index={0}
                company="TOS TV Network"
                role="Social Media Manager & Presenter"
                description="Scaled audience reach by 500% and increased engagement by 102% through structured content and cross-platform storytelling."
              />
              <ExperienceItem
                index={1}
                company="HumanSquad, Canada"
                role="Social Media Manager"
                description="Executed multi-platform content strategies, improving brand consistency and audience engagement."
              />
              <ExperienceItem
                index={2}
                company="Assignment Project Pro"
                role="Content Creator"
                description="Produced high-performing short-form content aligned with campaign and conversion goals."
              />
              <ExperienceItem
                index={3}
                company="KOL Foundation"
                role="Website Copywriter"
                description="Developed SEO-optimised website content and conversion-focused messaging."
              />
              <ExperienceItem
                index={4}
                company="Papiees Meatro"
                role="Social Media Manager & Creative Director"
                description="Led content and operational strategy, contributing to rapid revenue growth and improved brand performance."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA - Futuristic */}
      <section id="contact" className="px-6 py-32 relative overflow-hidden">
        {/* Animated tech background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(251,146,60,0.1) 1px, transparent 1px), linear-gradient(180deg, rgba(251,146,60,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-orange-500/15 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-orange-600/10 rounded-full blur-[150px]"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="backdrop-blur-2xl bg-white/3 border border-orange-500/40 rounded-3xl p-12 md:p-16 hover:border-orange-500/60 transition-all duration-300 shadow-2xl shadow-orange-500/20"
          >
            <h2 className="text-5xl md:text-7xl mb-8 font-light tracking-tight">
              Let's Build Something<br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 bg-clip-text text-transparent">
                That Performs
              </span>
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              If you're looking for someone who understands both the creative
              and operational side of content, I'm available to work on projects
              that require structure, clarity, and measurable results.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-full transition-all duration-300 flex items-center gap-2 group shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105">
                <Mail className="w-5 h-5" />
                Start a Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 backdrop-blur-xl bg-white/5 border border-orange-500/30 hover:border-orange-500/60 hover:bg-white/10 rounded-full transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg shadow-orange-500/10">
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-12 backdrop-blur-xl relative" style={{zIndex: 10}}>
        <div className="max-w-6xl mx-auto text-center text-white/30 text-sm font-light">
          <p>© 2026 Arian Jecoliah Alamba. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}