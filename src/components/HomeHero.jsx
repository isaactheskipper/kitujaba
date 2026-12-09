import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { flavours } from '../data/flavours';
import { assetUrl } from '../utils/assetUrl';
import useScrollFlavourScene from '../hooks/useScrollFlavourScene';

/*
 * The homepage's "01 — Cocktail of three" section.
 *
 * One continuous scroll section holds one pinned scene. The scene is a single
 * frame: one ground, one oversized word, one main bottle, one copy block and
 * one flavour line. The section is three screens tall so the scroll has room
 * for three flavour steps; the scene itself never moves from its place on the
 * screen.
 *
 * Scrolling is scrubbed continuously rather than switched at a threshold. One
 * passive listener reads the scroll position once a frame and writes a small
 * set of weights to the scene. The ground, the bottle, the word, the small
 * bottles and the copy all read those same weights, so they crossfade together
 * as one scene and the same position maps to the same frame whether the reader
 * scrolls slowly, quickly or backwards.
 *
 * Every flavour layer is mounted at once and every bottle image is eager, so a
 * change can never show an empty frame while an image decodes. Each layer also
 * gets a tiny vertical drift and scale as it enters or leaves, which keeps the
 * crossfade feeling physical without moving the scene itself.
 *
 * Under `prefers-reduced-motion: reduce`, the scene is not pinned: the three
 * flavours are laid out as three still posters in normal flow, each with its
 * own ground, word, bottle and copy.
 */
const HERO_EASE = [0.22, 1, 0.36, 1];

/** The Cocktail field keeps the deep hero ground from the original artwork. */
const HERO_BG = {
  cocktail: 'var(--burgundy-950)',
  'passion-mojito': 'var(--lime-400)',
  'pineapple-mint': 'var(--ivory-50)',
};

const MINI_FLOAT_LEFT = [-6, 6];
const MINI_FLOAT_RIGHT = [-8, 8];

const RANGE_IMAGE = {
  src: assetUrl('/images/products/all-flavours.jpg'),
  alt: 'The three Kitu Jaba bottles — Passion Mojito, Pineapple Mint and Cocktail — photographed together on a reflective table',
  width: 1170,
  height: 1022,
};

const HERO_LEDE = {
  cocktail:
    'A deep crimson pour and the loudest colour on the table. The bottle is real; the prices, packaging and recipes are part of the concept.',
  'passion-mojito':
    'A warm amber pour with a name that points to passion fruit and mint. The bottle is real; the prices and packaging are part of the concept.',
  'pineapple-mint':
    'A golden pour with a name that points to pineapple and mint. The bottle is real; the prices and packaging are part of the concept.',
};

/**
 * The two flavours that are not the one on screen. The small bottles have
 * always shown the other two of the range and linked to them, so they are
 * flavour-specific: they change with the scene rather than sitting still on
 * it.
 */
const OTHER_FLAVOURS = Object.fromEntries(
  flavours.map((flavour) => [
    flavour.id,
    flavours.filter((item) => item.id !== flavour.id),
  ])
);

/** Two-word names need a smaller display size so they stay a readable word. */
const isCompactName = (name) => name.includes(' ');

/** The decorative ground behind the bottle. */
function HeroGlow({ reduceMotion, delay = 0 }) {
  return (
    <>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__oval-wrap" aria-hidden="true">
        <motion.div
          className="hero__oval"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: HERO_EASE, delay }}
        />
      </div>
    </>
  );
}

/** The oversized flavour word, drifting across the frame. */
function HeroMega({ flavour, layer, delay = 0, reduceMotion }) {
  const track = [0, 1, 2, 3].map((copy) => <span key={copy}>{flavour.name}</span>);
  const className = `hero__mega${isCompactName(flavour.name) ? ' hero__mega--compact' : ''}`;

  if (layer === undefined) {
    // The still layout: one poster, one word, fading in with the poster.
    return (
      <motion.p
        className={className}
        style={{ color: flavour.text }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.9, ease: HERO_EASE, delay }}
        aria-hidden="true"
      >
        <span className="hero__mega-run">{track}</span>
      </motion.p>
    );
  }

  // The pinned layout: one word layer per flavour, all sharing the same place
  // on the screen and crossfading on the same scene weights as everything else.
  return (
    <p
      className={`${className} hero__swap hero__swap--text`}
      data-layer={layer}
      style={{ color: flavour.text }}
      aria-hidden="true"
    >
      <span className="hero__mega-run">{track}</span>
    </p>
  );
}

