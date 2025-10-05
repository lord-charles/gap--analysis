"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupStep3Schema, type SignupStep3 } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ChevronLeft, Mail, Phone, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface SignupStep3Props {
  email: string;
  phone: string;
  onComplete: () => void;
  onBack: () => void;
}

export function SignupStep3Component({
  email,
  phone,
  onComplete,
  onBack,
}: SignupStep3Props) {
  const [emailResendTimer, setEmailResendTimer] = useState(0);
  const [phoneResendTimer, setPhoneResendTimer] = useState(0);
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [verifyingPhone, setVerifyingPhone] = useState(false);

  const form = useForm<SignupStep3>({
    resolver: zodResolver(signupStep3Schema),
    defaultValues: {
      emailCode: "",
      phoneCode: "",
    },
  });

  const handleResendEmail = () => {
    setEmailResendTimer(60);
    toast.success("Email verification code resent");
    const interval = setInterval(() => {
      setEmailResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendPhone = () => {
    setPhoneResendTimer(60);
    toast.success("Phone verification code resent");
    const interval = setInterval(() => {
      setPhoneResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerifyEmail = async () => {
    const emailCode = form.getValues("emailCode");
    if (emailCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setVerifyingEmail(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setVerifyingEmail(false);
    setEmailVerified(true);
    toast.success("Email verified successfully!");
  };

  const handleVerifyPhone = async () => {
    const phoneCode = form.getValues("phoneCode");
    if (phoneCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setVerifyingPhone(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setVerifyingPhone(false);
    setPhoneVerified(true);
    toast.success("Phone verified successfully!");
  };

  const handleContinue = () => {
    if (!emailVerified || !phoneVerified) {
      toast.error("Please verify both email and phone to continue");
      return;
    }
    onComplete();
  };

  return (
    <Form {...form}>
      <div className="space-y-2">
        {/* Email Verification Section */}
        <div
          className={cn(
            "rounded-lg border-2 p-2 transition-all",
            emailVerified
              ? "border-green-500 bg-green-50 dark:bg-green-950/20"
              : "border-border"
          )}
        >
          <FormField
            control={form.control}
            name="emailCode"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Verification
                  </FormLabel>
                  {emailVerified && (
                    <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Verified
                    </div>
                  )}
                </div>
                <FormDescription className="text-xs">
                  Code sent to {email}
                </FormDescription>
                <div className="flex items-start gap-2 mt-2">
                  <FormControl className="flex-1">
                    <InputOTP maxLength={6} {...field} disabled={emailVerified}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                </div>
                <FormMessage />
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    type="button"
                    onClick={handleVerifyEmail}
                    disabled={
                      emailVerified ||
                      verifyingEmail ||
                      field.value.length !== 6
                    }
                    className="flex-1"
                    size="sm"
                  >
                    {verifyingEmail ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying...
                      </>
                    ) : emailVerified ? (
                      <>
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Verified
                      </>
                    ) : (
                      "Verify Email"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleResendEmail}
                    disabled={emailResendTimer > 0 || emailVerified}
                  >
                    {emailResendTimer > 0 ? `${emailResendTimer}s` : "Resend"}
                  </Button>
                </div>
              </FormItem>
            )}
          />
        </div>

        {/* Phone Verification Section */}
        <div
          className={cn(
            "rounded-lg border-2 p-2 transition-all",
            phoneVerified
              ? "border-green-500 bg-green-50 dark:bg-green-950/20"
              : "border-border"
          )}
        >
          <FormField
            control={form.control}
            name="phoneCode"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone Verification
                  </FormLabel>
                  {phoneVerified && (
                    <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Verified
                    </div>
                  )}
                </div>
                <FormDescription className="text-xs">
                  Code sent to {phone}
                </FormDescription>
                <div className="flex items-start gap-2 mt-2">
                  <FormControl className="flex-1">
                    <InputOTP maxLength={6} {...field} disabled={phoneVerified}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                </div>
                <FormMessage />
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    type="button"
                    onClick={handleVerifyPhone}
                    disabled={
                      phoneVerified ||
                      verifyingPhone ||
                      field.value.length !== 6
                    }
                    className="flex-1"
                    size="sm"
                  >
                    {verifyingPhone ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying...
                      </>
                    ) : phoneVerified ? (
                      <>
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Verified
                      </>
                    ) : (
                      "Verify Phone"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleResendPhone}
                    disabled={phoneResendTimer > 0 || phoneVerified}
                  >
                    {phoneResendTimer > 0 ? `${phoneResendTimer}s` : "Resend"}
                  </Button>
                </div>
              </FormItem>
            )}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-2 w-[48%]">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="w-full"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            type="button"
            onClick={handleContinue}
            className="w-full"
            disabled={!emailVerified || !phoneVerified}
          >
            Continue
          </Button>
        </div>
      </div>
    </Form>
  );
}

export { SignupStep3Component as SignupStep3 };
