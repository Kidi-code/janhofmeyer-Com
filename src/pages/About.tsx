import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import teamImg from "@/assets/history-1.jpg";
import teamAmara from "@/assets/team-amara.jpg";
import teamRaj from "@/assets/team-raj.jpg";
import teamElena from "@/assets/team-elena.jpg";
import teamKwame from "@/assets/team-kwame.jpg";
import { Target, Eye, Leaf } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To empower underserved communities with the resources and knowledge they need to build self-sustaining futures.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "A world where every person has access to clean water, quality education, and safe housing — regardless of where they were born.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "Every project we build is designed to last. We train local teams, use local materials, and measure long-term outcomes.",
  },
];

const team = [
  {
    img: teamAmara,
    name: "Amara Okafor",
    role: "Executive Director",
    bio: "With 15 years in international development, Amara founded GreenHope after witnessing the transformative power of community-led initiatives in rural Malawi.",
  },
  {
    img: teamRaj,
    name: "Raj Patel",
    role: "Head of Field Operations",
    bio: "Raj coordinates on-the-ground projects across 6 countries, ensuring every initiative is delivered on time and with lasting impact.",
  },
  {
    img: teamElena,
    name: "Elena Vogel",
    role: "Communications Director",
    bio: "Elena tells the stories that connect donors to communities. She oversees media, outreach, and public engagement.",
  },
  {
    img: teamKwame,
    name: "Kwame Mensah",
    role: "Programmes Manager",
    bio: "Kwame designs and evaluates our water, education, and housing programmes, drawing on a decade of experience in sustainable development.",
  },
];

const About = () => (
  <Layout>
    <section className="container section-padding py-16 md:py-24">
      {/* About Intro */}
      <ScrollReveal>
        <h1 className="mb-3 text-3xl md:text-4xl font-serif text-primary text-center ">
          About Janoffmeyer CS
        </h1>
        <p className="container section-padding py-16 md:py-35">
          Jan Hofmeyer Community Services was founded in 2000 by Francis Botha
          and Rosaline Wallace. The two sisters have a heart for the poor. They
          saw great need in the community and started out by helping them, by
          going from door to door, identifying their immediate needs and helping
          where they could. Later they started a soup kitchen from one of the
          community member’s kitchenette. This eventually grew to a
          fully-fledged NGO organisation, run by a management committee. The
          management committee has grown into a group of people with a single
          vision that joined hands to help the community.
        </p>
      </ScrollReveal>

      {/* Main Team Image */}
      <ScrollReveal>
        <div className="rounded-2xl overflow-hidden shadow-lg mb-12 max-w-5xl mx-auto transition-transform duration-300 hover:scale-105">
          <img
            src={teamImg}
            alt="Janoffmeyer team"
            className="w-full h-auto object-cover md:h-97"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="bg-card rounded-2xl p-8 md:p-12 mb-16 shadow-lg max-w-4xl mx-auto">
          {/* Founding Members */}
          <h2 className="mb-4 text-2xl font-serif text-primary text-center">
            Founding Members
          </h2>
          <p className="text-center text-muted-foreground mb-8">
            <b>
              Francis Botha, Jakes Jacobs, Rosaline Wallace and late Major
              Stephen du Toit
            </b>
          </p>

          {/* Timeline */}
          <h3 className="mb-4 text-xl font-serif text-primary text-center">
            Timeline of JHCS
          </h3>

          <div className="space-y-3 text-sm text-muted-foreground max-w-2xl mx-auto">
            <p>
              <strong>1999:</strong> Started doing Community Service in the
              area.
            </p>
            <p>
              <strong>Mar 2000:</strong> Started the Soup Kitchen out of one of
              the community member's kitchenette.
            </p>
            <p>
              <strong>Aug 2000:</strong> Registered with the Department of
              Social Development as an independent non-profit organization.
            </p>
            <p>
              <strong>2001:</strong> Donor funded the purchase of the house in
              40 Second Street, Vrededorp.
            </p>
            <p>
              <strong>Apr 2011:</strong> A partner made the Hall in 8 Eight
              Street available to expand activities.
            </p>
            <p>
              <strong>Oct 2011:</strong> Donors upgraded and renovated the Hall
              and kitchen.
            </p>
            <p>
              <strong>4 Nov 2011:</strong> Hall officially opened with a
              children’s party and expanded services.
            </p>
            <p>
              <strong>July 2012:</strong> Computer Centre installed at 40 Second
              Street.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Values / Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {values.map((v, i) => (
          <ScrollReveal key={v.title} delay={i * 100}>
            <div className="bg-card rounded-2xl p-8 shadow-lg h-full flex flex-col transition-transform duration-300 hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <v.icon size={22} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Our Story */}
      <ScrollReveal>
        <div className="bg-secondary rounded-2xl p-8 md:p-12 mb-16 max-w-3xl mx-auto">
          <h2 className="mb-4 text-2xl font-serif text-primary text-center">
            Our Story
          </h2>

          <div className="text-justify space-y-4">
            <p>
              Janofmeyer began when a small group of volunteers traveled to
              rural Malawi and saw firsthand the impact that a single clean
              water well could have on an entire village. Children who
              previously walked 4 hours for water could finally attend school.
            </p>

            <p>
              Since then, we've grown to a team of 45 staff and over 300 active
              volunteers, operating across 6 countries. We've completed 38 water
              projects, supported 7 schools, and built safe housing for over 200
              families.
            </p>

            <p>
              We believe in working alongside communities — not for them. Every
              project begins with listening, and every success is shared.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Team Section */}
      <ScrollReveal>
        <h2 className="mb-6 text-2xl md:text-3xl font-serif text-primary">
          Meet the Team
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl">
          The people behind Janoffmeyer's mission — dedicated professionals
          working to create lasting change.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((t, i) => (
          <ScrollReveal key={t.name} delay={i * 80}>
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg h-full flex flex-col transition-transform duration-300 hover:scale-105">
              {/* Team Image */}
              <div className="aspect-square overflow-hidden rounded-t-2xl">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Team Info */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold text-primary">{t.name}</h3>
                <p className="text-sm text-muted-foreground font-medium mb-3">
                  {t.role}
                </p>
                <p className="text-sm text-muted-foreground mt-auto">{t.bio}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </Layout>
);

export default About;
