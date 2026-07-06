import React, { useState } from 'react';

const Waitlist = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('customer');
  const [submitted, setSubmitted] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setMsg('Please enter a valid email');
      return;
    }
    setSubmitted(true);
    setMsg("🎉 You're on the list! We'll notify you when we launch.");
    setTimeout(() => {
      setSubmitted(false);
      setMsg('');
      setEmail('');
    }, 5000);
  };

  return (
    <section id="waitlist" className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-[#FFFBF6] p-6 sm:p-8 md:p-12 rounded-3xl shadow-lg border border-[#5B1A33]/5">
        <div className="text-center mb-6">
          <span className="text-[#5B1A33] text-xs font-mono font-semibold tracking-wider bg-[#5B1A33]/10 px-3 py-1 rounded-full">
            COHORT 01 — BUILDING NOW
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-['Fraunces'] font-bold text-[#26140E] text-center">
          Be first in line when we open.
        </h2>
        <p className="text-[#6B5A52] text-center mt-2 text-sm sm:text-base">
          Tell us which side of the counter you're on — we'll let you know the moment Sweetly Found is live in your city.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 sm:px-5 py-3 rounded-full border border-[#5B1A33]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[#5B1A33]/40 text-sm sm:text-base"
              required
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-4 sm:px-5 py-3 rounded-full border border-[#5B1A33]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[#5B1A33]/40 text-sm sm:text-base"
            >
              <option value="baker">I'm a baker</option>
              <option value="customer">I'm a customer</option>
            </select>
            <button
              type="submit"
              className="bg-[#5B1A33] text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-[#4a1429] transition shadow-md whitespace-nowrap text-sm sm:text-base"
            >
              Join waitlist
            </button>
          </div>
          {msg && (
            <div className={`text-center text-sm font-medium ${submitted ? 'text-[#4C7A6C]' : 'text-[#A63A55]'}`}>
              {msg}
            </div>
          )}
          {submitted && (
            <div className="border border-dashed border-[#4C7A6C] bg-[#f2f9f6] p-4 rounded-xl text-center mt-4">
              <div className="font-['IBM_Plex_Mono'] text-xs sm:text-sm text-[#6B5A52]">✔ CONFIRMED · WAITLIST</div>
              <div className="font-['Fraunces'] text-lg sm:text-xl text-[#5B1A33]">{email}</div>
              <div className="text-xs text-[#6B5A52]/70">role: {role}</div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Waitlist;