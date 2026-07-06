import React from 'react';

const problems = [
  { title: 'No real storefront', desc: 'Bakers run their whole business through Instagram bio links and forwarded WhatsApp messages.' },
  { title: 'No order tracking', desc: '"Is this confirmed?" gets asked in every chat thread, for every order, every single day.' },
  { title: 'No discovery', desc: 'Great bakers stay invisible outside their own following. Customers can\'t search by what\'s near them.' }
];

const ProblemStrip = () => (
  <div className="bg-[#3A1020] text-white py-12 px-4 sm:px-6 mt-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-[#E7A93D] text-xs font-mono font-semibold tracking-wider">RIGHT NOW</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {problems.map((p, i) => (
          <div key={i} className="text-center">
            <h3 className="text-xl font-['Fraunces'] font-semibold mb-2">{p.title}</h3>
            <p className="text-white/70 text-sm max-w-xs mx-auto">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ProblemStrip;