import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-foreground text-background mt-20">
    <div className="container py-14 grid md:grid-cols-4 gap-10">
      <div>
        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl">
          <img src={logo} alt="EduPro Advisor" className="h-10 w-10 object-contain bg-white rounded-lg p-1" />
          <span>EduPro Advisor</span>
        </Link>
        <p className="mt-4 text-sm text-background/70">
          India's trusted platform to discover, compare, and apply to top universities.
        </p>
        <div className="flex gap-3 mt-5">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-smooth">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Explore</h4>
        <ul className="space-y-2 text-sm text-background/70">
          <li><Link to="/universities" className="hover:text-primary">All Universities</Link></li>
          <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
          <li><a href="#" className="hover:text-primary">Career Guidance</a></li>
          <li><a href="#" className="hover:text-primary">Scholarships</a></li>
        </ul>
      </div>

      {/* <div>
        <h4 className="font-semibold mb-4">Categories</h4>
        <ul className="space-y-2 text-sm text-background/70">
          <li>Engineering</li><li>Management</li><li>Medical</li><li>Law</li>
        </ul>
      </div> */}

      <div>
        <h4 className="font-semibold mb-4">Contact</h4>
        <ul className="space-y-3 text-sm text-background/70">
          <li className="flex gap-2 items-start"><Mail className="w-4 h-4 mt-0.5 text-secondary"/>eduproadvisor@gmail.com</li>
          <li className="flex gap-2 items-start"><Phone className="w-4 h-4 mt-0.5 text-secondary"/> +91 918273589807 </li>
<li className="flex gap-2 items-start"><Phone className="w-4 h-4 mt-0.5 text-secondary"/> +91 919259636384 </li>
<li className="flex gap-2 items-start"><Phone className="w-4 h-4 mt-0.5 text-secondary"/> +91 919917818669</li>





          <li className="flex gap-2 items-start"><MapPin className="w-4 h-4 mt-0.5 text-secondary"/> Dehradun, India</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-background/10">
      <div className="container py-5 text-center text-xs text-background/60">
        © {new Date().getFullYear()} EduPro Advisor. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
