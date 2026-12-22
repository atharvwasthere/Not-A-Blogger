import { PORTFOLIO_URL } from '@/lib/site'

/** The author's name, linked to the portfolio. Keeps the referrer, so the portfolio can see who came from here. */
export function AuthorLink() {
    return (
        <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="author noopener"
            className="font-medium text-ink underline decoration-rule underline-offset-4 hover:decoration-ink"
        >
            Atharv Singh
        </a>
    )
}
