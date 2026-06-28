import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { Briefcase, Users, Shield, Zap } from "lucide-react";

const VALUES = [
  { icon: Briefcase, title: "Career First", desc: "We put career growth at the heart of everything we do, connecting talent with opportunity." },
  { icon: Users, title: "Community Driven", desc: "Built for job seekers and employers alike — a true two-sided platform." },
  { icon: Shield, title: "Trusted & Secure", desc: "Your data is safe. We take privacy and security seriously." },
  { icon: Zap, title: "Fast & Efficient", desc: "Apply in seconds, post jobs instantly. No bloat, just results." },
];

const AboutPage = () => (
  <div>
    <section className="bg-gradient-to-br from-primary/5 to-background py-20 px-4 text-center">
      <MaxWidthContainer className="space-y-4">
        <h1 className="text-4xl font-bold text-foreground">About <span className="text-primary">CareerConnect</span></h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          CareerConnect is a modern job portal that bridges the gap between talented professionals and the companies that need them.
          Built with simplicity and speed in mind.
        </p>
      </MaxWidthContainer>
    </section>

    <section className="py-16 px-4">
      <MaxWidthContainer>
        <h2 className="text-2xl font-bold text-center mb-10">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="border border-border rounded-xl p-5 text-center space-y-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <v.icon className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </MaxWidthContainer>
    </section>

    <section className="py-16 px-4 bg-muted/30">
      <MaxWidthContainer className="max-w-3xl text-center space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
        <p className="text-muted-foreground leading-relaxed">
          We believe everyone deserves a fulfilling career. CareerConnect was built to remove the friction from the hiring process — 
          making it faster for employers to find great candidates, and easier for job seekers to land their dream role.
          No gimmicks, no algorithms deciding your fate — just clean, direct connections between people and opportunities.
        </p>
      </MaxWidthContainer>
    </section>
  </div>
);

export default AboutPage;
