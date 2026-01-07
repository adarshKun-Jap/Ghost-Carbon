import { useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useScanItem } from "@/hooks/use-profile";
import { Scan, X, Loader2, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Scanner() {
  const webcamRef = useRef<Webcam>(null);
  const [result, setResult] = useState<{ item: string; co2: number; description: string } | null>(null);
  const { mutate, isPending } = useScanItem();

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      mutate(imageSrc, {
        onSuccess: (data) => setResult(data)
      });
    }
  }, [webcamRef, mutate]);

  const reset = () => setResult(null);

  const videoConstraints = {
    facingMode: "environment"
  };

  return (
    <Layout>
      <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] relative rounded-3xl overflow-hidden shadow-2xl bg-black">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Scanner Overlay UI */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
          <div className="flex justify-between items-start">
             <div className="bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10">
               AR Mode Active
             </div>
          </div>
          
          {/* Viewfinder brackets */}
          {!result && (
            <div className="absolute inset-0 flex items-center justify-center opacity-70">
              <div className="w-64 h-64 border-2 border-white/50 rounded-2xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary -mt-1 -ml-1 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary -mt-1 -mr-1 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary -mb-1 -ml-1 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary -mb-1 -mr-1 rounded-br-lg"></div>
              </div>
            </div>
          )}

          <div className="pointer-events-auto flex justify-center pb-8">
            {!result ? (
              <Button 
                size="lg"
                onClick={capture}
                disabled={isPending}
                className="h-20 w-20 rounded-full bg-white hover:bg-white/90 shadow-2xl border-4 border-primary/50 relative"
              >
                {isPending ? (
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                ) : (
                  <Scan className="w-8 h-8 text-primary" />
                )}
                <span className="absolute -bottom-8 text-white text-xs font-medium whitespace-nowrap drop-shadow-md">
                  Tap to Scan
                </span>
              </Button>
            ) : (
               <Button 
                variant="secondary"
                size="icon"
                onClick={reset}
                className="rounded-full h-14 w-14 shadow-lg"
               >
                 <X className="w-6 h-6" />
               </Button>
            )}
          </div>
        </div>

        {/* Result Card */}
        <AnimatePresence>
          {result && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm px-4 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", duration: 0.5 }}
              >
                <Card className="glass-panel p-6 rounded-3xl border-white/40">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold font-display text-gray-900">{result.item}</h3>
                      <p className="text-gray-600 text-sm mt-1">{result.description}</p>
                    </div>
                    <div className="bg-primary/20 p-2.5 rounded-full">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-4 text-white shadow-lg mb-4">
                    <p className="text-white/80 text-sm font-medium mb-1">Carbon Footprint</p>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-bold font-display">{result.co2}</span>
                      <span className="text-lg font-medium opacity-80 mb-1">kg CO₂</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                     <Button variant="outline" className="rounded-xl border-gray-300" onClick={reset}>
                       Close
                     </Button>
                     <Button className="rounded-xl bg-gray-900 text-white hover:bg-gray-800">
                       Add to Log
                     </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
