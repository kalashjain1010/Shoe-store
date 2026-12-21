import "@/styles/globals.css";
import { useEffect, useState } from "react";
import Head from "next/head";
import { Inter, Barlow_Condensed } from "next/font/google";
import { Provider } from "react-redux";
import { Toaster } from "sonner";
import Layout from "@/components/Layout";
import { hydrate } from "@/store/actions";
import { STORAGE_KEY, loadPersistedState, makeStore } from "@/store/store";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const barlow = Barlow_Condensed({
    subsets: ["latin"],
    weight: ["600", "700", "800"],
    variable: "--font-display",
    display: "swap",
});

export default function App({ Component, pageProps }) {
    const [store] = useState(makeStore);

    useEffect(() => {
        store.dispatch(hydrate(loadPersistedState()));
        // Keep the bag and wishlist in sync across open tabs.
        const onStorage = (e) => {
            if (e.key === STORAGE_KEY) store.dispatch(hydrate(loadPersistedState()));
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, [store]);

    return (
        <>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <Provider store={store}>
                <div className={`${inter.variable} ${barlow.variable} font-sans`}>
                    <Layout>
                        <Component {...pageProps} />
                    </Layout>
                    <Toaster
                        position="bottom-right"
                        closeButton
                        toastOptions={{
                            classNames: {
                                toast: "!rounded-2xl !border-line !font-sans !shadow-pop",
                                actionButton: "!rounded-full !bg-ink !px-3 !font-semibold",
                            },
                        }}
                    />
                </div>
            </Provider>
        </>
    );
}
