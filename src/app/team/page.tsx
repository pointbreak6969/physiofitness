import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/shared/PageBanner";
import SectionHeader from "@/components/shared/SectionHeader";
import CTABanner from "@/components/shared/CTABanner";

const team = [
  {
    name: "Dr. Prakat Khanal",
    role: "Co-Founder & Physiotherapist",
    focus:
      "Leads clinical assessment, manual therapy, musculoskeletal rehabilitation, and individualised return-to-movement programming.",
    image: "/teammember1.jpg",
    objectPosition: "object-[70%_42%]",
  },
  {
    name: "Yuddha Baral",
    role: "Co-Founder & Head of Management",
    focus:
      "Oversees patient coordination, clinic operations, scheduling, and the supervised gym and rehabilitation environment.",
    image: "/teammember2.jpg",
    objectPosition: "object-[65%_62%]",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageBanner
        title="Our team"
        crumb="Team"
        subtitle="The clinical and operational leadership behind PhysioFitness Pain and Rehabilitation Center."
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Clinicians & leadership"
            title="Dedicated to clear, patient-first care"
            subtitle="Working together in Birauta-17, Pokhara so every assessment, treatment session, and gym progression stays coordinated."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            {team.map(({ name, role, focus, image, objectPosition }) => (
              <div
                key={name}
                className="bg-surface-card border border-line-hairline rounded-2xl p-2 flex flex-col"
              >
                <div className="aspect-[4/5] rounded-lg relative overflow-hidden bg-surface-raised">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(min-width: 768px) 440px, 100vw"
                    className={`object-cover ${objectPosition}`}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-[19px] font-medium text-ink-primary">
                      {name}
                    </h2>
                    <p className="text-[13.5px] font-medium text-accent-blue mt-0.5 mb-3">
                      {role}
                    </p>
                    <p className="text-[14px] text-ink-secondary leading-relaxed">
                      {focus}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-primary hover:text-accent-blue transition-colors duration-150"
                  >
                    Book an appointment
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <CTABanner
            title="Ready to schedule your first visit?"
            subtitle="Meet with our clinic team in Birauta-17, Pokhara for a structured assessment."
            buttonText="Book assessment"
            buttonHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
