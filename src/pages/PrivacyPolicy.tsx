import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground">
            Last updated: January 2025
          </p>
          <p className="text-muted-foreground mt-2">
            This Privacy Policy describes how Pink Green Generator ("we," "us," or "our") collects, uses, and protects your information when you use our service.
          </p>
        </header>

        <div className="space-y-6">
          {/* Introduction */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Our Commitment to Privacy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Pink Green Generator, we are committed to protecting your privacy. Unlike many online photo editing tools, we have designed our service to process all images directly in your web browser, meaning your photos never leave your device. This privacy policy explains our practices and your rights regarding any data we may collect.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By using Pink Green Generator, you agree to the collection and use of information in accordance with this policy.
            </p>
          </Card>

          {/* Information We Don't Collect */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Information We DON'T Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Your Images</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We do not collect, store, or transmit any images you upload to our duotone editor. All image processing happens entirely in your web browser using HTML5 Canvas technology. Your photos remain on your device at all times.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Personal Files</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We do not have access to your device's file system beyond the specific image you choose to process. We cannot see, access, or store any other files on your device.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Account Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our service does not require user accounts, registration, or personal information to function. You can use all features without providing any personal data.
                </p>
              </div>
            </div>
          </Card>

          {/* Information We May Collect */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Information We May Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Analytics Data</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may use Google Analytics or similar services to understand how visitors interact with our website. This includes:
                </p>
                <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                  <li>Page views and session duration</li>
                  <li>Browser type and version</li>
                  <li>Device type and screen resolution</li>
                  <li>General geographic location (country/city level)</li>
                  <li>Referral sources</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-2">
                  This data is aggregated and anonymous, helping us improve the user experience.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Technical Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our web server may collect standard technical information including:
                </p>
                <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                  <li>IP addresses (for security and spam prevention)</li>
                  <li>HTTP request headers</li>
                  <li>Error logs and performance metrics</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Cookies */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Cookies and Local Storage</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Essential Cookies</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may use essential cookies and local storage to:
                </p>
                <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                  <li>Remember your color and display preferences</li>
                  <li>Store temporary processing data in your browser</li>
                  <li>Maintain session state for the editing interface</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-primary">Third-Party Cookies</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may use third-party services that set their own cookies:
                </p>
                <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                  <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
                  <li><strong>Google AdSense:</strong> For displaying relevant advertisements</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-2">
                  You can control cookie preferences through your browser settings and opt out of personalized advertising at <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a>.
                </p>
              </div>
            </div>
          </Card>

          {/* Google AdSense */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Google AdSense and Advertising</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This website uses Google AdSense to display advertisements. Google may use cookies to serve ads based on your prior visits to this website or other websites. Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a>.
            </p>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-primary">How Google AdSense Works</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Google may collect information about your visits to this site and other sites to provide relevant ads</li>
                <li>This may include the use of cookies to track your browsing behavior</li>
                <li>You can opt out of Google's use of cookies by visiting the Google ad and content network privacy policy</li>
                <li>We do not control or have access to the information collected by Google AdSense</li>
              </ul>
            </div>
          </Card>

          {/* Data Security */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The security of your data is important to us. We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of any personal information we may collect.
            </p>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-primary">Security Measures</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>HTTPS encryption for all data transmission</li>
                <li>Secure hosting infrastructure</li>
                <li>Regular security updates and monitoring</li>
                <li>Minimal data collection practices</li>
                <li>Client-side processing to eliminate image data transmission</li>
              </ul>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Contact Us About Privacy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="space-y-2 text-muted-foreground">
              <p><strong>Email:</strong> privacy@pinkgreengenerator.art</p>
              <p><strong>Website:</strong> <Link to="/contact" className="text-primary hover:underline">Contact Form</Link></p>
            </div>
          </Card>

          {/* Changes to Policy */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this policy.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </Card>

          {/* Your Rights */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1">
              <li>The right to access information we hold about you</li>
              <li>The right to correct any inaccurate information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to opt out of certain data processing activities</li>
              <li>The right to data portability</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              To exercise these rights, please contact us using the information provided above.
            </p>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            This Privacy Policy helps ensure transparency in our data practices while maintaining your privacy.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicy;