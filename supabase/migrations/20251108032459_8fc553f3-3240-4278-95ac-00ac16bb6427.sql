-- Create notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('job', 'event', 'connection', 'general')),
  related_id UUID,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own notifications"
  ON public.notifications
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON public.notifications
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notifications"
  ON public.notifications
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_created_at ON public.notifications(created_at DESC);
CREATE INDEX idx_notifications_is_read ON public.notifications(is_read);

-- Function to create job notification for all users
CREATE OR REPLACE FUNCTION notify_new_job()
RETURNS TRIGGER AS $$
DECLARE
  job_poster_name TEXT;
BEGIN
  -- Get the poster's name
  SELECT COALESCE(first_name || ' ' || last_name, email)
  INTO job_poster_name
  FROM public.profiles
  WHERE id = NEW.posted_by;

  -- Create notification for all users except the poster
  INSERT INTO public.notifications (user_id, title, message, type, related_id)
  SELECT 
    p.id,
    'New Job Posted: ' || NEW.title,
    job_poster_name || ' posted a new job at ' || NEW.company_name,
    'job',
    NEW.id
  FROM public.profiles p
  WHERE p.id != NEW.posted_by;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to create event notification for all users
CREATE OR REPLACE FUNCTION notify_new_event()
RETURNS TRIGGER AS $$
DECLARE
  event_creator_name TEXT;
BEGIN
  -- Get the creator's name
  SELECT COALESCE(first_name || ' ' || last_name, email)
  INTO event_creator_name
  FROM public.profiles
  WHERE id = NEW.created_by;

  -- Create notification for all users except the creator
  INSERT INTO public.notifications (user_id, title, message, type, related_id)
  SELECT 
    p.id,
    'New Event: ' || NEW.title,
    event_creator_name || ' created a new event on ' || TO_CHAR(NEW.event_date, 'Mon DD, YYYY'),
    'event',
    NEW.id
  FROM public.profiles p
  WHERE p.id != NEW.created_by;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to notify connection recipient
CREATE OR REPLACE FUNCTION notify_connection_request()
RETURNS TRIGGER AS $$
DECLARE
  requester_name TEXT;
BEGIN
  -- Get the requester's name
  SELECT COALESCE(first_name || ' ' || last_name, email)
  INTO requester_name
  FROM public.profiles
  WHERE id = NEW.requester_id;

  -- Create notification for the recipient
  INSERT INTO public.notifications (user_id, title, message, type, related_id)
  VALUES (
    NEW.recipient_id,
    'New Connection Request',
    requester_name || ' wants to connect with you',
    'connection',
    NEW.id
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to notify when connection is accepted
CREATE OR REPLACE FUNCTION notify_connection_accepted()
RETURNS TRIGGER AS $$
DECLARE
  recipient_name TEXT;
BEGIN
  -- Only notify if status changed to accepted
  IF NEW.status = 'accepted' AND OLD.status != 'accepted' THEN
    -- Get the recipient's name
    SELECT COALESCE(first_name || ' ' || last_name, email)
    INTO recipient_name
    FROM public.profiles
    WHERE id = NEW.recipient_id;

    -- Create notification for the requester
    INSERT INTO public.notifications (user_id, title, message, type, related_id)
    VALUES (
      NEW.requester_id,
      'Connection Accepted',
      recipient_name || ' accepted your connection request',
      'connection',
      NEW.id
    );
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create triggers
CREATE TRIGGER on_job_created
  AFTER INSERT ON public.jobs
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_job();

CREATE TRIGGER on_event_created
  AFTER INSERT ON public.events
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_event();

CREATE TRIGGER on_connection_created
  AFTER INSERT ON public.user_connections
  FOR EACH ROW
  EXECUTE FUNCTION notify_connection_request();

CREATE TRIGGER on_connection_updated
  AFTER UPDATE ON public.user_connections
  FOR EACH ROW
  EXECUTE FUNCTION notify_connection_accepted();

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;