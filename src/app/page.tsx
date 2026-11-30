import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  AudioWaveform,
  Zap,
  Radio,
  ArrowUpDown,
  Sun,
  Thermometer,
  ScanLine,
  ClipboardCheck,
  Dumbbell,
  HeartHandshake,
  Target,
  Phone,
  Info,
  ArrowRight,
  Star,
} from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import CTABanner from "@/components/shared/CTABanner";
import FaqSection from "@/components/shared/FaqSection";

const carePathway = [
  { step: "01", title: "Movement screen", detail: "Listen, test range & identify root causes" },
  { step: "02", title: "Clinical plan", detail: "Clear goals and timeline before starting" },
  { step: "03", title: "Targeted care", detail: "Manual therapy & selected modalities" },
  { step: "04", title: "Supervised gym", detail: "Progressive strength & safe return to life" },
];

const treatments = [
  {
    code: "01",
    Icon: Activity,
    title: "TENS",
    desc: "Targeted electrical nerve stimulation for pain modulation and comfort.",
  },
  {
    code: "02",
    Icon: AudioWaveform,
    title: "IFT",
    desc: "Interferential current used in selected pain and soft-tissue conditions.",
  },
  {
    code: "03",
    Icon: Zap,
    title: "EMS",
    desc: "Supports muscle activation and re-education when clinically appropriate.",
  },
  {
    code: "04",
    Icon: Radio,
    title: "Ultrasound",
    desc: "Therapeutic sound waves applied selectively for soft-tissue recovery.",
  },
  {
    code: "05",
    Icon: ArrowUpDown,
    title: "Traction",
    desc: "Cervical or lumbar decompression only after screening and indication.",
  },
  {
    code: "06",
    Icon: Sun,
    title: "ESWT / Laser",
    desc: "Focused shockwave and laser options for stubborn tendon and joint pain.",
  },
  {
    code: "07",
    Icon: Thermometer,
    title: "Hydrocollator / Cold Packs",
    desc: "Controlled heat and cold therapy for tissue comfort and preparation.",
  },
  {
    code: "08",
    Icon: ScanLine,
    title: "X-ray Screen / Assessment",
    desc: "Supports clinical interpretation alongside your reports and referrals.",
  },
];

const services = [
  {
    code: "01",
    title: "Assessment & Planning",
    desc: "Detailed physical assessment and personalised treatment planning for your condition.",
    image: "/about.jpg",
  },
  {
    code: "02",
    title: "Manual Therapy",
    desc: "Hands-on joint mobilisation and soft-tissue techniques when clinically indicated.",
    image: "/clinic.jpg",
  },
  {
    code: "03",
    title: "Therapeutic Exercise",
    desc: "Structured mobility, stretching, strengthening, and balance programmes.",
    image: "/clinic3-15.jpg",
  },
  {
    code: "04",
    title: "Posture & Ergonomics",
    desc: "Practical posture guidance and ergonomic adjustments for work and daily life.",
    image: "/clinic3-10.jpg",
  },
  {
    code: "05",
    title: "Pain Education",
    desc: "Clear explanation of your symptoms and self-management strategies for lasting confidence.",
    image: "/clinic1.jpg",
  },
  {
    code: "06",
    title: "Home Exercise Program",
    desc: "Step-by-step home routines designed so progress continues between clinic visits.",
    image: "/clinic3-5.jpg",
  },
  {
    code: "07",
    title: "Progress Monitoring",
    desc: "Regular clinical reviews and plan adjustments as your strength and mobility improve.",
    image: "/clinic3-12.jpg",
  },
  {
    code: "08",
    title: "Referral Guidance",
    desc: "Prompt medical referral guidance whenever red flags or wider concerns are suspected.",
    image: "/clinic3-2.jpg",
  },
];

const team = [
  {
    name: "Dr. Prakat Khanal",
    role: "Co-Founder & Physiotherapist",
    image: "/teammember1.jpg",
    objectPosition: "object-[70%_42%]",
  },
  {
    name: "Yuddha Baral",
    role: "Co-Founder & Head of Management",
    image: "/teammember2.jpg",
    objectPosition: "object-[65%_62%]",
  },
];

