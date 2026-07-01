import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface BookingInquiryDialogProps {
  suiteName: string;
  children: React.ReactNode;
}

const BookingInquiryDialog = ({ suiteName, children }: BookingInquiryDialogProps) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    adults: "1",
    children: "0",
    specialRequests: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.checkIn || !formData.checkOut) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const subject = encodeURIComponent(`Booking Inquiry – ${suiteName}`);
    const body = encodeURIComponent(
      `Booking Inquiry\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `Suite: ${suiteName}\n\n` +
      `Guest Details:\n` +
      `Name: ${formData.firstName} ${formData.lastName}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || "Not provided"}\n\n` +
      `Stay Details:\n` +
      `Check-in: ${formData.checkIn}\n` +
      `Check-out: ${formData.checkOut}\n` +
      `Adults: ${formData.adults}\n` +
      `Children: ${formData.children}\n\n` +
      `Special Requests:\n${formData.specialRequests || "None"}\n`
    );

    const recipients = "digital@belfastafrica.com,reservations@kwarleyzresidence.com";
    window.location.href = `mailto:${recipients}?subject=${subject}&body=${body}`;

    toast({
      title: "Opening your email client…",
      description: "Your booking inquiry details have been prepared.",
    });

    setOpen(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      adults: "1",
      children: "0",
      specialRequests: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto bg-background border-border">
        <DialogHeader>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-1">
            Booking Inquiry
          </p>
          <DialogTitle className="font-serif text-2xl text-foreground">
            {suiteName}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          {/* Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                placeholder="John"
                required
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                placeholder="Doe"
                required
                maxLength={100}
              />
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="john@example.com"
              required
              maxLength={255}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+233 XX XXX XXXX"
              maxLength={20}
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkIn" className="text-sm">Check-in Date *</Label>
              <Input
                id="checkIn"
                type="date"
                value={formData.checkIn}
                onChange={(e) => handleChange("checkIn", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkOut" className="text-sm">Check-out Date *</Label>
              <Input
                id="checkOut"
                type="date"
                value={formData.checkOut}
                onChange={(e) => handleChange("checkOut", e.target.value)}
                required
              />
            </div>
          </div>

          {/* Guests */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Adults</Label>
              <Select value={formData.adults} onValueChange={(v) => handleChange("adults", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Children</Label>
              <Select value={formData.children} onValueChange={(v) => handleChange("children", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[0, 1, 2, 3, 4].map(n => (
                    <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <Label htmlFor="specialRequests" className="text-sm">Special Requests</Label>
            <Textarea
              id="specialRequests"
              value={formData.specialRequests}
              onChange={(e) => handleChange("specialRequests", e.target.value)}
              placeholder="Any special requirements or preferences…"
              rows={3}
              maxLength={1000}
            />
          </div>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            className="w-full tracking-wider uppercase text-xs py-6"
          >
            Submit Inquiry
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Our reservations team will respond within 24 hours.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingInquiryDialog;
