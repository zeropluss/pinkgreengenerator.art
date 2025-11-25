import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Editor
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            About Pink Green Generator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Your privacy-first destination for creating stunning duotone photo effects with beautiful pink and green color combinations.
          </p>
        </header>

        {/* Main content */}
        <div className="space-y-8">
          {/* Mission */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Pink Green Generator was created with a simple yet powerful mission: to provide creators, photographers, and art enthusiasts with a free, privacy-focused tool for creating stunning duotone effects. We believe that powerful photo editing tools should be accessible to everyone, without compromising on quality or privacy.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our unique pink and green color palette was carefully chosen to create striking, memorable images that stand out in today's visual landscape. Whether you're a social media content creator, professional photographer, or someone who simply loves experimenting with colors, our tool empowers you to transform ordinary photos into extraordinary works of art.
            </p>
          </Card>

          {/* Features */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Why Choose Pink Green Generator?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Complete Privacy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  All image processing happens directly in your browser. Your photos never leave your device, ensuring complete privacy and security. No uploads, no data collection, no worries.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Professional Quality</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our advanced duotone algorithm creates professional-grade effects that rival expensive desktop software, all running smoothly in your web browser.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Instant Results</h3>
                <p className="text-muted-foreground leading-relaxed">
                  See your duotone effects applied in real-time. Experiment with different settings and get instant feedback without any waiting time.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Mobile Friendly</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Fully responsive design that works perfectly on all devices. Edit photos on your phone, tablet, or desktop with the same great experience.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Color-Blind Accessible</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We've included accessibility features with color-blind friendly options, ensuring everyone can enjoy creating beautiful duotone effects.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">Free Forever</h3>
                <p className="text-muted-foreground leading-relaxed">
                  No subscriptions, no premium features locked behind paywalls. Our full suite of duotone editing tools is completely free to use.
                </p>
              </div>
            </div>
          </Card>

          {/* Technology */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Technology Behind the Magic</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Pink Green Generator is built using cutting-edge web technologies including HTML5 Canvas for image processing, React for a smooth user interface, and modern CSS for stunning visual effects. Our duotone algorithm analyzes each pixel of your image and intelligently maps it to our signature pink and green color palette.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The entire application runs client-side, leveraging the power of modern web browsers to deliver desktop-class performance without requiring any software installation or plugins.
            </p>
          </Card>

          {/* Team */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Our Team</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Pink Green Generator is developed and maintained by a passionate team of designers, developers, and digital artists who understand the importance of having access to high-quality creative tools. We're committed to continuous improvement and regularly update our tool based on user feedback and emerging web technologies.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our diverse team brings together expertise in color theory, user experience design, web development, and digital photography to create the best possible duotone editing experience.
            </p>
          </Card>

          {/* Community */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Join Our Community</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              We love seeing what our users create! Share your duotone masterpieces on social media and tag us to be featured. We're building a community of creative individuals who appreciate the unique aesthetic that pink and green duotone effects can bring to photography and digital art.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">Try the Editor</Link>
              </Button>
            </div>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Pink Green Generator - Creating beautiful duotone effects since 2025
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default About;