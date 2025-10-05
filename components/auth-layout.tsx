import type React from "react";
import { ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
}

export function AuthLayout({ children, title, description }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side - Form */}
      <div className="flex items-center justify-center p-8 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold">ComplianceHub</span>
              </div>
            </div>
            {/* <h1 className="text-3xl font-bold tracking-tight">{title}</h1> */}
            <p className="text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </div>

      {/* Right side - Illustration */}
      <div className="hidden lg:flex bg-primary/5 items-center justify-center p-8">
        <div className="max-w-md space-y-6 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-balance">
              Streamline Your Compliance Journey
            </h2>
            <p className="text-lg text-muted-foreground text-balance">
              Identify gaps, track progress, and ensure audit readiness with our
              comprehensive compliance management platform.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-8">
            <div className="space-y-2 p-4 rounded-lg bg-background/50">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">
                Companies Trust Us
              </div>
            </div>
            <div className="space-y-2 p-4 rounded-lg bg-background/50">
              <div className="text-3xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">
                Audit Success Rate
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
