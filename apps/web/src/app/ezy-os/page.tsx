import Link from "next/link";
import {
  ArrowRight,
  Download,
  Code2,
  ShieldCheck,
  Globe,
  RefreshCw,
  Cpu,
  Package,
  Compass,
  Check,
} from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/ezy-os",
  "eZy OS: free, easy, private and secure Linux desktop",
  "eZy OS is our free desktop operating system built on Debian 13, with eZy Browser, eZy Center and automatic security updates. Try it from USB or a virtual machine.",
);

const REPO = "https://github.com/SMRUTIRANJAN30/ezy-os";
const DOWNLOAD = `${REPO}/releases/latest`;

const features = [
  {
    icon: Compass,
    title: "Easy from the first minute",
    desc: "A clean dark desktop with one taskbar at the bottom and a start menu on the Windows key. eZy Center welcomes you and keeps everything in one place.",
  },
  {
    icon: Globe,
    title: "eZy Browser built in",
    desc: "Private by default: HTTPS-only, third-party cookies blocked, no telemetry, no sign-in sync, WebRTC IP-leak protection and DuckDuckGo search.",
  },
  {
    icon: ShieldCheck,
    title: "Secure without effort",
    desc: "Firewall on, AppArmor app confinement, kernel and network hardening, a random Wi-Fi address per network and optional full-disk encryption.",
  },
  {
    icon: RefreshCw,
    title: "Always up to date",
    desc: "Security updates install by themselves every day. eZy Center checks for system, app and eZy OS updates and installs them with one click.",
  },
  {
    icon: Cpu,
    title: "Runs almost anywhere",
    desc: "Modern UEFI PCs with Secure Boot and older BIOS PCs, from a USB stick or in a virtual machine. In VirtualBox the screen fits the window.",
  },
  {
    icon: Package,
    title: "Everything you need",
    desc: "App store with Debian and Flathub apps, media codecs, Wi-Fi firmware, printers, Bluetooth, and Timeshift snapshots to undo a bad change.",
  },
];

const steps = [
  {
    title: "Download",
    desc: "Get the eZy OS ISO file from the latest release. Check it with the .sha256 file next to it.",
  },
  {
    title: "Try it",
    desc: "Write it to a USB stick with balenaEtcher or Rufus and start your PC from it, or open it in a virtual machine. Nothing on your PC changes while you try.",
  },
  {
    title: "Install",
    desc: "Click Install eZy OS on the desktop. Install it next to Windows or on its own, with optional disk encryption.",
  },
];

const specs = [
  ["Based on", "Debian 13 \"Trixie\", security support until about 2030"],
  ["Desktop", "XFCE with the eZy dark theme, Papirus icons, Noto fonts"],
  ["Computer", "64-bit PC, UEFI (Secure Boot) or BIOS"],
  ["Memory", "2 GB RAM, 4 GB recommended"],
  ["Disk", "20 GB free space"],
  ["Price", "Free. eZy's own files are MIT licensed"],
];

const faqs = [
  {
    q: "Is eZy OS free?",
    a: "Yes. eZy OS is free to download, use and share. There are no ads, accounts or paid features.",
  },
  {
    q: "Is eZy OS Linux?",
    a: "Yes. eZy OS is a Linux desktop built on Debian 13, with its own browser, app center, look and security settings, so it is ready to use without setup.",
  },
  {
    q: "Will trying it delete Windows?",
    a: "No. Starting eZy OS from a USB stick or a virtual machine changes nothing on your PC. Only the installer writes to the disk, and it can install eZy OS next to Windows.",
  },
  {
    q: "How do updates work?",
    a: "Security updates install automatically every day. Other updates, and new eZy OS versions, appear in eZy Center, where you install them with one click.",
  },
];

