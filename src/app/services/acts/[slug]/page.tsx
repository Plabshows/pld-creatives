import { acts } from "@/data/acts";
import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return acts.map((act) => ({
        slug: act.slug,
    }));
}

export default function Page() {
    return <ClientPage />;
}
