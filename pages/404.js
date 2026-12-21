import Link from "next/link";
import Container from "@/components/Container";
import Seo from "@/components/Seo";

export default function NotFound() {
    return (
        <>
            <Seo title="Page not found" noindex />
            <Container className="pt-16 text-center md:pt-24">
                <div className="mx-auto max-w-2xl">
                <p className="eyebrow">Error 404</p>
                <h1 className="mt-3 font-display text-display-xl font-extrabold uppercase">Off track</h1>
                <p className="mt-4 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href="/shop" className="btn-primary px-8">
                        Shop all shoes
                    </Link>
                    <Link href="/" className="btn-secondary px-8">
                        Go home
                    </Link>
                </div>
                </div>
            </Container>
        </>
    );
}
