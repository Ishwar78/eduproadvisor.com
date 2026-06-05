import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Compass, FileText, BarChart3, Headphones, Zap, Gift, Cpu, Briefcase, Stethoscope, Palette, Scale, TrendingUp, ArrowRight, Sparkles, GraduationCap, Users, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UniversityCard from "@/components/UniversityCard";
import LeadModal from "@/components/LeadModal";
import { universities, categories, features } from "@/data/universities";
import heroBg from "@/assets/hero-campus.jpg";

const iconMap: Record<string, any> = { Compass, FileText, BarChart3, Headphones, Zap, Gift, Cpu, Briefcase, Stethoscope, Palette, Scale, TrendingUp };

const Home = () => {
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<null | "enquiry" | "callback">(null);
  const navigate = useNavigate();
  const popular = universities.slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/universities?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <LeadModal open={!!modal} onOpenChange={(v) => !v && setModal(null)} type={modal ?? "enquiry"} />

      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-center pt-20">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="Modern university campus" width={1920} height={1088} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/70 to-secondary/80" />
        </div>

        <div className="container relative z-10 text-primary-foreground py-20">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-sm border border-white/20">
              <Sparkles className="w-4 h-4" />
              India's #1 College Discovery Platform
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mt-5 leading-[1.05]">
              Find Your <span className="bg-gradient-to-r from-secondary-glow to-white bg-clip-text text-transparent">Perfect College</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mt-5 max-w-2xl">
              Explore top universities and courses across India. Compare, apply, and get expert guidance — all in one place.
            </p>

            <form onSubmit={handleSearch} className="mt-8 bg-background rounded-2xl p-2 shadow-elegant flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search colleges, courses, cities..."
                  className="border-0 focus-visible:ring-0 text-foreground bg-transparent h-12"
                />
              </div>
              <Button type="submit" variant="hero" size="lg">Search</Button>
            </form>

            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { icon: GraduationCap, n: "1000+", l: "Universities" },
                { icon: Users, n: "50K+", l: "Students" },
                { icon: Award, n: "98%", l: "Success Rate" },
                { icon: BookOpen, n: "500+", l: "Courses" },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-xl">{s.n}</div>
                    <div className="text-xs text-white/80">{s.l}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-gradient-soft">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold">Why Students Choose Us</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Everything you need to make the right college decision.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = iconMap[f.icon];
              return (
                <div key={i} className="group bg-gradient-card rounded-2xl p-7 shadow-soft hover:shadow-elegant transition-smooth hover:-translate-y-1 border border-border/50">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center text-primary-foreground shadow-soft group-hover:scale-110 transition-bounce">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-xl mt-5">{f.title}</h3>
                  <p className="text-muted-foreground mt-2">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      {/* <section className="py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold">Explore by Category</h2>
            <p className="text-muted-foreground mt-4 text-lg">Discover the right path for your future.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {categories.map((c) => {
              const Icon = iconMap[c.icon];
              return (
                <Link
                  key={c.name}
                  to={`/universities?category=${c.name}`}
                  className="group bg-card rounded-2xl p-6 text-center shadow-soft hover:shadow-elegant transition-smooth hover:-translate-y-1 border border-border/50"
                >
                  <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white shadow-soft group-hover:scale-110 transition-bounce`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-semibold mt-4">{c.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{c.count}+ Colleges</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* POPULAR UNIVERSITIES */}
      <section className="py-20 bg-gradient-soft">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold">Popular Universities</h2>
              <p className="text-muted-foreground mt-3 text-lg">Top-rated institutions students love.</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/universities">View All <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {popular.map((u) => <UniversityCard key={u.id} u={u} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-center text-primary-foreground shadow-elegant">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-secondary/30 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold max-w-2xl mx-auto">Ready to Start Your Journey?</h2>
              <p className="mt-4 text-lg text-white/90 max-w-xl mx-auto">
                Join 50,000+ students who found their dream college with us.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mt-8">
                <Button size="lg" variant="glass" onClick={() => setModal("enquiry")}>
                  Start Your Application
                </Button>
                {/* <Button size="lg" className="bg-background text-foreground hover:bg-background/90" onClick={() => setModal("callback")}>
                  Talk to an Expert
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
