DROP POLICY IF EXISTS "insert_feedback" ON feedback;

CREATE POLICY "insert_feedback" ON feedback FOR INSERT
  TO anon WITH CHECK (
    length(trim(class)) > 0
    AND length(trim(message)) > 0
    AND length(message) <= 2000
  );
