import Image from "next/image";
import {
  ClipboardCheck,
  Target,
  Stethoscope,
  HeartHandshake,
} from "lucide-react";
import PageBanner from "@/components/shared/PageBanner";
import SectionHeader from "@/components/shared/SectionHeader";
import Gallery from "@/components/Gallery";

const galleryImages = [
  "/clinic3-2.jpg",
  "/clinic3-3.jpg",
  "/clinic3-5.jpg",
  "/clinic3-7.jpg",
  "/clinic3-8.jpg",
  "/clinic3-9.jpg",
  "/clinic3-10.jpg",
  "/clinic3-11.jpg",
  "/clinic3-12.jpg",
  "/clinic3-13.jpg",
  "/clinic3-14.jpg",
  "/clinic3-15.jpg",
  "/clinic3-16.jpg",
  "/clinic3-17.jpg",
  "/clinic3-18.jpg",
  "/clinic3-19.jpg",
  "/clinic3-20.jpg",
  "/clinic3-22.jpg",
];

const whyCards = [
  {
    Icon: ClipboardCheck,
    title: "Assessment-led care",
    desc: "Every plan begins with a detailed assessment of your condition, movement, goals, and daily needs.",
  },
  {
    Icon: Target,
    title: "Complete rehabilitation",
    desc: "From pain relief and mobility work to strength, balance, and return-to-activity training, your care progresses with you.",
  },
  {
    Icon: Stethoscope,
    title: "Targeted treatments",
    desc: "Manual therapy, therapeutic exercise, and selected modalities are used according to your clinical needs.",
  },
  {
    Icon: HeartHandshake,
    title: "Personalised support",
    desc: "Clear home exercises, progress reviews, and practical advice help you continue improving beyond the clinic.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About PhysioFitness"
        crumb="About"
        subtitle="Assessment-led physiotherapy, pain rehabilitation, and supervised fitness in Birauta-17, Pokhara."
      />

      {/* ── Who We Are ────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeader
                align="left"
                eyebrow="Who we are"
                title="Built around guided, safe, and personal movement"
              />
              <p className="text-[15px] text-ink-secondary leading-relaxed">
                <strong className="font-medium text-ink-primary">PhysioFitness</strong> is a physiotherapy, rehabilitation, and fitness centre in Birauta-17, Pokhara. We help people manage pain, recover from injury or surgery, rebuild strength, and return to everyday activities with confidence.
              </p>
              <p className="text-[15px] text-ink-secondary leading-relaxed">
                Our services include detailed assessment and treatment planning, manual therapy, therapeutic exercise, posture and ergonomic advice, pain education, home exercise programmes, and regular progress monitoring. We also provide referral guidance when a medical concern needs further attention.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-2">
                <div className="aspect-[4/3] rounded-xl relative overflow-hidden bg-surface-raised">
                  <Image
                    src="/clinic1.jpg"
                    alt="PhysioFitness treatment bays in Pokhara"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────────────────── */}
      <section className="bg-surface-card border-y border-line-hairline py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <SectionHeader
              align="left"
              eyebrow="Our approach"
              title="How recovery works here"
            />
            <p className="text-[15px] text-ink-secondary leading-relaxed pt-2">
              At PhysioFitness, recovery starts with understanding your condition and what you need to get back to. We assess movement, identify key limitations, and create a practical plan that supports pain relief, mobility, strength, and function.
            </p>
            <p className="text-[15px] text-ink-secondary leading-relaxed">
              Your treatment may include manual therapy, therapeutic exercise, IASTM, chiropractic physiotherapy, dry needling, taping, cupping, IFT or ultrasound, myofascial release, and muscle energy techniques. Each option is selected only when it is appropriate for your condition and goals.
            </p>
            <p className="text-[15px] text-ink-secondary leading-relaxed">
              We pair in-clinic care with clear advice, home exercises, and regular progress reviews, so you have support at every stage of recovery — from managing pain to returning to daily life, work, sport, or fitness.
            </p>
          </div>
        </div>
      </section>

      {/* ── Gallery ───────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10">
            <SectionHeader
              align="left"
              eyebrow="Inside the clinic"
              title="Clinic spaces & rehabilitation gym"
              subtitle="Click any photograph to view full screen."
            />
          </div>
          <Gallery images={galleryImages} />
        </div>
      </section>

      {/* ── Why Us ────────────────────────────────────────────────── */}
      <section className="bg-surface-card border-t border-line-hairline py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                align="left"
                eyebrow="Why PhysioFitness"
                title="Standards that guide every session"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {whyCards.map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="bg-surface-page border border-line-hairline rounded-xl p-6"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-blue-soft text-accent-blue grid place-items-center mb-4">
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
              <div className="bg-surface-page border border-line-hairline rounded-2xl p-8 text-center">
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
                  Physiotherapy, pain rehabilitation, and supervised fitness in Birauta-17, Pokhara.
                </p>
                <div className="border-t border-line-hairline pt-4 text-[12px] font-mono text-ink-muted">
                  A unit of Physiobic Healthcare Pvt. Ltd.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
