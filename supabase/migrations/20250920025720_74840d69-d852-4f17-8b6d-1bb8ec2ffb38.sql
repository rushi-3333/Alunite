-- Add roll_number field to profiles table for students
ALTER TABLE public.profiles 
ADD COLUMN roll_number TEXT;

-- Add comment for the roll_number field
COMMENT ON COLUMN public.profiles.roll_number IS 'Student roll number for academic identification';