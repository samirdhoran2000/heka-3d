import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Lock, Sparkles } from 'lucide-react';

const BENEFITS = [
    'Fast turnaround times',
    'Precision 3D printing quality',
    'Wide range of durable materials',
];

const INPUT_CLASSES = 'w-full bg-slate-950/70 border border-slate-700/60 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition-all';
const LABEL_CLASSES = 'block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2';

const Contact = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        company: '', 
        email: '', 
        phone: '',
        projectType: '',
        material: '',
        quantity: '',
        deadline: '',
        description: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDesktop, setIsDesktop] = useState(true);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
        handleResize(); // Initialize on mount
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const msg = `Hello HEKA 3D Team! 👋

I'm interested in getting a *3D printing quote*.

*My Details:*
• Name: ${formData.name}
• Company: ${formData.company || 'N/A'}
• Email: ${formData.email || 'N/A'}
• Phone: ${formData.phone}

*Project Details:*
• Type: ${formData.projectType || 'Not specified'}
• Material: ${formData.material || 'Not specified'}
• Quantity: ${formData.quantity || 'N/A'}
• Deadline: ${formData.deadline || 'No deadline'}

*Description:*
${formData.description}`;

        const url = `https://wa.me/918308837348?text=${encodeURIComponent(msg)}`;

        setTimeout(() => {
            setIsSubmitting(false);
            window.open(url, '_blank');
            setFormData({ 
                name: '', company: '', email: '', phone: '',
                projectType: '', material: '', quantity: '', deadline: '', description: ''
            });
        }, 500);
    };

    return (
        <section id="contact" className="py-28 relative overflow-hidden bg-slate-900 border-t border-slate-800/50">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(37,99,235,0.07),transparent)]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            {/* Accent orbs */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-24 w-[350px] h-[350px] bg-cyan-500/6 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-16 -right-16 w-[320px] h-[320px] bg-blue-500/8 rounded-full blur-[90px] pointer-events-none" />
            {/* Bottom fade line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">

                {/* Top label */}
                <div className="flex justify-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-sm font-bold"
                    >
                        <Sparkles className="w-4 h-4" /> Get Your Precision Prints Today
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-5 gap-12 xl:gap-20 items-stretch">

                    {/* LEFT PITCH — 2 cols */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="lg:col-span-2 flex flex-col justify-center gap-8"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                                Ready to<br /><span className="text-blue-400">print reality?</span>
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                Drop your project details on WhatsApp and we'll get back to you with a custom quote — fast.
                            </p>
                        </div>

                        <ul className="flex flex-col gap-4">
                            {BENEFITS.map((b, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <span className="text-slate-300 font-semibold">{b}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Trust bar */}
                        <div className="pt-6 border-t border-slate-800 flex items-center gap-4">
                            <div className="flex -space-x-2.5">
                                {['AK', 'JS', 'MD', 'RK'].map((n) => (
                                    <div key={n} className="w-9 h-9 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">{n}</div>
                                ))}
                            </div>
                            <div>
                                <div className="text-blue-400 text-xs">{'★'.repeat(5)}</div>
                                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Trusted by creators</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT FORM — 3 cols */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="lg:col-span-3"
                    >
                        <div className="relative bg-gradient-to-b from-slate-800/80 to-slate-900/80 backdrop-blur-2xl border border-slate-700/50 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-black/40 overflow-hidden h-full flex flex-col justify-center">
                            {/* Top glow strip */}
                            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
                            {/* Corner decorations */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

                            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10 flex-grow">
                                {/* Form title */}
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-2xl font-black text-white">Request a Quote</h3>
                                        <p className="text-slate-500 text-sm mt-1">We'll reply on WhatsApp within hours.</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-700/30 flex items-center justify-center shrink-0 text-xl">
                                        💬
                                    </div>
                                </div>

                                {/* Fields Grid */}
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="sm:col-span-1">
                                        <label htmlFor="name" className={LABEL_CLASSES}>Full Name *</label>
                                        <input
                                            type="text" id="name" name="name" required minLength={2} maxLength={50}
                                            value={formData.name} onChange={handleChange}
                                            className={INPUT_CLASSES} placeholder="Rahul Patil"
                                        />
                                    </div>
                                    <div className="sm:col-span-1">
                                        <label htmlFor="phone" className={LABEL_CLASSES}>Phone Number *</label>
                                        <input
                                            type="tel" id="phone" name="phone" required
                                            pattern="^\+?[0-9\s\-\(\)]{10,20}$"
                                            title="Please enter a valid phone number with at least 10 digits"
                                            value={formData.phone} onChange={handleChange}
                                            className={INPUT_CLASSES} placeholder="+91 9876543210"
                                        />
                                    </div>

                                    <div className="sm:col-span-1">
                                        <label htmlFor="company" className={LABEL_CLASSES}>Company Name</label>
                                        <input
                                            type="text" id="company" name="company" maxLength={100}
                                            value={formData.company} onChange={handleChange}
                                            className={INPUT_CLASSES} placeholder="Innovate Corp"
                                        />
                                    </div>
                                    <div className="sm:col-span-1">
                                        <label htmlFor="email" className={LABEL_CLASSES}>Email Address</label>
                                        <input
                                            type="email" id="email" name="email" maxLength={100}
                                            value={formData.email} onChange={handleChange}
                                            className={INPUT_CLASSES} placeholder="rahul@example.com"
                                        />
                                    </div>

                                    <div className="sm:col-span-1">
                                        <label htmlFor="projectType" className={LABEL_CLASSES}>Project Type</label>
                                        <select 
                                            id="projectType" name="projectType" 
                                            value={formData.projectType} onChange={handleChange}
                                            className={INPUT_CLASSES + " appearance-none"}
                                        >
                                            <option value="" className="text-slate-900 bg-white">Select project type</option>
                                            <option className="text-slate-900 bg-white">Rapid Prototyping</option>
                                            <option className="text-slate-900 bg-white">End-Use Parts</option>
                                            <option className="text-slate-900 bg-white">Small-Batch Production</option>
                                            <option className="text-slate-900 bg-white">Design Support</option>
                                            <option className="text-slate-900 bg-white">Other</option>
                                        </select>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <label htmlFor="material" className={LABEL_CLASSES}>Preferred Material</label>
                                        <select 
                                            id="material" name="material" 
                                            value={formData.material} onChange={handleChange}
                                            className={INPUT_CLASSES + " appearance-none"}
                                        >
                                            <option value="" className="text-slate-900 bg-white">Select material</option>
                                            <option className="text-slate-900 bg-white">PLA / ABS</option>
                                            <option className="text-slate-900 bg-white">PETG</option>
                                            <option className="text-slate-900 bg-white">Nylon</option>
                                            <option className="text-slate-900 bg-white">Standard Resin</option>
                                            <option className="text-slate-900 bg-white">Tough Resin</option>
                                            <option className="text-slate-900 bg-white">Metal-Filled</option>
                                            <option className="text-slate-900 bg-white">Flexible TPU</option>
                                            <option className="text-slate-900 bg-white">Not Sure</option>
                                        </select>
                                    </div>

                                    <div className="sm:col-span-1">
                                        <label htmlFor="quantity" className={LABEL_CLASSES}>Quantity</label>
                                        <input
                                            type="number" id="quantity" name="quantity" min="1"
                                            value={formData.quantity} onChange={handleChange}
                                            className={INPUT_CLASSES} placeholder="1"
                                        />
                                    </div>
                                    <div className="sm:col-span-1">
                                        <label htmlFor="deadline" className={LABEL_CLASSES}>Target Deadline</label>
                                        <input
                                            type="date" id="deadline" name="deadline"
                                            value={formData.deadline} onChange={handleChange}
                                            className={INPUT_CLASSES + " [&::-webkit-calendar-picker-indicator]:filter-invert"} 
                                        />
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label htmlFor="description" className={LABEL_CLASSES}>Project Description *</label>
                                        <textarea 
                                            id="description" name="description" required rows="3"
                                            value={formData.description} onChange={handleChange}
                                            className={INPUT_CLASSES + " resize-none"} 
                                            placeholder="Tell us about the parts you need printed..."
                                        />
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full flex items-center justify-center gap-3 px-8 py-4.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-black text-lg rounded-2xl hover:brightness-110 transition-all shadow-[0_8px_32px_rgba(59,130,246,0.35)] hover:shadow-[0_12px_40px_rgba(59,130,246,0.45)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:translate-y-0 cursor-pointer mt-auto"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                            Opening WhatsApp...
                                        </span>
                                    ) : (
                                        <>
                                            <span>💬</span>
                                            Submit on WhatsApp
                                            <ChevronRight className="w-5 h-5 shrink-0" />
                                        </>
                                    )}
                                </button>

                                {/* Trust note */}
                                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                                    <Lock className="w-3 h-3" /> Your information is 100% private. We never share your data.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
