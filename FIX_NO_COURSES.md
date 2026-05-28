# Fix: No Courses Found

## Step 1: Go to Supabase Dashboard

1. Open https://supabase.com/dashboard
2. Select your project
3. Click **"SQL Editor"** in the left sidebar

## Step 2: Create Table and Insert Data

Copy and paste this ENTIRE SQL code, then click **"Run"**:

```sql
-- Drop table if it exists (to start fresh)
DROP TABLE IF EXISTS courses;

-- Create courses table
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  progress integer CHECK (progress >= 0 AND progress <= 100),
  icon_name text NOT NULL,
  created_at timestamp DEFAULT now()
);

-- Insert seed data
INSERT INTO courses (title, progress, icon_name) VALUES
('Advanced React Patterns', 75, 'Code'),
('UI/UX Design Fundamentals', 45, 'Palette'),
('Database Architecture', 90, 'Database'),
('Modern Web Development', 30, 'BookOpen');

-- Disable RLS (Row Level Security) for development
ALTER TABLE courses DISABLE ROW LEVEL SECURITY;
```

## Step 3: Verify Data

1. Click **"Table Editor"** in left sidebar
2. You should see **"courses"** table
3. Click on it - you should see 4 rows

## Step 4: Check RLS is Disabled

1. In Table Editor, click on **"courses"** table
2. Look for a shield icon 🛡️ at the top
3. It should say **"RLS is disabled"**
4. If it says "RLS is enabled", click it and select **"Disable RLS"**

## Step 5: Refresh Your App

1. Go back to your browser with the dashboard
2. Press **Ctrl + Shift + R** (hard refresh)
3. Or just press **F5**

You should now see 4 course cards!

## Still Not Working?

Check browser console (F12) for errors and let me know what you see.
