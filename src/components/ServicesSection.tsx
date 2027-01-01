import { Zap, Shield, Camera, Lightbulb, Cable, AlertTriangle, Lock, Wifi, Droplets, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const ServicesSection = () => {
  const electricalServices = [
    {
      icon: Lightbulb,
      title: "Electrical Installations",
      description: "Complete electrical installations for homes and buildings, including automation, power, and lighting.",
    },
    {
      icon: Cable,
      title: "Preventive Maintenance",
      description: "Electrical system inspections and maintenance to prevent problems and ensure safety.",
    },
    {
      icon: Zap,
      title: "Distribution Board",
      description: "Installation and upgrades of electrical panels in accordance with ABNT standards.",
    },
    {
      icon: AlertTriangle,
      title: "Emergency Repairs",
      description: "Fast assistance for short circuits, power outages, and urgent electrical issues.",
    },
  ];

  const automationServices = [
    {
      icon: Wifi,
      title: "Home Automation",
      description: "Smart control of lighting, gates, curtains, and devices from your smartphone.",
    },
    {
      icon: Droplets,
      title: "Automated Water Pumps",
      description: "Water pump installation and automation with level sensors and automatic controls.",
    },
  ];

  const securityServices = [
    {
      icon: Camera,
      title: "Security Cameras",
      description: "High-definition CCTV monitoring with 24/7 remote access from your smartphone.",
    },
    {
      icon: Shield,
      title: "Monitored Alarms",
      description: "Smart alarm systems with intelligent sensors and instant notifications.",
    },
    {
      icon: Home,
      title: "Access Control",
      description: "Advanced digital locks and intercom systems for complete peace of mind.",
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-card relative">
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            What I Can Do for You
          </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
                I am an experienced electrician specializing in homes and buildings. 
                I install advanced security systems, 
                always focusing on quality and technical precision.
            </p>
        </div>

        {/* Electrical Services */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-primary/10">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-heading font-semibold text-foreground">
              Electrical Services
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {electricalServices.map((service, index) => (
              <Card 
                key={index} 
                className="gradient-card border-border hover:border-primary/50 transition-all duration-300 group hover:glow-primary"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground font-heading">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Automation Services */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-accent/20">
              <Wifi className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-heading font-semibold text-foreground">
              Automation & Water Pumps
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {automationServices.map((service, index) => (
              <Card 
                key={index} 
                className="gradient-card border-border hover:border-primary/50 transition-all duration-300 group hover:glow-primary"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground font-heading">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Security Services */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-secondary/10">
              <Shield className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-2xl font-heading font-semibold text-foreground">
              Security Systems
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityServices.map((service, index) => (
              <Card 
                key={index} 
                className="gradient-card border-border hover:border-secondary/50 transition-all duration-300 group hover:glow-secondary"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle className="text-foreground font-heading">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