export default function EzyOsPage() {
  return (
    <div className="w-full text-left">
      {/* Hero */}
      <section className="py-12 sm:py-16 border-b border-[var(--line)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[var(--pine-tint)] text-[var(--pine)] text-xs font-semibold">
              Our free operating system
            </div>
            <h1 className="text-[var(--ink)] leading-[1.12]">eZy OS: easy, private and secure</h1>
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              A free Linux desktop for everyone, built on Debian 13, with its own eZy Browser, eZy Center and
              automatic security updates.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href={DOWNLOAD} className="btn-terracotta text-sm" rel="noopener">
                <Download className="w-4 h-4 mr-1" />
                <span>Download eZy OS</span>
              </a>
              <a
                href={REPO}
                className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold rounded-[6px] bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--pine)] text-[var(--ink)] transition-colors"
                rel="noopener"
              >
                <Code2 className="w-4 h-4" />
                <span>Source on GitHub</span>
              </a>
            </div>
            <p className="text-xs text-[var(--muted)]">
              64-bit PC · 4 GB RAM recommended · 20 GB disk · about 1.9 GB download
            </p>
          </div>
          <div className="lg:col-span-7">
            <img
              src="/ezy-os/desktop.webp"
              width={1280}
              height={800}
              alt="The eZy OS desktop: dark theme with the eZy menu, taskbar at the bottom and desktop icons"
              className="w-full h-auto rounded-[8px] border border-[var(--line)] shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold">Why eZy OS</h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">Ready to use, private by default and kept up to date.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] p-5 space-y-2">
              <div className="w-9 h-9 rounded-[6px] bg-[var(--pine-tint)] text-[var(--pine)] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* eZy Center */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <img
            src="/ezy-os/center.webp"
            width={1280}
            height={800}
            loading="lazy"
            alt="eZy Center welcome page with buttons to install eZy OS, browse the web, get apps, check updates and set up backups"
            className="w-full h-auto rounded-[8px] border border-[var(--line)] shadow-xs"
          />
        </div>
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-3">
          <h2 className="text-xl sm:text-2xl font-semibold">eZy Center keeps it simple</h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            One window for everything: install eZy OS, check updates, see your security status, set up backups,
            printers and Bluetooth, and read what is new in each version.
          </p>
          <p className="text-sm text-[var(--muted)]">Press the Windows key at any time to open the eZy menu.</p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold">Start using eZy OS in 3 steps</h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">Try it first. Install only when you like it.</p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="space-y-2 border-t border-[var(--line)] pt-4">
              <span className="font-mono text-xs font-semibold text-[var(--pine)]">0{i + 1}</span>
              <h3 className="text-base font-semibold text-[var(--ink)]">{s.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 bg-[var(--sunken)] border border-[var(--line)] rounded-[8px] p-5 text-sm text-[var(--ink)]">
          <strong>Try it in VirtualBox:</strong> New VM, type Linux / Debian (64-bit), 4 GB RAM, 2 CPUs, 25 GB disk,
          tick <em>Enable EFI</em>, attach the ISO and start. eZy OS starts by itself after 5 seconds.
        </div>
      </section>

      {/* Specs + FAQ */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)] grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-5">Details</h2>
          <dl className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] divide-y divide-[var(--line)]">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-4 px-4 py-3 text-sm">
                <dt className="text-[var(--muted)]">{k}</dt>
                <dd className="col-span-2 text-[var(--ink)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-5">Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-[var(--line)] pt-3">
                <h3 className="text-base font-semibold text-[var(--ink)] flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-[var(--pine)]" />
                  {f.q}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mt-1 pl-6">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold">Use eZy OS today</h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Free download. Read the{" "}
              <a href={`${REPO}/blob/main/docs/INSTALLATION_GUIDE.md`} className="text-[var(--pine)] hover:underline" rel="noopener">
                install guide
              </a>{" "}
              or{" "}
              <a href={`${REPO}/issues`} className="text-[var(--pine)] hover:underline" rel="noopener">
                report a problem
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={DOWNLOAD} className="btn-terracotta text-sm" rel="noopener">
              <Download className="w-4 h-4 mr-1" />
              <span>Download eZy OS</span>
            </a>
            <Link href="/tools" className="text-sm font-semibold text-[var(--pine)] hover:underline flex items-center gap-1">
              <span>Back to the tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <p className="text-xs text-[var(--muted)] mt-6">
          Made by Smrutiranjan Sahoo. eZy OS is not affiliated with Debian. Debian, Linux and the other included
          software keep their own open-source licences.
        </p>
      </section>
    </div>
  );
}
