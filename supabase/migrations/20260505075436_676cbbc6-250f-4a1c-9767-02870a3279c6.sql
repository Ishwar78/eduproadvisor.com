
DROP POLICY "Anyone can submit leads" ON public.leads;

CREATE POLICY "Anyone can submit valid leads"
  ON public.leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 2 AND 100
    AND length(email) BETWEEN 5 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(phone) BETWEEN 7 AND 20
    AND (university IS NULL OR length(university) <= 200)
    AND (course IS NULL OR length(course) <= 100)
    AND (message IS NULL OR length(message) <= 1000)
    AND lead_type IN ('enquiry','callback')
  );
