import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Building, Mail, MapPin } from "lucide-react";

interface Department {
  id: string;
  name: string;
  building: string;
  floor: string;
  room_number: string;
  description: string;
  contact_email: string;
}

const DepartmentsList = () => {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    const fetchDepartments = async () => {
      const { data, error } = await supabase
        .from("departments")
        .select("*")
        .limit(4);

      if (error) {
        console.error("Error fetching departments:", error);
      } else {
        setDepartments(data || []);
      }
    };

    fetchDepartments();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="w-5 h-5 text-primary" />
          Departments
        </CardTitle>
        <CardDescription>Quick access to campus departments</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {departments.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-4">
            No departments found
          </p>
        ) : (
          departments.map((dept) => (
            <div
              key={dept.id}
              className="p-4 rounded-lg border border-border hover:border-secondary transition-colors bg-card"
            >
              <h3 className="font-semibold text-sm mb-2">{dept.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                {dept.description}
              </p>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3" />
                  <span>
                    {dept.building} - {dept.floor}, Room {dept.room_number}
                  </span>
                </div>
                {dept.contact_email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3" />
                    <span className="truncate">{dept.contact_email}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default DepartmentsList;
