import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactForm } from "@/hooks/useQueries";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Menu,
  PenLine,
  Phone,
  Sofa,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

const SERVICES = [
  {
    icon: <PenLine size={28} strokeWidth={1.5} />,
    title: "Interior Design",
    description:
      "We craft bespoke interiors that blend aesthetics with functionality — from concept to completion. Every detail is curated to reflect your lifestyle.",
  },
  {
    icon: <Building2 size={28} strokeWidth={1.5} />,
    title: "Architecture",
    description:
      "Innovative architectural solutions for residential and commercial spaces. We design structures that are both visually striking and structurally sound.",
  },
  {
    icon: <Sofa size={28} strokeWidth={1.5} />,
    title: "Custom Furniture",
    description:
      "Unique, handcrafted furniture pieces designed specifically for your space. Each piece is a statement of craftsmanship and personal expression.",
  },
];

const PROJECTS = [
  {
    image: "/assets/generated/project1.dim_600x400.jpg",
    name: "The Serenity Residence",
    description:
      "Minimalist living space with curated art and natural textures — Bengaluru, 2025.",
  },
  {
    image: "/assets/generated/project2.dim_600x400.jpg",
    name: "Marble & Light Kitchen",
    description:
      "Open-plan kitchen with Calacatta marble finishes and bespoke pendant lighting — Mumbai, 2025.",
  },
  {
    image: "/assets/generated/project3.dim_600x400.jpg",
    name: "The Haven Suite",
    description:
      "Luxury master bedroom retreat with custom walnut joinery and layered lighting — Hyderabad, 2024.",
  },
];

