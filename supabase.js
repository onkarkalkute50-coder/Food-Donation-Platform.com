const SUPABASE_URL = "https://ncjbzcohbupbaicwlbov.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jamJ6Y29oYnVwYmFpY3dsYm92Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxMDkxMTAsImV4cCI6MjA4OTY4NTExMH0.nYzspsW6ePv264-ILjoM4N6KYsCrJ720QSc44vuWZNA";

window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);