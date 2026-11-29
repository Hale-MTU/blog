// The script Plausible issues for hale.ngo. The landing page loads the same one, so
// the docs, the blog and the landing page are counted as one site.
const scriptSrc = 'https://plausible.io/js/pa-mQlcJwby1ZZcghxfwjsCX.js'

// Plausible's own snippet: queues calls made before the script arrives, then starts it.
const initScript =
  'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()'

/**
 * Plausible's snippet, for the <head>. The script counts client-side navigation by
 * itself and ignores localhost. What it records is in the website privacy notice,
 * hale.ngo/en/privacy/, which the footer links.
 */
export function PlausibleAnalytics() {
  return (
    <>
      <script async src={scriptSrc} />
      <script dangerouslySetInnerHTML={{ __html: initScript }} />
    </>
  )
}
