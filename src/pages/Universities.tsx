import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UniversityCard from "@/components/UniversityCard";
import UniversityCardSkeleton from "@/components/UniversityCardSkeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { universities } from "@/data/universities";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

const PAGE = 6;
const cities = Array.from(new Set(universities.map((u) => u.city)));
const cats = Array.from(new Set(universities.map((u) => u.category)));

const Universities = () => {
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [city, setCity] = useState(params.get("city") ?? "all");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [maxFees, setMaxFees] = useState("all");
  const [minRating, setMinRating] = useState("all");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => { document.title = "Universities | EduPro Advisor"; }, []);

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      const m = q.toLowerCase();
      if (m && !`${u.name} ${u.city} ${u.location} ${u.category}`.toLowerCase().includes(m)) return false;
      if (city !== "all" && u.city !== city) return false;
      if (category !== "all" && u.category !== category) return false;
      if (maxFees !== "all" && u.fees > Number(maxFees)) return false;
      if (minRating !== "all" && u.rating < Number(minRating)) return false;
      return true;
    });
  }, [q, city, category, maxFees, minRating]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const items = filtered.slice((page - 1) * PAGE, page * PAGE);

  useEffect(() => { setPage(1); }, [q, city, category, maxFees, minRating]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="pt-28 pb-10 bg-gradient-hero text-primary-foreground">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold">Discover Universities</h1>
          <p className="mt-3 text-white/90 text-lg">Browse {universities.length}+ top institutions across India</p>
        </div>
      </section>

      <section className="container py-10 flex-1">
        <div className="bg-card rounded-2xl shadow-card p-5 md:p-6 -mt-16 relative z-10 mb-8">
          <div className="grid md:grid-cols-12 gap-3">
            {/* <div className="md:col-span-4 flex items-center gap-2 px-3 border rounded-lg">
              <Search className="w-4 h-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, city..." className="border-0 focus-visible:ring-0" />
            </div> */}
            {/* <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="md:col-span-2"><SelectValue placeholder="City" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select> */}
            {/* <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="md:col-span-2"><SelectValue placeholder="Course" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select> */}
            {/* <Select value={maxFees} onValueChange={setMaxFees}>
              <SelectTrigger className="md:col-span-2"><SelectValue placeholder="Fees" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Fees</SelectItem>
                <SelectItem value="50000">Under ₹50K</SelectItem>
                <SelectItem value="200000">Under ₹2L</SelectItem>
                <SelectItem value="500000">Under ₹5L</SelectItem>
                <SelectItem value="3000000">Under ₹30L</SelectItem>
              </SelectContent>
            </Select>
            <Select value={minRating} onValueChange={setMinRating}>
              <SelectTrigger className="md:col-span-2"><SelectValue placeholder="Rating" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Rating</SelectItem>
                <SelectItem value="4.5">4.5+</SelectItem>
                <SelectItem value="4.7">4.7+</SelectItem>
                <SelectItem value="4.8">4.8+</SelectItem>
              </SelectContent>
            </Select> */}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{items.length}</span> of {filtered.length} universities
          </p>
          <Button variant="ghost" size="sm" onClick={() => { setQ(""); setCity("all"); setCategory("all"); setMaxFees("all"); setMinRating("all"); }}>
            <SlidersHorizontal className="w-4 h-4" /> Reset
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <UniversityCardSkeleton key={i} />)
            : items.map((u) => <UniversityCard key={u.id} u={u} />)}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">No universities match your filters.</div>
        )}

        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <Button variant="outline" size="icon" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <Button key={i} variant={page === i + 1 ? "hero" : "outline"} size="icon" onClick={() => setPage(i + 1)}>
                {i + 1}
              </Button>
            ))}
            <Button variant="outline" size="icon" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Universities;
