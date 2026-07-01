import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Car, Plane, CalendarCheck, CalendarX } from "lucide-react";
import contactHero from "@/assets/contact-hero.webp";
import SEO from "@/components/SEO";
import { useState } from "react";
import { toast } from "sonner";

const CONTACT_EMAIL = "info@belfastafrica.com";

const INQUIRY_LABELS: Record<string, string> = {
  reservation: "Residence Reservation",
  events: "Meetings & Events",
  corporate: "Corporate Housing",
  group: "Group Accommodation",
  services: "Services & Amenities",
  general: "General Inquiry",
};

const Contact = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!agreed) {
      toast.error("Please accept the Terms of Use and Privacy Policy.");
      return;
    }

    const inquiryLabel = INQUIRY_LABELS[inquiry] || "General Inquiry";
    const subject = `Website Inquiry: ${inquiryLabel} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Inquiry Type: ${inquiryLabel}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app to send the inquiry.");
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us | The Vynyard, Accra"
        description="Get in touch with The Vynyard, Accra. Enquiries, bookings, and directions to our residences in Cantonments, Accra."
        path="/contact"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 md:py-28 relative bg-secondary overflow-hidden">
          <div className="absolute inset-0">
            <img src={contactHero} alt="The Vynyard exterior" className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 bg-secondary/80" />
          </div>
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl relative z-10">
              <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-6">
                Contact <span className="text-primary">Us</span>
              </h1>
              <p className="text-white/70 text-lg font-light">
                Our dedicated guest relations team is ready to assist you with reservations, 
                inquiries, and creating unforgettable experiences at The Vynyard.
              </p>
            </div>
          </div>
        </section>

        {/* Check-in / Check-out Times */}
        <section className="py-12 border-b border-border/50 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <CalendarCheck className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Check-in</p>
                  <p className="text-2xl font-bold text-foreground">3:00 PM</p>
                </div>
              </div>
              <div className="hidden md:block w-px h-16 bg-border"></div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <CalendarX className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Check-out</p>
                  <p className="text-2xl font-bold text-foreground">12:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                  Send a Message
                </p>
                <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-4">
                  Inquiry <span className="text-primary">Form</span>
                </h2>
                <p className="text-muted-foreground mb-8 font-light">
                  Fill out the form below and our team will respond within 24 hours.
                </p>
                
                <Card className="border-border/50 shadow-elegant">
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" className="bg-muted/30" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Your Phone Number</Label>
                      <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+233 XXX XXX XXXX" className="bg-muted/30" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Your Email</Label>
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="bg-muted/30" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="inquiry">Inquiry Type</Label>
                      <Select value={inquiry} onValueChange={setInquiry}>
                        <SelectTrigger className="bg-muted/30">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="reservation">Residence Reservation</SelectItem>
                          <SelectItem value="events">Meetings & Events</SelectItem>
                          <SelectItem value="corporate">Corporate Housing</SelectItem>
                          <SelectItem value="group">Group Accommodation</SelectItem>
                          <SelectItem value="services">Services & Amenities</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us how we can assist you..."
                        className="min-h-[120px] bg-muted/30"
                      />
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox id="terms" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} />
                      <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                        I agree to the Terms of Use and acknowledge the Privacy Policy
                      </label>
                    </div>
                    
                    <Button onClick={handleSubmit} variant="gold" size="lg" className="w-full tracking-wider uppercase text-xs py-6">
                      Send Inquiry
                    </Button>

                  </CardContent>
                </Card>
              </div>

              {/* Contact Details */}
              <div className="space-y-8">
                <div>
                  <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                    Reach Us
                  </p>
                  <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-4">
                    Contact <span className="text-primary">Details</span>
                  </h2>
                  <p className="text-muted-foreground font-light">
                    We're available 24/7 to assist with your needs.
                  </p>
                </div>

                <div className="space-y-4">
                  <Card className="border-border/50 shadow-elegant hover:shadow-luxury transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Digital Address</h3>
                          <p className="text-muted-foreground">
                            The Vynyard<br />
                            Fifth Circular Road, Cantonments<br />
                            GL-040-2898<br />
                            Post Code: GL040
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 shadow-elegant hover:shadow-luxury transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                          <p className="text-muted-foreground">
                            <a href="tel:+233242437090" className="hover:text-primary transition-colors">
                              +233 24 243 7090
                            </a>
                          </p>
                          <p className="text-muted-foreground">
                            <a href="tel:+233308249522" className="hover:text-primary transition-colors">
                              +233 30 824 9522 (Reservations)
                            </a>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 shadow-elegant hover:shadow-luxury transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Email</h3>
                          <p className="text-muted-foreground">
                            <a href="mailto:info@belfastafrica.com" className="hover:text-primary transition-colors">
                              info@belfastafrica.com
                            </a>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 shadow-elegant hover:shadow-luxury transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <Clock className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Front Desk</h3>
                          <p className="text-muted-foreground">
                            24/7 Service<br />
                            <span className="text-sm">Always available for your needs</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Getting Here */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                Directions
              </p>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                Getting <span className="text-primary">Here</span>
              </h2>
              <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">
                Perfectly positioned on Fifth Circular Road in the heart of Cantonments—Accra's most 
                secure, leafy, and prestigious diplomatic neighbourhood.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center border-border/50 shadow-elegant">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Plane className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">From Airport</h3>
                  <p className="text-muted-foreground mb-4 font-light">
                    Just minutes from Kotoka International Airport
                  </p>
                  <p className="text-sm text-primary font-medium">
                    Airport transfers available
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-border/50 shadow-elegant">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Car className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">By Car</h3>
                  <p className="text-muted-foreground mb-4 font-light">
                    Secure underground parking available at no additional cost
                  </p>
                  <p className="text-sm text-primary font-medium">
                    Chauffeur service on request
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-border/50 shadow-elegant">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Neighbourhood</h3>
                  <p className="text-muted-foreground mb-4 font-light">
                    In Cantonments, a diplomatic area known for its safety and prestige
                  </p>
                  <p className="text-sm text-primary font-medium">
                    Minutes from Airport City and Osu
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                Find Us
              </p>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl">
                Our <span className="text-primary">Location</span>
              </h2>
            </div>
            <div className="aspect-[16/9] bg-muted rounded-sm overflow-hidden shadow-elegant">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.945002718553!2d-0.16503060000000003!3d5.575149800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9abc5be47ee5%3A0x53d45eef458bef24!2sBel%20Air%20Crest%20Hotel%20%26%20Suites!5e0!3m2!1sen!2sgh!4v1768995824776!5m2!1sen!2sgh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Vynyard Location"
                className="w-full h-full"
              />
            </div>
            <div className="text-center mt-6">
              <p className="text-muted-foreground mb-4">Fifth Circular Road, Cantonments, Accra, Ghana</p>
              <Button 
                variant="outline" 
                onClick={() => window.open('https://www.google.com/maps/search/Fifth+Circular+Road+Cantonments+Accra+Ghana', '_blank')}
                className="border-foreground/20 text-foreground tracking-wider uppercase text-xs px-8 py-5"
              >
                Open in Google Maps
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
