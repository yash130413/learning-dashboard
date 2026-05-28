# Supabase Setup Instructions

## Step 1: Create Supabase Account & Project

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email
4. Click "New Project"
5. Fill in:
   - **Name:** learning-dashboard
   - **Database Password:** (create a strong password - save it!)
   - **Region:** Choose closest to you
   - **Pricing Plan:** Free
6. Click "Create new project"
7. Wait 2-3 minutes for setup to complete

## Step 2: Create Database Table

1. In your Supabase dashboard, click "SQL Editor" in left sidebar
2. Click "New query"
3. Copy and paste this SQL:

```sql
-- Create courses table
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp default now()
);

-- Insert seed data
insert into courses (title, progress, icon_name) values
('Advanced React Patterns', 75, 'Code'),
('UI/UX Design Fundamentals', 45, 'Palette'),
('Database Architecture', 90, 'Database'),
('Modern Web Development', 30, 'BookOpen');
```

4. Click "Run" button (or press Ctrl+Enter)
5. You should see "Success. No rows returned"

## Step 3: Verify Data

1. Click "Table Editor" in left sidebar
2. You should see "courses" table
3. Click on it - you should see 4 rows of course data

## Step 4: Get API Keys

1. Click "Project Settings" (gear icon) in left sidebar
2. Click "API" in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public** key (long string starting with "eyJ...")

## Step 5: Add Keys to Your Project

1. Open your project in VS Code
2. Open `.env.local` file
3. Replace with your actual values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. Save the file

## Step 6: Disable Row Level Security (For Development)

**IMPORTANT:** For this assignment, we need to disable RLS to allow public access.

1. Go back to Supabase dashboard
2. Click "Table Editor"
3. Click on "courses" table
4. Click the shield icon (RLS) at the top
5. You'll see "Row Level Security is enabled"
6. Click "Disable RLS" button
7. Confirm by clicking "Disable RLS"

**Note:** In production, you would enable RLS and create proper policies. For this demo, it's disabled.

## Step 7: Test Connection

1. In VS Code terminal, run:
```bash
npm run dev
```

2. Open http://localhost:3000/dashboard

3. You should see:
   - Your 4 courses displayed
   - Each with correct icon, title, and progress
   - No errors in console

## Troubleshooting

### Error: "Failed to fetch courses from database"
- Check your API keys are correct in `.env.local`
- Make sure there are no extra spaces
- Restart dev server after changing `.env.local`

### Error: "relation 'courses' does not exist"
- Go back to SQL Editor
- Run the CREATE TABLE query again

### Courses not showing
- Check RLS is disabled
- Verify data exists in Table Editor
- Check browser console for errors

## Success Checklist

- [ ] Supabase project created
- [ ] courses table created with 4 columns
- [ ] 4 seed courses inserted
- [ ] API keys copied to `.env.local`
- [ ] RLS disabled on courses table
- [ ] Dashboard shows 4 courses
- [ ] No console errors

---

**You're ready to continue with Day 2 animations!** 🚀
