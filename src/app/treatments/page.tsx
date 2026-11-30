import {
  Wrench,
  AlignVerticalJustifyCenter,
  Bone,
  Crosshair,
  Bandage,
  CircleDot,
  AudioWaveform,
  Hand,
  Dumbbell,
} from "lucide-react";
import PageBanner from "@/components/shared/PageBanner";
import SectionHeader from "@/components/shared/SectionHeader";
import FaqSection from "@/components/shared/FaqSection";
import CTABanner from "@/components/shared/CTABanner";

type Treatment = {
  code: string;
  title: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  overview: string;
  whatToExpect: string;
  conditions: string[];
};

const treatments: Treatment[] = [
  {
    code: "01",
    title: "IASTM Therapy",
    Icon: Wrench,
    overview:
      "Instrument-assisted soft tissue mobilization uses contoured steel tools to detect and release restrictions in fascia, muscle, and scar tissue with more precision than hands alone.",
    whatToExpect:
      "Sessions run 10–20 minutes of focused treatment. You may feel a mild gritty sensation as the tool locates adhesions; most patients notice freer movement immediately afterward.",
    conditions: [
      "Chronic adhesions",
      "Scar tissue",
      "Athletic strains",
      "Plantar fasciitis",
      "Tennis elbow",
      "IT band tightness",
    ],
  },
  {
    code: "02",
    title: "Chiropractic PT",
    Icon: AlignVerticalJustifyCenter,
    overview:
      "A combined approach pairing gentle spinal and joint adjustments with physiotherapy. It restores joint mechanics and alignment while targeted exercise builds control around the joint.",
    whatToExpect:
      "An assessment first to confirm safety, followed by controlled adjustments. A soft release sound may occur from gas leaving the joint space, followed by a movement plan to hold the gains.",
    conditions: [
      "Postural issues",
      "Recurring back pain",
      "Joint mobility limitations",
      "Neck stiffness",
      "Sacroiliac dysfunction",
    ],
  },
  {
    code: "03",
    title: "Bone Setting",
    Icon: Bone,
    overview:
      "Manual realignment of joints and minor dislocations to restore normal joint mechanics. Performed only by senior clinicians after imaging-led screening rules out fractures or red flags.",
    whatToExpect:
      "You are screened with imaging where indicated before any manipulation. Your physiotherapist explains each step first, performs a precise realignment, and gives joint-protection guidance.",
    conditions: [
      "Minor dislocations",
      "Joint misalignment",
      "Post-injury stiffness",
      "Locked joints",
    ],
  },
  {
    code: "04",
    title: "Dry Needling",
    Icon: Crosshair,
    overview:
      "Fine filiform needles are placed into myofascial trigger points — tight knots inside muscle bands — to elicit a local twitch response that releases tension and improves circulation.",
    whatToExpect:
      "You will feel a brief light prick and often a quick muscle twitch as the knot releases. Mild soreness for 24–48 hours is normal, followed by steady relief in the treated muscle.",
    conditions: [
      "Myofascial trigger points",
      "Muscle tension",
      "Tension headaches",
      "Neck and shoulder pain",
      "Low back pain",
      "Sports tightness",
    ],
  },
  {
    code: "05",
    title: "Taping Therapy",
    Icon: Bandage,
    overview:
      "Kinesio and rigid taping support muscles and joints during daily activity or sport without blocking healthy movement, aiding swelling control and postural cueing between visits.",
    whatToExpect:
      "Tape is applied according to your goal — unloading, support, or swelling management — and stays comfortable for 2–5 days through showers and light activity.",
    conditions: [
      "Swelling reduction",
      "Postural cueing",
      "Joint support",
      "Sports injuries",
      "Between-session support",
    ],
  },
  {
    code: "06",
    title: "Cupping Therapy",
    Icon: CircleDot,
    overview:
      "Negative-pressure cups gently lift and decompress the fascia to boost local blood flow, clear stubborn tightness, and support recovery across larger muscle groups.",
    whatToExpect:
      "Cups stay in place for a few minutes with a steady pulling sensation. Circular marks may remain for several days from local circulation — movement typically feels lighter right away.",
    conditions: [
      "Neck tension",
      "Shoulder tightness",
      "Lower back tension",
      "Training recovery",
      "Repetitive strain",
    ],
  },
  {
    code: "07",
    title: "IFT / Ultrasound",
    Icon: AudioWaveform,
    overview:
      "Interferential current (IFT) delivers gentle pain-modulating stimulation into deep tissues, while therapeutic ultrasound supports soft-tissue healing alongside hands-on care.",
    whatToExpect:
      "With IFT you feel a comfortable tingling calibrated to your tolerance. Ultrasound produces a subtle warmth through gel contact during short, comfortable sessions.",
    conditions: [
      "Pain modulation",
      "Soft-tissue healing",
      "Joint pain",
      "Local inflammation",
      "Muscle spasm",
    ],
  },
  {
    code: "08",
    title: "Myofascial Release",
    Icon: Hand,
    overview:
      "Sustained, gentle hands-on pressure over fascial restrictions to restore tissue glide and ease long-standing tension in stiff muscle and connective tissue.",
    whatToExpect:
      "Your physiotherapist applies slow, sustained traction and may guide you through gentle movement as the tissue softens and releases.",
    conditions: [
      "Chronic tightness",
      "Post-immobilisation stiffness",
      "Fascial restrictions",
      "Scar tissue",
      "Widespread tension",
    ],
  },
  {
    code: "09",
    title: "Muscle Energy Technique",
    Icon: Dumbbell,
    overview:
      "An active manual technique where you contract specific muscles lightly against calibrated resistance to reset joint range and calm protective muscle spasm.",
    whatToExpect:
      "You push gently for a few seconds against your therapist's resistance, then relax as the joint is guided further into range. Controlled, pain-free, and effective for stiff joints.",
    conditions: [
      "Joint range restriction",
      "Muscle spasm",
      "Posture imbalances",
      "Stiff joints",
      "Recurring soreness",
    ],
  },
];

