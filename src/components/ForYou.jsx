import React, { useState } from 'react';

const features = {
  bakers: [
    { icon: '🧁', title: 'Zero commission', desc: 'Keep 100% of your sales. No hidden fees.' },
    { icon: '📦', title: 'Order management', desc: 'Dashboard for incoming orders & scheduling.' },
    { icon: '📍', title: 'Local discovery', desc: 'Get found by nearby food lovers.' },
    { icon: '⭐', title: 'Customer reviews', desc: 'Build your reputation with ratings.' }
  ],
  customers: [
    { icon: '🍪', title: 'Fresh & local', desc: 'Order from home bakers near you.' },
    { icon: '🚚', title: 'Track delivery', desc: 'Real-time status from oven to door.' },
    { icon: '🔍', title: 'Discover new treats', desc: 'Explore unique desserts daily.' },
    { icon: '❤️', title: 'Support small biz', desc: 'Directly support your community.' }
  ]
};

const ForYou = () => {
  const [role, setRole] = useState('bakers');
  const current = features[role];

  return (
    <section id="for-you" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.36em] text-[#B85F6A] font-semibold">Built for both sides</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-['Fraunces'] font-bold text-[#26140E]">
          One app, two very different days.
        </h2>
      </div>
      <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-[#5B1A33] bg-[#FFF5F3] p-1 shadow-sm">
        <div className="flex items-center justify-between rounded-[1.5rem] bg-white p-1">
          <button
            type="button"
            onClick={() => setRole('bakers')}
            className={`flex-1 rounded-[1.35rem] px-5 py-3 text-sm font-semibold transition ${
              role === 'bakers'
                ? 'bg-[#5B1A33] text-white shadow-sm'
                : 'text-[#6B5A52] hover:bg-[#F7E5E9]'
            }`}
          >
            For bakers
          </button>
          <button
            type="button"
            onClick={() => setRole('customers')}
            className={`flex-1 rounded-[1.35rem] px-5 py-3 text-sm font-semibold transition ${
              role === 'customers'
                ? 'bg-[#5B1A33] text-white shadow-sm'
                : 'text-[#6B5A52] hover:bg-[#F7E5E9]'
            }`}
          >
            For customers
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-10">
        {current.map((f, i) => (
          <div
            key={i}
            className="bg-[#FFFBF6] p-5 rounded-3xl border border-[#E5D6CE] shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl leading-none">{f.icon}</div>
              <div>
                <h4 className="font-['Fraunces'] text-lg font-semibold text-[#26140E]">{f.title}</h4>
                <p className="text-[#6B5A52] text-sm mt-2">{f.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ForYou;