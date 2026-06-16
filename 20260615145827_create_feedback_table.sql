
CREATE TABLE IF NOT EXISTS feedback (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  class text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "insert_feedback" ON feedback FOR INSERT
  TO anon WITH CHECK (true);

CREATE POLICY "select_feedback" ON feedback FOR SELECT
  TO anon USING (true);
