import Link from "next/link";
import { LuCircleX } from "react-icons/lu";
import Container from "@/components/Container";
import Seo from "@/components/Seo";

export default function Failed() {
    return (
        <>
            <Seo title="Payment cancelled" noindex />
            <Container className="pt-12 text-center md:pt-20">
                <div className="mx-auto max-w-2xl">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sale/10 text-sale">
                    <LuCircleX className="h-8 w-8" aria-hidden="true" />
                </span>
                <h1 className="mt-6 font-display text-display-lg font-bold uppercase">Payment cancelled</h1>
                <p className="mt-3 text-muted">
                    No money was taken and your bag is still saved. You can try again whenever you&apos;re ready.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href="/cart" className="btn-primary px-8">
                        Back to bag
                    </Link>
                    <Link href="/shop" className="btn-secondary px-8">
                        Keep shopping
                    </Link>
                </div>
                </div>
            </Container>
        </>
    );
}
