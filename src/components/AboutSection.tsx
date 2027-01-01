import { Award, Clock, Shield, ThumbsUp } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Award,
      title: "Certified",
      description: "Certified professional with up-to-date knowledge of technical standards.",
    },
    {
      icon: Clock,
      title: "Punctuality",
      description: "Committed to agreed deadlines and schedules.",
    },
    {
      icon: Shield,
      title: "Warranty",
      description: "All services come with a quality guarantee.",
    },
    {
      icon: ThumbsUp,
      title: "Satisfaction",
      description: "Customer satisfaction is our top priority.",
    },
  ];

  return (
    <section id="sobre" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10">
              {/* EDITE: Substitua pela sua foto */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-border shadow-2xl">
                <img
                  src="/me.jpeg"
                  alt="Davi Santos"
                  className="w-full h-full object-cover transition-all duration-700"
                />
              </div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute top-10 -left-10 w-full h-full rounded-2xl border-2 border-primary/20" />
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              About Me
            </span>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
              {/* EDITE: Seu nome */}
              Davi Santos
            </h2>
            
            <div className="space-y-4 text-muted-foreground mb-8">
              {/* EDITE: Sua história e experiência */}
              <p>
                I am an experienced electrician specializing in homes and buildings. 
                I install advanced security systems, 
                always focusing on quality and technical precision.
              </p>
              <p>
                My mission is to provide safe and efficient solutions for your home, 
                protecting your family and ensuring that all your 
                electrical equipment works properly.
              </p>
              <p>
                I serve São Raimundo Nonato, PI, and the surrounding area, with punctual service and fair prices. 
                I provide no-obligation quotes and a warranty on all services.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
