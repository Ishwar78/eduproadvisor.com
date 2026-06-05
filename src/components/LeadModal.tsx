import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Phone, Send, CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(7, "Invalid phone").max(20).regex(/^[+\d\s\-()]+$/, "Invalid phone"),
  course: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1000).optional(),
});

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  type: "enquiry" | "callback";
  university?: string;
  whatsapp?: string;
};

const DEFAULT_WHATSAPP = "919999999999";

const LeadModal = ({ open, onOpenChange, type, university, whatsapp }: Props) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "", message: "" });

  const isCall = type === "callback";

  const reset = () => {
    setForm({ name: "", email: "", phone: "", course: "", message: "" });
    setSuccess(false);
  };

  const handleClose = (v: boolean) => {
    if (!v) setTimeout(reset, 300);
    onOpenChange(v);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      course: parsed.data.course || null,
      message: parsed.data.message || null,
      university: university || null,
      lead_type: type,
    });
    setLoading(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }

    // Send lead details to WhatsApp (university-specific number when available)
    const WHATSAPP_NUMBER = (whatsapp || DEFAULT_WHATSAPP).replace(/\D/g, "");
    const lines = [
      `*New ${isCall ? "Call Back" : "Enquiry"} — EduPro Advisor*`,
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Phone: ${parsed.data.phone}`,
      parsed.data.course ? `Course: ${parsed.data.course}` : null,
      university ? `University: ${university}` : null,
      parsed.data.message ? `Message: ${parsed.data.message}` : null,
    ].filter(Boolean).join("\n");
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSuccess(true);
    toast.success(isCall ? "We'll call you shortly!" : "Enquiry submitted successfully!");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto rounded-full bg-secondary/15 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-secondary" />
            </div>
            <h3 className="font-bold text-2xl mt-4">Thank You!</h3>
            <p className="text-muted-foreground mt-2">
              {isCall ? "Our counselor will call you within 24 hours." : "We've received your enquiry and will reach out soon."}
            </p>
            <Button className="mt-6" variant="hero" onClick={() => handleClose(false)}>Done</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center text-primary-foreground mb-2">
                {isCall ? <Phone className="w-6 h-6" /> : <Send className="w-6 h-6" />}
              </div>
              <DialogTitle className="text-2xl">
                {isCall ? "Request a Call Back" : "Enquire Now"}
              </DialogTitle>
              <DialogDescription>
                {university ? `Get details about ${university}.` : "Fill in your details and our experts will get back to you."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={submit} className="space-y-3 mt-2">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" maxLength={100} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" maxLength={255} required />
                </div>
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" maxLength={20} required />
                </div>
              </div>
              <div>
                <Label htmlFor="course">Interested Course</Label>
                <Input id="course" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} placeholder="e.g. B.Tech CSE" maxLength={100} />
              </div>
              {!isCall && (
                <div>
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you're looking for..." maxLength={1000} rows={3} />
                </div>
              )}
              <Button type="submit" variant="hero" className="w-full" size="lg" disabled={loading}>
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : (isCall ? "Request Call" : "Submit Enquiry")}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                By submitting, you agree to be contacted by our counselors.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default LeadModal;
