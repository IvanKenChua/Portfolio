import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/Button";
import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";

const FORMSPREE_FORM_ID = "mrpkgzdv";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ivankenchua@gmail.com",
    href: "mailto:ivankenchua@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(+63) 992-621-7380",
    href: "tel:+639926217380",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Legazpi City, Albay, Philippines 4500",
    href: "https://www.google.com/maps?q=Legazpi+City,+Albay,+Philippines",
  },
];

const projectTypes = [
  "Logo & Branding",
  "Social Media Graphics",
  "Print & Business Materials",
  "Personal & Event Design",
  "Digital & Presentation Design",
  "Custom Design & Merchandise",
  "Other",
];

const fieldClasses =
  "w-full rounded-xl border border-border bg-surface/70 px-4 py-3 text-[15px] text-foreground outline-none transition-all placeholder:text-muted-foreground/60 hover:border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/25";

const labelClasses = "mb-2 block text-sm font-medium text-foreground";

const RequiredMark = () => (
  <span className="ml-0.5 text-primary" aria-hidden="true">
    *
  </span>
);

export const Contact = () => {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const formRef = useRef(null);

  // Clear the fields once Formspree confirms the submission.
  useEffect(() => {
    if (state.succeeded && formRef.current) {
      formRef.current.reset();
    }
  }, [state.succeeded]);

  const formErrors = state.errors ? state.errors.getFormErrors() : [];
  const emailErrors = state.errors ? state.errors.getFieldErrors("email") : [];
  const messageErrors = state.errors
    ? state.errors.getFieldErrors("message")
    : [];

  return (
    <div className="min-h-screen">
      <section className="section-pad relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
        </div>

        <div className="section-container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="section-eyebrow animate-fade-in">Get In Touch</span>
            <h2 className="section-heading mt-4 mb-5 animate-fade-in animation-delay-100">
              Let's build{" "}
              <span className="font-serif italic font-normal text-foreground">
                something amazing.
              </span>
            </h2>
            <p className="text-muted-foreground animate-fade-in animation-delay-200">
              Have a project, brand, or creative idea in mind? I'd love to hear about it. Whether it's publication design, social media graphics, or digital content, let's create something that makes an impact.
            </p>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6 lg:gap-8 max-w-6xl mx-auto items-start">
            {/* Contact form */}
            <div className="glass p-6 sm:p-8 rounded-3xl border border-primary/25 bg-gradient-to-br from-surface/90 via-surface/50 to-background/40 shadow-[0_20px_60px_-30px_rgba(32,178,166,0.45)] animate-fade-in animation-delay-300">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Send className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                    Send Me a Message
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Tell me about your project and I'll get back to you.
                  </p>
                </div>
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-5 sm:space-y-6"
              >
                {/* Row 1: Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClasses}>
                      Full Name <RequiredMark />
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      autoComplete="name"
                      placeholder="Your full name"
                      className={fieldClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      Email Address <RequiredMark />
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="your.email@example.com"
                      className={fieldClasses}
                      aria-describedby={
                        emailErrors.length > 0 ? "email-error" : undefined
                      }
                      aria-invalid={emailErrors.length > 0}
                    />
                    <ValidationError
                      field="email"
                      errors={state.errors}
                      id="email-error"
                      className="mt-2 text-sm text-red-600 dark:text-red-400"
                    />
                  </div>
                </div>

                {/* Row 2: Project type + Budget */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="project_type" className={labelClasses}>
                      Project Type
                    </label>
                    <div className="relative">
                      <select
                        id="project_type"
                        name="project_type"
                        defaultValue=""
                        className={`${fieldClasses} appearance-none pr-11 has-[option[value='']:checked]:text-muted-foreground/60`}
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget_range" className={labelClasses}>
                      Budget Range
                    </label>
                    <input
                      id="budget_range"
                      name="budget_range"
                      type="text"
                      placeholder="e.g., ₱500 - ₱1,000"
                      className={fieldClasses}
                    />
                  </div>
                </div>

                {/* Row 3: Subject */}
                <div>
                  <label htmlFor="subject" className={labelClasses}>
                    Subject <RequiredMark />
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="Brief description of your project"
                    className={fieldClasses}
                  />
                </div>

                {/* Row 4: Message */}
                <div>
                  <label htmlFor="message" className={labelClasses}>
                    Message <RequiredMark />
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    placeholder="Tell me more about your project, goals, timeline, and any specific requirements..."
                    className={`${fieldClasses} min-h-[140px] resize-y`}
                    aria-describedby={
                      messageErrors.length > 0 ? "message-error" : undefined
                    }
                    aria-invalid={messageErrors.length > 0}
                  />
                  <ValidationError
                    field="message"
                    errors={state.errors}
                    id="message-error"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  />
                </div>

                {/* Submission feedback */}
                {state.succeeded && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-foreground"
                  >
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">
                      Thank you for reaching out! Your message has been sent
                      successfully. I'll get back to you as soon as possible.
                    </p>
                  </div>
                )}

                {formErrors.length > 0 && !state.submitting && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">
                      Sorry, something went wrong while sending your message.
                      Please try again in a moment, or email me directly at{" "}
                      <a
                        href="mailto:ivankenchua@gmail.com"
                        className="font-medium underline underline-offset-2 hover:text-foreground"
                      >
                        ivankenchua@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                )}

                <Button
                  className="w-full"
                  type="submit"
                  size="lg"
                  disabled={state.submitting}
                  aria-busy={state.submitting}
                >
                  {state.submitting ? (
                    <>
                      <Loader2
                        className="w-5 h-5 animate-spin"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact details + availability */}
            <div className="space-y-6 animate-fade-in animation-delay-400">
              <div className="glass rounded-3xl p-6 sm:p-8 border border-primary/20">
                <h3 className="text-xl font-semibold mb-6">
                  Contact Information
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  {contactInfo.map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                        <item.icon
                          className="w-5 h-5 text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm text-muted-foreground">
                          {item.label}
                        </div>
                        <div className="font-medium break-words">
                          {item.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass rounded-3xl p-6 sm:p-8 border border-primary/30">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-medium">Currently Available</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I'm open to freelance projects and full-time opportunities in graphic design and creative media.
                  Feel free to reach out—I'd love to discuss how we can work together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