/** The main bottle, standing in the same place through every flavour. */
function HeroObject({ flavour, index, reduceMotion, delay = 0, entrance = false }) {
  const image = (
    <img
      className="hero__bottle"
      src={flavour.transparent}
      alt={flavour.transparentAlt}
      width={flavour.transparentWidth}
      height={flavour.transparentHeight}
      loading="eager"
      fetchPriority={index === 0 ? 'high' : undefined}
      decoding="async"
    />
  );

  return (
    <div className="hero__object">
      {/* The entrance rides on a wrapper: .hero__object owns the centring
          transform and .hero__bottle carries the CSS float, so neither
          transform is overwritten by the other. */}
      {entrance ? (
        <motion.div
          className="hero__float"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 1, ease: HERO_EASE, delay: delay + 0.1 }
          }
        >
          {image}
        </motion.div>
      ) : (
        <div className="hero__float">{image}</div>
      )}
      <span className="hero__object-tag" aria-hidden="true">
        {flavour.code} · {flavour.name}
      </span>
    </div>
  );
}

/** One of the two small bottles: the flavour that is not the one on screen. */
function HeroMini({ flavour, side, reduceMotion, delay = 0, entrance = false }) {
  const float = side === 'left' ? MINI_FLOAT_LEFT : MINI_FLOAT_RIGHT;
  const rotate = side === 'left' ? -9 : 8;

  return (
    <Link
      className={`hero__mini hero__mini--${side}`}
      to={`/product/${flavour.productId}`}
      aria-label={`View the concept ${flavour.name} product`}
    >
      <motion.span
        className="hero__mini-float"
        initial={{ y: reduceMotion ? 0 : float[0] }}
        animate={reduceMotion ? { y: 0 } : { y: float }}
        transition={{
          duration: side === 'left' ? 7 : 8,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
      >
        <motion.img
          src={flavour.cutout}
          alt=""
          width={flavour.cutoutWidth}
          height={flavour.cutoutHeight}
          loading="lazy"
          decoding="async"
          initial={
            entrance ? { opacity: 0, y: 40, rotate: side === 'left' ? -12 : 12 } : false
          }
          animate={{ opacity: 1, y: 0, rotate }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, ease: HERO_EASE, delay: delay + (side === 'left' ? 0.2 : 0.3) }
          }
        />
      </motion.span>
    </Link>
  );
}

/** The flavour line, the lede, the two buttons and the fine print. */
function HeroCopyBody({ flavour, index, onJump }) {
  const next = flavours[index + 1];
  const isLast = !next;

  return (
    <>
      <p className="hero__flavour-line">
        <span className="hero__flavour-number">{String(index + 1).padStart(2, '0')}</span>
        {flavour.name}
        <span className="hero__flavour-of">of three</span>
      </p>
      <p className="hero__lede">{HERO_LEDE[flavour.id]}</p>
      <div className="hero__actions">
        <Link to="/shop" className="btn btn--primary">
          Shop the range
          <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
        {isLast ? (
          <a href="#featured-range" className="btn btn--ghost-inverse">
            <ArrowDown className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            See the range
          </a>
        ) : (
          <a
            href={`#flavour-${next.id}`}
            className="btn btn--ghost-inverse"
            onClick={
              onJump
                ? (event) => {
                    event.preventDefault();
                    onJump(index + 1);
                  }
                : undefined
            }
          >
            <ArrowDown className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            Walk the flavours
          </a>
        )}
      </div>
      <p className="hero__fineprint">
        Three publicly identified flavours. Prices, ingredients and delivery are
        demonstration-only.
      </p>
    </>
  );
}

/** The full range, photographed. It is shared: it does not change with the flavour. */
function HeroLineup({ reduceMotion, delay = 0 }) {
  return (
    <motion.figure
      className="hero__lineup"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.8, ease: HERO_EASE, delay }
      }
    >
      <img
        src={RANGE_IMAGE.src}
        alt={RANGE_IMAGE.alt}
        width={RANGE_IMAGE.width}
        height={RANGE_IMAGE.height}
        loading="lazy"
        decoding="async"
      />
      <figcaption>The full range, as photographed</figcaption>
    </motion.figure>
  );
}

