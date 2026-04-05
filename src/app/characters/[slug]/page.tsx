import { characters } from "@/data/characters";
import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return characters.map((character) => ({
        slug: character.slug,
    }));
}

export default function Page() {
    return <ClientPage />;
}
