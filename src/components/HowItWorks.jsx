import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Post your menu',
    desc: 'Set up your baker profile, upload photos and reels of your work, and list what you\'re selling with prices.'
  },
  {
    num: '02',
    title: 'Get discovered & ordered',
    desc: 'Customers nearby search, browse your profile, and place an order — with delivery or pickup, right in the app.'
  },
  {
    num: '03',
    title: 'Confirm & deliver',
    desc: 'You get notified instantly, confirm the order, chat if needed, and mark it delivered. Reviews follow.'
  }
];

const HowItWorks = () => (
  <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
    <div className="text-center mb-10 sm:mb-12">
      <p className="text-xs uppercase tracking-[0.36em] text-[#B85F6A] font-semibold">How it works</p>
      <h2 className="mt-3 text-3xl sm:text-4xl font-['Fraunces'] font-bold text-[#26140E]">
        From first post to five stars.
      </h2>
      <p className="text-[#6B5A52] mt-3 text-sm sm:text-base max-w-2xl mx-auto">
        One flow, built for how bakers already work — just without the chaos.
      </p>
    </div>

    <div className="mx-auto rounded-[2rem] border border-[#D8C0B7] bg-[#FFFBF6] shadow-sm sm:px-6 sm:py-6">
      {steps.map((s, index) => (
        <div key={s.num} className={`${index < steps.length - 1 ? 'border-b border-[#E5D6CE]' : ''} px-5 py-6 sm:px-8`}>
          <div className="text-xs uppercase tracking-[0.35em] text-[#B85F6A] font-semibold mb-3">Step {s.num}</div>
          <h3 className="text-xl sm:text-2xl font-['Fraunces'] font-semibold text-[#26140E]">
            {s.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#6B5A52]">
            {s.desc}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;