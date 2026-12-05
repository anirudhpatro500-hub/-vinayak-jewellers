import { sections } from '../data/products'
import ScrollReveal from '../components/ScrollReveal'
import ProductSection from '../components/ProductSection'
import CollectionBanner from '../components/CollectionBanner'
import BuybackPolicy from '../components/BuybackPolicy'
import CollectionGrid from '../components/CollectionGrid'
import TrustSection from '../components/TrustSection'
import MarketplaceSection from '../components/MarketplaceSection'
import Footer from '../components/Footer'

export default function Home({ shop }) {
  return (
    <>
      <main id="top">
        <ScrollReveal />
        <ProductSection id="trending" title="Trending Products" items={sections.trending} shop={shop} />
        <ProductSection title="Silver Earrings" items={sections.earrings} shop={shop} flush />
        <CollectionBanner />
        <ProductSection id="rings" title="Silver Rings" items={sections.rings} shop={shop} />
        <ProductSection title="Necklaces" items={sections.necklaces} shop={shop} flush />
        <BuybackPolicy />
        <ProductSection title="Bracelets" items={sections.bracelets} shop={shop} />
        <CollectionGrid />
        <TrustSection />
        <MarketplaceSection />
      </main>
      <Footer />
    </>
  )
}
