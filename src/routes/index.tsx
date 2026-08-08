import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Gauge, Loader2, Lock, Mail, ShieldCheck, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in · AutoServe Vehicle Service Management" },
      {
        name: "description",
        content:
          "Sign in to AutoServe — the smart vehicle service management dashboard for customers, bookings, inventory and billing.",
      },
      { property: "og:title", content: "Sign in · AutoServe Vehicle Service Management" },
      {
        property: "og:description",
        content: "Admin dashboard for vehicle service centers: bookings, inventory, billing.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@autoserve.io");
  const [password, setPassword] = useState("autoserve");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  /** Mock auth — validates locally, then redirects to the dashboard. */
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    window.setTimeout(() => {
      toast.success("Welcome back, Arun");
      navigate({ to: "/dashboard" });
    }, 700);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand / illustration panel */}
      <div className="hero-aurora relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <div className="relative flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Wrench className="size-5" />
          </span>
          <p className="font-display text-lg font-bold text-primary-foreground">AutoServe</p>
        </div>

        <div className="relative max-w-md">
          <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground">
            Every vehicle, every bay, every invoice — in one place.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
            Track bookings from intake to handover, watch parts stock in real time and bill
            customers without leaving the workshop floor.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {[
              { k: "1,148", v: "Services / year" },
              { k: "12", v: "Active mechanics" },
              { k: "98%", v: "On-time handover" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-4 backdrop-blur-sm">
                <dt className="font-display text-2xl font-bold text-primary-foreground">{s.k}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wide text-primary-foreground/60">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="relative flex items-center gap-2 text-xs text-primary-foreground/60">
          <ShieldCheck className="size-4" /> Role-based access · Audited service records
        </p>
      </div>

      {/* Login card */}
      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Wrench className="size-5" />
            </span>
            <p className="font-display text-lg font-bold">AutoServe</p>
          </div>

          <h2 className="text-2xl font-bold">Sign in to your workspace</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Use the demo credentials below to explore the dashboard.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 pl-9"
                  placeholder="you@workshop.com"
                  aria-invalid={!!errors.email}
                />
              </div>
              {errors.email && <p className="text-xs font-medium text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 pl-9"
                  placeholder="••••••••"
                  aria-invalid={!!errors.password}
                />
              </div>
              {errors.password && (
                <p className="text-xs font-medium text-destructive">{errors.password}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="mt-2 w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
            <Gauge className="size-4 shrink-0 text-primary" />
            Demo: <span className="font-medium text-foreground">admin@autoserve.io</span> /
            <span className="font-medium text-foreground">autoserve</span>
          </div>
        </div>
      </div>
    </div>
  );
}
