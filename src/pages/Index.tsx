import { Link } from "react-router-dom";
import { ArrowRight, Users, Droplets, BookOpen } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import heroImg from "@/assets/backgroud picture.avif";
import postEducation from "@/assets/post-education.jpg";
import postWater from "@/assets/post-water.jpg";
import postHousing from "@/assets/post-housing.jpg";

const stats = [
  { icon: Users, value: "12,400+", label: "Lives Impacted" },
  { icon: Droplets, value: "38", label: "Clean Water Wells" },
  { icon: BookOpen, value: "7", label: "Schools Supported" },
];

const highlights = [
  {
    img: postEducation,
    title: "Education Drive in Malawi",
    date: "Feb 2026",
    desc: "Bringing learning materials and teacher training to 3 rural schools.",
  },
  {
    img: postWater,
    title: "Clean Water for Kibera",
    date: "Jan 2026",
    desc: "Installing water purification systems in the Kibera community.",
  },
  {
    img: postHousing,
    title: "Housing Project: Phase 2",
    date: "Upcoming",
    desc: "Building 15 new homes for displaced families in partnership with local leaders.",
  },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[85vh] min-h-[540px] flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="Community volunteers working in a garden"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent" />
      <div className="relative container section-padding pb-16 md:pb-24 z-10">
        <h1
          className="    reveal text-primary-foreground max-w-2xl"
          style={{ textWrap: "balance" as any }}
        >
          Transforming Communities, Touching Lives
        </h1>
        <p className="reveal reveal-delay-1 text-primary-foreground/85 mt-4 text-lg md:text-xl max-w-lg">
          Empowering lives today to build a sustainable tomorrow. We provide the
          essentials—education, water, and shelter—to help communities thrive.
        </p>
        <div className="reveal reveal-delay-2 mt-8 flex flex-wrap gap-4">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.97]"
          >
            Learn More <ArrowRight size={16} />
          </Link>
          <Link
            to="/posts"
            className="inline-flex items-center gap-2 bg-card/90 text-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-card transition-colors active:scale-[0.97]"
          >
            View Updates
          </Link>
        </div>
      </div>
    </section>
    {/* About Intro Block */}
    {/* About Intro Block */}
    <section className="container section-padding py-12 md:py-16">
      <ScrollReveal>
        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed text-justify">
            Jan Hofmeyer Community Services (JHCS) is situated in Vrededorp,
            Johannesburg. It is a non-racial charity organisation registered
            with the Department of Social Development as an independent
            non-profit organization on 1 August 2000 [009/757/NPO], to uplift
            the marginalized communities of Jan Hofmeyer, Vredepark and
            Vrededorp. Since 20 June 2008, JHCS is also registered as a Section
            21 Company. The organisation is registered with SARS in terms of
            Section 18A of the Income Tax Act, and donations may in part be
            recovered from income tax under this section. We are a Level 4
            B-BBEE compliant organisation.
          </p>
        </div>
      </ScrollReveal>
    </section>
    {/* Stats */}
    <section className="container section-padding py-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <ScrollReveal key={s.label} delay={i * 80}>
            <div className="flex items-center gap-4 p-6 bg-card rounded-xl shadow-sm">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                <s.icon size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold font-heading tabular-nums">
                  {s.value}
                </p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </Layout>
);

export default Index;
