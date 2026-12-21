import Head from "next/head";

const SITE_NAME = "Shoe Store";
const DEFAULT_DESCRIPTION =
    "Shop Jordan, running, football and lifestyle sneakers. A modern demo storefront built with Next.js.";

const Seo = ({ title, description = DEFAULT_DESCRIPTION, image, noindex = false }) => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Sneakers, Jordans & Running Shoes`;
    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:type" content="website" />
            {image && <meta property="og:image" content={image} />}
            <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
            {noindex && <meta name="robots" content="noindex" />}
        </Head>
    );
};

export default Seo;
