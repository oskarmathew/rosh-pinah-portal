import { createClient } from '@supabase/supabase-js'

// Replace the text inside the quotes with your actual keys from Supabase
const supabaseUrl = 'https://wpennvftlpbqufwwwtpx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwZW5udmZ0bHBicXVmd3d3dHB4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDg3MzQsImV4cCI6MjA4NjMyNDczNH0.5e5rMHkHFjFWz6OPA5Q8lyRBBfk7JqiS3SDHBffcStE'

export const supabase = createClient(supabaseUrl, supabaseKey)