import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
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
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground">
            Last updated: January 2025
          </p>
          <p className="text-muted-foreground mt-2">
            These Terms of Service ("Terms") govern your use of Pink Green Generator and our services.
          </p>
        </header>

        <div className="space-y-6">
          {/* Acceptance of Terms */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              By accessing and using Pink Green Generator ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </Card>

          {/* Description of Service */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Description of Service</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Pink Green Generator is a free, web-based duotone photo editing tool that allows users to apply pink and green color effects to their images. The Service operates entirely within your web browser and processes images locally on your device.
            </p>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-primary">Service Features Include:</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Client-side image processing using HTML5 Canvas</li>
                <li>Duotone effect application with pink and green color schemes</li>
                <li>Color-blind friendly accessibility options</li>
                <li>Mobile-responsive design</li>
                <li>Real-time preview and processing</li>
                <li>Image download functionality</li>
              </ul>
            </div>
          </Card>

          {/* User Responsibilities */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As a user of Pink Green Generator, you agree to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Use the Service only for lawful purposes and in accordance with these Terms</li>
              <li>Not upload, process, or attempt to process any content that is illegal, harmful, threatening, abusive, or violates any laws</li>
              <li>Not use the Service to process copyrighted images without proper authorization</li>
              <li>Not attempt to reverse engineer, decompile, or extract the source code of our Service</li>
              <li>Not use automated tools or bots to access the Service</li>
              <li>Respect the intellectual property rights of others</li>
              <li>Not interfere with or disrupt the Service or servers connected to the Service</li>
            </ul>
          </Card>

          {/* Intellectual Property */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Intellectual Property Rights</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Our Property</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The Pink Green Generator service, including its original content, features, and functionality, is owned by us and is protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Your Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You retain all rights to any images you process using our Service. We do not claim ownership of your images, nor do we store or transmit them. All image processing occurs locally in your browser.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">User-Generated Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Any feedback, comments, or suggestions you provide regarding our Service may be used by us without restriction or compensation to you.
                </p>
              </div>
            </div>
          </Card>

          {/* Privacy and Data */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Privacy and Data Processing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Your privacy is important to us. Our Service is designed with privacy in mind:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>All image processing happens locally in your web browser</li>
              <li>Your images never leave your device or get transmitted to our servers</li>
              <li>We do not store, cache, or have access to your processed images</li>
              <li>Limited analytics data may be collected as described in our Privacy Policy</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              For detailed information about our data practices, please review our <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>.
            </p>
          </Card>

          {/* Service Availability */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Service Availability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We strive to provide consistent access to Pink Green Generator, but we do not guarantee that the Service will be available at all times. The Service may be temporarily unavailable due to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1">
              <li>Scheduled maintenance or updates</li>
              <li>Technical difficulties or server issues</li>
              <li>Third-party service dependencies</li>
              <li>Force majeure events beyond our control</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We reserve the right to modify, suspend, or discontinue the Service at any time without prior notice.
            </p>
          </Card>

          {/* Disclaimers */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Disclaimers</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Service "As Is"</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Pink Green Generator is provided on an "as is" and "as available" basis. We make no representations or warranties of any kind, express or implied, regarding the Service's operation or availability.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">No Warranty</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We do not warrant that the Service will be uninterrupted, error-free, or completely secure. Your use of the Service is at your own risk.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Third-Party Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our Service may contain advertisements and links to third-party websites. We are not responsible for the content, accuracy, or practices of these third parties.
                </p>
              </div>
            </div>
          </Card>

          {/* Limitation of Liability */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the fullest extent permitted by applicable law, Pink Green Generator and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In no event shall our aggregate liability exceed the amount you paid us in the last twelve months (which, for our free service, would be zero).
            </p>
          </Card>

          {/* Termination */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may terminate or suspend your access to the Service immediately, without prior notice or liability, if you breach these Terms. Upon termination, your right to use the Service will cease immediately.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              You may stop using our Service at any time. Since we don't store user accounts or data, there's no formal termination process required on your part.
            </p>
          </Card>

          {/* Changes to Terms */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Changes to These Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
            </p>
          </Card>

          {/* Governing Law */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be interpreted and governed by the laws of the jurisdiction in which our company is established, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the Service will be resolved through binding arbitration or in the courts of our jurisdiction.
            </p>
          </Card>

          {/* Contact Information */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="space-y-2 text-muted-foreground">
              <p><strong>Email:</strong> legal@pinkgreengenerator.art</p>
              <p><strong>Contact Form:</strong> <Link to="/contact" className="text-primary hover:underline">Get in Touch</Link></p>
            </div>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            These Terms of Service ensure fair use and protect both users and our service.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default TermsOfService;