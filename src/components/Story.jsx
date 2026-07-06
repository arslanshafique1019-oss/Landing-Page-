import React from 'react';

const Story = () => (
  <section id="the-story" className="bg-[#A63A55] text-white py-12 px-4 sm:px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.36em] text-[#FFCDD5] font-semibold">A real order, start to finish</p>
        <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-['Fraunces'] font-bold">
          Sana lists brownies in Lahore. Ahmed finds them in four taps.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-white/80 max-w-3xl mx-auto">
          Sana is a home baker in Lahore listing her brownies at Rs. 400 a box. Ahmed searches "brownies Lahore," finds her profile — 4.9 stars, a reel of her packing process — and orders two boxes for pickup. Sana gets notified, confirms, and they lock in a pickup time over in-app chat.
        </p>
      </div>

      <div className="mx-auto max-w-3xl rounded-[2rem] bg-[#8E2B48]/90 p-8 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.12)] border border-white/10">
        <div className="grid grid-cols-1 gap-6 min-[860px]:grid-cols-3">
          <div>
            <div className="text-4xl sm:text-5xl font-['Fraunces'] font-bold">4.9★</div>
            <div className="mt-2 text-sm uppercase tracking-[0.35em] text-[#FFD7E0] font-semibold">Baker ratings</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-['Fraunces'] font-bold">2 boxes</div>
            <div className="mt-2 text-sm uppercase tracking-[0.35em] text-[#FFD7E0] font-semibold">Order arranged in-app</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-['Fraunces'] font-bold">Pickup</div>
            <div className="mt-2 text-sm uppercase tracking-[0.35em] text-[#FFD7E0] font-semibold">Baker ratings</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Story;