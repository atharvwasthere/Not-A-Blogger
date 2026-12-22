export const SITE_URL = 'https://blogs.atharvsingh.me'
export const PORTFOLIO_URL = 'https://atharvsingh.me/'

/** The same Person the portfolio publishes under this @id, so engines read one author across both sites. */
export const AUTHOR = {
    '@type': 'Person',
    '@id': `${PORTFOLIO_URL}#person`,
    name: 'Atharv Singh',
    url: PORTFOLIO_URL,
    jobTitle: 'Backend & Applied AI Engineer',
    sameAs: [
        'https://github.com/atharvwasthere',
        'https://linkedin.com/in/atharvwasthere',
        SITE_URL,
        'https://x.com/Atharvwasthere',
    ],
}

/** Each page names its own canonical; the root sets none, or pages would carry two. */
export const canonical = (path = '') => ({ rel: 'canonical', href: `${SITE_URL}${path}` })

/** The canonical address of a post, the one readers share. */
export const postUrl = (slug: string) => `${SITE_URL}/blog/${slug}`
