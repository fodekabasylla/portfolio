import Script from 'next/script';

// Google Analytics reste inactif tant que NEXT_PUBLIC_GA_ID n'est pas défini.
// Aucun script tiers n'est chargé sans cette variable d'environnement.
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  if (!gaId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
