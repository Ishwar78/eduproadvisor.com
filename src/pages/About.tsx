import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Award, Users, GraduationCap, TrendingUp } from "lucide-react";

const About = () => {
  useEffect(() => { document.title = "About | EduPro Advisor"; }, []);

  const reasons = [
    { icon: Award, title: "Trusted Platform", desc: "Verified info on 1000+ colleges across India." },
    { icon: Users, title: "Expert Counselors", desc: "1-on-1 guidance from industry professionals." },
    { icon: GraduationCap, title: "End-to-End Support", desc: "From discovery to admission and beyond." },
    { icon: Heart, title: "Student First", desc: "Every decision is built around student success." },
  ];

  const stats = [
    { n: "50,000+", l: "Students Helped" },
    { n: "1,000+", l: "Universities" },
    { n: "98%", l: "Success Rate" },
    { n: "4.9★", l: "Avg. Rating" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-32 pb-20 bg-gradient-hero text-primary-foreground">
        <div className="container text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold">About EduPro Advisor</h1>
          <p className="mt-5 text-lg text-white/90">
            We're on a mission to make quality higher education accessible to every Indian student through transparent information, expert guidance, and seamless applications.
          </p>
        </div>
      </section>

      <section className="container py-20 grid md:grid-cols-2 gap-8">
        {[
          { icon: Target, title: "Our Mission", desc: "Empower every student with the information and support they need to choose the right college and build a successful career." },
          { icon: Eye, title: "Our Vision", desc: "Become India's most trusted college discovery platform, connecting a million students annually with their dream institutions." },
        ].map((c, i) => (
          <div key={i} className="bg-gradient-card border rounded-2xl p-8 shadow-card">
            <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center text-primary-foreground">
              <c.icon className="w-7 h-7" />
            </div>
            <h2 className="font-bold text-2xl mt-5">{c.title}</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-gradient-soft py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold">Why Choose Us</h2>
            <p className="text-muted-foreground mt-4 text-lg">What makes EduPro Advisor different.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <div key={i} className="bg-card rounded-2xl p-7 shadow-soft hover:shadow-elegant transition-smooth hover:-translate-y-1 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary">
                  <r.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mt-5">{r.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="bg-gradient-hero rounded-3xl p-10 md:p-14 text-primary-foreground shadow-elegant">
          <div className="text-center mb-10">
            <TrendingUp className="w-10 h-10 mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold">Student Success in Numbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold">{s.n}</div>
                <div className="text-sm text-white/80 mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
