import React, { useState } from 'react';
import { Star, Quote, Plus, CheckCircle2, MessageSquare, X } from 'lucide-react';
import { Review } from '../types';

interface TestimonialsProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ reviews, onAddReview }) => {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [watchName, setWatchName] = useState('ChronoX Royal Tourbillon Mark IV');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author,
      role: role || 'Horology Enthusiast',
      rating,
      date: 'Just Now',
      comment,
      verifiedPurchase: true,
      watchName,
    };

    onAddReview(newRev);
    setShowReviewModal(false);
    setAuthor('');
    setRole('');
    setComment('');
  };

  return (
    <section id="testimonials" className="py-24 bg-neutral-900/40 text-left relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
              <Quote className="w-3.5 h-3.5 text-amber-400" />
              <span>Collector Testimonials</span>
            </div>
            <h2 className="text-4xl font-serif font-bold text-white">
              Words From Discerning Owners
            </h2>
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="px-6 py-3 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider hover:bg-amber-500/20 transition-all flex items-center gap-2"
            id="write-review-btn"
          >
            <Plus className="w-4 h-4" />
            <span>Submit Collector Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 bg-neutral-900 rounded-3xl border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Star Rating */}
                <div className="flex text-amber-400 gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-neutral-300 text-xs leading-relaxed font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-white text-sm">
                    {rev.author}
                  </h4>
                  <span className="text-[10px] text-neutral-400 block">
                    {rev.role} • <span className="text-amber-400/90">{rev.watchName}</span>
                  </span>
                </div>

                {rev.verifiedPurchase && (
                  <span
                    className="p-1 text-emerald-400 bg-emerald-500/10 rounded-full"
                    title="Verified Buyer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 text-left space-y-4">
            
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="font-serif font-bold text-white text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-400" />
                Submit Collector Review
              </h3>
              <button
                onClick={() => setShowReviewModal(false)}
                className="p-2 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1">Your Full Name / Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sir Arthur Pendelton"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Profession / Collector Title</label>
                <input
                  type="text"
                  placeholder="e.g. Fine Art Collector & Horologist"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Timepiece Model Owned</label>
                <input
                  type="text"
                  value={watchName}
                  onChange={(e) => setWatchName(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                >
                  <option value={5}>5 Stars - Exceptional Horology</option>
                  <option value={4}>4 Stars - High Quality</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Your Review</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your experience regarding finishing, accuracy, and case ergonomics..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-neutral-950 font-bold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/20"
              >
                Publish Review
              </button>
            </form>

          </div>
        </div>
      )}

    </section>
  );
};
