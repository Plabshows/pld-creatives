import { landings } from "@/data/landings";
import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return landings.map((landing) => ({
        slug: landing.slug,
    }));
}

export default function Page() {
    return <ClientPage />;
}
