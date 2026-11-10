import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('UI/UX Design Opportunity');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#16161c] border border-[#ffc665]/40 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#121115]/90">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e53935] animate-pulse"></span>
            <span className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
              START A CONVERSATION // SHIVANI MALVIYA
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl font-bold border border-emerald-500/30">
                ✓
              </div>
              <h3 className="font-display-xl text-2xl text-white font-bold">Transmission Sent!</h3>
              <p className="text-stone-300 font-body-md text-sm max-w-md mx-auto leading-relaxed">
                Thank you, {name || 'friend'}! I reply fast. You can also directly reach me at{' '}
                <a href="mailto:shivanimalviya052006@gmail.com" className="text-[#fabc4d] underline font-semibold">
                  shivanimalviya052006@gmail.com
                </a>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#fabc4d] text-stone-950 font-bold font-label-mono text-xs uppercase tracking-wider hover:bg-[#ffc665] transition-colors"
              >
                Close Drawer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="font-handwriting text-lg text-[#fabc4d] block mb-1">
                  "Roles, projects, or just hi. Let's connect!"
                </span>
                <p className="text-xs text-stone-400 font-body-md">
                  Open to UI/UX internships, junior product designer roles, apprenticeships, and collaborative projects.
                </p>
              </div>

              {/* Direct Link Badges */}
              <div className="flex flex-wrap gap-2 pt-1 pb-2">
                <a
                  href="https://www.linkedin.com/in/shivani-malviya-4617a240b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-label-mono flex items-center gap-1.5 hover:bg-blue-600/30 transition-colors"
                >
                  <span className="font-bold">in</span>
                  <span>LinkedIn Profile ↗</span>
                </a>

                <a
                  href="https://t.wkin.in/vW4KNbA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-orange-600/20 border border-orange-400/30 text-orange-300 text-xs font-label-mono flex items-center gap-1.5 hover:bg-orange-600/30 transition-colors"
                >
                  <span className="font-bold">W</span>
                  <span>WorkIndia ID ↗</span>
                </a>

                <a
                  href="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Shivani_Malviya_Resume.pdf"
                  className="px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-[#fabc4d] text-xs font-label-mono flex items-center gap-1.5 hover:bg-amber-500/30 transition-colors"
                >
                  <span className="material-symbols-outlined text-xs">description</span>
                  <span>Resume PDF ↗</span>
                </a>
              </div>

              <div>
                <label className="block text-xs font-label-mono text-stone-300 uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1b1b22] border border-white/10 text-white placeholder-stone-500 text-sm focus:border-[#fabc4d] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-mono text-stone-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1b1b22] border border-white/10 text-white placeholder-stone-500 text-sm focus:border-[#fabc4d] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-mono text-stone-300 uppercase tracking-wider mb-1.5">
                  Opportunity Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1b1b22] border border-white/10 text-white text-sm focus:border-[#fabc4d] focus:outline-none"
                >
                  <option value="UI/UX Design Opportunity">UI/UX Internship / Junior Role</option>
                  <option value="Full Product Design">Full Product Design Project</option>
                  <option value="Design System & Prototyping">Design System & Prototyping</option>
                  <option value="Mentorship & Collaboration">Mentorship & Collaboration</option>
                  <option value="Coffee / Quick Chat">Coffee / Quick Chat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-label-mono text-stone-300 uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell me a bit about what you're working on..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1b1b22] border border-white/10 text-white placeholder-stone-500 text-sm focus:border-[#fabc4d] focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <a
                  href="mailto:shivanimalviya052006@gmail.com"
                  className="text-xs text-stone-400 hover:text-[#fabc4d] font-label-mono underline underline-offset-4"
                >
                  Direct Mail: shivanimalviya052006@gmail.com ↗
                </a>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ffd54f] to-[#ff8f00] text-stone-950 font-bold font-label-mono text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  Send Transmission
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
