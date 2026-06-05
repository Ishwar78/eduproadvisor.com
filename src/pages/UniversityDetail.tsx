import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadModal from "@/components/LeadModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { universities } from "@/data/universities";
import { MapPin, Star, Phone, Send, Calendar, Users, GraduationCap, Wifi, BookOpen, Trophy, Building, Home } from "lucide-react";

const facilityIcons: Record<string, any> = {
  default: Building, "Wi-Fi Campus": Wifi, "Smart Library": BookOpen, "Library": BookOpen, "Sports Complex": Trophy, "Sports": Trophy, "Hostels": Home,
};

const UniversityDetail = () => {
  const { id } = useParams();
  const [modal, setModal] = useState<null | "enquiry" | "callback">(null);
  const u = universities.find((x) => x.id === id);

  useEffect(() => {
    if (u) document.title = `${u.name} | EduPro Advisor`;
    window.scrollTo(0, 0);
  }, [u]);

  if (!u) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold">University not found</h2>
            <Button asChild className="mt-4"><Link to="/universities">Back to list</Link></Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <LeadModal open={!!modal} onOpenChange={(v) => !v && setModal(null)} type={modal ?? "enquiry"} university={u.name} whatsapp={u.whatsapp} />

      {/* Banner */}
      <section className="relative h-[60vh] min-h-[420px] mt-0">
        <img src={u.image} alt={u.name} width={1920} height={1088} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 container py-10 text-background">
          <Badge className="bg-gradient-brand border-0">{u.category}</Badge>
          <h1 className="text-3xl md:text-5xl font-bold mt-3 max-w-3xl">{u.name}</h1>
          <div className="flex flex-wrap gap-5 mt-4 text-sm">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {u.location}</span>
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {u.rating} Rating</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Est. {u.established}</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {u.students}</span>
          </div>
        </div>
      </section>

      <section className="container py-12 grid lg:grid-cols-3 gap-10 flex-1">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h2 className="text-2xl font-bold">About the University</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">{u.longDescription}</p>
          </div>

          {/* <div>
            <h2 className="text-2xl font-bold flex items-center gap-2"><GraduationCap className="w-6 h-6 text-primary"/> Courses Offered</h2>
            <div className="mt-5 space-y-3">
              {u.courses.map((c, i) => (
                <div key={i} className="bg-card border rounded-xl p-5 flex flex-wrap items-center justify-between gap-3 hover:shadow-card transition-smooth">
                  <div>
                    <h3 className="font-semibold">{c.name}</h3>
                    <p className="text-sm text-muted-foreground">{c.duration}</p>
                  </div>
                  <span className="font-semibold text-primary">{c.fees}</span>
                </div>
              ))}
            </div>
          </div> */}

          {/* <div>
            <h2 className="text-2xl font-bold">Fees Structure</h2>
            <div className="mt-4 bg-gradient-soft rounded-2xl p-6 border">
              <p className="text-muted-foreground">Average annual tuition fees</p>
              <p className="text-4xl font-bold text-gradient-brand mt-1">
                ₹{(u.fees / 100000).toFixed(2)} L
              </p>
              <p className="text-sm text-muted-foreground mt-3">Scholarships and financial aid available for eligible students.</p>
            </div>
          </div> */}

          <div>
            <h2 className="text-2xl font-bold">Facilities</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mt-5">
              {u.facilities.map((f) => {
                const Icon = facilityIcons[f] ?? facilityIcons.default;
                return (
                  <div key={f} className="bg-card border rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium text-sm">{f}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Student Reviews</h2>
            <div className="mt-5 space-y-4">
              {u.reviews.map((r, i) => (
                <div key={i} className="bg-card border rounded-xl p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{r.name}</h3>
                    <div className="flex">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-2">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky CTA */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="bg-gradient-card border rounded-2xl p-6 shadow-card">
            <h3 className="font-bold text-xl">Interested in this university?</h3>
            <p className="text-sm text-muted-foreground mt-2">Talk to our experts for personalized guidance.</p>
            <div className="space-y-3 mt-5">
              <Button variant="hero" className="w-full" onClick={() => setModal("enquiry")}><Send className="w-4 h-4"/> Enquiry Now</Button>
              {u.applyUrl ? (
                <Button asChild variant="outline" className="w-full">
                  <a href={u.applyUrl} target="_blank" rel="noopener noreferrer"><Send className="w-4 h-4"/> Apply Now</a>
                </Button>
              ) : (
                <Button variant="outline" className="w-full" onClick={() => setModal("enquiry")}><Send className="w-4 h-4"/> Apply Now</Button>
              )}
            </div>
            <div className="mt-6 pt-6 border-t space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Established</span><span className="font-semibold">{u.established}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Students</span><span className="font-semibold">{u.students}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Rating</span><span className="font-semibold">{u.rating} ★</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Category</span><span className="font-semibold">{u.category}</span></div>
            </div>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
};

export default UniversityDetail;