const whyItems = [
  {
    Icon: ClipboardCheck,
    title: "Assessment-based care",
    desc: "We listen, observe your movement, and identify key limitations before any treatment begins.",
  },
  {
    Icon: Target,
    title: "Exercise therapy",
    desc: "Progressive training for strength, flexibility, endurance, balance, and long-term confidence.",
  },
  {
    Icon: Dumbbell,
    title: "Gym & fitness zone",
    desc: "Supervised strength, cardio, and mobility training for a safe return to daily life and sport.",
  },
  {
    Icon: HeartHandshake,
    title: "Personalised plans",
    desc: "Every care plan is shaped around your condition, safety, goals, and daily routine.",
  },
];

const faqs = [
  {
    q: "What conditions does PhysioFitness treat?",
    a: "We help with back pain and sciatica, neck pain, shoulder and frozen shoulder, knee pain and arthritis, heel and ankle problems, sports injuries, stroke and neurological conditions, post-operative recovery, geriatric rehabilitation, work-related pain, posture problems, and safe return to fitness after injury.",
  },
  {
    q: "Do I need a doctor's referral?",
    a: "No referral is required. You can book directly and we will perform a thorough assessment at your first visit.",
  },
  {
    q: "What should I bring to my first appointment?",
    a: "Please bring your doctor's prescription if available, any reports, X-ray or MRI scans, details of previous treatment, and comfortable clothing that allows easy movement.",
  },
  {
    q: "Is exercise part of my treatment plan?",
    a: "Yes. Exercise is central to recovery at PhysioFitness. It helps restore movement, improve strength, build balance and endurance, and gives you the tools to manage your recovery independently beyond clinic visits.",
  },
  {
    q: "How long does each session last?",
    a: "Sessions typically run 45–60 minutes depending on your treatment plan and selected modalities.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="bg-surface-page py-12 lg:py-20 border-b border-line-hairline">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Copy column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-muted mb-5">
                <span
                  className="w-2 h-2 rounded-full bg-accent-vitality shrink-0"
                  aria-hidden="true"
                />
                <span>Birauta-17, Pokhara · Physiotherapy &amp; Rehabilitation</span>
              </div>

              <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.06] tracking-[-0.03em] font-medium text-ink-primary mb-5">
                Assessment-led physiotherapy and rehabilitation in Pokhara
              </h1>

              <p className="text-[16px] sm:text-[18px] leading-relaxed text-ink-secondary max-w-xl mb-8">
                A clinical physiotherapy, rehabilitation, and supervised gym centre built for people who want to relieve pain, rebuild strength, and return to daily life safely.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-5 h-11 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40"
                >
                  Book your assessment
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-2 bg-surface-card border border-line-hairline hover:bg-surface-raised text-ink-primary rounded-lg px-5 h-11 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30"
                >
                  Explore treatments
                </Link>
              </div>

              {/* Verified clinical proof strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 border-t border-line-hairline pt-6 mt-10">
                <div>
                  <div className="flex items-center gap-1.5 font-mono tabular-nums text-[22px] sm:text-[24px] font-medium text-ink-primary">
                    <span>5.0</span>
                    <Star
                      className="w-4 h-4 text-accent-green fill-accent-green"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    Google · 100+ reviews
                  </div>
                </div>
                <div>
                  <div className="font-mono tabular-nums text-[22px] sm:text-[24px] font-medium text-ink-primary">
                    500+
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    Patients treated
                  </div>
                </div>
                <div>
                  <div className="font-mono tabular-nums text-[22px] sm:text-[24px] font-medium text-ink-primary">
                    45–60m
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    Guided sessions
                  </div>
                </div>
              </div>
            </div>

            {/* Visual + Care Pathway column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-2 shadow-[0_8px_24px_rgba(11,31,51,0.06)]">
                <div className="aspect-[4/3] rounded-xl relative overflow-hidden bg-surface-raised">
                  <Image
                    src="/about.jpg"
                    alt="PhysioFitness Pain and Rehabilitation Center reception in Pokhara"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* First-visit care pathway (Moment) */}
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-5">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="clinical-rule" aria-hidden="true">
                      <span className="clinical-rule-blue" />
                      <span className="clinical-rule-green" />
                    </span>
                    <span className="text-[13px] font-medium text-ink-primary">
                      Your first-visit care pathway
                    </span>
                  </div>
                  <span className="text-[12px] font-mono tabular-nums text-ink-muted">
                    4 steps
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {carePathway.map(({ step, title, detail }) => (
                    <div
                      key={step}
                      className="bg-surface-page border border-line-hairline rounded-lg p-3"
                    >
                      <div className="font-mono tabular-nums text-[12px] text-accent-blue font-medium mb-1">
                        {step}
                      </div>
                      <div className="text-[13px] font-medium text-ink-primary leading-snug mb-1">
                        {title}
                      </div>
                      <div className="text-[12px] text-ink-muted leading-snug">
                        {detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Appointment & Opening Hours ───────────────────────────── */}
      <section className="py-10 bg-surface-page">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-surface-card border border-line-hairline rounded-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-medium text-ink-primary mb-1.5">
                  Book an appointment
                </h2>
                <p className="text-[14px] text-ink-secondary">
                  Speak directly with our clinic desk or send a booking request online.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:+977061451237"
                  className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-4 h-10 text-[13px] font-medium font-mono tabular-nums transition-colors duration-150"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  +977 061-451237
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-surface-raised hover:bg-line-hairline/70 text-ink-primary rounded-lg px-4 h-10 text-[13px] font-medium transition-colors duration-150"
                >
                  Request callback
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 border-t md:border-t-0 md:border-l border-line-hairline bg-surface-card">
              <h2 className="text-[18px] font-medium text-ink-primary mb-4">
                Clinic hours
              </h2>
              <div className="space-y-2.5 text-[14px]">
                <div className="flex items-center justify-between border-b border-line-hairline pb-2">
                  <span className="text-ink-secondary">Monday – Friday</span>
                  <span className="font-mono tabular-nums text-ink-primary font-medium">
                    07:00 – 21:00
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-line-hairline pb-2">
                  <span className="text-ink-secondary">Saturday</span>
                  <span className="font-mono tabular-nums text-ink-primary font-medium">
                    09:00 – 21:00
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-secondary">Sunday</span>
                  <span className="inline-flex items-center gap-1.5 text-accent-green font-medium text-[13px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-vitality" />
                    By appointment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionHeader
                align="left"
                eyebrow="Our approach"
                title="Movement is medicine when it is guided, safe, and personal"
              />
              <p className="text-[15px] text-ink-secondary leading-relaxed">
                At PhysioFitness Pain and Rehabilitation Center, we combine thorough physiotherapy assessment, evidence-informed manual treatment, targeted modalities, progressive exercise, and supervised gym training.
              </p>
              <p className="text-[15px] text-ink-secondary leading-relaxed">
                Our goal goes beyond short-term symptom relief: we help you understand your condition, restore healthy movement mechanics, and build the strength to stay active with confidence.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-accent-blue hover:text-accent-blue-hover transition-colors duration-150"
                >
                  Read more about our clinic
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-2">
                <div className="aspect-[4/3] rounded-xl relative overflow-hidden bg-surface-raised">
                  <Image
                    src="/clinic.jpg"
                    alt="PhysioFitness treatment bay with physiotherapy tables in Pokhara"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Treatments ────────────────────────────────────────────── */}
      <section className="bg-surface-card border-y border-line-hairline py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Clinical modalities"
            title="Targeted modalities, selected by assessment"
            subtitle="Eight physical therapy and assessment tools applied only when clinically indicated for your recovery goals."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {treatments.map(({ code, Icon, title, desc }) => (
              <div
                key={title}
                className="bg-surface-page border border-line-hairline rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg bg-accent-blue-soft text-accent-blue grid place-items-center">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono tabular-nums text-[12px] text-ink-muted">
                      {code}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-medium text-ink-primary mb-2">
                    {title}
                  </h3>
                  <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 bg-surface-page border border-line-hairline rounded-xl px-5 py-4 max-w-3xl mx-auto">
            <Info
              className="w-4 h-4 shrink-0 mt-0.5 text-accent-green"
              strokeWidth={1.5}
            />
            <p className="text-[13.5px] text-ink-secondary leading-relaxed">
              <span className="text-ink-primary font-medium">Clinical standard: </span>
              We do not use machines routinely or interchangeably. Every modality is selected based on your assessment, safety screening, contraindications, and recovery goals.
            </p>
          </div>

          <CTABanner
            title="Explore all physiotherapy treatments"
            subtitle="See detailed protocol guides, what to expect, and suited conditions."
            buttonText="View treatments"
            buttonHref="/treatments"
          />
        </div>
      </section>

      {/* ── Services & Clinic Zones ───────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Comprehensive care"
            title="From acute pain relief to supervised fitness"
            subtitle="Structured stages of care inside our Pokhara clinic."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.map(({ code, title, desc, image }) => (
              <div
                key={title}
                className="bg-surface-card border border-line-hairline rounded-2xl p-2 flex flex-col"
              >
                <div className="aspect-[4/3] rounded-lg relative overflow-hidden bg-surface-raised">
                  <Image
                    src={image}
                    alt={`${title} at PhysioFitness Pokhara`}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <span className="font-mono tabular-nums text-[12px] text-ink-muted mb-1">
                    {code}
                  </span>
                  <h3 className="text-[15px] font-medium text-ink-primary mb-1.5">
                    {title}
                  </h3>
                  <p className="text-[13px] text-ink-secondary leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <CTABanner
            title="Match a treatment to your symptoms"
            subtitle="Browse our condition-to-modality directory or book an initial screen."
            buttonText="Find your treatment"
            buttonHref="/treatments"
          />
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────────── */}
      <section className="bg-surface-card border-y border-line-hairline py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Leadership & clinicians"
            title="Meet the team behind PhysioFitness"
            subtitle="Direct clinical care and clinic operations focused on clear communication and measurable recovery."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mt-12">
            {team.map(({ name, role, image, objectPosition }) => (
              <div
                key={name}
                className="bg-surface-page border border-line-hairline rounded-2xl p-2"
              >
                <div className="aspect-[4/5] rounded-lg relative overflow-hidden bg-surface-raised">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(min-width: 640px) 360px, 100vw"
                    className={`object-cover ${objectPosition}`}
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-[16px] font-medium text-ink-primary">
                    {name}
                  </h3>
                  <p className="text-[13.5px] text-ink-muted mt-0.5">{role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 bg-surface-page border border-line-hairline hover:bg-surface-raised text-ink-primary rounded-lg px-5 h-10 text-[13px] font-medium transition-colors duration-150"
            >
              Meet our team
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why PhysioFitness ─────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                align="left"
                eyebrow="Why PhysioFitness"
                title="Built for steady recovery, not quick fixes"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {whyItems.map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="bg-surface-card border border-line-hairline rounded-xl p-6"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-green-soft text-accent-green grid place-items-center mb-4">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-[15px] font-medium text-ink-primary mb-1.5">
                      {title}
                    </h3>
                    <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-8 text-center">
                <div className="flex justify-center mb-6">
                  <Image
                    src="/asdf.png"
                    alt="PhysioFitness Pain and Rehabilitation Center"
                    width={220}
                    height={87}
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <div className="clinical-rule mb-5" aria-hidden="true">
                  <span className="clinical-rule-blue" />
                  <span className="clinical-rule-green" />
                </div>
                <p className="text-[14px] text-ink-secondary leading-relaxed mb-6">
                  Pain relief, rehabilitation, and supervised fitness in Birauta-17, Pokhara.
                </p>
                <div className="border-t border-line-hairline pt-4 text-[12px] font-mono text-ink-muted">
                  A unit of Physiobic Healthcare Pvt. Ltd.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <FaqSection faqs={faqs} />
    </>
  );
}
