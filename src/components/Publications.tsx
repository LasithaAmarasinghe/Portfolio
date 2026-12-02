import SectionHeading from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BookOpen, ExternalLink, FileText, Presentation } from "lucide-react";

import MERCon2026Poster from "@/assets/publications/MERCon2026Poster.jpg";

type Publication = {
  title: string;
  venue: string;
  authors?: string[];
  status: "Published" | "Under Review";
  paper?: string;
  poster?: string;
};

const SELF = "Lasitha Amarasinghe";

const publications: Publication[] = [
  {
    title:
      "Privacy-Preserving Contactless Neonatal Vital Sign Estimation via Remote Photoplethysmography",
    venue: "IEEE Journal of Biomedical & Health Informatics (JBHI)",
    authors: [
      "Lasitha Amarasinghe",
      "Induwara Morawakgoda",
      "Sahan Abeyrathna",
      "Yasiru Alahakoon",
      "Nishani Lucas",
      "Anusha Withana",
      "Joshua P. Kulasingham",
      "Udaya Sampath K. Perera Miriya Thanthrige",
    ],
    status: "Under Review",
  },
  {
    title:
      "A Privacy-Preserving Multi-Stage Framework for Contactless Neonatal Jaundice Classification and Bilirubin Estimation",
    venue: "Moratuwa Engineering Research Conference (MERCon 2026)",
    authors: [
      "Yasiru Alahakoon",
      "Lasitha Amarasinghe",
      "Sahan Abeyrathna",
      "Induwara Morawakgoda",
      "Nishani Lucas",
      "Anusha Withana",
      "Joshua P. Kulasingham",
      "Udaya Sampath K. Perera Miriya Thanthrige",
    ],
    status: "Published",
    paper: "/papers/MERCon2026_Neonatal_Jaundice.pdf",
    poster: MERCon2026Poster,
  },
];

const Publications = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-muted/30" id="publications">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading title="Publications" />

        <div className="mx-auto max-w-5xl flex flex-col gap-4 sm:gap-5">
          {publications.map((pub, index) => (
            <Card
              key={pub.title}
              className="group bg-gradient-card border-border hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex gap-4 sm:gap-5 p-4 sm:p-6">
                <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                    <h3 className="text-lg sm:text-xl font-semibold leading-snug text-foreground">
                      {pub.title}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`self-start shrink-0 whitespace-nowrap text-xs font-semibold px-3 py-1 rounded-full border-2 ${
                        pub.status === "Published"
                          ? "border-[hsl(var(--highlight))] text-[hsl(var(--highlight-strong))] bg-[hsl(var(--highlight-soft))]"
                          : "border-primary/60 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary"
                      }`}
                    >
                      {pub.status}
                    </Badge>
                  </div>

                  {pub.authors && (
                    <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                      {pub.authors.map((author, i) => (
                        <span key={author}>
                          {author === SELF ? (
                            <span className="font-semibold text-foreground">{author}</span>
                          ) : (
                            author
                          )}
                          {i < pub.authors!.length - 1 && ", "}
                        </span>
                      ))}
                    </p>
                  )}

                  <p className="mt-1 text-sm sm:text-base text-muted-foreground italic">
                    {pub.venue}
                  </p>

                  {(pub.paper || pub.poster) && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {pub.paper && (
                        <Button asChild variant="outline" size="sm" className="gap-2">
                          <a href={pub.paper} target="_blank" rel="noopener noreferrer">
                            <FileText className="h-4 w-4" /> Paper
                          </a>
                        </Button>
                      )}
                      {pub.poster && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2">
                              <Presentation className="h-4 w-4" /> Poster
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle className="pr-6 leading-snug">{pub.title} - Poster</DialogTitle>
                            </DialogHeader>
                            <div className="max-h-[75vh] overflow-y-auto rounded-lg border border-border">
                              <img
                                src={pub.poster}
                                alt={`${pub.title} poster`}
                                decoding="async"
                                className="w-full h-auto"
                              />
                            </div>
                            <a
                              href={pub.poster}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 self-end text-sm text-primary hover:underline"
                            >
                              Open full size <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
