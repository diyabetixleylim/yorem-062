import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Send } from 'lucide-react';

interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, productName }) => {
  const [reviews, setReviews] = useState<Review[]>([
    { id: '1', user: 'Ahmet Y.', rating: 5, comment: 'Harika bir lezzet, tam beklediğim gibi.', date: '2024-03-20' },
    { id: '2', user: 'Fatma K.', rating: 4, comment: 'Çok taze ve doğal. Tavsiye ederim.', date: '2024-03-18' },
  ]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.comment.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      const review: Review = {
        id: Date.now().toString(),
        user: 'Misafir Kullanıcı',
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0],
      };
      setReviews([review, ...reviews]);
      setNewReview({ rating: 5, comment: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-earth-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            <div className="p-8 border-b border-earth-100 flex items-center justify-between bg-earth-50">
              <div>
                <h2 className="text-2xl serif text-earth-900">{productName}</h2>
                <p className="text-sm text-earth-500">Müşteri Yorumları</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-earth-200 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {/* Review Form */}
              <form onSubmit={handleSubmit} className="space-y-4 bg-nature-50 p-6 rounded-2xl border border-nature-100">
                <h3 className="font-bold text-earth-900">Yorum Yaz</h3>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="transition-transform active:scale-90"
                    >
                      <Star 
                        size={20} 
                        fill={star <= newReview.rating ? "#f59e0b" : "none"} 
                        className={star <= newReview.rating ? "text-yellow-500" : "text-earth-300"}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Deneyiminizi paylaşın..."
                  className="w-full p-4 bg-white border border-earth-200 rounded-xl focus:ring-2 focus:ring-nature-500 outline-none min-h-[100px] text-sm"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-nature-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-nature-700 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Gönderiliyor...' : (
                    <>
                      <Send size={18} />
                      Yorumu Gönder
                    </>
                  )}
                </button>
              </form>

              {/* Reviews List */}
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="space-y-2 pb-6 border-b border-earth-100 last:border-0">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-earth-900">{review.user}</h4>
                      <span className="text-xs text-earth-400">{review.date}</span>
                    </div>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <p className="text-sm text-earth-600 leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
