import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";
import { Bot, Eye, Layers, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-background" id="about">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading title="About Me" subtitle="Building AI that understands people" />

        <div className="flex flex-col gap-10 sm:gap-12 mb-6">
          <div className="max-w-4xl mx-auto space-y-5 text-base sm:text-lg animate-fade-in">
            <p className="text-foreground leading-relaxed">
              I'm an AI/ML Engineer and researcher interested in human-AI interaction — how intelligent
              systems can perceive context and collaborate with people naturally.
            </p>
            <p className="text-foreground leading-relaxed">
              At <span className="font-semibold">National University of Singapore</span>, I built a
              context-aware Augmented Reality agent that fuses vision, gaze, and speech.
              At <span className="font-semibold">University of Moratuwa</span>, I developed a
              privacy-preserving system that estimates neonatal vital signs from facial
              video.
            </p>
            <p className="text-foreground leading-relaxed">
              Currently, I build production multi-agent systems at <span className="font-semibold">Kaya</span>,
              automating hiring and healthcare data workflows.
            </p>
          </div>

          <div className="mx-auto w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-gradient-card p-5 sm:p-6 rounded-lg border border-border shadow-sm hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
              <Eye className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Human-AI Interaction</h3>
              <p className="text-sm text-muted-foreground">Intent-aware interfaces for wearable computing</p>
            </div>
            <div className="bg-gradient-card p-5 sm:p-6 rounded-lg border border-border shadow-sm hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
              <Layers className="h-8 w-8 text-secondary mb-4" />
              <h3 className="font-semibold mb-2">Multimodal AI</h3>
              <p className="text-sm text-muted-foreground">Fusing vision, gaze, speech & RGB-thermal signals</p>
            </div>
            <div className="bg-gradient-card p-5 sm:p-6 rounded-lg border border-border shadow-sm hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
              <Bot className="h-8 w-8 text-accent mb-4" />
              <h3 className="font-semibold mb-2">Intelligent Agents</h3>
              <p className="text-sm text-muted-foreground">Context-aware & multi-agent LLM systems</p>
            </div>
            <div className="bg-gradient-card p-5 sm:p-6 rounded-lg border border-border shadow-sm hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
              <ShieldCheck className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Privacy-Preserving AI</h3>
              <p className="text-sm text-muted-foreground">On-device inference & anonymized physiological sensing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
