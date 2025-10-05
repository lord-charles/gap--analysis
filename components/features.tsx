import {
  ShieldCheck,
  Building2,
  FileCheck2,
  LineChart,
  UserCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Comprehensive Compliance Checks",
    description:
      "Run detailed gap assessments tailored to your industry — from banking and manufacturing to healthcare and education.",
  },
  {
    icon: Building2,
    title: "Multi-Branch Management",
    description:
      "Manage multiple branches under one account. Assign branch admins, track assessments, and compare compliance performance across sites.",
  },
  {
    icon: FileCheck2,
    title: "Automated Audit Readiness",
    description:
      "Automatically generate reports and findings to ensure all compliance gaps are addressed before external audits.",
  },
  {
    icon: LineChart,
    title: "Real-Time Insights & Analytics",
    description:
      "Visualize trends, scores, and risk levels in real time — empowering teams to make data-driven decisions and stay ahead of compliance issues.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Cloud-Based",
    description:
      "Bank-grade encryption and access controls keep your organization’s sensitive data protected and compliant with international standards.",
  },
  {
    icon: UserCheck,
    title: "Role-Based Access Control",
    description:
      "Define clear user roles such as super admins, branch managers, and auditors to ensure accountability and secure access across your organization.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance mb-4">
            Everything you need for compliance excellence
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            We give you the tools to identify, manage, and resolve compliance
            gaps — ensuring your organization is always audit-ready.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border bg-card hover:shadow-lg transition-shadow"
            >
              <CardContent className="px-4">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
