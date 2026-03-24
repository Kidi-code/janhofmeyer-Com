import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import postEducation from "@/assets/post-education.jpg";
import postWater from "@/assets/post-water.jpg";
import postHousing from "@/assets/post-housing.jpg";

const posts = [
  {
    img: postHousing,
    title: "Housing Project: Phase 2 Begins",
    date: "Apr 2026 · Upcoming",
    desc: "We're expanding our housing initiative to build 15 new homes for displaced families. Construction starts next month in partnership with local community leaders and architects.",
    type: "upcoming" as const,
  },
  {
    img: postEducation,
    title: "Education Drive Reaches 3 Schools in Malawi",
    date: "Feb 2026",
    desc: "Our volunteers delivered 2,000 textbooks, trained 14 teachers, and set up two computer labs across three rural schools. Student enrollment is already up 23%.",
    type: "past" as const,
  },
  {
    img: postWater,
    title: "Clean Water Wells Installed in Kibera",
    date: "Jan 2026",
    desc: "Thanks to generous donors, we installed 5 new water purification wells in the Kibera neighborhood, now serving over 3,200 residents with safe drinking water.",
    type: "past" as const,
  },
  {
    img: postEducation,
    title: "Youth Mentorship Program Launch",
    date: "Nov 2025",
    desc: "We kicked off a 6-month mentorship program pairing 40 young adults with professionals in their communities to explore career paths and build confidence.",
    type: "past" as const,
  },
];

const Posts = () => (
  <Layout>
    <section className="container section-padding py-16 md:py-24">
      <ScrollReveal>
        <h1 className="mb-3">Posts & Updates</h1>
        <p className="text-muted-foreground text-lg mb-12 max-w-xl">
          Follow our journey — past impact stories and upcoming initiatives.
        </p>
      </ScrollReveal>

      <div className="space-y-10">
        {posts.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 80}>
            <article className="group flex flex-col md:flex-row gap-6 bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="md:w-80 shrink-0 aspect-video md:aspect-auto overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full ${
                    p.type === "upcoming"
                      ? "bg-accent/15 text-accent"
                      : "bg-primary/10 text-primary"
                  }`}>
                    {p.type === "upcoming" ? "Upcoming" : "Past"}
                  </span>
                  <span className="text-xs text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{p.desc}</p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </Layout>
);

export default Posts;
