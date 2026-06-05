import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, Phone, Eye, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import LeadModal from "@/components/LeadModal";
import type { University } from "@/data/universities";

const UniversityCard = ({ u }: { u: University }) => {
  const [modal, setModal] = useState<null | "enquiry" | "callback">(null);
  return (
  <>
  <LeadModal open={!!modal} onOpenChange={(v) => !v && setModal(null)} type={modal ?? "enquiry"} university={u.name} whatsapp={u.whatsapp} />
  <article className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth hover:-translate-y-1 flex flex-col">
    <div className="relative h-48 overflow-hidden">
      <img
        src={u.image}
        alt={`${u.name} campus`}
        loading="lazy"
        width={800}
        height={512}
        className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
      />
      {/* <Badge className="absolute top-3 left-3 bg-gradient-brand border-0 text-primary-foreground">
        {u.category}
      </Badge> */}
      <div className="absolute top-3 right-3 bg-background/95 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs font-semibold">
        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        {u.rating}
      </div>
    </div>

    <div className="p-5 flex-1 flex flex-col">
      <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-smooth">
        {u.name}
      </h3>
      <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1.5">
        <MapPin className="w-3.5 h-3.5" /> {u.location}
      </p>
      <p className="text-sm text-muted-foreground mt-3 line-clamp-2 flex-1">{u.description}</p>

      <div className="flex gap-2 mt-5">
        <Button asChild size="sm" variant="hero" className="flex-1">
          <Link to={`/universities/${u.id}`}>
            <Eye className="w-4 h-4" /> View
          </Link>
        </Button>
        {u.applyUrl ? (
          <Button asChild size="sm" variant="outline" className="flex-1">
            <a href={u.applyUrl} target="_blank" rel="noopener noreferrer">
              <Send className="w-4 h-4" /> Apply Now
            </a>
          </Button>
        ) : (
          <Button size="sm" variant="outline" className="flex-1" onClick={() => setModal("enquiry")}>
            <Send className="w-4 h-4" /> Apply Now
          </Button>
        )}
        <Button size="sm" variant="outline" className="px-3" aria-label="Enquiry" onClick={() => setModal("enquiry")}>
          <Phone className="w-4 h-4" />
        </Button>
      </div>
    </div>
  </article>
  </>
  );
};

export default UniversityCard;
