-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  student_id TEXT UNIQUE,
  favorite_locations TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create departments table
CREATE TABLE public.departments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  building TEXT NOT NULL,
  floor TEXT,
  room_number TEXT,
  description TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Departments are viewable by everyone"
  ON public.departments FOR SELECT
  USING (true);

-- Create events table
CREATE TABLE public.events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT NOT NULL,
  location_id UUID REFERENCES public.departments(id),
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  category TEXT,
  organizer TEXT,
  registration_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Events are viewable by everyone"
  ON public.events FOR SELECT
  USING (true);

-- Create campus_locations table
CREATE TABLE public.campus_locations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  building TEXT,
  description TEXT,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  floor TEXT,
  amenities TEXT[],
  operating_hours TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.campus_locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Campus locations are viewable by everyone"
  ON public.campus_locations FOR SELECT
  USING (true);

-- Create chat_history table
CREATE TABLE public.chat_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  context JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own chat history"
  ON public.chat_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own chat history"
  ON public.chat_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Add trigger to profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample departments
INSERT INTO public.departments (name, building, floor, room_number, description, contact_email, latitude, longitude) VALUES
  ('Computer Science', 'Engineering Block A', '3rd Floor', '301', 'Department of Computer Science and Engineering', 'cs@university.edu', 40.7128, -74.0060),
  ('Library', 'Central Library', 'Ground Floor', 'Main Hall', 'University Central Library with study spaces', 'library@university.edu', 40.7130, -74.0058),
  ('Student Services', 'Administration Building', '1st Floor', '105', 'Student support and administrative services', 'services@university.edu', 40.7125, -74.0062),
  ('Cafeteria', 'Student Union', 'Ground Floor', 'Main Area', 'Campus dining hall and food court', 'dining@university.edu', 40.7132, -74.0061);

-- Insert sample campus locations
INSERT INTO public.campus_locations (name, type, building, description, latitude, longitude, amenities, operating_hours) VALUES
  ('Main Entrance', 'entrance', 'Campus Gate', 'Primary campus entrance with security', 40.7120, -74.0065, ARRAY['parking', 'security'], '24/7'),
  ('Sports Complex', 'facility', 'Athletics Center', 'Gymnasium, pool, and sports fields', 40.7135, -74.0055, ARRAY['gym', 'pool', 'lockers'], '6:00 AM - 10:00 PM'),
  ('Study Room A', 'study_space', 'Central Library', 'Quiet study area with computers', 40.7130, -74.0058, ARRAY['wifi', 'computers', 'printing'], '8:00 AM - 11:00 PM'),
  ('Coffee Shop', 'dining', 'Student Union', 'Campus coffee shop and snacks', 40.7132, -74.0061, ARRAY['wifi', 'seating', 'takeout'], '7:00 AM - 8:00 PM');

-- Insert sample events
INSERT INTO public.events (title, description, location, start_time, end_time, category, organizer) VALUES
  ('Career Fair 2024', 'Annual career fair with top employers', 'Student Union Hall', now() + interval '7 days', now() + interval '7 days' + interval '6 hours', 'Career', 'Career Services'),
  ('AI Workshop Series', 'Introduction to Machine Learning and AI', 'Engineering Block A - Room 301', now() + interval '3 days', now() + interval '3 days' + interval '2 hours', 'Workshop', 'CS Department'),
  ('Welcome Week', 'Orientation for new students', 'Main Campus Lawn', now() + interval '14 days', now() + interval '14 days' + interval '8 hours', 'Social', 'Student Affairs'),
  ('Research Symposium', 'Annual student research presentations', 'Conference Center', now() + interval '21 days', now() + interval '21 days' + interval '5 hours', 'Academic', 'Research Office');