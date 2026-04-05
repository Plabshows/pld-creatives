import { services } from "@/data/services";
import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export default function Page() {
    return <ClientPage />;
}
