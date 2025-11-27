import { ArrowRight, CalendarDays, LayoutGrid, Bell, Sparkles, SlidersHorizontal, UserPlus, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: LayoutGrid,
    title: "All in one place",
    desc: "Discover, save and manage every event from a single, clean dashboard.",
  },
  {
    icon: CalendarDays,
    title: "Calendar view",
    desc: "Visualize your event schedule in a familiar calendar layout.",
  },
  {
    icon: Bell,
    title: "Real-time updates",
    desc: "Never miss a change with instant updates on time, venue, or lineup.",
  },
  {
    icon: Sparkles,
    title: "AI recommendations",
    desc: "Get event suggestions tailored to your past activity and interests.",
  },
  {
    icon: SlidersHorizontal,
    title: "Smart filters",
    desc: "Filter by date, location, category, price and more in seconds.",
  },
  {
    icon: UserPlus,
    title: "Quick registration",
    desc: "Join events with just a few clicks—no endless forms.",
  },
  {
    icon: Zap,
    title: "Simple access",
    desc: "Access tickets and event info instantly from any device.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="container mx-auto flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">E</span>
            </div>
            <span className="font-semibold text-lg">Eventory</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              How it works
            </a>
            <a href="#cta" className="hover:text-foreground transition-colors">
              For organizers
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm">
              Get started
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="border-b">
          <div className="container mx-auto grid gap-10 py-16 md:py-24 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <Badge className="rounded-full px-3 py-1 text-xs">
                All your events · One Eventory
              </Badge>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                Discover, manage & join events
                <span className="text-primary"> — all in one place.</span>
              </h1>

              <p className="text-muted-foreground text-base sm:text-lg max-w-xl">
                Eventory is your central hub for conferences, meetups, concerts and more. 
                See everything in a calendar view, get real-time updates, and let AI find the
                events you&apos;ll actually care about.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg">
                  Explore events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg">
                  For event organizers
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Live updates
                </div>
                <span>•</span>
                <span>No credit card required</span>
                <span>•</span>
                <span>Works on web & mobile</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-2xl -z-10" />
              <Card className="border-muted bg-card/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                  <CardTitle className="text-base font-medium">
                    Your week at a glance
                  </CardTitle>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    Calendar view
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Fake calendar preview */}
                  <div className="grid grid-cols-7 gap-1 text-[10px] text-center text-muted-foreground">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-[11px]">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <button
                        key={i}
                        className="h-10 rounded-md border border-border/60 relative text-[11px] flex items-start justify-start px-1 pt-1 hover:border-primary/70 transition-colors"
                      >
                        <span>{i + 1}</span>
                        {i === 3 && (
                          <span className="absolute inset-x-1 bottom-1 rounded-sm bg-primary/15 text-[9px] text-primary px-1 py-0.5 truncate">
                            Tech meetup
                          </span>
                        )}
                        {i === 8 && (
                          <span className="absolute inset-x-1 bottom-1 rounded-sm bg-secondary/20 text-[9px] text-secondary-foreground px-1 py-0.5 truncate">
                            Concert
                          </span>
                        )}
                        {i === 15 && (
                          <span className="absolute inset-x-1 bottom-1 rounded-sm bg-primary/15 text-[9px] text-primary px-1 py-0.5 truncate">
                            Design workshop
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* AI recommendation snippet */}
                  <div className="mt-4 rounded-xl border bg-muted/60 p-3 flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">AI picks for you</p>
                      <p className="text-xs text-muted-foreground">
                        We found 3 events based on your interest in tech meetups and live music.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Everything you need to stay on top of your events.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Eventory brings discovery, planning and attendance into a single experience —
                so you spend less time organizing and more time showing up.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="h-full border-border/70">
                  <CardHeader className="pb-3 space-y-3">
                    <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-4 w-4 text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-16 md:py-24 border-y bg-muted/40">
          <div className="container mx-auto grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                From &quot;maybe&quot; to &quot;I&apos;m in&quot; in just a few clicks.
              </h2>
              <p className="text-muted-foreground">
                Eventory is built for speed and clarity — from smart filters to frictionless
                registration and instant access to your tickets.
              </p>

              <ol className="space-y-4 text-sm">
                <li>
                  <span className="font-semibold text-primary">1. Discover</span> — Browse curated
                  lists or let AI surface events that match your vibe.
                </li>
                <li>
                  <span className="font-semibold text-primary">2. Plan</span> — Add events to your
                  calendar view and see how they fit into your week.
                </li>
                <li>
                  <span className="font-semibold text-primary">3. Join</span> — Register in seconds
                  and access all event details in one place.
                </li>
              </ol>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-secondary/20 blur-2xl -z-10" />
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-base">Smart filter preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <Badge variant="outline">Today</Badge>
                    <Badge variant="outline">This weekend</Badge>
                    <Badge variant="outline">Nearby</Badge>
                    <Badge>Tech</Badge>
                    <Badge variant="outline">Music</Badge>
                    <Badge variant="outline">Free</Badge>
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <p>Filters and AI work together to remove the noise and surface what matters.</p>
                    <p>No more juggling tabs, screenshots, or random links — everything lives in Eventory.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="py-16 md:py-24">
          <div className="container mx-auto flex flex-col items-center text-center gap-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Ready to simplify your event life?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Join Eventory and keep discovery, planning and attendance in one simple, beautiful place.
              Perfect for event lovers, busy professionals, and organizers alike.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg">
                Get started for free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg">
                Book a demo
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Eventory. All rights reserved.</span>
          <div className="flex gap-4">
            <button className="hover:text-foreground">Privacy</button>
            <button className="hover:text-foreground">Terms</button>
            <button className="hover:text-foreground">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
