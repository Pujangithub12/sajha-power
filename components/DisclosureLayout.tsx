import Link from "next/link";
import {
  ChevronRight,
  FileBarChart,
  FileSpreadsheet,
  Megaphone,
  MessageCircleQuestion,
  ArrowRight,
} from "lucide-react";
import { cookies } from "next/headers";
import DisclosureFileList from "@/components/DisclosureFileList";
import DisclosureAdminUpload from "@/components/DisclosureAdminUpload";
import { ADMIN_SESSION_COOKIE, isValidSessionToken } from "@/lib/adminAuth";
import type { DisclosureCategory, DisclosureFile } from "@/lib/appwrite";

const NAV_ITEMS: {
  category: DisclosureCategory;
  label: string;
  description: string;
  icon: typeof FileBarChart;
}[] = [
  {
    category: "annual-financial-statements",
    label: "Annual Financial Statements",
    description: "Audited yearly reports",
    icon: FileBarChart,
  },
  {
    category: "quarterly-financial-statements",
    label: "Quarterly Financial Statements",
    description: "Unaudited quarterly results",
    icon: FileSpreadsheet,
  },
  {
    category: "news-and-notice",
    label: "News & Notice",
    description: "Announcements & notices",
    icon: Megaphone,
  },
];

export default async function DisclosureLayout({
  category,
  title,
  subtitle,
  files,
}: {
  category: DisclosureCategory;
  title: string;
  subtitle: string;
  files: DisclosureFile[];
}) {
  const cookieStore = await cookies();
  const isAdmin = isValidSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page header */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary-50 via-white to-primary-100 border-b border-primary-100">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary-300/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-16 w-72 h-72 bg-secondary-200/30 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h1>
          <div className="w-16 h-1 rounded-full bg-gradient-primary mt-5 mb-5" />
          <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">{subtitle}</p>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Disclosure</h2>
              </div>
              <ul className="p-2">
                {NAV_ITEMS.map((item) => {
                  const active = item.category === category;
                  const Icon = item.icon;
                  return (
                    <li key={item.category}>
                      <Link
                        href={`/disclosure/${item.category}`}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors ${
                          active ? "bg-primary-50" : "hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? "bg-gradient-primary text-white shadow"
                              : "bg-slate-100 text-slate-500 group-hover:bg-primary-100 group-hover:text-primary-600"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-sm font-semibold leading-snug ${
                              active ? "text-primary-700" : "text-slate-800"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">{item.description}</span>
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            active
                              ? "text-primary-600"
                              : "text-slate-300 group-hover:text-primary-500 group-hover:translate-x-0.5"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-6 text-white shadow-lg">
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
              <MessageCircleQuestion className="relative w-8 h-8 mb-3 opacity-90" />
              <h3 className="relative text-lg font-bold">Shareholder queries?</h3>
              <p className="relative text-sm text-white/85 mt-2 leading-relaxed">
                Can&apos;t find a document or have a question about a disclosure? Get in touch with us.
              </p>
              <Link
                href="/contact"
                className="relative inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg bg-white text-primary-700 text-sm font-semibold shadow hover:shadow-md hover:gap-3 transition-all"
              >
                Contact us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>

          {/* Documents */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-100">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-slate-900">Published documents</h2>
                <p className="text-sm text-slate-500 mt-0.5">{title}</p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-xs font-semibold whitespace-nowrap">
                {files.length} {files.length === 1 ? "document" : "documents"}
              </span>
            </div>
            {isAdmin && <DisclosureAdminUpload category={category} />}
            <DisclosureFileList category={category} files={files} isAdmin={isAdmin} />
          </div>
        </div>
      </section>
    </div>
  );
}
