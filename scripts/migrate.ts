import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { characters } from '../src/data/characters';
import { services } from '../src/data/services';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

async function migrate() {
    console.log('Starting migration...');

    // 1. Migrate Characters
    console.log(`Migrating ${characters.length} characters...`);
    for (const char of characters) {
        const { error } = await supabase.from('pld_characters').upsert({
            slug: char.slug,
            name: char.name,
            category: char.category,
            description: char.description,
            long_description: char.longDescription,
            glow: char.glow,
            rarity: char.rarity,
            image: char.image,
            gallery: char.gallery,
            video_url: char.videoUrl || null,
            accent_color: char.accentColor,
            is_published: true
        }, { onConflict: 'slug' });
        
        if (error) {
            console.error(`Error migrating character ${char.slug}:`, error.message);
        } else {
            console.log(`✅ Migrated character: ${char.slug}`);
        }
    }

    // 2. Migrate Services
    console.log(`Migrating ${services.length} services...`);
    for (const srv of services) {
        const { error } = await supabase.from('pld_services').upsert({
            slug: srv.slug,
            title: srv.title,
            description: srv.description,
            items: srv.items || []
        }, { onConflict: 'slug' });
        
        if (error) {
            console.error(`Error migrating service ${srv.slug}:`, error.message);
        } else {
            console.log(`✅ Migrated service: ${srv.slug}`);
        }
    }

    console.log('Migration completed!');
}

migrate().catch(console.error);
