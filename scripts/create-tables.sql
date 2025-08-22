-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create organization_members table
CREATE TABLE IF NOT EXISTS organization_members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    gender TEXT NOT NULL,
    nationality TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    region TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    education_level TEXT NOT NULL,
    field_of_study TEXT NOT NULL,
    current_occupation TEXT NOT NULL,
    skills TEXT[] NOT NULL DEFAULT '{}',
    languages TEXT[] NOT NULL DEFAULT '{}',
    motivation TEXT NOT NULL,
    experience TEXT NOT NULL,
    availability TEXT NOT NULL,
    preferred_activities TEXT[] NOT NULL DEFAULT '{}',
    leadership_experience TEXT NOT NULL,
    references TEXT NOT NULL,
    emergency_contact_name TEXT NOT NULL,
    emergency_contact_phone TEXT NOT NULL,
    emergency_contact_relationship TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    donor_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD' NOT NULL,
    donation_type TEXT NOT NULL CHECK (donation_type IN ('one-time', 'monthly', 'yearly')),
    purpose TEXT NOT NULL,
    message TEXT,
    is_anonymous BOOLEAN DEFAULT FALSE,
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'cancelled'))
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied'))
);

-- Enable Row Level Security
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since these are public forms)
CREATE POLICY "Allow public insert on organization_members" ON organization_members
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert on donations" ON donations
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert on contact_messages" ON contact_messages
    FOR INSERT WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_organization_members_email ON organization_members(email);
CREATE INDEX IF NOT EXISTS idx_organization_members_status ON organization_members(status);
CREATE INDEX IF NOT EXISTS idx_donations_email ON donations(email);
CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(payment_status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at);

-- Insert a default admin user (optional)
INSERT INTO organization_members (
    full_name, email, phone, date_of_birth, gender, nationality,
    address, city, region, postal_code, education_level, field_of_study,
    current_occupation, skills, languages, motivation, experience,
    availability, preferred_activities, leadership_experience, references,
    emergency_contact_name, emergency_contact_phone, emergency_contact_relationship,
    status
) VALUES (
    'Admin User', 'admin@afrikatalii.org', '+255123456789', '1990-01-01',
    'Other', 'Tanzanian', '123 Admin Street', 'Dar es Salaam', 'Dar es Salaam',
    '12345', 'University Degree', 'Administration', 'Organization Administrator',
    ARRAY['Leadership', 'Management', 'Communication'], ARRAY['English', 'Swahili'],
    'To lead Afrika Talii towards sustainable development', 'Extensive leadership experience',
    'Full-time', ARRAY['Leadership', 'Project Management', 'Community Outreach'],
    'Founded and led multiple community initiatives', 'Available upon request',
    'Emergency Contact', '+255987654321', 'Family', 'approved'
) ON CONFLICT (email) DO NOTHING;
