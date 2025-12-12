"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { EventCard, type EventCardData } from "@/components/shared/event-card";

const events: EventCardData[] = [
  {
    id: 1,
    title: "Baku Tech Meetup",
    category: "Tech",
    date: "March 22, 2025",
    time: "18:30",
    location: "ADA University, Baku",
    description:
      "A community-driven meetup for developers, designers, and startup founders. Talks, networking and coffee.",
    price: "Free",
    phone: "+994 50 123 45 67",
  },
  {
    id: 2,
    title: "Live Jazz Night",
    category: "Music",
    date: "March 28, 2025",
    time: "20:00",
    location: "Rotunda Jazz Club",
    description:
      "An intimate evening of live jazz featuring local and international artists.",
    price: "₼25",
    phone: "+994 50 123 45 67",
  },
  {
    id: 3,
    title: "Design Thinking Workshop",
    category: "Workshop",
    date: "April 3, 2025",
    time: "14:00",
    location: "Landmark Business Center",
    description:
      "Hands-on workshop focused on problem solving, UX thinking and product ideation.",
    price: "₼40",
    phone: "+994 50 123 45 67",
  },
  {
    id: 4,
    title: "Startup Pitch Night",
    category: "Business",
    date: "April 10, 2025",
    time: "19:00",
    location: "Port Baku",
    description:
      "Watch startups pitch, meet founders, and network with builders and investors.",
    price: "₼15",
    phone: "+994 50 123 45 67",
  },
  {
    id: 5,
    title: "Cinema Under the Stars",
    category: "Culture",
    date: "April 12, 2025",
    time: "21:00",
    location: "Seaside Boulevard",
    description:
      "Outdoor movie screening with snacks, music, and a relaxed atmosphere.",
    price: "Free",
    phone: "+994 50 123 45 67",
  },
  {
    id: 6,
    title: "Product Design Sprint",
    category: "Workshop",
    date: "April 20, 2025",
    time: "12:00",
    location: "Landmark Business Center",
    description:
      "A fast-paced sprint to ideate, prototype, and test a product concept in one day.",
    price: "₼60",
    phone: "+994 50 123 45 67",
  },
];

export default function EventsPage() {
  const [query, setQuery] = useState("");

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;

    return events.filter((e) => {
      const haystack = `${e.title} ${e.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto py-10 md:py-14 space-y-4">
          <Badge className="rounded-full px-3 py-1 text-xs">Eventory · Events</Badge>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Explore upcoming events
          </h1>

          <p className="text-muted-foreground max-w-2xl">
            Discover hand-picked events from our partner organizers. Want your event listed on
            Eventory? Contact us and we’ll feature it here.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="relative w-full sm:max-w-md">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or description..."
                className="pl-9"
              />
            </div>

            <Button variant="outline" className="sm:w-auto w-full" onClick={() => setQuery("")}>
              Clear
            </Button>

            <Button disabled className="sm:w-auto w-full">
              Smart Filters (soon)
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredEvents.length}</span>{" "}
            of <span className="font-medium text-foreground">{events.length}</span> events
          </p>
        </div>
      </header>

      {/* Events Grid */}
      <main className="container mx-auto py-12 md:py-16">
        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border bg-muted/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No events matched <span className="font-medium text-foreground">“{query}”</span>.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </main>

      {/* Footer CTA */}
      <section className="border-t bg-muted/30">
        <div className="container mx-auto py-12 md:py-16 text-center space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Want your event featured on Eventory?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We’re onboarding organizers. Share your event details and we’ll publish it on our events page.
          </p>
          <div className="flex justify-center">
            <Button>
              Contact us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
