import { characters } from "@/data/characters";
import { services } from "@/data/services";
import { acts } from "@/data/acts";
import { navLinks } from "@/data/navData";

export interface SearchResult {
    title: string;
    description: string;
    url: string;
    category: string;
}

export function searchContent(query: string): SearchResult[] {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return [];

    const results: SearchResult[] = [];

    // 1. Search Characters
    characters.forEach(char => {
        if (
            char.name.toLowerCase().includes(lowerQuery) ||
            char.description.toLowerCase().includes(lowerQuery) ||
            char.longDescription.toLowerCase().includes(lowerQuery)
        ) {
            results.push({
                title: char.name,
                description: char.description,
                url: `/characters/${char.slug}`,
                category: "Character"
            });
        }
    });

    // 2. Search Services (Main Categories)
    services.forEach(service => {
        if (
            service.title.toLowerCase().includes(lowerQuery) ||
            service.description.toLowerCase().includes(lowerQuery) ||
            service.longDescription.toLowerCase().includes(lowerQuery)
        ) {
            results.push({
                title: service.title,
                description: service.description,
                url: `/services/${service.slug}`,
                category: "Service"
            });
        }
    });

    // 3. Search Acts
    acts.forEach(act => {
        if (
            act.title.toLowerCase().includes(lowerQuery) ||
            act.description.toLowerCase().includes(lowerQuery) ||
            act.longDescription.toLowerCase().includes(lowerQuery) ||
            act.tagline.toLowerCase().includes(lowerQuery)
        ) {
            results.push({
                title: act.title,
                description: act.description,
                url: `/services/acts/${act.slug}`,
                category: "Act"
            });
        }
    });

    // 4. Search Navigation Links (for static pages or specific items)
    navLinks.forEach(link => {
        // Main Link
        if (link.label.toLowerCase().includes(lowerQuery)) {
            results.push({
                title: link.label,
                description: link.description || "Page",
                url: link.href,
                category: "Page"
            });
        }

        // Sub Items
        link.subItems?.forEach(sub => {
            if (sub.label.toLowerCase().includes(lowerQuery)) {
                results.push({
                    title: sub.label,
                    description: "Section",
                    url: sub.href,
                    category: "Page"
                });
            }
        });

        // Columns Items
        link.columns?.forEach(col => {
            col.items.forEach(item => {
                const label = typeof item === 'string' ? item : item.label;
                const href = typeof item === 'string' ? (col.href || "#") : item.href;

                if (label.toLowerCase().includes(lowerQuery)) {
                    // Avoid duplicates if already found in acts/chars (optimization optional)
                    if (!results.some(r => r.url === href)) {
                        results.push({
                            title: label,
                            description: col.title,
                            url: href,
                            category: "Menu"
                        });
                    }
                }
            });
        });
    });

    return results;
}
