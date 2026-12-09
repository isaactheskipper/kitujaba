import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { flavours } from '../data/flavours';
import { productById } from '../data/products';
import { formatKsh } from '../utils/currency';
import { buildSingleProductUrl } from '../utils/whatsapp';
import useScrollFlavourScene from '../hooks/useScrollFlavourScene';

/**
 * Continuous flavour journey for the Flavours page.
 *
 * One pinned scene holds three full-frame flavour layers. Scroll progress is
 * scrubbed continuously by the shared hook: the ground, bottle and copy all
 * read the same weights, so they crossfade as one scene. All three bottles are
 * mounted and eager, so a change can never show an empty frame.
 *
 * The flavour order, copy, prices, product links and WhatsApp actions come
 * straight from the existing data. Under `prefers-reduced-motion: reduce` the
 * scene is not pinned; the three flavours become a static list in normal flow.
 */

/** The artwork, copy and shopping actions for one flavour. Shared by both layouts. */
function FlavourDetails({ flavour }) {
  const product = productById[flavour.productId];

  return (
    <>
      <p className="eyebrow flavour-scene__code">{flavour.code}</p>
      <h3 className="display display-sm flavour-scene__name">{flavour.name}</h3>
      <p className="flavour-scene__description">{flavour.description}</p>
      <p className="showcase__price flavour-scene__price">
        {formatKsh(flavour.price)} <small>demo price</small>
      </p>
      <div className="showcase__actions flavour-scene__actions">
        <Link
          to={`/product/${product.id}`}
          className="btn btn--sm"
          style={{
            background: flavour.accent,
            color: flavour.background,
            borderColor: flavour.accent,
          }}
        >
          View {flavour.name}
          <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
        <a
          className="btn btn--ghost-inverse btn--sm"
          href={buildSingleProductUrl(product, 1)}
          target="_blank"
          rel="noreferrer noopener"
          style={{ color: flavour.text, borderColor: 'currentColor' }}
        >
          <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  );
}

export default function FlavorShowcase() {
  const reduceMotion = useReducedMotion();
  const isStatic = Boolean(reduceMotion);

  const scrollRef = useRef(null);
  const activeIndex = useScrollFlavourScene({
    containerRef: scrollRef,
    sceneSelector: '.flavour-scene',
    prefix: 'flavour',
    count: flavours.length,
    enabled: !isStatic,
  });

  const active = flavours[activeIndex];

  // The band buttons move the scroll to the middle of the chosen flavour's
  // step; the scene itself stays pinned under the header.
  const jumpToFlavour = useCallback(
    (index) => {
      const container = scrollRef.current;
      if (!container) return;
      const scene = container.querySelector('.flavour-scene');
      const sceneHeight = scene ? scene.getBoundingClientRect().height : window.innerHeight;
      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const stickyTop = scene
        ? Number.parseFloat(window.getComputedStyle(scene).top) || 0
        : 0;
      const travel = Math.max(1, container.offsetHeight - sceneHeight);
      const target = containerTop - stickyTop + travel * ((index + 0.5) / flavours.length);
      window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
    },
    [reduceMotion]
  );

  return (
    <section
      className={`section showcase-scroll-section flavour-stage${
        isStatic ? ' flavour-stage--still' : ''
      }`}
      id="flavour-journey"
      aria-labelledby="flavour-showcase-heading"
    >
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">The flavour journey</p>
          <h2 id="flavour-showcase-heading" className="display display-md section-head__title">
            The range, one bottle at a time.
          </h2>
        </div>
      </div>

      <div
        className={`flavour-scroll${isStatic ? ' flavour-scroll--still' : ''}`}
        ref={scrollRef}
      >
        {isStatic ? (
          <div className="wrap">
            <div className="showcase-static">
              {flavours.map((flavour) => (
                <article
                  key={flavour.id}
                  className={`showcase-static__item showcase-static__item--${flavour.id}`}
                >
                  <div className="showcase-static__copy">
                    <FlavourDetails flavour={flavour} />
                  </div>
                  <div className="showcase-static__visual">
                    <img
                      src={flavour.transparent}
                      alt={flavour.transparentAlt}
                      width={flavour.transparentWidth}
                      height={flavour.transparentHeight}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="flavour-scene"
            style={{
              '--flavour-bg': active.background,
              '--flavour-ink': active.text,
              '--flavour-accent': active.accent,
            }}
          >
            {/* Full-frame grounds: one per flavour, crossfading on the scene
                weights so the background changes with the bottle and copy. */}
            {flavours.map((flavour, index) => (
              <div
                key={`ground-${flavour.id}`}
                className="flavour-scene__ground"
                data-layer={index}
                style={{
                  '--layer-bg': flavour.background,
                  '--layer-bg-end': flavour.backgroundEnd,
                }}
                aria-hidden="true"
              />
            ))}

            <div className="wrap flavour-scene__stage">
              <div className="flavour-scene__copy-stack">
                {flavours.map((flavour, index) => (
                  <div
                    key={flavour.id}
                    className="flavour-scene__copy-layer"
                    data-layer={index}
                    inert={index !== activeIndex}
                    aria-hidden={index !== activeIndex}
                  >
                    <FlavourDetails flavour={flavour} />
                  </div>
                ))}
              </div>

              <div className="flavour-scene__visual-stack">
                {flavours.map((flavour, index) => (
                  <div
                    key={flavour.id}
                    className="flavour-scene__bottle-layer"
                    data-layer={index}
                    aria-hidden="true"
                  >
                    <img
                      src={flavour.transparent}
                      alt=""
                      width={flavour.transparentWidth}
                      height={flavour.transparentHeight}
                      loading="eager"
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="wrap flavour-scene__rail">
              <p className="showcase__hint">Scroll to travel the range</p>
              <div className="showcase__rail" role="group" aria-label="The three flavours">
                {flavours.map((flavour, index) => (
                  <button
                    key={flavour.id}
                    type="button"
                    className={`showcase__step${
                      index === activeIndex ? ' showcase__step--active' : ''
                    }`}
                    aria-label={`Show ${flavour.name}`}
                    aria-current={index === activeIndex ? 'true' : undefined}
                    onClick={() => jumpToFlavour(index)}
                  >
                    <span className="showcase__step-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="showcase__step-name">{flavour.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
