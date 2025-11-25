
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { DropzoneUploader } from "@/components/DropzoneUploader";
import { DuotoneCanvas } from "@/components/DuotoneCanvas";
import { ActionsBar } from "@/components/ActionsBar";
import { ReverseToggle } from "@/components/ReverseToggle";
import { ColorToggle } from "@/components/ColorToggle";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { Palette, Shield, Zap, Smartphone, Heart, Star } from "lucide-react";

interface ProcessedImage {
  url: string;
  filename: string;
  dimensions: { width: number; height: number };
}

const Index = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [useClassicColors, setUseClassicColors] = useState(false);
  
  // Debounce the controls to prevent excessive processing
  const [debouncedIsReversed] = useDebounce(isReversed, 200);
  const [debouncedUseClassicColors] = useDebounce(useClassicColors, 200);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    // Revoke previous processed image URL before setting new file
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(file);
    setIsProcessing(true);
  }, []);

  const handleReverseToggle = useCallback((checked: boolean) => {
    setIsReversed(checked);
  }, []);

  const handleColorToggle = useCallback((useClassic: boolean) => {
    setUseClassicColors(useClassic);
  }, []);

  const handleProcessingComplete = useCallback((url: string, dimensions: { width: number; height: number }) => {
    setProcessedImage(prev => {
      // Revoke previous URL before setting new one
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      
      return originalFile ? {
        url,
        filename: originalFile.name,
        dimensions
      } : null;
    });
    setIsProcessing(false);
  }, [originalFile]);

  const handleProcessingError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  }, []);

  const handleReset = useCallback(() => {
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(null);
    setError(null);
    setIsProcessing(false);
    setIsReversed(false);
    setUseClassicColors(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setProcessedImage(prev => {
        if (prev?.url) {
          URL.revokeObjectURL(prev.url);
        }
        return null;
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <Navigation />
      
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-6xl">
        {/* Hero Section */}
        <header className="text-center mb-8 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4 sm:mb-6">
            Pink Green Generator
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-2 mb-4">
            Create stunning duotone effects with our free online photo editor. Transform any image with beautiful pink and green color combinations.
          </p>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2 mb-6">
            Privacy-first • No uploads • Instant results • Works on all devices
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-green-500" />
              100% Private
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-pink-500" />
              Instant Processing
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Smartphone className="w-4 h-4 text-blue-500" />
              Mobile Friendly
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-4 h-4 text-red-500" />
              Free Forever
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="space-y-4 sm:space-y-8 pb-20 sm:pb-8">
          {!originalFile && !processedImage && (
            <Card className="p-4 sm:p-8 shadow-card mx-2 sm:mx-0">
              <DropzoneUploader onFileSelect={handleFileSelect} />
            </Card>
          )}

          {error && (
            <Card className="p-4 sm:p-6 border-destructive bg-destructive/5 mx-2 sm:mx-0">
              <div className="text-center">
                <p className="text-destructive font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors min-h-[44px]"
                >
                  Try Again
                </button>
              </div>
            </Card>
          )}

          {originalFile && (
            <>
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <DuotoneCanvas
                  file={originalFile}
                  onProcessingComplete={handleProcessingComplete}
                  onProcessingError={handleProcessingError}
                  isProcessing={isProcessing}
                  isReversed={debouncedIsReversed}
                  useClassicColors={debouncedUseClassicColors}
                />
              </Card>
              
              {/* Controls - Mobile optimized */}
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <div className="space-y-4">
                  <ColorToggle
                    useClassicColors={useClassicColors}
                    onToggle={handleColorToggle}
                    disabled={isProcessing}
                  />
                  <ReverseToggle
                    checked={isReversed}
                    onCheckedChange={handleReverseToggle}
                    disabled={isProcessing}
                  />
                </div>
              </Card>
            </>
          )}
        </main>

        {/* Features Section - Only show when no image is being processed */}
        {!originalFile && !processedImage && (
          <section className="mt-16 sm:mt-24">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Why Choose Pink Green Generator?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional-quality duotone effects with complete privacy and ease of use
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <Card className="p-6 text-center">
                <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Complete Privacy</h3>
                <p className="text-muted-foreground">
                  All image processing happens in your browser. Your photos never leave your device, ensuring complete privacy and security.
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Zap className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Instant Results</h3>
                <p className="text-muted-foreground">
                  See your duotone effects applied in real-time. No waiting, no processing delays - just instant, beautiful results.
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Palette className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Professional Quality</h3>
                <p className="text-muted-foreground">
                  Advanced duotone algorithms create professional-grade effects that rival expensive desktop software.
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Smartphone className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Mobile Optimized</h3>
                <p className="text-muted-foreground">
                  Fully responsive design works perfectly on phones, tablets, and desktop computers with the same great experience.
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Accessibility First</h3>
                <p className="text-muted-foreground">
                  Color-blind friendly options ensure everyone can create beautiful duotone effects regardless of visual differences.
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Free Forever</h3>
                <p className="text-muted-foreground">
                  No subscriptions, no premium features behind paywalls. Our full suite of duotone tools is completely free.
                </p>
              </Card>
            </div>

            {/* How It Works Section */}
            <div className="text-center mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Transform your images in just three simple steps
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Upload Your Image</h3>
                  <p className="text-muted-foreground">
                    Drag and drop or click to select any JPG, PNG, or WebP image from your device. No registration required.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Customize Effects</h3>
                  <p className="text-muted-foreground">
                    Watch as the duotone effect is applied instantly. Toggle between classic and color-blind friendly modes.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Download & Share</h3>
                  <p className="text-muted-foreground">
                    Download your transformed image in high quality and share it on social media or use it in your projects.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 sm:mt-24 pt-8 border-t border-border px-2">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Pink Green Generator</h3>
            <p className="text-sm text-muted-foreground mb-4">
              The free, privacy-first duotone photo editor that transforms your images with stunning pink and green effects.
            </p>
            <div className="flex justify-center gap-6 mb-6">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
          <div className="border-t border-border pt-6">
            <p className="text-xs text-muted-foreground/70">
              © 2025 Pink Green Generator. All processing happens locally in your browser. Your photos never leave your device.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Developed with ❤️ for creators, photographers, and digital artists worldwide.
            </p>
          </div>
        <p className="text-xs text-muted-foreground mt-2">
          <a
            href="https://crystalupscaler.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            CrystalUpscaler
          </a>
        </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
        
        {/* Mobile spacer to prevent sticky download from covering footer */}
        <div className="h-20 sm:hidden" aria-hidden="true" />
      </div>

      {/* Sticky bottom bar for mobile */}
      {processedImage && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border pb-safe sm:hidden">
          <div className="p-4 pb-6">
            <ActionsBar
              processedImage={processedImage}
              onReset={handleReset}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop actions */}
      {processedImage && (
        <div className="hidden sm:block">
          <ActionsBar
            processedImage={processedImage}
            onReset={handleReset}
            isMobile={false}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
