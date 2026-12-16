import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MessageSquare } from "lucide-react";
import { PageHeroBanner } from "@/components/shared";
import { InquiryForm } from "@/components/domain/InquiryForm";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect directly with CGR Minerals in Andhra Pradesh & Telangana (AP & TG) for bulk Sericite mineral supply, lab samples, and technical inquiries.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Logistics & Dispatch Hub Banner */}
      <PageHeroBanner
        eyebrow={`${COMPANY.operatingEntity} • Direct Sales & Dispatch Desk`}
        title="Contact"
        accentTitle="Us"
        imageSrc={ASSET_MANIFEST.headers.contact}
        imageAlt="CGR Minerals twilight warehouse bay with stacked 1 MT FIBC jumbo bags and transport fleet"
      />

      {/* Centered Inquiry Section Matching Reference Format */}
      <section className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          {/* Centered Direct Contact Headline */}
          <div className="text-center">
            <div className="flex flex-col items-center justify-center gap-1.5 font-display text-xl font-medium tracking-tight text-[#F2F4F8] sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2 sm:text-2xl md:text-3xl">
              <a
                href={COMPANY.phones[0].href}
                className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F5AE7C]"
              >
                {COMPANY.phones[0].display}
              </a>
              <span className="hidden text-[#DF8448] sm:inline" aria-hidden="true">
                |
              </span>
              <a
                href={COMPANY.emailHref}
                className="inline-flex min-h-[40px] items-center break-all transition-colors hover:text-[#F5AE7C]"
              >
                {COMPANY.email}
              </a>
            </div>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#9CA9BE]">
              Please fill in the form below with your enquiry and a member of
              our team will respond promptly. Alternatively, feel free to call
              or WhatsApp our sales desk directly.
            </p>
          </div>

          {/* Centered Form Box */}
          <div className="mt-8 sm:mt-10">
            <InquiryForm />
          </div>

          {/* Bottom 2-Column Our Details + Yard Card */}
          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <h2 className="border-b border-[rgba(218,228,245,0.14)] pb-3 font-display text-2xl font-semibold text-[#F2F4F8]">
                Our Details
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <div className="font-semibold text-[#F5AE7C]">
                    Operations &amp; Quarry Corridor:
                  </div>
                  <p className="mt-1 leading-relaxed text-[#9CA9BE]">
                    {COMPANY.operatingEntity} Captive Sericite Mines
                    <br />
                    {COMPANY.region}
                    <br />
                    {COMPANY.country}
                  </p>
                </div>

                <div>
                  <div className="font-semibold text-[#F5AE7C]">Email:</div>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-1 inline-flex min-h-[36px] items-center break-all font-mono text-[#F2F4F8] transition-colors hover:text-[#DF8448]"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div>
                  <div className="font-semibold text-[#F5AE7C]">
                    Direct Phones:
                  </div>
                  <div className="mt-1 space-y-1 font-mono text-[#F2F4F8]">
                    {COMPANY.phones.slice(0, 2).map((p) => (
                      <div key={p.raw}>
                        <a
                          href={p.href}
                          className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#DF8448]"
                        >
                          {p.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap">
                  <a
                    href={COMPANY.emailHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:px-5"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                  <a
                    href={COMPANY.phones[0].whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#0B1426] px-4 py-2.5 text-xs font-medium text-[#F2F4F8] transition-colors hover:border-[#4ADE80]/60 hover:text-[#4ADE80] sm:px-5"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-md border border-[rgba(218,228,245,0.12)] bg-[#0B1426]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050A14]">
                  <Image
                    src={ASSET_MANIFEST.logisticsDispatch.src}
                    alt={ASSET_MANIFEST.logisticsDispatch.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="font-display text-sm font-semibold text-[#F2F4F8]">
                    Mine Dispatch Yard &amp; Stockpile
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9CA9BE]">
                    Bulk tippers and containerized 1 MT FIBC jumbo bag logistics
                    direct from our AP &amp; TG reserves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
