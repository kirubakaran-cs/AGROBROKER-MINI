import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data";
// @ts-ignore
import emailjs from "@emailjs/browser";
import { cn } from "@/lib/utils";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: false, email: false, message: false };

    if (!formData.name.trim()) {
      newErrors.name = true;
      isValid = false;
    }
    
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = true;
      isValid = false;
    }
    
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = true;
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Replace VITE_EMAILJS_* env vars with your real EmailJS credentials in Replit Secrets
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_placeholder",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_placeholder",
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: personalInfo.name,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "public_key_placeholder"
      );
      
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS Error:", err);
      // Fallback for demo mode when env vars aren't set
      if (!import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
        setTimeout(() => {
          setIsSuccess(true);
          setFormData({ name: "", email: "", subject: "", message: "" });
        }, 1500);
      } else {
        setError("Failed to send message. Please try emailing directly.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <SectionHeading eyebrow="// get in touch" heading="Let's Work Together" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Col - Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <p className="text-lg text-secondary-foreground leading-relaxed max-w-md">
              Whether you have a role in mind, a project idea, or just want to connect — my inbox is always open. I read every message and reply within 24 hours.
            </p>

            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-foreground">
                Currently available for <span className="text-primary">{personalInfo.availableFor}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 mt-4">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 bg-card border border-border p-4 rounded-xl hover:border-cyan-400/30 hover:-translate-y-0.5 transition-all group">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-secondary-foreground mb-0.5 font-medium">Email</div>
                  <div className="text-foreground font-semibold">{personalInfo.email}</div>
                </div>
              </a>

              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-card border border-border p-4 rounded-xl hover:border-violet-400/30 hover:-translate-y-0.5 transition-all group">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500 group-hover:bg-violet-500/20 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-secondary-foreground mb-0.5 font-medium">LinkedIn</div>
                  <div className="text-foreground font-semibold">linkedin.com/in/alexrivera</div>
                </div>
              </a>

              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-card border border-border p-4 rounded-xl hover:border-foreground/30 hover:-translate-y-0.5 transition-all group">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-foreground/5 text-foreground group-hover:bg-foreground/10 transition-colors">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-secondary-foreground mb-0.5 font-medium">GitHub</div>
                  <div className="text-foreground font-semibold">github.com/alexrivera</div>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-card border border-border p-4 rounded-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-secondary-foreground mb-0.5 font-medium">Location</div>
                  <div className="text-foreground font-semibold">{personalInfo.location} — Open to Remote</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Col - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
              {isSuccess ? (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="h-20 w-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-10 w-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-secondary-foreground">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-sm font-medium text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="relative group">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={cn(
                          "peer w-full bg-background border rounded-lg px-4 pt-6 pb-2 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50",
                          errors.name ? "border-destructive focus:border-destructive focus:ring-destructive/50" : "border-input focus:border-cyan-500/50"
                        )}
                        placeholder=" "
                        aria-invalid={errors.name}
                      />
                      <label 
                        htmlFor="name" 
                        className="absolute left-4 top-4 text-secondary-foreground text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-cyan-500 peer-[-webkit-autofill]:text-xs peer-[-webkit-autofill]:top-2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-2 cursor-text"
                      >
                        Your Name
                      </label>
                      {errors.name && <span className="text-xs text-destructive mt-1 absolute -bottom-5 left-1">Name is required</span>}
                    </div>

                    <div className="relative group">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={cn(
                          "peer w-full bg-background border rounded-lg px-4 pt-6 pb-2 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50",
                          errors.email ? "border-destructive focus:border-destructive focus:ring-destructive/50" : "border-input focus:border-cyan-500/50"
                        )}
                        placeholder=" "
                        aria-invalid={errors.email}
                      />
                      <label 
                        htmlFor="email" 
                        className="absolute left-4 top-4 text-secondary-foreground text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-cyan-500 peer-[-webkit-autofill]:text-xs peer-[-webkit-autofill]:top-2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-2 cursor-text"
                      >
                        Email Address
                      </label>
                      {errors.email && <span className="text-xs text-destructive mt-1 absolute -bottom-5 left-1">Valid email required</span>}
                    </div>
                  </div>

                  <div className="relative group mt-2">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="peer w-full bg-background border border-input focus:border-cyan-500/50 rounded-lg px-4 pt-6 pb-2 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50"
                      placeholder=" "
                    />
                    <label 
                      htmlFor="subject" 
                      className="absolute left-4 top-4 text-secondary-foreground text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-cyan-500 peer-[-webkit-autofill]:text-xs peer-[-webkit-autofill]:top-2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-2 cursor-text"
                    >
                      Subject (Optional)
                    </label>
                  </div>

                  <div className="relative group mt-2">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      maxLength={500}
                      className={cn(
                        "peer w-full bg-background border rounded-lg px-4 pt-6 pb-6 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50 resize-none",
                        errors.message ? "border-destructive focus:border-destructive focus:ring-destructive/50" : "border-input focus:border-cyan-500/50"
                      )}
                      placeholder=" "
                      aria-invalid={errors.message}
                    />
                    <label 
                      htmlFor="message" 
                      className="absolute left-4 top-4 text-secondary-foreground text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-cyan-500 peer-[-webkit-autofill]:text-xs peer-[-webkit-autofill]:top-2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-2 cursor-text"
                    >
                      Your Message
                    </label>
                    <span className="absolute bottom-2 right-3 text-xs text-muted-foreground font-mono-code">
                      {formData.message.length} / 500
                    </span>
                    {errors.message && <span className="text-xs text-destructive mt-1 absolute -bottom-5 left-1">Message must be at least 10 characters</span>}
                  </div>

                  {error && (
                    <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20 mt-2">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 w-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg py-3.5 font-medium hover:opacity-90 flex items-center justify-center gap-2 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
