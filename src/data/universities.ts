import uniGraphicEra from "@/assets/uni-graphic-era.jpg";
import uniCoer from "@/assets/uni-coer.jpg";
import uniUpes from "@/assets/uni-upes.jpg";

export type University = {
  id: string;
  name: string;
  location: string;
  city: string;
  category: "Engineering" | "Management" | "Medical" | "Arts" | "Law" | "Commerce";
  image: string;
  description: string;
  longDescription: string;
  fees: number;
  rating: number;
  established: number;
  students: string;
  whatsapp: string;
  applyUrl?: string;
  courses: { name: string; duration: string; fees: string }[];
  facilities: string[];
  reviews: { name: string; rating: number; text: string }[];
};

export const universities: University[] = [
  {
    id: "graphic-era-university",
    name: "Graphic Era University",
    location: "Dehradun, Uttarakhand",
    city: "Dehradun",
    category: "Engineering",
    image: uniGraphicEra,
    whatsapp: "918273589807",
    applyUrl: "https://link.geu.ac.in/l8u5fo",
    description: "NAAC A+ accredited deemed university known for engineering, management & research excellence.",
    longDescription: "Graphic Era University, Dehradun is a NAAC A+ accredited Deemed-to-be University offering a wide range of undergraduate, postgraduate and doctoral programs. With world-class infrastructure, expert faculty, and a strong placement record, Graphic Era is one of the top private universities in North India.",
    fees: 175000,
    rating: 4.7,
    established: 1993,
    students: "20,000+",
    courses: [
      { name: "B.Tech Computer Science", duration: "4 Years", fees: "₹1.75 L/yr" },
      { name: "BBA", duration: "3 Years", fees: "₹1.20 L/yr" },
      { name: "MBA", duration: "2 Years", fees: "₹1.80 L/yr" },
      { name: "B.Sc Agriculture", duration: "4 Years", fees: "₹1.10 L/yr" },
    ],
    facilities: ["Smart Library", "Sports Complex", "Research Labs", "Hostels", "Wi-Fi Campus", "Auditorium"],
    reviews: [
      { name: "Aman Verma", rating: 5, text: "Excellent campus, top faculty and great placement support." },
      { name: "Riya Singh", rating: 5, text: "Loved the learning environment and student life at Graphic Era." },
    ],
  },
  {
    id: "coer-university",
    name: "COER University",
    location: "Roorkee, Uttarakhand",
    city: "Roorkee",
    category: "Engineering",
    image: uniCoer,
    whatsapp: "919259636384",
    applyUrl: "",
    description: "Leading private university in Roorkee offering engineering, management & professional programs.",
    longDescription: "COER University (formerly College of Engineering Roorkee) is one of the most reputed private universities in Uttarakhand. With modern infrastructure, industry-aligned curriculum, and dedicated placement cell, COER offers a transformative learning experience to students from across India.",
    fees: 130000,
    rating: 4.6,
    established: 1998,
    students: "8,000+",
    courses: [
      { name: "B.Tech CSE / AI / Data Science", duration: "4 Years", fees: "₹1.30 L/yr" },
      { name: "BBA", duration: "3 Years", fees: "₹95 K/yr" },
      { name: "MBA", duration: "2 Years", fees: "₹1.40 L/yr" },
      { name: "B.Pharma", duration: "4 Years", fees: "₹1.10 L/yr" },
    ],
    facilities: ["Library", "Sports Ground", "Research Labs", "Hostels", "Wi-Fi Campus", "Cafeteria"],
    reviews: [
      { name: "Ravi Kumar", rating: 5, text: "Beautiful peaceful campus and great teaching staff." },
      { name: "Pooja Sharma", rating: 4, text: "Good placements and friendly faculty support." },
    ],
  },
  {
    id: "upes-dehradun",
    name: "UPES Dehradun",
    location: "Bidholi, Dehradun",
    city: "Dehradun",
    category: "Engineering",
    image: uniUpes,
    whatsapp: "919917818669",
    applyUrl: "https://admission.upes.ac.in/Login?BCode=HulQ%24%24%24SDCIy6JtaNzo%24%24%24dpjw%3D%3D",
    description: "QS-ranked University of Tomorrow with global partnerships and 90%+ placement record.",
    longDescription: "UPES (University of Petroleum and Energy Studies), Dehradun is a QS World-ranked university offering specialized programs in Engineering, Management, Law, Design, Computer Science and Health Sciences. With partnerships with Microsoft, IBM, AWS, KPMG and global universities, UPES is truly the 'University of Tomorrow'.",
    fees: 395000,
    rating: 4.8,
    established: 2003,
    students: "15,000+",
    courses: [
      { name: "B.Tech CSE (AI/ML, Cyber, Cloud)", duration: "4 Years", fees: "₹3.95 L/yr" },
      { name: "BBA (Various Specializations)", duration: "3 Years", fees: "₹3.20 L/yr" },
      { name: "B.A. LL.B (Hons)", duration: "5 Years", fees: "₹3.50 L/yr" },
      { name: "MBA", duration: "2 Years", fees: "₹6.50 L total" },
    ],
    facilities: ["The Hubble", "Smart Library", "Sports Complex", "Research Labs", "Hostels", "Wi-Fi Campus"],
    reviews: [
      { name: "Karan Mehta", rating: 5, text: "Industry exposure and global tie-ups are amazing at UPES." },
      { name: "Ananya Rao", rating: 5, text: "Top notch infrastructure and placement opportunities." },
    ],
  },
];

export const categories = [
  { name: "Engineering", icon: "Cpu", color: "from-blue-500 to-cyan-500", count: 250 },
  { name: "Management", icon: "Briefcase", color: "from-purple-500 to-pink-500", count: 180 },
  { name: "Medical", icon: "Stethoscope", color: "from-red-500 to-orange-500", count: 120 },
  { name: "Arts", icon: "Palette", color: "from-pink-500 to-rose-500", count: 200 },
  { name: "Law", icon: "Scale", color: "from-amber-500 to-yellow-500", count: 90 },
  { name: "Commerce", icon: "TrendingUp", color: "from-emerald-500 to-teal-500", count: 160 },
];

export const features = [
  { icon: "Compass", title: "Career Guidance", desc: "Expert counselors guide you to the right career path." },
  { icon: "FileText", title: "Apply with One Form", desc: "Single application for multiple universities." },
  { icon: "BarChart3", title: "Track Applications", desc: "Real-time status updates on every application." },
  { icon: "Headphones", title: "Talk to Experts", desc: "1-on-1 calls with admission specialists." },
  { icon: "Zap", title: "Easy Apply", desc: "Streamlined process — apply in under 5 minutes." },
  { icon: "Gift", title: "Exclusive Benefits", desc: "Scholarships, fee waivers, and offers." },
];
