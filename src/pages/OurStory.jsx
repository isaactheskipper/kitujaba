import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';
import usePageMeta from '../hooks/usePageMeta';

export default function OurStory() {
  usePageMeta(
    'Our story (proposed) — Kitu Jaba',
    'A proposed brand narrative for Kitu Jaba, presented as a concept awaiting brand approval.',
  );

  return (
    <>
      <section className="story-hero">
        <div className="wrap story-hero__inner">
          <div>
            <p className="eyebrow eyebrow--inverse">Proposed narrative</p>
            <h1 className="display display-xl story-hero__title" style={{ marginTop: '1rem' }}>
              A short range for a long table.
            </h1>
          </div>
          <div className="concept-note concept-note--inverse">
            <span>
              This story is a <strong>concept written for this proposal</strong>. Kitu Jaba has not
              supplied a history, founders or manufacturing details, so none are invented here.
              Every line below is a proposal awaiting brand approval.
            </span>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="story-intro">
        <div className="story-block">
          <p className="story-block__label">The proposal</p>
          <div className="story-block__body">
            <p className="story-quote">
              “Kitu Jaba” would be the kind of label a Kenyan table already knows — one you reach
              for without thinking, and one you notice when it is gone.
            </p>
            <p className="copy">
              The proposed idea is deliberately narrow. Three bottles, three colours, one shelf. Each
              one is named for a single idea rather than a long tasting note, so the range reads at a
              glance from across a crowded table, and so a customer only has to remember one word to
              reorder the one they liked.
            </p>
            <p className="copy">
              The storefront that accompanies this proposal is built around the same discipline. The
              flavour journey on the home page is the centrepiece: scrolling moves the customer
              through the range the way they would move through a shelf, with the bottle always in
              front of them and the colour of the room changing with it.
            </p>
          </div>
        </div>

        <div className="story-block">
          <p className="story-block__label">The range, as photographed</p>
          <div className="story-block__body">
            <figure className="story-range">
              <img
                src={assetUrl('/images/products/all-flavours.jpg')}
                alt="The three Kitu Jaba bottles — Passion Mojito, Pineapple Mint and Cocktail — photographed together on a reflective table"
                width={1170}
                height={1022}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="story-range__caption">
                Supplied product photography. The image shows the range; it does not confirm
                packaging, recipes or availability.
              </figcaption>
            </figure>
            <p className="copy">
              Cocktail, Passion Mojito and Pineapple Mint are the three flavours shown in the
              supplied Kitu Jaba photography. The concept keeps them together as one range, with the
              colour of each bottle doing most of the work.
            </p>
          </div>
        </div>

        <div className="story-block">
          <p className="story-block__label">Where it comes from</p>
          <div className="story-block__body">
            <div className="story-media">
              <img
                src={assetUrl('/images/photo-f88548867-780x975.webp')}
                alt="Tea pickers gathering leaves on a hillside in the Nandi Hills, Kenya"
                width={780}
                height={975}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="copy">
              Kenya grows an extraordinary spread of plants that end up in drinks, pantry jars and
              kitchens across the country. The proposed brand sits with that domestic reality rather
              than above it: a beverage that is grown, picked and bottled within one country, and
              sold to the people who live there.
            </p>
            <p className="copy">
              The photography in this proposal is licensed material from the Kenyan
              highlands, used to show the editorial shape of the site. Once the brand approves a
              direction, these frames are replaced with Kitu Jaba's own photography of its own
              supply chain.
            </p>
          </div>
        </div>

        <div className="story-block">
          <p className="story-block__label">What the brand would stand for</p>
          <div className="story-block__body">
            <div className="principle-grid">
              <article className="principle">
                <p className="principle__index">01</p>
                <h3 className="principle__title">Plain labels</h3>
                <p className="micro">
                  One word, one colour, no claims the brand cannot yet prove.
                </p>
              </article>
              <article className="principle">
                <p className="principle__index">02</p>
                <h3 className="principle__title">Local shelf</h3>
                <p className="micro">
                  A range sized for Kenyan kitchens, kiosks and small retailers.
                </p>
              </article>
              <article className="principle">
                <p className="principle__index">03</p>
                <h3 className="principle__title">Human ordering</h3>
                <p className="micro">
                  WhatsApp first, checkout second — with a real person at the end of it.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="story-cta">
        <div className="wrap" style={{ maxWidth: '720px' }}>
          <p className="eyebrow eyebrow--inverse">Next step</p>
          <h2 id="story-cta" className="display display-md" style={{ color: 'var(--ivory-50)' }}>
            Approve the direction, then we swap in the real story.
          </h2>
          <p className="copy copy--inverse" style={{ marginTop: '1rem' }}>
            Everything in this proposal is structured so the brand’s own words, product names and
            prices can drop in without touching the layout or the animation system.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn--lime">
              See the concept range
              <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--ghost-inverse">
              Talk through the proposal
            </Link>
          </div>
          <p className="micro micro--inverse" style={{ marginTop: '1.5rem' }}>
            {siteConfig.conceptStatus}
          </p>
        </div>
      </section>
    </>
  );
}
