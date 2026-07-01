import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      category: "Hotel Policies",
      questions: [
        {
          question: "What time is check-in and check-out?",
          answer: "Check-in starts at 3:00 PM. Check-out is at 12:00 PM. Early check-in or late check-out may be available at an additional charge, subject to availability."
        },
        {
          question: "What are the check-in requirements?",
          answer: "A valid photo ID and the credit card used for booking are required at check-in. A refundable incidental deposit is also collected."
        },
        {
          question: "What is the maximum occupancy per suite?",
          answer: "Occupancy depends on the suite type. One-bedroom suites are designed for up to 2 guests. Larger suites accommodate more. Please check the suite details when booking."
        },
        {
          question: "Does the hotel offer connecting guestrooms?",
          answer: "No, our suites are individual residences and do not have connecting doors."
        },
        {
          question: "Are pets allowed?",
          answer: "No, pets are not allowed at The Vynyard."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept major credit cards (Visa, MasterCard, American Express) and cash payments in USD or Ghanaian Cedi."
        },
        {
          question: "Is smoking allowed in the rooms?",
          answer: "No. All suites are non-smoking. A $300 fee will be applied if evidence of smoking is found."
        },
        {
          question: "Does The Vynyard offer accessible guest rooms?",
          answer: "Yes, we have accessible suites available. Please contact us directly to ensure we assign the best option for your needs."
        },
        {
          question: "What is the hotel's cancellation policy?",
          answer: "For flexible bookings, cancellation is free up to 48 hours before arrival. Cancellations within 48 hours (or no-shows) will be charged one night's stay. Non-refundable bookings and holiday period stays (Dec 23–Jan 5) have stricter policies."
        },
        {
          question: "Does the hotel offer parking?",
          answer: "Yes. Secure on-site parking is available for our guests at no additional cost."
        }
      ]
    },
    {
      category: "General Information",
      questions: [
        {
          question: "Is there a swimming pool?",
          answer: "Yes. We have an outdoor pool with cabanas and a rooftop garden designed for relaxation."
        },
        {
          question: "Does the hotel have a restaurant?",
          answer: "Yes. Guests can enjoy dining at our on-site restaurant, as well as light bites and drinks by the pool."
        },
        {
          question: "Do you accept guest packages and offer storage?",
          answer: "Yes. We can receive packages on your behalf. Please ensure they are addressed to the registered guest and notify the front desk in advance. Storage services are available for luggage before check-in or after check-out."
        },
        {
          question: "How far is the hotel from the airport?",
          answer: "The Vynyard is located about 10 minutes from Kotoka International Airport."
        },
        {
          question: "Is the hotel in a safe neighborhood?",
          answer: "Yes. We are located in Cantonments, a diplomatic area known for its safety and quiet environment."
        },
        {
          question: "Do you provide airport transfers?",
          answer: "Yes. Airport pickup and drop-off can be arranged upon request."
        },
        {
          question: "Does the hotel have meeting or event spaces?",
          answer: "Yes. We offer meeting rooms, event spaces, and penthouse venues for private and corporate gatherings."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="FAQ | The Vynyard, Accra"
        description="Answers to common questions about stays, amenities, and policies at The Vynyard, Accra."
        path="/faq"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.flatMap((section) =>
            section.questions.map((q) => ({
              "@type": "Question",
              name: q.question,
              acceptedAnswer: { "@type": "Answer", text: q.answer },
            }))
          ),
        }}
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
              Guest Information
            </p>
            <h1 className="editorial-title text-foreground text-4xl md:text-5xl lg:text-6xl mb-6">
              Frequently Asked <span className="text-accent">Questions</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl font-light leading-relaxed">
              Find answers to common questions about your stay at The Vynyard. 
              Can't find what you're looking for? Our team is always here to help.
            </p>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="pb-24 md:pb-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqs.map((section, sectionIdx) => (
                <div key={sectionIdx}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-[1px] bg-accent" />
                    <h2 className="editorial-title text-foreground text-xl md:text-2xl">
                      {section.category}
                    </h2>
                  </div>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {section.questions.map((faq, faqIdx) => (
                      <AccordionItem 
                        key={faqIdx} 
                        value={`${sectionIdx}-${faqIdx}`}
                        className="border border-border rounded-sm px-6 data-[state=open]:bg-muted/30"
                      >
                        <AccordionTrigger className="text-left text-foreground hover:text-accent py-5 text-base font-medium">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
              Still Have Questions?
            </h2>
            <p className="text-white/70 text-lg font-light max-w-xl mx-auto mb-8">
              Our team is available 24/7 to assist you. Reach out and we'll be happy to help 
              with any inquiries about your stay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button 
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto tracking-wider uppercase text-xs px-10 py-6"
                >
                  Contact Us
                </Button>
              </Link>
              <a href="tel:+233242437090" className="w-full sm:w-auto">
                <Button 
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/30 bg-white/5 hover:bg-white/10 text-white hover:text-white tracking-wider uppercase text-xs px-10 py-6"
                >
                  Call +233 24 243 7090
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;