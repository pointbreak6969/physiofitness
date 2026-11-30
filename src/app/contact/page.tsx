import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageBanner from "@/components/shared/PageBanner";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact & appointments"
        crumb="Contact"
        subtitle="Call the clinic desk or send a message to schedule your initial physiotherapy assessment."
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Clinic Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-blue-soft text-accent-blue grid place-items-center shrink-0">
                    <Phone className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-medium text-ink-primary">
                      Phone
                    </h2>
                    <a
                      href="tel:+977061451237"
                      className="text-[14.5px] font-mono tabular-nums text-accent-blue hover:text-accent-blue-hover transition-colors duration-150 mt-0.5 inline-block"
                    >
                      +977 061-451237
                    </a>
                  </div>
                </div>

                <div className="border-t border-line-hairline pt-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-blue-soft text-accent-blue grid place-items-center shrink-0">
                    <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-medium text-ink-primary">
                      Email
                    </h2>
                    <a
                      href="mailto:physiofitnesspain@gmail.com"
                      className="text-[14.5px] text-ink-secondary hover:text-accent-blue transition-colors duration-150 mt-0.5 inline-block break-all"
                    >
                      physiofitnesspain@gmail.com
                    </a>
                  </div>
                </div>

                <div className="border-t border-line-hairline pt-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-green-soft text-accent-green grid place-items-center shrink-0">
                    <Clock className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-[15px] font-medium text-ink-primary mb-2">
                      Opening hours
                    </h2>
                    <div className="space-y-1.5 text-[13.5px]">
                      <div className="flex justify-between gap-4">
                        <span className="text-ink-secondary">Mon – Fri</span>
                        <span className="font-mono tabular-nums text-ink-primary">
                          07:00 – 21:00
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-ink-secondary">Saturday</span>
                        <span className="font-mono tabular-nums text-ink-primary">
                          09:00 – 21:00
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-ink-secondary">Sunday</span>
                        <span className="text-accent-green font-medium">
                          By appointment
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="bg-surface-dark text-ink-on-dark rounded-2xl p-6 sm:p-8 border border-line-dark">
                <div className="clinical-rule mb-4" aria-hidden="true">
                  <span className="clinical-rule-blue" />
                  <span className="clinical-rule-green" />
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-[18px] h-[18px] text-ink-on-dark-muted shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h2 className="text-[18px] font-medium text-ink-on-dark mb-1.5">
                      Clinic address
                    </h2>
                    <p className="text-[14.5px] text-ink-on-dark-muted leading-relaxed">
                      PhysioFitness Pain and Rehabilitation Center
                      <br />
                      Birauta-17, Pokhara 33700
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7 bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8">
              <h2 className="text-[22px] font-medium text-ink-primary mb-1.5">
                Send a booking or enquiry
              </h2>
              <p className="text-[14px] text-ink-secondary mb-6">
                Fill in your details below and our clinic desk will follow up with available times.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Map */}
          <div className="mt-10 bg-surface-card border border-line-hairline rounded-2xl p-2">
            <div className="rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/6] bg-surface-raised">
              <iframe
                title="PhysioFitness Pain and Rehabilitation Center location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3516.39856379568!2d83.9736332!3d28.195200999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595003dc815ab%3A0xbdfa1d91f44316e6!2sPhysioFitness%20Pain%20And%20Rehabilitation%20Centre!5e0!3m2!1sen!2snp!4v1780385376366!5m2!1sen!2snp"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
