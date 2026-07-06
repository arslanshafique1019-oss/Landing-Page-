import React from 'react';

const Hero = () => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-16 flex flex-col min-[860px]:flex-row items-center gap-10">
    <div className="flex-1 space-y-5 text-center lg:text-left">
      <div className="inline-block bg-[#5B1A33]/10 text-[#5B1A33] text-xs font-semibold px-3 py-1 rounded-full font-mono tracking-wider">
        LAUNCHING FIRST IN KARACHI & LAHORE
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#26140E] leading-tight font-['Fraunces']">
        Your cakes deserve<br className="hidden sm:inline" />
        <span className="text-[#5B1A33]">more than a WhatsApp inbox.</span>
      </h1>
      <p className="text-[#6B5A52] text-base sm:text-lg max-w-md mx-auto lg:mx-0">
        Sweetly Found is a storefront for home bakers — post your menu, get discovered by people nearby, and manage every order in one place. No more chasing DMs.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center lg:justify-start">
        <a
          href="#waitlist"
          className="bg-[#5B1A33] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#4a1429] transition shadow-md text-center"
        >
          Join the waitlist
        </a>
        <a
          href="#how-it-works"
          className="border border-[#5B1A33] text-[#5B1A33] px-7 py-3 rounded-full font-semibold hover:bg-[#5B1A33]/5 transition text-center"
        >
          See how it works
        </a>
      </div>
    </div>
    <div className="flex-1 flex justify-center w-full">
      <div className="relative max-w-md w-full px-4 sm:px-6">
        <div className="absolute -left-6 top-8 h-36 w-36 rounded-full bg-[#F6EDE4] blur-3xl opacity-80" />
        <div className="absolute -right-8 top-20 h-32 w-32 rounded-full bg-[#B95B6D]/15 blur-3xl" />

        <div className="relative overflow-hidden rounded-[2rem] border border-[#E5D6CE] bg-white p-6 shadow-[0_40px_90px_rgba(90,25,41,0.12)] sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <div className="font-['Fraunces'] text-xl font-semibold text-[#5B1A33]">Rabia Bakes</div>
              <div className="mt-1 text-sm uppercase tracking-[0.2em] text-[#A7787D]">Karachi · Custom fondant cakes</div>
            </div>
            <div className="rounded-full border border-[#E5D6CE] bg-[#F9F1EF] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B1A33]">
              confirmed
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#4A1A2A]">
            <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#E5D6CE] pb-4">
              <span>Custom chocolate cake (6&quot;)</span>
              <span className="font-mono">Rs. 2,500</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#E5D6CE] pb-4">
              <span>Brownie box × 2</span>
              <span className="font-mono">Rs. 800</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4 text-[#6B5A52] pb-4">
              <span>Delivery — Gulshan</span>
              <span className="font-mono">Rs. 150</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-[#E5D6CE] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-[#6B5A52] uppercase tracking-[0.25em] font-mono">Order #0417</div>
            <div className="rounded-full bg-[#E8F4EE] px-4 py-2 text-sm font-semibold text-[#2E6D59]">
              Confirmed
            </div>
          </div>

          <div className="absolute -bottom-6 right-5 rounded-full bg-[#F6EDE4] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F6A6F] shadow-sm">
            right now
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;