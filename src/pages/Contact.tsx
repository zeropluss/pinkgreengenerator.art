import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, MessageCircle, HelpCircle, Bug } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we'll just log the form data
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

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
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Have questions, suggestions, or feedback? We'd love to hear from you! Get in touch with the Pink Green Generator team.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
              <Mail className="w-6 h-6" />
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-2"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-2"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-2"
                  placeholder="What is your message about?"
                />
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-2 min-h-[120px]"
                  placeholder="Tell us more about your question, suggestion, or feedback..."
                />
              </div>
              
              <Button type="submit" className="w-full" size="lg">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information and FAQ */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground">Quick Contact</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-foreground">Email:</p>
                  <p className="text-muted-foreground">hello@pinkgreengenerator.art</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Response Time:</p>
                  <p className="text-muted-foreground">Usually within 24-48 hours</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Best Time to Reach Us:</p>
                  <p className="text-muted-foreground">Monday - Friday, 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </Card>

            {/* Common Questions */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Common Questions
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">How do I use the duotone editor?</h4>
                  <p className="text-sm text-muted-foreground">
                    Simply upload your image, and our tool will automatically apply the pink-green duotone effect. You can then use the controls to reverse colors or switch to classic mode.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Is my data safe?</h4>
                  <p className="text-sm text-muted-foreground">
                    Absolutely! All image processing happens in your browser. Your photos never leave your device.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">What file formats are supported?</h4>
                  <p className="text-sm text-muted-foreground">
                    We support JPG, PNG, and WebP image formats. Maximum file size is 10MB.
                  </p>
                </div>
              </div>
            </Card>

            {/* Contact Reasons */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground">What Can We Help With?</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">General Questions</p>
                    <p className="text-sm text-muted-foreground">Ask us anything about using Pink Green Generator</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bug className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Bug Reports</p>
                    <p className="text-sm text-muted-foreground">Found a bug? Let us know so we can fix it</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Feature Requests</p>
                    <p className="text-sm text-muted-foreground">Suggest new features or improvements</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Business Inquiries</p>
                    <p className="text-sm text-muted-foreground">Partnerships, collaborations, or press inquiries</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            We value every message and strive to respond to all inquiries promptly.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" asChild>
              <Link to="/about">Learn More About Us</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </Button>
          </div>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;