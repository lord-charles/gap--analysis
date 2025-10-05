"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth-layout";
import { SignupStep1 } from "@/components/auth/signup-step-1";
import { SignupStep2 } from "@/components/auth/signup-step-2";
import { SignupStep3 } from "@/components/auth/signup-step-3";
import { Stepper } from "@/components/ui/stepper";
import { toast } from "sonner";
import type {
  SignupStep1 as Step1Data,
  SignupStep2 as Step2Data,
} from "@/lib/validations/auth";

const steps = [
  {
    id: 1,
    title: "Account",
    description: "Personal details",
  },
  {
    id: 2,
    title: "Company",
    description: "Organization info",
  },
  {
    id: 3,
    title: "Verify",
    description: "Confirm identity",
  },
];

export default function SignupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Step1Data & Step2Data>>({});

  const handleStep1Complete = (data: Step1Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Complete = (data: Step2Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    toast.success("Verification codes sent to your email and phone");
    setCurrentStep(3);
  };

  const handleStep3Complete = () => {
    toast.success("Account created successfully!");
    router.push("/dashboard");
  };

  return (
    <AuthLayout
      title={
        currentStep === 1
          ? "Create your account"
          : currentStep === 2
          ? "Company details"
          : "Verify your account"
      }
      description={
        currentStep === 1
          ? "Enter your details to get started"
          : currentStep === 2
          ? "Tell us about your organization"
          : "Enter the verification codes sent to your email and phone"
      }
    >
      <div className="space-y-8">
        <Stepper steps={steps} currentStep={currentStep} />

        {currentStep === 1 && <SignupStep1 onComplete={handleStep1Complete} />}

        {currentStep === 2 && (
          <SignupStep2
            onComplete={handleStep2Complete}
            onBack={() => setCurrentStep(1)}
          />
        )}

        {currentStep === 3 && (
          <SignupStep3
            email={formData.email || ""}
            phone={formData.phone || ""}
            onComplete={handleStep3Complete}
            onBack={() => setCurrentStep(2)}
          />
        )}
      </div>
    </AuthLayout>
  );
}
