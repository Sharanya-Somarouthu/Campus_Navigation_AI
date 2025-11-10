import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { MapPin } from "lucide-react";

interface Location {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  description: string;
}

const CampusMap = () => {
  const [locations, setLocations] = useState<Location[]>([]);

  useEffect(() => {
    const fetchLocations = async () => {
      const { data, error } = await supabase
        .from("campus_locations")
        .select("*")
        .limit(10);

      if (error) {
        console.error("Error fetching locations:", error);
      } else {
        setLocations(data || []);
      }
    };

    fetchLocations();
  }, []);

  return (
    <Card className="shadow-glow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Campus Map
        </CardTitle>
        <CardDescription>
          Interactive map showing campus locations and facilities
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10"></div>
          <div className="relative z-10 text-center space-y-4 p-6">
            <MapPin className="w-16 h-16 mx-auto text-primary" />
            <div>
              <p className="text-lg font-semibold mb-2">Campus Locations</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {locations.slice(0, 4).map((loc) => (
                  <div
                    key={loc.id}
                    className="bg-card p-2 rounded border border-border hover:border-primary transition-colors"
                  >
                    <p className="font-medium">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">{loc.type}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Real-time navigation coming soon. Ask the AI assistant for directions!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CampusMap;