const conditions = [
  {
    condition: "Back & sciatica",
    treatments: ["Chiropractic PT", "IASTM", "Cupping", "MET"],
  },
  {
    condition: "Neck & shoulder",
    treatments: ["Dry Needling", "IASTM", "Taping", "MET"],
  },
  {
    condition: "Knee & joint pain",
    treatments: ["IFT / Ultrasound", "Taping", "Bone Setting", "MET"],
  },
  {
    condition: "Sports injuries",
    treatments: ["IASTM", "Dry Needling", "Taping", "Cupping"],
  },
  {
    condition: "Headaches & tension",
    treatments: ["Dry Needling", "Myofascial Release", "MET"],
  },
  {
    condition: "Post-surgical rehab",
    treatments: ["Myofascial Release", "Taping", "IFT / Ultrasound"],
  },
];

const faqs = [
  {
    q: "Which conditions are treated at PhysioFitness?",
    a: "Orthopaedic, neurological, sports, post-surgical, geriatric, and persistent pain conditions are all within our scope. Your initial assessment confirms suitability and determines the right treatment mix.",
  },
  {
    q: "What is IASTM and how does it help?",
    a: "IASTM (Instrument Assisted Soft Tissue Mobilisation) uses shaped steel instruments to locate and treat soft-tissue restrictions. It works well for scar tissue, adhesions, and persistent muscle or tendon tightness.",
  },
  {
    q: "How many sessions before I see results?",
    a: "Many patients notice meaningful change within 3–5 sessions. Total recovery time depends on your condition and goals — your therapist outlines a realistic estimate after your initial assessment.",
  },
  {
    q: "How do you decide which modalities to combine?",
    a: "Every plan starts with movement testing and clinical screening. Modalities are never applied as a preset package; your physiotherapist selects only the techniques that match your stage of recovery and safety profile.",
  },
  {
    q: "Is bone setting or chiropractic PT safe?",
    a: "Yes, when preceded by clinical screening and imaging review where indicated. We check every patient for red-flag conditions before any manipulation and explain each step clearly before starting.",
  },
];

export default function TreatmentsPage() {
  return (
    <>
      <PageBanner
        title="Treatments"
        crumb="Treatments"
        subtitle="Nine specialist physiotherapy modalities in Pokhara, selected strictly after clinical assessment."
      />

      {/* ── Protocols List ────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 max-w-2xl">
            <SectionHeader
              align="left"
              eyebrow="Treatment directory"
              title="Clinical modalities & protocols"
              subtitle="Each session combines targeted hands-on or electrotherapy care with progressive movement so gains last beyond the clinic."
            />
          </div>

          <div className="space-y-6">
            {treatments.map(({ code, title, Icon, overview, whatToExpect, conditions: suited }) => (
              <div
                key={title}
                className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent-blue-soft text-accent-blue grid place-items-center shrink-0">
                        <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="font-mono tabular-nums text-[12px] text-ink-muted block">
                          Protocol {code}
                        </span>
                        <h2 className="text-[20px] font-medium text-ink-primary">
                          {title}
                        </h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                      <div>
                        <h3 className="text-[13px] font-medium text-accent-blue mb-1.5">
                          Overview
                        </h3>
                        <p className="text-[14px] text-ink-secondary leading-relaxed">
                          {overview}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-[13px] font-medium text-accent-green mb-1.5">
                          What to expect
                        </h3>
                        <p className="text-[14px] text-ink-secondary leading-relaxed">
                          {whatToExpect}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 lg:border-l lg:border-line-hairline lg:pl-8 flex flex-col justify-start">
                    <h3 className="text-[13px] font-medium text-ink-muted mb-3">
                      Best suited for
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {suited.map((s) => (
                        <span
                          key={s}
                          className="inline-block bg-surface-page border border-line-hairline rounded-md px-2.5 py-1 text-[12.5px] font-medium text-ink-primary"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Conditions mapping ────────────────────────────────────── */}
      <section className="bg-surface-card border-t border-line-hairline py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Condition guide"
            title="Common conditions we treat"
            subtitle="A practical overview of modalities commonly combined for specific conditions. Your assessment confirms the final plan."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {conditions.map(({ condition, treatments: tx }) => (
              <div
                key={condition}
                className="bg-surface-page border border-line-hairline rounded-xl p-6"
              >
                <h3 className="text-[16px] font-medium text-ink-primary mb-3">
                  {condition}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tx.map((t) => (
                    <span
                      key={t}
                      className="inline-block bg-accent-blue-soft text-accent-blue rounded-md px-2.5 py-1 text-[12px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <CTABanner
            title="Not sure which treatment fits your symptoms?"
            subtitle="Book an initial assessment and we will build a plan around your movement findings."
            buttonText="Book your assessment"
            buttonHref="/contact"
          />
        </div>
      </section>

      <FaqSection faqs={faqs} />
    </>
  );
}
