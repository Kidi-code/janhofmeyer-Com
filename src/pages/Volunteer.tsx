import { useState } from "react";
import { CheckCircle2, ClipboardList } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Volunteer = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Application received!", description: "We'll review your application and get back to you soon." });
  };

  if (submitted) {
    return (
      <Layout>
        <section className="container section-padding py-24 md:py-32 text-center">
          <ScrollReveal>
            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
            </div>
            <h1 className="mb-4">Thank You for Applying!</h1>
            <p className="text-muted-foreground mx-auto max-w-md text-lg">
              We've received your volunteer application. Our team will review it and reach out to you via email within 5–7 business days.
            </p>
          </ScrollReveal>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container section-padding py-16 md:py-24">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <ClipboardList size={22} />
            </div>
            <h1>Volunteer With Us</h1>
          </div>
          <p className="text-muted-foreground text-lg mb-12 max-w-xl">
            Want to make a difference? Fill out the short form below and tell us why you'd like to join. We'll get back to you by email.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-card rounded-2xl shadow-sm p-8 md:p-10 max-w-xl">
            <h2 className="text-2xl mb-6">Application Form</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input id="fullName" required placeholder="Amara Okafor" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" required placeholder="amara@example.com" />
                <p className="text-xs text-muted-foreground">We'll contact you on this email.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Why do you want to volunteer? *</Label>
                <Textarea
                  id="reason"
                  required
                  placeholder="Write a short summary about why you'd like to join GreenHope and how you'd like to help…"
                  rows={5}
                />
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto">
                Submit Application
              </Button>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

export default Volunteer;
