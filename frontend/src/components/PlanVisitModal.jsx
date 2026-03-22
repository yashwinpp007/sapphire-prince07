import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Check, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

export default function PlanVisitModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitDate: '',
    partySize: '1',
    hasChildren: false,
    childrenAges: '',
    howHeard: '',
    questions: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const resetModal = () => {
    setStep(1);
    setFormData({
      name: '',
      email: '',
      phone: '',
      visitDate: '',
      partySize: '1',
      hasChildren: false,
      childrenAges: '',
      howHeard: '',
      questions: ''
    });
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetModal}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          data-testid="plan-visit-backdrop"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          data-testid="plan-visit-modal"
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={resetModal}
            data-testid="plan-visit-close-btn"
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>

          {/* Header */}
          <div className="bg-slate-900 px-8 py-10 text-center">
            <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-2 block">
              We Can't Wait to Meet You
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-white font-bold">
              Plan Your Visit
            </h2>
          </div>

          {submitted ? (
            /* Success State */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-8 py-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
                You're All Set!
              </h3>
              <p className="font-body text-slate-600 mb-6">
                We've received your information and can't wait to see you. 
                Check your email for a welcome message and directions.
              </p>
              <div className="bg-slate-50 rounded-xl p-6 text-left mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-body text-slate-700 font-medium">Our Location</span>
                </div>
                <p className="font-body text-slate-500 text-sm ml-8">
                  7/79 Williamson Road, Ingleburn, NSW 2565
                </p>
                <div className="flex items-center gap-3 mt-4 mb-3">
                  <Calendar className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-body text-slate-700 font-medium">Service Times</span>
                </div>
                <p className="font-body text-slate-500 text-sm ml-8">
                  Sundays at 4:30 PM
                </p>
              </div>
              <button
                onClick={resetModal}
                data-testid="plan-visit-done-btn"
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-3 rounded-full transition-all"
              >
                Done
              </button>
            </motion.div>
          ) : (
            /* Form Steps */
            <form onSubmit={handleSubmit}>
              {/* Progress Bar */}
              <div className="px-8 pt-6">
                <div className="flex items-center justify-between mb-2">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                          s <= step
                            ? 'bg-[#D4AF37] text-slate-900'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 3 && (
                        <div
                          className={`w-20 md:w-32 h-1 mx-2 rounded transition-colors ${
                            s < step ? 'bg-[#D4AF37]' : 'bg-slate-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-body">
                  <span>Your Info</span>
                  <span>Family</span>
                  <span>Confirm</span>
                </div>
              </div>

              <div className="px-8 py-8">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          data-testid="plan-visit-name-input"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          data-testid="plan-visit-email-input"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          data-testid="plan-visit-phone-input"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          Planned Visit Date
                        </label>
                        <input
                          type="date"
                          name="visitDate"
                          value={formData.visitDate}
                          onChange={handleInputChange}
                          data-testid="plan-visit-date-input"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          How many will be joining you?
                        </label>
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-slate-400" />
                          <select
                            name="partySize"
                            value={formData.partySize}
                            onChange={handleInputChange}
                            data-testid="plan-visit-party-size"
                            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                          >
                            <option value="1">Just me</option>
                            <option value="2">2 people</option>
                            <option value="3">3 people</option>
                            <option value="4">4 people</option>
                            <option value="5+">5 or more</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 py-4 border-b border-slate-100">
                        <input
                          type="checkbox"
                          name="hasChildren"
                          id="hasChildren"
                          checked={formData.hasChildren}
                          onChange={handleInputChange}
                          data-testid="plan-visit-children-checkbox"
                          className="w-5 h-5 rounded border-slate-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                        />
                        <label htmlFor="hasChildren" className="font-body text-slate-700">
                          I will be bringing children
                        </label>
                      </div>
                      {formData.hasChildren && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                        >
                          <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                            Children's Ages (for Kids Ministry)
                          </label>
                          <input
                            type="text"
                            name="childrenAges"
                            value={formData.childrenAges}
                            onChange={handleInputChange}
                            data-testid="plan-visit-children-ages"
                            className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                            placeholder="e.g., 3, 5, 12"
                          />
                        </motion.div>
                      )}
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          How did you hear about us?
                        </label>
                        <select
                          name="howHeard"
                          value={formData.howHeard}
                          onChange={handleInputChange}
                          data-testid="plan-visit-how-heard"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
                        >
                          <option value="">Select an option</option>
                          <option value="friend">Friend or Family</option>
                          <option value="online">Online Search</option>
                          <option value="social">Social Media</option>
                          <option value="drive-by">Drove Past</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-slate-50 rounded-xl p-6">
                        <h4 className="font-heading text-slate-900 font-semibold mb-4">
                          Your Visit Details
                        </h4>
                        <div className="space-y-3 font-body text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Name:</span>
                            <span className="text-slate-900 font-medium">{formData.name || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Email:</span>
                            <span className="text-slate-900 font-medium">{formData.email || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Party Size:</span>
                            <span className="text-slate-900 font-medium">{formData.partySize}</span>
                          </div>
                          {formData.visitDate && (
                            <div className="flex justify-between">
                              <span className="text-slate-500">Visit Date:</span>
                              <span className="text-slate-900 font-medium">{formData.visitDate}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                          Any questions for us?
                        </label>
                        <textarea
                          name="questions"
                          value={formData.questions}
                          onChange={handleInputChange}
                          data-testid="plan-visit-questions"
                          rows={3}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                          placeholder="We'd love to help..."
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="px-8 py-6 bg-slate-50 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    data-testid="plan-visit-prev-btn"
                    className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    data-testid="plan-visit-next-btn"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-full transition-all flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    data-testid="plan-visit-submit-btn"
                    className="bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-3 rounded-full transition-all flex items-center gap-2"
                  >
                    Complete Registration
                    <Check className="w-5 h-5" />
                  </button>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
