import { Link } from "react-router-dom";
import { Heart, UtensilsCrossed, Package, DollarSign, ArrowRight, HandHeart } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import donateHero from "@/assets/donate-hero.jpg";

const donationTypes = [
  {
    icon: DollarSign,
    title: "Monetary Donations",
    desc: "Your financial contributions fund clean water installations, school supplies, teacher training, and housing projects. Every dollar goes directly to communities in need.",
    details: [
      "$25 — Provides school supplies for one child for a year",
      "$50 — Funds a family's clean water access for 6 months",
      "$150 — Sponsors a vocational training course",
      "$500 — Contributes to a new housing unit",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Food Donations",
    desc: "Non-perishable food items help us sustain feeding programs in communities facing food insecurity. We accept bulk donations and coordinate local pickups.",
    details: [
      "Rice, beans, and lentils",
      "Canned vegetables and proteins",
      "Cooking oil, flour, and sugar",
      "Baby formula and nutritional supplements",
    ],
  },
  {
    icon: Package,
    title: "Supply Donations",
    desc: "Clothing, medical supplies, educational materials, and construction tools directly support our on-the-ground projects.",
    details: [
      "Gently used clothing and blankets",
      "Medical kits and first-aid supplies",
      "Books, notebooks, and stationery",
      "Hand tools and building materials",
    ],
  },
];

const Donate = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden">
      <img src={donateHero} alt="Volunteers packing donations" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent" />
      <div className="relative container section-padding pb-12 z-10">
        <h1 className="reveal text-primary-foreground max-w-xl" style={{ textWrap: "balance" as any }}>
          Make a Difference Today
        </h1>
        <p className="reveal reveal-delay-1 text-primary-foreground/85 mt-3 text-lg max-w-md">
          Every contribution — big or small — helps us build sustainable futures for communities in need.
        </p>
      </div>
    </section>

    {/* Banking Details */}
    <section className="container section-padding py-16 md:py-24">
      <ScrollReveal>
        <h2 className="mb-3">Make a Payment</h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-xl">
          To make a monetary donation, please use our banking details below.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <div className="bg-card rounded-2xl shadow-sm p-8 md:p-10 max-w-lg">
          <div className="space-y-4 text-sm">
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Bank Name</span>
              <span className="font-medium">First National Bank</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Account Name</span>
              <span className="font-medium">GreenHope Foundation</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Account Number</span>
              <span className="font-medium">62 8401 9937 01</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span className="text-muted-foreground">Branch Code</span>
              <span className="font-medium">250 655</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span className="font-medium">Your Name + "Donation"</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>

    {/* Food & Clothing */}
    <section className="bg-secondary">
      <div className="container section-padding py-16 md:py-24">
        <ScrollReveal>
          <h2 className="mb-3">Donate Food or Clothing</h2>
          <p className="text-muted-foreground text-lg mb-6 max-w-xl">
            If you would like to donate food, clothes, or other supplies, please get in touch with us to book a day for you to come and drop off your items.
          </p>
          <div className="bg-card rounded-2xl shadow-sm p-8 max-w-lg">
            <h3 className="text-lg mb-4">Get in Touch</h3>
            <div className="space-y-3 text-sm">
              <p><span className="text-muted-foreground">Email:</span>{" "}
                <a href="mailto:hello@greenhope.org" className="text-primary hover:underline">hello@greenhope.org</a>
              </p>
              <p><span className="text-muted-foreground">Phone:</span>{" "}
                <a href="tel:+15551234567" className="text-primary hover:underline">+1 (555) 123-4567</a>
              </p>
            </div>
            <p className="text-muted-foreground text-sm mt-4">
              We accept non-perishable food, gently used clothing, blankets, medical supplies, books, and building materials.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* How It Works */}
    <section className="bg-secondary">
      <div className="container section-padding py-16 md:py-24">
        <ScrollReveal>
          <h2 className="mb-3">How Donations Reach Communities</h2>
          <p className="text-muted-foreground mb-10 max-w-xl">
            Transparency is at our core. Here's how your generosity creates impact.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "You Donate", desc: "Choose your preferred donation type and reach out to us." },
            { step: "02", title: "We Coordinate", desc: "Our logistics team organises collection and transport." },
            { step: "03", title: "Direct Delivery", desc: "Resources go straight to partner communities." },
            { step: "04", title: "Impact Report", desc: "You receive updates showing exactly how your donation helped." },
          ].map((s, i) => (
            <ScrollReveal key={s.step} delay={i * 80}>
              <div className="p-6">
                <span className="text-4xl font-heading font-bold text-primary/20">{s.step}</span>
                <h3 className="text-lg mt-2 mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="container section-padding py-16 md:py-24 text-center">
      <ScrollReveal>
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <HandHeart size={28} />
          </div>
        </div>
        <h2 className="mb-3" style={{ textWrap: "balance" as any }}>Ready to Contribute?</h2>
        <p className="text-muted-foreground mx-auto mb-8 max-w-md">
          Get in touch with our team to arrange your donation or ask any questions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.97]"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
          <Link
            to="/volunteer"
            className="inline-flex items-center gap-2 bg-card border px-6 py-3 rounded-lg font-semibold text-sm hover:bg-secondary transition-colors active:scale-[0.97]"
          >
            Become a Volunteer
          </Link>
        </div>
      </ScrollReveal>
    </section>
  </Layout>
);

export default Donate;