/** The flavour band: the three flavours and the way on to the full journey. */
function HeroBand({ activeId, onJump, reduceMotion, delay = 0 }) {
  return (
    <motion.div
      className="hero__band"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.8, ease: HERO_EASE, delay }
      }
    >
      <div className="wrap hero__flavours">
        <nav className="hero__flavour-list" aria-label="The three flavours">
          {flavours.map((item, itemIndex) => (
            <a
              className="hero__flavour"
              href={`#flavour-${item.id}`}
              key={item.id}
              aria-current={item.id === activeId ? 'true' : undefined}
              onClick={
                onJump
                  ? (event) => {
                      event.preventDefault();
                      onJump(itemIndex);
                    }
                  : undefined
              }
            >
              <span className="hero__flavour-index">0{itemIndex + 1}</span>
              <span className="hero__flavour-name">{item.name}</span>
              <span
                className="hero__flavour-swatch"
                style={{ '--swatch': item.background }}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
        <Link to="/flavours" className="hero__jump">
          The full flavour journey
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}

/**
 * One still poster. This is the layout a phone, a tablet and a reader who
 * asked for reduced motion get: three flavours in normal flow, each with its
 * own ground, word, bottle and copy.
 */
function HeroStop({ flavour, index, reduceMotion }) {
  const [left, right] = OTHER_FLAVOURS[flavour.id];
  const delay = index * 0.08;

  return (
    <article
      className={`hero__stop hero__stop--${flavour.id}`}
      id={`flavour-${flavour.id}`}
      aria-label={`${flavour.code} — ${flavour.name}`}
      style={{
        '--hero-bg': HERO_BG[flavour.id],
        '--hero-ink': flavour.text,
        '--hero-accent': flavour.accent,
      }}
    >
      <HeroGlow reduceMotion={reduceMotion} delay={delay} />

      <div className="wrap hero__stage">
        <div className="hero__topline">
          <p className="eyebrow eyebrow--inverse">Kitu Jaba · Concept storefront</p>
          <p className="hero__edition">Three flavours · supplied photography · demo shop</p>
        </div>

        <div className="hero__mega-wrap">
          <HeroMega flavour={flavour} delay={delay} reduceMotion={reduceMotion} />
        </div>

        <div className="hero__visual">
          <HeroMini flavour={left} side="left" reduceMotion={reduceMotion} delay={delay} entrance />
          <HeroObject flavour={flavour} index={index} reduceMotion={reduceMotion} delay={delay} entrance />
          <HeroMini flavour={right} side="right" reduceMotion={reduceMotion} delay={delay} entrance />
        </div>

        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, ease: HERO_EASE, delay: delay + 0.4 }
          }
        >
          <HeroCopyBody flavour={flavour} index={index} />
        </motion.div>

        <HeroLineup reduceMotion={reduceMotion} delay={delay + 0.5} />
      </div>

      {index === 0 ? <HeroBand activeId={flavour.id} reduceMotion={reduceMotion} delay={0.6} /> : null}
    </article>
  );
}

/**
 * The pinned scene. Every layer of the frame is mounted once. The stylesheet
 * crossfades them from the shared scroll weights written to `.hero__scene`, so
 * the ground, the bottle, the word and the copy always agree.
 */
