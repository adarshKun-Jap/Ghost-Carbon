import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { onboardingSchema, type OnboardingInput } from "@shared/schema";
import { useCreateProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Car, Utensils, Zap, ShoppingBag, ArrowRight, Loader2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    id: "transport",
    title: "How do you usually get around?",
    icon: Car,
    field: "transport",
    options: [
      { value: "car", label: "Private Car", desc: "Daily driving" },
      { value: "bike", label: "Bike / Walk", desc: "Zero emission" },
      { value: "bus", label: "Bus / Public", desc: "Shared transit" },
      { value: "metro", label: "Metro / Train", desc: "Electric rail" },
    ]
  },
  {
    id: "diet",
    title: "What's your typical diet?",
    icon: Utensils,
    field: "diet",
    options: [
      { value: "veg", label: "Vegetarian / Vegan", desc: "Plant-based" },
      { value: "mixed", label: "Balanced", desc: "Meat occasionally" },
      { value: "heavy_meat", label: "Meat Lover", desc: "Meat daily" },
    ]
  },
  {
    id: "energy",
    title: "Home energy usage?",
    icon: Zap,
    field: "energy",
    options: [
      { value: "low", label: "Eco-Conscious", desc: "Minimal usage" },
      { value: "medium", label: "Average", desc: "Standard usage" },
      { value: "high", label: "High Usage", desc: "Always on" },
    ]
  },
  {
    id: "shopping",
    title: "Shopping habits?",
    icon: ShoppingBag,
    field: "shopping",
    options: [
      { value: "low", label: "Minimalist", desc: "Essentials only" },
      { value: "medium", label: "Moderate", desc: "Occasional treats" },
      { value: "high", label: "Frequent", desc: "Love shopping" },
    ]
  },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const { mutate, isPending } = useCreateProfile();

  const form = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      transport: undefined,
      diet: undefined,
      energy: undefined,
      shopping: undefined,
    }
  });

  const onSubmit = (data: OnboardingInput) => {
    mutate(data);
  };

  const nextStep = () => {
    const field = steps[currentStep].field as keyof OnboardingInput;
    const value = form.getValues(field);
    
    if (value) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(s => s + 1);
      } else {
        form.handleSubmit(onSubmit)();
      }
    } else {
      form.setError(field, { message: "Please select an option" });
    }
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-muted-foreground mb-2">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 shadow-xl border-border/60">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold font-display">{step.title}</h2>
              </div>

              <div className="space-y-4">
                <RadioGroup 
                  onValueChange={(val) => form.setValue(step.field as keyof OnboardingInput, val as any)}
                  value={form.watch(step.field as keyof OnboardingInput)}
                  className="grid gap-3"
                >
                  {step.options.map((option) => (
                    <Label
                      key={option.value}
                      className={`
                        flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                        ${form.watch(step.field as keyof OnboardingInput) === option.value 
                          ? "border-primary bg-primary/5 shadow-md" 
                          : "border-border hover:border-primary/50 hover:bg-secondary/30"}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                        <div>
                          <div className="font-semibold text-lg">{option.label}</div>
                          <div className="text-sm text-muted-foreground">{option.desc}</div>
                        </div>
                      </div>
                      {form.watch(step.field as keyof OnboardingInput) === option.value && (
                        <div className="bg-primary text-white p-1 rounded-full">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div className="mt-8 flex justify-end">
                <Button 
                  size="lg" 
                  onClick={nextStep}
                  disabled={isPending}
                  className="rounded-xl px-8 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      {currentStep === steps.length - 1 ? "Finish" : "Next Step"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
