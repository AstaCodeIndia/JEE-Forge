CREATE TABLE IF NOT EXISTS tests (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  subject TEXT NOT NULL,
  sheet_type TEXT NOT NULL,
  chapter TEXT NOT NULL,
  sheet_name TEXT NOT NULL,
  questions JSONB NOT NULL,
  time_limit INTEGER NOT NULL,
  questions_per_section INTEGER NOT NULL,
  accuracy INTEGER DEFAULT 0,
  completion INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS test_results (
  id SERIAL PRIMARY KEY,
  test_id TEXT NOT NULL,
  answers JSONB NOT NULL,
  score INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (test_id) REFERENCES tests(id)
);

CREATE INDEX IF NOT EXISTS idx_tests_user_id ON tests(user_id);
CREATE INDEX IF NOT EXISTS idx_test_results_test_id ON test_results(test_id);

-- Enable RLS
ALTER TABLE tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own tests" ON tests
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tests" ON tests
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own test results" ON test_results
  FOR SELECT
  USING (auth.uid() = (SELECT user_id FROM tests WHERE id = test_id));

CREATE POLICY "Users can insert own test results" ON test_results
  FOR INSERT
  WITH CHECK (auth.uid() = (SELECT user_id FROM tests WHERE id = test_id));