import React, { useState } from 'react';
import { Mail, Sparkles, CheckCircle2 } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden border-t border-[#D4AF37]/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="p-10 sm:p-14 rounded-3xl bg-[#1C1C1C] border border-[#D4AF37]/30 text-center relative overflow-hidden shadow-2xl">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Privileged Access</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white">
              Join the TURADO Club
            </h2>

            <p className="text-neutral-300 text-sm font-light leading-relaxed">
              Subscribe to receive private invitations to limited horology allocations, bespoke studio previews, and exclusive collector events.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] font-semibold text-sm flex items-center justify-center gap-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                <span>Welcome to the TURADO Club. Check your inbox for your private gift!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-4">
                <div className="relative flex-1">
                  <Mail className="w-5 h-5 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your VIP email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/80 border border-[#D4AF37]/40 rounded-2xl pl-12 pr-4 py-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-[#D4AF37]/20"
                  id="newsletter-subscribe-btn"
                >
                  Join Club
                </button>
              </form>
            )}

            <p className="text-[10px] text-neutral-400">
              We respect your privacy. Unsubscribe at any time. No spam, ever.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