function HeroScene({ flavour, index, reduceMotion, onJump }) {
  return (
    <div
      className="hero__scene"
      style={{
        '--hero-bg': HERO_BG[flavour.id],
        '--hero-ink': flavour.text,
        '--hero-accent': flavour.accent,
      }}
    >
      {/* The ground: one colour field per flavour. They crossfade on the same
          weights as the bottle and the copy, so the whole frame moves together
          and the scene is never briefly empty. */}
      {flavours.map((item, itemIndex) => (
        <div
          key={`ground-${item.id}`}
          className="hero__ground"
          data-layer={itemIndex}
          style={{
            '--hero-bg': HERO_BG[item.id],
            '--hero-ink': item.text,
          }}
          aria-hidden="true"
        >
          <div className="hero__glow" />
          <div className="hero__oval-wrap">
            <div className="hero__oval" />
          </div>
        </div>
      ))}

      <div className="wrap hero__stage">
        <div className="hero__topline">
          <p className="eyebrow eyebrow--inverse">Kitu Jaba · Concept storefront</p>
          <p className="hero__edition">Three flavours · supplied photography · demo shop</p>
        </div>

        {/* The oversized word: one layer per flavour, all sharing the same
            place on the screen. */}
        <div className="hero__mega-wrap">
          {flavours.map((item, itemIndex) => (
            <HeroMega
              key={item.id}
              flavour={item}
              layer={itemIndex}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <div className="hero__visual">
          {/* The small bottles: the other two flavours, so they change with
              the scene and keep pointing at the rest of the range. */}
          {flavours.map((item, itemIndex) => (
            <div
              key={`left-${item.id}`}
              className="hero__mini-layer hero__swap"
              data-layer={itemIndex}
              style={{ '--hero-ink': item.text, '--hero-accent': item.accent }}
              inert={itemIndex !== index}
            >
              <HeroMini flavour={OTHER_FLAVOURS[item.id][0]} side="left" reduceMotion={reduceMotion} />
            </div>
          ))}

          {/* The main bottle: one layer per flavour, all standing in the same
              place on the screen. */}
          <div className="hero__bottle-stage">
            {flavours.map((item, itemIndex) => (
              <div
                key={item.id}
                className="hero__bottle-layer hero__swap"
                data-layer={itemIndex}
                style={{ '--hero-ink': item.text, '--hero-accent': item.accent }}
                aria-hidden={itemIndex === index ? undefined : 'true'}
              >
                <HeroObject flavour={item} index={itemIndex} reduceMotion={reduceMotion} />
              </div>
            ))}
          </div>

          {flavours.map((item, itemIndex) => (
            <div
              key={`right-${item.id}`}
              className="hero__mini-layer hero__swap"
              data-layer={itemIndex}
              style={{ '--hero-ink': item.text, '--hero-accent': item.accent }}
              inert={itemIndex !== index}
            >
              <HeroMini flavour={OTHER_FLAVOURS[item.id][1]} side="right" reduceMotion={reduceMotion} />
            </div>
          ))}
        </div>

        {/* The copy: one layer per flavour. The layers that are not on screen
            are inert, so their links stay out of the tab order and out of the
            accessibility tree until their flavour is the one on screen. */}
        {flavours.map((item, itemIndex) => (
          <div
            key={item.id}
            className="hero__copy hero__swap hero__swap--text"
            data-layer={itemIndex}
            style={{
              '--hero-bg': HERO_BG[item.id],
              '--hero-ink': item.text,
              '--hero-accent': item.accent,
            }}
            inert={itemIndex !== index}
          >
            <HeroCopyBody flavour={item} index={itemIndex} onJump={onJump} />
          </div>
        ))}

        <HeroLineup reduceMotion={reduceMotion} delay={0.3} />
      </div>

      <HeroBand activeId={flavour.id} onJump={onJump} reduceMotion={reduceMotion} delay={0.4} />
    </div>
  );
}

export default function HomeHero() {
  const reduceMotion = useReducedMotion();
  // Only an explicit reduced-motion preference gets the still posters. Phones
  // and tablets keep the same pinned, scroll-scrubbed scene as the desktop.
  const isStatic = Boolean(reduceMotion);

  const heroRef = useRef(null);

  // One shared scrubber drives the homepage scene: it writes continuous
  // weights to the scene element and tells us which flavour is on screen.
  const activeFlavour = useScrollFlavourScene({
    containerRef: heroRef,
    sceneSelector: '.hero__scene',
    prefix: 'hero',
    count: flavours.length,
    enabled: !isStatic,
  });

  // The jump: in the pinned scene the flavour band and the "walk the
  // flavours" button move the scroll to the middle of the chosen flavour's
  // step, because there is no longer a heading per flavour to scroll to.
  const jumpToFlavour = useCallback(
    (index) => {
      const hero = heroRef.current;
      if (!hero) return;
      const scene = hero.querySelector('.hero__scene');
      const sceneHeight = scene ? scene.getBoundingClientRect().height : window.innerHeight;
      const heroTop = hero.getBoundingClientRect().top + window.scrollY;
      const stickyTop = scene ? Number.parseFloat(window.getComputedStyle(scene).top) || 0 : 0;
      const travel = Math.max(1, hero.offsetHeight - sceneHeight);
      const target = heroTop - stickyTop + travel * ((index + 0.5) / flavours.length);
      window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
    },
    [reduceMotion]
  );

  const active = flavours[activeFlavour];

  return (
    <section
      className={`hero hero--stage ${isStatic ? 'hero--still' : 'hero--live'}`}
      aria-labelledby="hero-heading"
      ref={heroRef}
    >
      <h1 id="hero-heading" className="visually-hidden">
        Kitu Jaba — Cocktail, Passion Mojito and Pineapple Mint
      </h1>

      {isStatic ? (
        <div className="hero__stops">
          {flavours.map((flavour, index) => (
            <HeroStop key={flavour.id} flavour={flavour} index={index} reduceMotion={reduceMotion} />
          ))}
        </div>
      ) : (
        <HeroScene
          flavour={active}
          index={activeFlavour}
          reduceMotion={reduceMotion}
          onJump={jumpToFlavour}
        />
      )}
    </section>
  );
}
