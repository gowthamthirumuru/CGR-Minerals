import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { MINERAL_GRADES } from "@/data/grades";
import { MAIN_NAV } from "@/data/navigation";
import { CgrLogoMark } from "./CgrLogoMark";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(218,228,245,0.12)] bg-[#03070E] text-[#F2F4F8]">
      <div className="mx-auto max-w-[1440px] px-5 pb-[max(3rem,env(safe-area-inset-bottom))] pt-12 md:px-10 md:pb-12 md:pt-20">
        {/* Top Brand + Quick RFQ Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(218,228,245,0.1)] pb-10 lg:flex-row lg:items-end lg:gap-8 lg:pb-12">
          <div className="flex items-start gap-4">
            <CgrLogoMark tone="dark" size="lg" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5AE7C]">
                Captive Sericite Mines • AP &amp; TG
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] md:text-3xl">
                {COMPANY.name}
              </h2>
              <p className="mt-1 max-w-md text-sm text-[#9CA9BE]">
                {COMPANY.mineralType} — Direct mine-to-industry bulk supply across India and export ports.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <Link
              href="/quality-lab"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C]"
            >
              GSI &amp; NABL Lab Reports
            </Link>
            <Link
              href="/quote"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54]"
            >
              <span>Request Bulk RFQ</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Architectural Directory — Compact 2-Col Links on Phones */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 lg:grid-cols-4 lg:gap-10 lg:py-12">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5AE7C]">
              Geological Reserve
            </p>
            <p className="mt-2.5 font-display text-2xl font-semibold text-[#F2F4F8]">
              {COMPANY.reservesDisplay}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA9BE]">
              Continuous Andhra Pradesh &amp; Telangana (AP &amp; TG) sericite belt verified by Geological Survey of India (GSI), LUCID NABL, and NRDCS laboratories.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#9CA9BE]">
              {COMPANY.coordinates}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5AE7C]">
              Platform
            </p>
            <ul className="mt-3 space-y-2">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/quote"
                  className="inline-flex min-h-[32px] items-center text-sm text-[#DF8448] transition-colors hover:text-[#F5AE7C]"
                >
                  Bulk RFQ Configurator →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5AE7C]">
              Sericite Grades
            </p>
            <ul className="mt-3 space-y-2">
              {MINERAL_GRADES.map((grade) => (
                <li key={grade.id}>
                  <Link
                    href={`/products/${grade.id}`}
                    className="group flex min-h-[32px] items-center justify-between gap-2 text-sm text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
                  >
                    <span className="truncate">{grade.name}</span>
                    <span className="hidden font-mono text-[11px] text-[#6C7A91] group-hover:text-[#F5AE7C] sm:inline">
                      {grade.code}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5AE7C]">
              AP &amp; TG Mine &amp; Sales Desk
            </p>
            <ul className="mt-3 space-y-3 text-sm text-[#9CA9BE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DF8448]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">{COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DF8448]" aria-hidden="true" />
                <div className="flex flex-col gap-1 font-mono text-xs">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F2F4F8]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DF8448]" aria-hidden="true" />
                <div className="flex flex-col gap-0.5 font-mono text-xs">
                  <a
                    href={COMPANY.emailHref}
                    className="inline-flex min-h-[32px] items-center break-all transition-colors hover:text-[#F2F4F8]"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Architectural Legal & Watermark */}
        <div className="flex flex-col justify-between gap-4 border-t border-[rgba(218,228,245,0.1)] pt-8 text-xs text-[#6C7A91] sm:flex-row sm:items-center">
          <p>
            © 2026 {COMPANY.name}. All geological assay data sourced from verified laboratory reports.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA9BE]">
            {COMPANY.sealTagline}
          </p>
        </div>
      </div>

      {/* Monumental Typographic Subtle Ghost Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-[rgba(218,228,245,0.05)] py-3 text-center font-display text-[11vw] font-bold leading-none tracking-[-0.05em] text-[rgba(218,228,245,0.03)]"
      >
        CGR MINERALS
      </div>
    </footer>
  );
}
