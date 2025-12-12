import { CalendarDays, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

export type EventCardData = {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  price: string;
  phone: string;
};

type EventCardProps = {
  event: EventCardData;
};


export function EventCard({ event }: EventCardProps) {
  return (
    <Card className="h-full flex flex-col border-border/70 hover:border-primary/50 transition-colors">
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary">{event.category}</Badge>
          <span className="text-xs text-muted-foreground">{event.price}</span>
        </div>

        <CardTitle className="text-lg">{event.title}</CardTitle>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>
              {event.date} · {event.time}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{event.location}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col space-y-4 justify-between h-full">
        <p className="text-sm text-muted-foreground">
          {event.description}
        </p>

        <div className="rounded-xl border bg-muted/50 p-3 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Phone className="h-4 w-4 text-primary" />
          </div>
          <div className="text-xs">
            <p className="font-medium">Interested?</p>
            <p className="text-muted-foreground">
              Call <span className="font-semibold text-foreground">{event.phone}</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
