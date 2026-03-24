import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Mail, MapPin, Phone } from "lucide-react";

const socials = [
  { label: "Facebook", url: "https://facebook.com" },
  { label: "Instagram", url: "https://instagram.com" },
  { label: "Twitter / X", url: "https://x.com" },
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "YouTube", url: "https://youtube.com" },
];

const Contact = () => (
  <Layout>
    <section className="container section-padding py-16 md:py-24">
      <ScrollReveal>
        <h1 className="mb-3">Contact Us</h1>
        <p className="text-muted-foreground text-lg mb-12 max-w-xl">
          Have questions, want to volunteer, or interested in partnering? We'd
          love to hear from you.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact details */}
        <ScrollReveal>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-1">Email</h3>
                <a
                  href="mailto:hello@greenhope.org"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  hello@Janoffmeyer.org
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-1">Phone</h3>
                <a
                  href="tel:+15551234567"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +27 (555) 123-4567
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-1">Office</h3>
                <p className="text-muted-foreground text-sm">
                  742 Evergreen Terrace, Suite 200
                  <br />
                  Portland, OR 97201
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Social links */}
        <ScrollReveal delay={100}>
          <div className="bg-card rounded-xl p-8 shadow-sm">
            <h3 className="text-lg mb-4">Follow Us</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Stay up to date with our latest projects and community stories.
            </p>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary transition-colors group"
                  >
                    <span className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      {s.label[0]}
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default Contact;
