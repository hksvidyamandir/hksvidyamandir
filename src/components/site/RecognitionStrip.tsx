import gree from "@/assets/recognitions/gree.asset.json";
import cbse from "@/assets/recognitions/cbse.asset.json";
import microsoft from "@/assets/recognitions/microsoft.asset.json";
import fit from "@/assets/recognitions/fit-india.asset.json";

const recognitions = [
  { name: "GREE", image: gree.url },
  { name: "CBSE", image: cbse.url },
  { name: "Microsoft Showcase School", image: microsoft.url },
  { name: "Fit India", image: fit.url },
];

export function RecognitionStrip() {
  return <section className="recognition-strip" aria-labelledby="recognition-title">
    <div className="container-site recognition-inner">
      <div className="recognition-heading">
        <span className="home-kicker">Our recognitions</span>
        <h2 id="recognition-title">Accreditations &amp; recognition<sup className="ml-0.5 text-cta" aria-label="Note">*</sup></h2>
        <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">
          * Proposed / in progress for HKS Vidyamandir, Kengeri, carrying forward HKS Group of Institutions&apos; legacy since 2010.
        </p>
      </div>
      <ul className="recognition-logos">
        {recognitions.map(item => <li key={item.name}><div className="recognition-image"><img src={item.image} alt={`${item.name} logo`} loading="lazy" /></div></li>)}
      </ul>
    </div>
  </section>;
}
