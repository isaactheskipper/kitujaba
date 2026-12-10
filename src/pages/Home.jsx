import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, MessageCircle, PackageCheck } from 'lucide-react';
import { motion } from 'motion/react';
import HomeHero from '../components/HomeHero';
import ProductCard from '../components/ProductCard';
import MotionReveal from '../components/MotionReveal';
import { flavours } from '../data/flavours';
import { productById } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';
import { buildSingleProductUrl } from '../utils/whatsapp';
import usePageMeta from '../hooks/usePageMeta';

const LIFESTYLE_IMAGES = {
  harvest: {
    // Supplied Kitu Jaba product photography: the three real bottles on a
    // reflective outdoor table. The 4:5 frame crops in on the range.
    src: assetUrl('/images/products/all-flavours.jpg'),
    alt: 'Three Kitu Jaba bottles — Passion Mojito, Pineapple Mint and Cocktail — photographed together on a reflective outdoor table',
    width: 1170,
    height: 1022,
  },
};

const PRINCIPLES = [
  {
    index: '01',
    title: 'The range stays short',
    copy: 'Three flavours, each with a single colour and a single job on the shelf. A small range is easier to keep consistent and easier to reorder.',
  },
  {
    index: '02',
    title: 'The shelf does the talking',
    copy: 'The supplied bottle photography leads. Type, colour and motion stay out of its way so the product reads from across the room.',
  },
  {
    index: '03',
    title: 'Ordering stays human',
    copy: 'WhatsApp leads, then a demonstration checkout — so a real brand can talk to its customers before any payments are connected.',
  },
];

export default function Home() {
  usePageMeta(
    'Kitu Jaba — concept storefront for a Kenyan botanical beverage brand',
    'Kitu Jaba is a proposed online store for a Kenyan botanical beverage brand: three publicly identified flavours, a scroll-driven journey, a demonstration catalogue and a WhatsApp order desk.',
  );

  const leadProduct = productById[flavours[0].productId];

  return (
    <>
      <HomeHero />

      <section
        id="featured-range"
        className="section home-shop"
        aria-labelledby="home-shop-heading"
      >
        <div className="wrap">
          <div className="section-head">
            <MotionReveal>
              <p className="eyebrow">Take one home</p>
              <h2 id="home-shop-heading" className="display display-lg section-head__title">
                The three bottles, ready to order.
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.08}>
              <p className="section-head__aside">
                Every price below is a demonstration figure for the concept storefront.
              </p>
            </MotionReveal>
          </div>

          <div className="product-grid">
            {flavours.map((flavour, index) => (
              <ProductCard key={flavour.id} product={productById[flavour.productId]} index={index} />
            ))}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link to="/shop" className="btn btn--ghost">
              See the whole concept range
              <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="brand-heading">
        <div className="wrap split">
          <motion.div
            className="split__media"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={LIFESTYLE_IMAGES.harvest.src}
              sizes="(max-width: 1023px) 100vw, 50vw"
              alt={LIFESTYLE_IMAGES.harvest.alt}
              width={LIFESTYLE_IMAGES.harvest.width}
              height={LIFESTYLE_IMAGES.harvest.height}
              loading="lazy"
              decoding="async"
            />
          </motion.div>
          <motion.div
            className="split__body"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <p className="eyebrow eyebrow--inverse">What the brand could be</p>
            <h2 id="brand-heading" className="display display-md" style={{ color: 'var(--ivory-50)' }}>
              A bottle that belongs on the Kenyan table.
            </h2>
            <p className="copy copy--inverse">
              {siteConfig.brandName} is proposed as a short, confident range of botanical drinks
              bottled for everyday tables — the shop, the office, the family cooler. The concept
              leads with colour and restraint so the product reads from across the room.
            </p>
            <div className="split__points">
              <div className="split__point">
                <span className="split__point-icon" aria-hidden="true">
                  <Leaf size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="split__point-title">A short, readable range</p>
                  <p className="split__point-copy">
                    Three flavours, three colours, one shelf. Each bottle carries a single flavour
                    name and a single label colour.
                  </p>
                </div>
              </div>
              <div className="split__point">
                <span className="split__point-icon" aria-hidden="true">
                  <PackageCheck size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="split__point-title">Priced and packed for real orders</p>
                  <p className="split__point-copy">
                    The cart and checkout are wired end to end so a verified catalogue can drop in
                    without a rebuild.
                  </p>
                </div>
              </div>
              <div className="split__point">
                <span className="split__point-icon" aria-hidden="true">
                  <MessageCircle size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="split__point-title">A human order desk</p>
                  <p className="split__point-copy">
                    WhatsApp ordering is available from every product card, product page and the
                    cart.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <Link to="/our-story" className="btn btn--ghost-inverse">
                Read the proposed story
                <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="editorial-heading">
        <div className="wrap">
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow--inverse">What holds the range together</p>
            <h2 id="editorial-heading" className="display display-lg section-head__title">
              Three ideas that hold the range together.
            </h2>
          </motion.div>

          <div className="editorial-grid">
            {PRINCIPLES.map((principle, index) => (
              <motion.article
                key={principle.index}
                className="editorial-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
              >
                <p className="editorial-card__index">{principle.index}</p>
                <h3 className="editorial-card__title">{principle.title}</h3>
                <p className="editorial-card__copy">{principle.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="closing-heading">
        <div className="wrap closing__inner">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow--inverse">Ready when the brand is</p>
            <h2 id="closing-heading" className="display display-lg closing__title">
              Put the range in front of people.
            </h2>
            <p className="lede lede--inverse" style={{ marginTop: '1rem' }}>
              The concept is complete end to end: catalogue, cart, checkout, order desk and
              storytelling. Swap in verified products and the site is ready to trade.
            </p>
            <div className="closing__actions">
              <Link to="/shop" className="btn btn--lime">
                Open the shop
                <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
              <a
                className="btn btn--ghost-inverse"
                href={buildSingleProductUrl(leadProduct, 1)}
                target="_blank"
                rel="noreferrer noopener"
              >
                <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
                Order {leadProduct.flavourName} on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            className="closing__panel"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <p className="eyebrow eyebrow--inverse">What remains to be verified</p>
            <ul className="stack">
              <li className="micro micro--inverse">• Recipes, volume and nutrition</li>
              <li className="micro micro--inverse">• Prices, delivery fee and coverage</li>
              <li className="micro micro--inverse">• Business phone number and email</li>
              <li className="micro micro--inverse">• Payment provider and order storage</li>
            </ul>
            <p className="micro micro--inverse">
              Everything in this list is deliberately marked in the interface so nobody mistakes the
              concept for a live shop.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
