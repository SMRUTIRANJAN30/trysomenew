"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ChevronDown,
  Layers,
  Radio,
  Copy,
  QrCode,
  ShieldCheck,
  Check,
  Monitor,
  Download,
} from "lucide-react";
import { TOOLS_CONFIG, CATEGORY_NAMES, CATEGORY_TINTS, ToolCategory } from "@/config/tools";
import { ToolCard } from "@/components/common/ToolCard";
import { DynamicIcon } from "@/components/common/DynamicIcon";

export default function HomeClient() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent("toggle-command-palette"));
  };

  const popularChips = [
    { label: "Merge PDF", href: "/pdf/merge" },
    { label: "Compress PDF", href: "/pdf/compress" },
    { label: "JPG to PDF", href: "/image/to-pdf" },
    { label: "Image OCR", href: "/ocr/image" },
    { label: "Invoice Generator", href: "/business/invoice" },
    { label: "Resize Image", href: "/image/resize" },
    { label: "Phone ↔ PC Beam", href: "/beam" },
  ];

  const mostUsedTools = TOOLS_CONFIG.slice(0, 8);

  const categoryGroups: ToolCategory[] = ["pdf", "image", "text", "converters", "developer"];

  const whyChoosePoints = [
    {
      number: "01",
      title: "100% In-Browser Execution",
      desc: "Your files never leave your computer. WebAssembly and client JavaScript perform conversions directly in your browser memory.",
    },
    {
      number: "02",
      title: "Zero Queue Delays & File Size Traps",
      desc: "Instant processing without waiting behind server queues or hitting hidden subscription paywalls after 2 files.",
    },
    {
      number: "03",
      title: "No Accounts, Watermarks, or Ads Tracking",
      desc: "Open any tool and start working immediately. No signup forms, no email collection, and no forced branding.",
    },
    {
      number: "04",
      title: "Instant Phone & PC Device Pairing",
      desc: "Beam signature feature connects phone camera, tablet, and laptop clipboard seamlessly with end-to-end encryption.",
    },
  ];

  const ezyPoints = [
    "Built on Debian 13, security updates every day",
    "eZy Browser: HTTPS-only, no telemetry, third-party cookies blocked",
    "Firewall, AppArmor and optional disk encryption",
    "App store, Timeshift backups, dual boot with Windows",
  ];

  const faqs = [
    {
      question: "Are my documents and photos uploaded to your servers?",
      answer:
        "No. Every tool runs completely client-side in your web browser. When you merge PDFs, optimize images, or run OCR, your files are read into local browser memory and never transmitted over the network.",
    },
    {
      question: "Is trysomenew completely free to use?",
      answer:
        "Yes, all 100+ tools are completely free with no usage limits, no credit card requirements, and no watermarks placed on your exported documents.",
    },
    {
      question: "How does the Beam live clipboard pairing work?",
      answer:
        "Beam creates a temporary peer channel using a 6-character room code or QR scan. Text and files are encrypted end-to-end in your browser using Web Crypto AES-GCM before transferring between devices.",
    },
    {
      question: "Can I use these tools on iPhone, Android, and tablets?",
      answer:
        "Yes. The entire platform is built mobile-first and works across iOS Safari, Android Chrome, Firefox, Edge, and macOS Safari without installing native apps.",
    },
    {
      question: "What is the maximum file size I can process?",
      answer:
        "Because processing occurs in your device RAM, you can comfortably process documents up to 100MB-200MB depending on your available device memory.",
    },
  ];

  return (
    <div className="w-full text-left">
      {/* 0. EZY OS BANNER (first thing on the page) */}
      <section className="border-b border-[var(--line)] bg-[#1f2329] text-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 py-5 sm:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-[8px] bg-[#5294e2] flex items-center justify-center">
              <Monitor className="w-6 h-6 text-white" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded bg-white/10 text-[#9cc4f2]">
              New · Our own Linux
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-lg sm:text-xl font-semibold leading-snug">
              Use our Linux now: <span className="text-[#9cc4f2]">eZy OS</span> is free, easy, private and secure.
            </p>
            <p className="text-sm text-white/70 mt-1">
              Built on Debian 13, with eZy Browser, eZy Center and daily security updates. Try it from a USB stick
              or a virtual machine.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://github.com/SMRUTIRANJAN30/ezy-os/releases/latest"
              className="btn-terracotta text-sm"
              rel="noopener"
            >
              <Download className="w-4 h-4 mr-1" />
              <span>Download eZy OS</span>
            </a>
            <a
              href="#ezy-os"
              className="text-sm font-semibold text-[#9cc4f2] hover:underline flex items-center gap-1"
            >
              <span>Learn more</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 1. HERO SECTION (Left-Aligned + Tool Preview Mock) */}
      <section className="py-12 sm:py-16 md:py-20 border-b border-[var(--line)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Left-aligned Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-[var(--ink)] leading-[1.12]">
                PDF, image and file tools that run in your browser
              </h1>

              <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
                Fast, privacy-first tools for documents, conversions, text, and device pairing.
                Everything processes directly on your device with zero server storage.
              </p>

              {/* 640x56px Search Trigger */}
              <div className="max-w-[640px] pt-1">
                <button
                  onClick={openSearch}
                  className="w-full h-14 px-4 sm:px-5 bg-[var(--surface)] border border-[var(--line)] rounded-[6px] text-left text-sm sm:text-base text-[var(--muted)] flex items-center justify-between hover:border-[var(--pine)] transition-colors shadow-xs group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Search className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--pine)]" />
                    <span>Search 100+ tools (e.g. merge pdf, ocr, invoice)...</span>
                  </div>
                  <kbd className="hidden sm:inline-flex px-2 py-1 text-xs font-mono rounded bg-[var(--sunken)] text-[var(--muted)] border border-[var(--line)]">
                    /
                  </kbd>
                </button>
              </div>

              {/* Popular Quick Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-[var(--muted)] mr-1">Popular:</span>
                {popularChips.map((chip) => (
                  <Link
                    key={chip.label}
                    href={chip.href}
                    className="px-2.5 py-1 text-xs font-medium bg-[var(--surface)] border border-[var(--line)] rounded-[6px] hover:border-[var(--pine)] hover:text-[var(--pine)] text-[var(--ink)] transition-colors"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Static Tool Page Preview Mock (No stock illustration) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] p-5 shadow-xs">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--line)]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-[4px] bg-[var(--cat-pdf)] text-[#8A2810] flex items-center justify-center font-bold text-xs">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-[var(--ink)]">Merge PDF</span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--pine)] bg-[var(--pine-tint)] px-2 py-0.5 rounded">
                    Client-Side
                  </span>
                </div>

                {/* Dropzone preview */}
                <div className="border border-dashed border-[var(--line)] rounded-[6px] p-6 text-center bg-[var(--sunken)]/50 mb-4">
                  <div className="w-10 h-10 rounded-[6px] bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center mx-auto text-[var(--pine)] mb-2">
                    <Layers className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-[var(--ink)]">
                    Drop PDF files here to combine
                  </p>
                  <p className="text-[11px] text-[var(--muted)] mt-0.5">
                    Drag to reorder pages before merging
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[var(--muted)]">2 files selected (3.4 MB)</span>
                  <Link href="/pdf/merge" className="btn-terracotta text-xs h-9 px-4">
                    Open Tool
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MOST USED TOOLS (2-Column Compact Rows) */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold">Most used tools</h2>
            <p className="text-sm text-[var(--muted)] mt-0.5">
              Quick access to our core document and conversion utilities.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-sm font-semibold text-[var(--pine)] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>All 100+ tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mostUsedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. CATEGORY SECTIONS (Blocks with tinted icon tiles) */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)] space-y-12">
        {categoryGroups.map((catKey) => {
          const categoryTools = TOOLS_CONFIG.filter((t) => t.category === catKey).slice(0, 4);
          if (categoryTools.length === 0) return null;
          const catName = CATEGORY_NAMES[catKey];
          const tint = CATEGORY_TINTS[catKey];

          return (
            <div key={catKey} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: tint.text }}
                  />
                  <h3 className="text-lg font-semibold">{catName}</h3>
                </div>
                <Link
                  href={`/tools?category=${catKey}`}
                  className="text-xs font-semibold text-[var(--pine)] hover:underline flex items-center gap-1"
                >
                  <span>See all {catName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. BEAM SIGNATURE SECTION (Split Layout) */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] p-6 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[var(--pine-tint)] text-[var(--pine)] text-xs font-semibold">
                <Radio className="w-3.5 h-3.5 text-[var(--terracotta)]" />
                <span>Signature Feature</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold">
                Beam: Send text, links and files from phone to PC
              </h2>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                No sign-in, no cables, and no messaging yourself on WhatsApp. Scan a QR code on your phone
                or enter a 6-character code on your PC to sync in real time with end-to-end encryption.
              </p>

              <div className="pt-2">
                <Link href="/beam" className="btn-terracotta text-sm">
                  <span>Start Beam Session</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: QR + Code Mock */}
            <div className="lg:col-span-5 bg-[var(--sunken)] border border-[var(--line)] rounded-[6px] p-6 text-center space-y-4">
              <div className="inline-block p-3 bg-[var(--surface)] border border-[var(--line)] rounded-[6px]">
                <div className="w-28 h-28 flex items-center justify-center bg-[var(--surface)] text-[var(--ink)]">
                  <QrCode className="w-24 h-24" />
                </div>
              </div>

              <div>
                <div className="text-xs text-[var(--muted)] mb-1">Pairing Code</div>
                <div className="font-mono text-2xl font-bold tracking-widest text-[var(--ink)]">
                  749 283
                </div>
              </div>

              <p className="text-[11px] text-[var(--muted)]">
                End-to-end encrypted with Web Crypto AES-GCM. Auto-expires in 10 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4b. EZY OS (our free operating system) */}
      <section
        id="ezy-os"
        className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]"
      >
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-[8px] p-6 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[var(--pine-tint)] text-[var(--pine)] text-xs font-semibold">
                <Monitor className="w-3.5 h-3.5 text-[var(--terracotta)]" />
                <span>Also from us · Free operating system</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold">eZy OS: easy, private and secure</h2>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                A free desktop operating system built on Debian 13, with its own eZy Browser, eZy Center
                and automatic security updates. Try it from a USB stick or a virtual machine, then install
                it next to Windows or on its own.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[var(--ink)]">
                {ezyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--pine)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/SMRUTIRANJAN30/ezy-os/releases/latest"
                  className="btn-terracotta text-sm"
                  rel="noopener"
                >
                  <Download className="w-4 h-4 mr-1" />
                  <span>Download eZy OS</span>
                </a>
                <a
                  href="https://github.com/SMRUTIRANJAN30/ezy-os#readme"
                  className="text-sm font-semibold text-[var(--pine)] hover:underline flex items-center gap-1"
                  rel="noopener"
                >
                  <span>Details and install guide</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <p className="text-[11px] text-[var(--muted)]">
                64-bit PC · 2 GB RAM (4 GB recommended) · 20 GB disk · UEFI or BIOS. Free, MIT licence for
                eZy's own files. Not affiliated with Debian.
              </p>
            </div>

            {/* Right: simple picture of the eZy OS desktop (dark theme, bottom taskbar) */}
            <div className="lg:col-span-5" aria-hidden="true">
              <div className="rounded-[8px] overflow-hidden border border-[var(--line)] bg-[#1f2329] shadow-xs">
                <div className="h-44 sm:h-52 relative bg-[radial-gradient(circle_at_30%_30%,#2e5b8a_0%,#1f2329_70%)]">
                  <div className="absolute left-4 top-4 space-y-3">
                    {["eZy Browser", "eZy Center", "Install eZy OS"].map((name) => (
                      <div key={name} className="flex flex-col items-center w-16 text-center">
                        <div className="w-9 h-9 rounded-[6px] bg-white/15 border border-white/20" />
                        <span className="text-[9px] text-white/85 mt-1 leading-tight">{name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="absolute right-6 bottom-6 text-right">
                    <div className="text-white font-semibold text-lg">eZy OS</div>
                    <div className="text-white/70 text-[11px]">Easy · Private · Secure</div>
                  </div>
                </div>
                <div className="h-9 bg-[#2b2f36] border-t border-white/10 flex items-center gap-2 px-2">
                  <div className="h-6 px-2 rounded-[4px] bg-[#5294e2] text-white text-[10px] font-semibold flex items-center">
                    eZy
                  </div>
                  <div className="h-6 w-20 rounded-[4px] bg-white/10" />
                  <div className="h-6 w-16 rounded-[4px] bg-white/5" />
                  <div className="ml-auto text-[10px] text-white/80 font-mono pr-1">12:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY PEOPLE USE IT (Short Numbered List) */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 border-b border-[var(--line)]">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold">Why people use trysomenew</h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            Built as a dependable, private alternative to ad-heavy document portals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChoosePoints.map((item) => (
            <div key={item.number} className="space-y-2 border-t border-[var(--line)] pt-4">
              <span className="font-mono text-xs font-semibold text-[var(--pine)]">
                {item.number}
              </span>
              <h4 className="text-base font-semibold text-[var(--ink)]">{item.title}</h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="py-14 sm:py-16 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold">Frequently asked questions</h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            Clear, honest answers about privacy, file processing, and device support.
          </p>
        </div>

        <div className="space-y-3 max-w-3xl">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-[var(--surface)] border border-[var(--line)] rounded-[6px] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-4 text-left font-semibold text-sm sm:text-base text-[var(--ink)] flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--muted)] transition-transform duration-150 shrink-0 ${
                      isOpen ? "rotate-180 text-[var(--pine)]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--line)] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
