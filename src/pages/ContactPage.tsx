import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Mail, MessageSquare, User, Briefcase } from 'lucide-react';
import { useState, FormEvent, ChangeEvent } from 'react';
import { ScrambleText, GlitchBackground } from '../components/GlitchEffects';
import { ParticlesSphere } from '../components/ParticlesSphere';

export default function ContactPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'email') {
      if (value && !validateEmail(value)) {
        setEmailError('Invalid email address');
      } else {
        setEmailError('');
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(formData.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setFormState('submitting');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormState('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setFormState('error');
    }
  };

  return (
    <div className="min-h-screen text-[#0a0a0a] dark:text-white selection:bg-orange-500/30 selection:text-orange-500 relative overflow-hidden">
      <GlitchBackground />
      <ParticlesSphere />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 md:py-10 flex justify-between items-center pointer-events-none">
         <motion.button 
          onClick={() => navigate('/')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto group flex items-center space-x-4 bg-zinc-100 dark:bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-zinc-200 dark:border-white/10 hover:bg-zinc-200 dark:hover:bg-white/10 transition-all text-black dark:text-white"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            <ScrambleText text="Go back" />
          </span>
        </motion.button>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="pointer-events-auto"
        >
          <div className="text-[10px] font-mono tracking-[0.2em] opacity-30 text-right uppercase">
            <ScrambleText text="Contact_V1.0" trigger />
          </div>
        </motion.div>
      </header>

      <main className="relative z-10 pt-24 md:pt-28 pb-12 px-6 md:px-12 xl:px-32 max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left Column: Info */}
        <div className="space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h1 className="text-4xl md:text-6xl font-serif italic tracking-tighter leading-tight">
              Let's build <br /> 
              <span className="text-orange-500">
                <ScrambleText text="something" trigger />
              </span> real.
            </h1>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-zinc-500 dark:text-zinc-400 max-w-sm font-light leading-relaxed">
              Have a project in mind? Or just want to talk about design philosophy and the future of the web? Drop me a line.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4 md:space-y-6"
          >
            <div className="flex items-start space-x-4 md:space-x-6 group">
              <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                <Mail className="w-4 h-4 md:w-5 md:h-5 opacity-50" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-2 md:mb-3">
                  <ScrambleText text="Email directly" />
                </p>
                <a 
                  href="mailto:godwinbaa01@gmail.com" 
                  className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] hover:text-orange-500 transition-all duration-500 block relative group py-1 truncate max-w-[200px] md:max-w-none"
                >
                  <ScrambleText text="godwinbaa01@gmail.com" />
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-orange-500 group-hover:w-full transition-all duration-700" />
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4 md:space-x-6">
               <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                <MessageSquare className="w-4 h-4 md:w-5 md:h-5 opacity-50" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-2 md:mb-3">
                   <ScrambleText text="Social links" />
                </p>
                <div className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-3">
                  {[
                    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/godwin-baa-325b71245/' },
                    { label: 'Github', url: 'https://github.com/Godwinbaa' },
                    { label: 'Resume', url: 'https://docs.google.com/document/d/1GzgpNVs1OS5tEr9oDMA0kmRePEtqKjl3OJY7HwSBLCg/edit?usp=drive_link' }
                  ].map((link) => (
                    <a 
                      key={link.label}
                      href={link.url} 
                      className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] hover:text-orange-500 transition-all duration-300 relative group py-1"
                    >
                      <ScrambleText text={link.label} />
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-orange-500 group-hover:w-full transition-all duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Form */}
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="bg-zinc-500/10 dark:bg-white/5 backdrop-blur-3xl rounded-[32px] md:rounded-[40px] p-6 md:p-8 border border-zinc-200/50 dark:border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_128px_-16px_rgba(0,0,0,0.3)]"
        >
          {formState === 'success' ? (
            <div className="h-[400px] md:h-[500px] flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-orange-500 rounded-full flex items-center justify-center text-white">
                <Send className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                <ScrambleText text="Message Sent!" trigger />
              </h2>
              <p className="text-zinc-500 text-sm md:text-base max-w-[280px]">Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <button 
                onClick={() => setFormState('idle')}
                className="mt-6 md:mt-8 text-[10px] font-bold uppercase tracking-[0.2em] underline underline-offset-4"
              >
                <ScrambleText text="Send another one" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
              <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
                <div className="space-y-1.5 md:space-y-2 group">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 flex items-center space-x-2">
                    <User className="w-3 h-3" />
                    <span>
                      <ScrambleText text="Your Name" />
                    </span>
                  </label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 md:py-3 focus:outline-none focus:border-orange-500 transition-colors text-base"
                  />
                </div>
                <div className="space-y-1.5 md:space-y-2 group">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 flex items-center space-x-2">
                    <Mail className="w-3 h-3" />
                    <span>
                      <ScrambleText text="Your Email" />
                    </span>
                  </label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className={`w-full bg-transparent border-b ${emailError ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-700'} py-2 md:py-3 focus:outline-none focus:border-orange-500 transition-colors text-base`}
                  />
                  {emailError && (
                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.1em] mt-1">{emailError}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5 md:space-y-2 group">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 flex items-center space-x-2">
                  <Briefcase className="w-3 h-3" />
                  <span>
                    <ScrambleText text="Subject" />
                  </span>
                </label>
                <input 
                  required
                  name="subject"
                  type="text" 
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 md:py-3 focus:outline-none focus:border-orange-500 transition-colors text-base"
                />
              </div>

              <div className="space-y-1.5 md:space-y-2 group">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 flex items-center space-x-2">
                  <MessageSquare className="w-3 h-3" />
                  <span>
                    <ScrambleText text="Your Message" />
                  </span>
                </label>
                <textarea 
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell me about your project..."
                  className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 md:py-3 focus:outline-none focus:border-orange-500 transition-colors text-base resize-none"
                />
              </div>

              {formState === 'error' && (
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.1em] text-center">Something went wrong. Please try again or email me directly.</p>
              )}

              <button 
                type="submit"
                disabled={formState === 'submitting'}
                className="w-full py-4 md:py-5 rounded-xl md:rounded-2xl bg-black dark:bg-white text-white dark:text-black font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs hover:translate-y-[-4px] active:translate-y-0 transition-all flex items-center justify-center space-x-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_40px_rgba(255,255,255,0.05)] disabled:opacity-50 disabled:translate-y-0"
              >
                {formState === 'submitting' ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>
                      <ScrambleText text="Submit Request" />
                    </span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
              
              <p className="text-[9px] uppercase tracking-[0.1em] opacity-30 text-center">
                I'll never share your data. promise.
              </p>
            </form>
          )}
        </motion.div>
      </main>
    </div>
  );
}