const PROCESS_STEPS = [
  "Initial Consultation & Space Assessment",
  "Concept Development & Mood Boarding",
  "Design Presentation & Approval",
  "Procurement & Project Management",
  "Installation & Styling Reveal",
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { mutate: submitForm, isPending, isSuccess } = useSubmitContactForm();
  const heroRef = useRef<HTMLDivElement>(null);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    submitForm(form, {
      onSuccess: () => {
        toast.success("Message sent! We'll be in touch shortly.");
        setForm({ name: "", email: "", message: "" });
      },
      onError: () => toast.error("Something went wrong. Please try again."),
    });
  };

  return (
    <div className="font-montserrat">
      {/* ── HEADER ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div>
            <span className="text-xl font-bold tracking-widest">iCraft</span>
            <span className="block text-[9px] font-medium tracking-[0.25em] text-gray-400 -mt-0.5">
              DESIGNZ &amp; INTERIORS
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="text-[11px] font-semibold tracking-[0.18em] text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              data-ocid="header.book_consultation.button"
              className="text-[11px] font-bold tracking-[0.18em] border border-white text-white px-5 py-2.5 hover:bg-white hover:text-[#111] transition-all duration-200"
            >
              BOOK CONSULTATION
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.menu.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-[#1a1a1a] overflow-hidden"
            >
              <nav className="flex flex-col px-6 py-4 gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => handleNav(link.href)}
                    className="text-left text-[11px] font-semibold tracking-[0.18em] text-gray-300 hover:text-white py-1"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleNav("#contact")}
                  className="text-left text-[11px] font-bold tracking-[0.18em] text-white border-t border-gray-700 pt-4 mt-2"
                >
                  BOOK CONSULTATION
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="home"
        ref={heroRef}
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/generated/hero-interior.dim_1920x1080.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[11px] font-semibold tracking-[0.3em] text-gray-300 mb-6"
          >
            LUXURY · ARCHITECTURE · INTERIORS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-6"
          >
            Designing Your
            <br />
            Dream Spaces
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base md:text-lg font-light tracking-widest text-gray-300 mb-10"
          >
            Modern Interior Design &nbsp;|&nbsp; Architecture &nbsp;|&nbsp;
            Custom Solutions
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <button
              type="button"
              onClick={() => handleNav("#projects")}
              data-ocid="hero.explore_projects.button"
              className="text-[11px] font-bold tracking-[0.2em] bg-white text-[#111] px-8 py-3.5 hover:bg-gray-100 transition-colors"
            >
              EXPLORE PROJECTS
            </button>
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              data-ocid="hero.get_quote.button"
              className="text-[11px] font-bold tracking-[0.2em] border border-white text-white px-8 py-3.5 hover:bg-white hover:text-[#111] transition-all duration-200"
            >
              GET A QUOTE
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[9px] font-semibold tracking-[0.25em] text-gray-400">
            SCROLL
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-gray-400 to-transparent" />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-4">
              ABOUT US
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight text-[#111] leading-tight mb-6">
              Crafting Spaces
              <br />
              That Inspire
            </h2>
            <div className="w-12 h-0.5 bg-[#111] mb-8" />
            <p className="text-[15px] leading-relaxed text-gray-600 mb-5">
              iCraft Designz &amp; Interiors is a premier design studio
              specializing in creating elegant, functional, and modern living
              and working spaces. We bring creativity and precision to every
              project — from sprawling residences to intimate commercial
              interiors.
            </p>
            <p className="text-[15px] leading-relaxed text-gray-600 mb-8">
              Founded with the belief that great design transforms life, our
              team of architects, interior designers, and craftspeople
              collaborate closely with clients to deliver spaces that are both
              beautiful and deeply personal.
            </p>
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              data-ocid="about.contact.button"
              className="text-[11px] font-bold tracking-[0.2em] bg-[#111] text-white px-7 py-3.5 hover:bg-[#333] transition-colors"
            >
              WORK WITH US
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "150+", label: "Projects Completed" },
              { value: "12+", label: "Years of Excellence" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "3", label: "Design Awards" },
            ].map((stat) => (
              <div key={stat.label} className="border border-[#EAEAEA] p-8">
                <p className="text-4xl font-black text-[#111] mb-2">
                  {stat.value}
                </p>
                <p className="text-[11px] font-medium tracking-wide text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 px-6 bg-[#F7F7F7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-4">
              WHAT WE DO
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight text-[#111]">
              Our Services
            </h2>
            <div className="w-12 h-0.5 bg-[#111] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white border border-[#EAEAEA] p-8 hover:shadow-card transition-shadow group"
              >
                <div className="text-[#111] mb-5 group-hover:scale-110 transition-transform origin-left">
                  {service.icon}
                </div>
                <h3 className="text-base font-bold tracking-wide text-[#111] mb-3 uppercase">
                  {service.title}
                </h3>
                <div className="w-8 h-0.5 bg-[#111] mb-4" />
                <p className="text-[14px] leading-relaxed text-gray-500 mb-6">
                  {service.description}
                </p>
                <button
                  type="button"
                  data-ocid={`service.${service.title.toLowerCase().replace(/ /g, "_")}.button`}
                  className="text-[10px] font-bold tracking-[0.2em] text-[#111] border-b border-[#111] pb-0.5 hover:opacity-60 transition-opacity"
                >
                  LEARN MORE
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-4">
              PORTFOLIO
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight text-[#111]">
              Projects Gallery
            </h2>
            <div className="w-12 h-0.5 bg-[#111] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`project.item.${i + 1}`}
                className="group overflow-hidden"
              >
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-5 pb-2">
                  <h3 className="text-base font-bold tracking-wide text-[#111] uppercase mb-2">
                    {project.name}
                  </h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS + CONTACT SPLIT ── */}
      <section id="contact" className="py-24 px-6 bg-[#F7F7F7]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Our Process */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-4">
              HOW WE WORK
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight text-[#111] mb-6">
              Our Process
            </h2>
            <div className="w-12 h-0.5 bg-[#111] mb-8" />
            <ul className="space-y-5">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <CheckCircle2
                    size={20}
                    className="text-[#111] flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 mr-3">
                      0{i + 1}
                    </span>
                    <span className="text-[14px] font-medium text-gray-700">
                      {step}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3 text-[14px] text-gray-600">
                <Mail size={16} className="text-[#111] flex-shrink-0" />
                <a
                  href="mailto:info@icraftdesignz.com"
                  className="hover:text-[#111] transition-colors"
                >
                  info@icraftdesignz.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-gray-600">
                <Phone size={16} className="text-[#111] flex-shrink-0" />
                <a
                  href="tel:+919618037772"
                  className="hover:text-[#111] transition-colors"
                >
                  096180 37772
                </a>
              </div>
              <div className="flex items-start gap-3 text-[14px] text-gray-600">
                <MapPin
                  size={16}
                  className="text-[#111] flex-shrink-0 mt-0.5"
                />
                <span className="leading-relaxed">
                  SHILPARAMAM, 3rd, near Cyber Towers,
                  <br />
                  above Nilkamal, Surya Enclave, Signal,
                  <br />
                  HITEC City, Hyderabad, Telangana 500081
                </span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-gray-600">
                <Clock size={16} className="text-[#111] flex-shrink-0" />
                <span>
                  <span className="font-semibold text-green-700">Open</span>
                  {" · Closes 5:30 PM"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="border border-[#CFCFCF] bg-white p-8 md:p-10">
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#111] mb-2">
                Start a Project
              </h3>
              <p className="text-[13px] text-gray-500 mb-8">
                Tell us about your vision and we'll be in touch within 24 hours.
              </p>
              <form
                onSubmit={handleSubmit}
                data-ocid="contact.dialog"
                className="space-y-5"
              >
                <div>
                  <Label
                    htmlFor="contact-name"
                    className="text-[10px] font-bold tracking-[0.15em] text-gray-500 mb-2 block"
                  >
                    FULL NAME
                  </Label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="rounded-none border-[#CFCFCF] focus:border-[#111] focus:ring-0 text-[14px]"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="contact-email"
                    className="text-[10px] font-bold tracking-[0.15em] text-gray-500 mb-2 block"
                  >
                    EMAIL ADDRESS
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    data-ocid="contact.email.input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="rounded-none border-[#CFCFCF] focus:border-[#111] focus:ring-0 text-[14px]"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="contact-message"
                    className="text-[10px] font-bold tracking-[0.15em] text-gray-500 mb-2 block"
                  >
                    MESSAGE
                  </Label>
                  <Textarea
                    id="contact-message"
                    data-ocid="contact.textarea"
                    placeholder="Describe your project, space, or requirements..."
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="rounded-none border-[#CFCFCF] focus:border-[#111] focus:ring-0 text-[14px] resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending || isSuccess}
                  data-ocid="contact.submit_button"
                  className="w-full rounded-none bg-[#111] text-white text-[11px] font-bold tracking-[0.2em] py-6 hover:bg-[#333] transition-colors"
                >
                  {isPending ? (
                    <>
                      <Loader2 size={14} className="mr-2 animate-spin" />{" "}
                      SENDING...
                    </>
                  ) : isSuccess ? (
                    <>MESSAGE SENT ✓</>
                  ) : (
                    <>SEND MESSAGE</>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#111111] text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-xl font-bold tracking-widest">iCraft</span>
              <span className="block text-[9px] font-medium tracking-[0.25em] text-gray-500 -mt-0.5">
                DESIGNZ &amp; INTERIORS
              </span>
            </div>
            <p className="text-[13px] text-gray-500 leading-relaxed">
              Crafting exceptional spaces since 2014. Design that transforms how
              you live and work.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 mb-5">
              QUICK LINKS
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    data-ocid={`footer.${link.label.toLowerCase()}.link`}
                    className="text-[13px] text-gray-500 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 mb-5">
              SERVICES
            </p>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <span className="text-[13px] text-gray-500">{s.title}</span>
                </li>
              ))}
              <li>
                <span className="text-[13px] text-gray-500">
                  Space Planning
                </span>
              </li>
              <li>
                <span className="text-[13px] text-gray-500">
                  3D Visualization
                </span>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 mb-5">
              FIND US
            </p>
            <address className="not-italic space-y-3">
              <p className="text-[13px] text-gray-500 leading-relaxed">
                SHILPARAMAM, 3rd, near Cyber Towers,
                <br />
                above Nilkamal, Surya Enclave, Signal,
                <br />
                HITEC City, Hyderabad,
                <br />
                Telangana 500081
              </p>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-gray-500" />
                <a
                  href="tel:+919618037772"
                  className="text-[13px] text-gray-500 hover:text-white transition-colors"
                >
                  096180 37772
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-gray-500" />
                <a
                  href="mailto:info@icraftdesignz.com"
                  className="text-[13px] text-gray-500 hover:text-white transition-colors"
                >
                  info@icraftdesignz.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={13} className="text-gray-500" />
                <span className="text-[13px] text-gray-500">
                  Open · Closes 5:30 PM
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ExternalLink size={13} className="text-gray-500" />
                <a
                  href="https://www.icraftdesignz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-gray-500 hover:text-white transition-colors"
                >
                  www.icraftdesignz.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[12px] text-gray-600">
              © {new Date().getFullYear()} iCraft Designz &amp; Interiors. All
              rights reserved.
            </p>
            <p className="text-[12px] text-gray-600">
              Built with ❤ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
