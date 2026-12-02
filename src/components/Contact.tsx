import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { SiMedium } from "react-icons/si";

const EMAIL = "amarasinghelra@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — leave the mailto link as the fallback.
    }
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-muted/30" id="contact">
      <div className="container mx-auto max-w-4xl">
				<SectionHeading title="Let's Connect" subtitle="Interested in collaboration or have a project in mind? Let's talk!" />
				<Card className="bg-gradient-card border-border shadow-glow-primary animate-fade-in-delay">
          <CardContent className="p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Mail className="h-5 w-5 mr-2 text-primary" />
                    Email
                  </h3>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email"}
                      title={copied ? "Copied!" : "Copy email"}
                      className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-secondary" />
                    Social Links
                  </h3>
                  <div className="space-y-3">
                    <a 
                      href="https://github.com/LasithaAmarasinghe" 
                      className="flex items-center text-muted-foreground hover:text-primary transition-colors"
                      target="_blank" rel="noopener noreferrer"
                    >
                      <Github className="h-5 w-5 mr-3" />
                      github.com/LasithaAmarasinghe
                    </a>
                    <a 
                      href="https://linkedin.com/in/lasithaamarasinghe" 
                      className="flex items-center text-muted-foreground hover:text-primary transition-colors"
                      target="_blank" rel="noopener noreferrer"
                    >
                      <Linkedin className="h-5 w-5 mr-3" />
                      linkedin.com/in/lasithaamarasinghe
                    </a>
                    <a
                      href="https://medium.com/@amarasinghelra"
                      className="flex items-center text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SiMedium className="h-5 w-5 mr-3" />
                      medium.com/@amarasinghelra
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-4">
                <p className="text-foreground mb-4">
                  Open to freelance opportunities, full-time positions, and AI/ML projects.
                </p>
                <a
                  href="https://wa.me/94717577914"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant="hero" size="lg" className="w-full">
                    <Mail className="mr-2" />
                    Send Message
                  </Button>
                </a>
                <a
                  href="/CV_Lasitha_Amarasinghe.pdf"
                  download
                  className="w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="lg" className="w-full">
                    Download Resume
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
