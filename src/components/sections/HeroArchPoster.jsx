import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { ScrubVideo } from "../kit/ScrubVideo";
const EASE_TEXT = [0.25, 1, 0.5, 1];
const EASE_IN_OUT = [0.75, 0, 0.25, 1];
const EASE_OUT_EXPO = [0.6, 0, 0, 1];
const PANEL_HOLD = 1.05;
const PANEL_RISEN = 1.8;
const PANEL_TOTAL = 2.7;
const CLIP_FULL = `inset(0px 0px 0px 0px round 0px 0px 0px 0px)`;
const archClip = (e, t, n) => {
  const r = (e - n) / 2;
  const i = n / 2;
  return `inset(${t}px ${r}px 0px ${r}px round ${i}px ${i}px 0px 0px)`;
};
const Sunburst = ({ className }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((e) => (
      <line
        x1="20"
        y1="4"
        x2="20"
        y2="36"
        stroke="currentColor"
        strokeWidth="1"
        transform={`rotate(${e} 20 20)`}
        key={e}
      />
    ))}
  </svg>
);
/**
 * Full-screen hero. On first load a splash (title, script, labels) plays, then
 * an arch-shaped panel rises and opens to reveal the scroll-scrubbed video with
 * the big title, side labels, marquee and a magnetic "Enquire" button.
 */
const HeroArchPosterInner = ({
  title = `Villa Solenne`,
  script = `Sitges`,
  scriptLogo = ``,
  labelLeft = `A place`,
  labelRight = `to return to`,
  marquee = [`By day`, `By night`],
  imageSrc = `https://images.pexels.com/photos/35495060/pexels-photo-35495060.jpeg?auto=compress&cs=tinysrgb&w=1920`,
  imageAlt = ``,
  cta = {
    text: `Book a stay`,
    href: `#contact`,
  },
  intro = true,
  introDelay = 0,
}) => {
  const reduceMotion = useReducedMotion();
  const playIntro = intro && !reduceMotion;
  const [introDone, setIntroDone] = useState(!playIntro);
  const [viewport] = useState(() => {
    const e = typeof window > `u` ? 1440 : window.innerWidth;
    const t = typeof window > `u` ? 900 : window.innerHeight;
    const n = e >= 880;
    return {
      W: e,
      H: t,
      start: e * (n ? 0.26 : 0.5),
      risen: e * (n ? 0.34 : 0.64),
      gap: e * (n ? 0.02 : 0.035),
    };
  });
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();
  const heroProgress = useTransform(scrollY, (e) =>
    Math.min(1, Math.max(0, e / viewport.H)),
  );
  const imageY = useTransform(heroProgress, [0, 0.5], [`0%`, `-8%`]);
  const contentY = useTransform(heroProgress, [0, 0.4], [`0vh`, `-80vh`]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const ctaX = useSpring(pointerX, {
    stiffness: 180,
    damping: 18,
  });
  const ctaY = useSpring(pointerY, {
    stiffness: 180,
    damping: 18,
  });
  const titleWords = title.split(/\s+/).filter(Boolean);
  const longestWord = Math.max(1, ...titleWords.map((e) => e.length));
  const fitVars = {
    "--fit": `${150 / longestWord}vw`,
    "--fit-lg": `${110 / longestWord}vw`,
  };
  const wordOffsets = titleWords.map(
    (e, t) => titleWords.slice(0, t).join(``).length,
  );
  // The big title waits until the arch has opened, so nothing is ever
  // half-drawn inside the small arch (that read as a glitch).
  const titleDelay = playIntro ? introDelay + PANEL_RISEN + 0.5 : introDelay;
  const scriptDelay = playIntro
    ? titleDelay + titleWords.join(``).length * 0.025 + 0.35
    : introDelay + titleWords.join(``).length * 0.03 + 0.4;
  const detailsDelay = playIntro ? scriptDelay + 0.5 : scriptDelay + 0.2;
  const marqueeItems = marquee.length ? marquee : [``];
  const { W: vw, H: vh } = viewport;
  const clipStartTop = vh * 1.04;
  const clipRisenTop = vh * 0.2;
  const clipOpenTop = -vh * 0.45;
  const clipOpenWidth = vw * 1.6;
  const clipFrames = (e) => [
    archClip(vw, clipStartTop - e, viewport.start + e * 2),
    archClip(vw, clipStartTop - e, viewport.start + e * 2),
    archClip(vw, clipRisenTop - e, viewport.risen + e * 2),
    archClip(vw, clipOpenTop - e, clipOpenWidth + e * 2),
  ];
  const panelTiming = {
    duration: PANEL_TOTAL,
    delay: introDelay,
    times: [0, PANEL_HOLD / PANEL_TOTAL, PANEL_RISEN / PANEL_TOTAL, 1],
    ease: [`linear`, EASE_IN_OUT, EASE_OUT_EXPO],
  };
  const onPointerMove = (e) => {
    if (reduceMotion) {
      return;
    }
    const t = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - t.left - t.width / 2) * 0.3);
    pointerY.set((e.clientY - t.top - t.height / 2) * 0.3);
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };
  const splitLetters = (e, t, n) =>
    Array.from(e).map((e, i) => (
      <motion.div
        className="inline-block whitespace-pre"
        initial={{
          y: `105%`,
        }}
        animate={{
          y: `0%`,
        }}
        transition={{
          duration: 0.6,
          ease: EASE_TEXT,
          delay: introDelay + t + i * n,
        }}
        key={i}
      >
        {e}
      </motion.div>
    ));
  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="sticky top-0 z-[-1] h-svh bg-deep text-deep-foreground"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {!introDone && (
          <motion.div
            aria-hidden="true"
            initial={{
              opacity: 1,
            }}
            animate={{
              opacity: 0,
            }}
            transition={{
              duration: 0.5,
              delay: introDelay + PANEL_RISEN + 0.1,
            }}
            className="hero-splash pointer-events-none absolute inset-0"
          >
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
                delay: introDelay + 0.1,
              }}
              className="absolute inset-[0.75rem] rounded-[1.25rem] border border-deep-foreground/10 lg:inset-[1rem]"
            />
            <motion.div
              initial={{
                opacity: 0,
                rotate: -45,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
              }}
              transition={{
                duration: 0.8,
                ease: EASE_TEXT,
                delay: introDelay + 0.2,
              }}
              className="absolute left-1/2 top-[2rem] -ml-[0.875rem] size-[1.75rem] lg:top-[2.5rem]"
            >
              <Sunburst className="size-full" />
            </motion.div>
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center">
              {labelLeft && (
                <div className="absolute right-[calc(50%+clamp(8rem,16vw,15rem))] hidden overflow-hidden whitespace-nowrap text-[length:var(--text-label)] uppercase tracking-[0.6em] lg:block">
                  {splitLetters(labelLeft, 0.35, 0.04)}
                </div>
              )}
              <div className="relative flex flex-col items-center">
                <div
                  style={fitVars}
                  className="w-min text-center font-[family-name:var(--font-heading)] text-[length:min(clamp(1.625rem,4.4vw,4rem),var(--fit))] uppercase leading-[0.86] tracking-[-0.02em]"
                >
                  {titleWords.flatMap((e, t) => [
                    <div
                      className="inline-block overflow-hidden whitespace-nowrap pb-[0.04em] align-top"
                      key={t}
                    >
                      {splitLetters(e, 0.2 + t * 0.12, 0.025)}
                    </div>,
                    t < titleWords.length - 1 ? ` ` : null,
                  ])}
                </div>
                {scriptLogo ? (
                  <motion.img
                    src={scriptLogo}
                    alt=""
                    initial={{
                      clipPath: `inset(0% 100% 0% 0%)`,
                    }}
                    animate={{
                      clipPath: `inset(0% 0% 0% 0%)`,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: EASE_IN_OUT,
                      delay: introDelay + 0.55,
                    }}
                    className="hero-logo"
                  />
                ) : script && (
                  <motion.p
                    initial={{
                      clipPath: `inset(-30% 140% -30% -40%)`,
                    }}
                    animate={{
                      clipPath: `inset(-30% -40% -30% -40%)`,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: EASE_IN_OUT,
                      delay: introDelay + 0.55,
                    }}
                    className="hero-byline mt-[0.1em] self-center -rotate-6 whitespace-nowrap font-[family-name:var(--font-script)] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-none normal-case"
                  >
                    {script}
                  </motion.p>
                )}
                <div className="absolute top-[calc(100%+clamp(4rem,12vh,7rem))] h-[3.75rem] w-px bg-deep-foreground/15">
                  <motion.div
                    initial={{
                      scaleY: 0,
                    }}
                    animate={{
                      scaleY: 1,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: EASE_IN_OUT,
                      delay: introDelay + 0.3,
                    }}
                    className="h-full w-full origin-top bg-deep-foreground/70"
                  />
                </div>
              </div>
              {labelRight && (
                <div className="absolute left-[calc(50%+clamp(8rem,16vw,15rem))] hidden overflow-hidden whitespace-nowrap text-[length:var(--text-label)] uppercase tracking-[0.6em] lg:block">
                  {splitLetters(labelRight, 0.35, 0.04)}
                </div>
              )}
            </div>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
                delay: introDelay + 0.6,
              }}
              className="absolute inset-x-0 bottom-[2rem] flex flex-col items-center gap-1 text-center text-[0.5625rem] font-semibold uppercase tracking-[0.18em] lg:bottom-[2.5rem]"
            >
              <p>{title}</p>
              <p className="opacity-70">
                {[labelLeft, labelRight].filter(Boolean).join(` `)}
              </p>
            </motion.div>
          </motion.div>
        )}
        {!introDone && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{
                clipPath: clipFrames(viewport.gap)[0],
              }}
              animate={{
                clipPath: clipFrames(viewport.gap),
              }}
              transition={panelTiming}
              className="pointer-events-none absolute inset-0 bg-deep-foreground/20"
            />
            <motion.div
              aria-hidden="true"
              initial={{
                clipPath: clipFrames(viewport.gap - 1)[0],
              }}
              animate={{
                clipPath: clipFrames(viewport.gap - 1),
              }}
              transition={panelTiming}
              className="pointer-events-none absolute inset-0 bg-deep"
            />
          </>
        )}
        <motion.div
          initial={
            playIntro
              ? {
                  clipPath: clipFrames(0)[0],
                }
              : false
          }
          animate={
            introDone
              ? {
                  clipPath: CLIP_FULL,
                }
              : {
                  clipPath: clipFrames(0),
                }
          }
          transition={
            introDone
              ? {
                  duration: 0,
                }
              : panelTiming
          }
          onAnimationComplete={() => setIntroDone(true)}
          className="absolute inset-0 text-white"
        >
          <motion.div
            initial={
              playIntro
                ? {
                    scale: 0.8,
                    y: `-20vh`,
                  }
                : false
            }
            animate={{
              scale: [0.8, 0.8, 1],
              y: [`-20vh`, `-20vh`, `0vh`],
            }}
            transition={
              playIntro
                ? {
                    duration: PANEL_TOTAL,
                    delay: introDelay,
                    times: [0, PANEL_RISEN / PANEL_TOTAL, 1],
                    ease: [`linear`, EASE_OUT_EXPO],
                  }
                : {
                    duration: 0,
                  }
            }
            className="absolute inset-0 origin-bottom"
          >
            <ScrubVideo
              src={imageSrc}
              alt={imageAlt}
              progress={heroProgress}
              style={
                reduceMotion
                  ? undefined
                  : {
                      y: imageY,
                    }
              }
              className="absolute inset-x-0 top-0 h-[110%] w-full origin-[50%_75%] object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-[110%] bg-black/25" />
            <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/25 to-transparent" />
            <div className="absolute inset-x-0 top-full h-[10%] bg-black/25" />
          </motion.div>
          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                    y: contentY,
                  }
            }
            className="hero-content relative mx-auto flex h-full w-[var(--container)] flex-col items-center pt-[7.5rem] lg:pt-[clamp(4.5rem,9vh,7rem)]"
          >
            <div className="hero-sides relative grid w-full grid-cols-2 items-end justify-items-center gap-x-[1.5rem] gap-y-[2rem] lg:grid-cols-[1fr_auto_1fr] lg:gap-[4vw]">
              <div className="hero-side hero-side-left order-2 justify-self-start overflow-hidden lg:order-1 lg:justify-self-end lg:pb-[1.5em]">
                <motion.p
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                        }
                  }
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.9,
                    ease: `easeOut`,
                    delay: titleDelay + 0.3,
                  }}
                  className="font-[family-name:var(--font-heading)] text-[length:6vw] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
                >
                  {labelLeft}
                </motion.p>
              </div>
              <div className="relative order-1 col-span-2 flex flex-col items-center lg:order-2 lg:col-span-1">
                <h1
                  aria-label={title}
                  style={fitVars}
                  className="w-min text-center text-[length:min(25vw,var(--fit))] leading-[0.86] lg:text-[length:min(var(--text-display),var(--fit-lg))]"
                >
                  <div aria-hidden="true">
                    {titleWords.flatMap((e, t) => [
                      <div
                        className="inline-block overflow-hidden whitespace-nowrap pb-[0.04em] align-top"
                        key={t}
                      >
                        {Array.from(e).map((e, n) => (
                          <motion.div
                            className="inline-block whitespace-pre"
                            initial={
                              reduceMotion
                                ? false
                                : {
                                    y: `120%`,
                                  }
                            }
                            animate={{
                              y: `0%`,
                            }}
                            transition={{
                              duration: 0.7,
                              ease: EASE_TEXT,
                              delay: titleDelay + (wordOffsets[t] + n) * 0.025,
                            }}
                            key={n}
                          >
                            {e}
                          </motion.div>
                        ))}
                      </div>,
                      t < titleWords.length - 1 ? ` ` : null,
                    ])}
                  </div>
                </h1>
                {scriptLogo ? (
                  <motion.img
                    src={scriptLogo}
                    alt="Ananda Homes"
                    initial={
                      reduceMotion
                        ? false
                        : {
                            clipPath: `inset(0% 100% 0% 0%)`,
                            opacity: 0,
                          }
                    }
                    animate={{
                      clipPath: `inset(0% 0% 0% 0%)`,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: EASE_IN_OUT,
                      delay: scriptDelay,
                      opacity: { duration: 0.05, delay: scriptDelay },
                    }}
                    className="hero-logo"
                  />
                ) : script && (
                  <motion.p
                    aria-hidden="true"
                    initial={
                      reduceMotion
                        ? false
                        : {
                            clipPath: `inset(-30% 140% -30% -40%)`,
                            opacity: 0,
                          }
                    }
                    animate={{
                      clipPath: `inset(-30% -40% -30% -40%)`,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: EASE_IN_OUT,
                      delay: scriptDelay,
                      opacity: { duration: 0.05, delay: scriptDelay },
                    }}
                    className="hero-byline pointer-events-none mt-[0.1em] self-center whitespace-nowrap font-[family-name:var(--font-script)] text-[length:12.5vw] leading-none normal-case -rotate-6 lg:text-[length:calc(var(--text-display)*0.5)]"
                  >
                    {script}
                  </motion.p>
                )}
              </div>
              <div className="hero-side hero-side-right order-3 justify-self-end overflow-hidden lg:justify-self-start lg:pb-[1.5em]">
                <motion.p
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                        }
                  }
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.9,
                    ease: `easeOut`,
                    delay: titleDelay + 0.3,
                  }}
                  className="font-[family-name:var(--font-heading)] text-[length:6vw] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
                >
                  {labelRight}
                </motion.p>
              </div>
            </div>
            {marquee.length > 0 && (
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                      }
                }
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 0.8,
                  delay: detailsDelay,
                }}
                className="hero-marquee mt-[clamp(2.5rem,6vh,4rem)] w-[min(100%,22rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]"
              >
                <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
                  {[0, 1].map((e) => (
                    <div
                      aria-hidden={e === 1 ? true : undefined}
                      className="flex shrink-0"
                      key={e}
                    >
                      {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
                        (e, t) => (
                          <p
                            className="shrink-0 px-[1rem] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-80"
                            key={t}
                          >
                            {e}
                            {` ·`}
                          </p>
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
          {cta && (
            <motion.a
              href={cta.href}
              onMouseMove={onPointerMove}
              onMouseLeave={onPointerLeave}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                    }
              }
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
                ease: EASE_TEXT,
                delay: detailsDelay + 0.1,
              }}
              style={{
                x: ctaX,
                y: ctaY,
              }}
              className="hero-enquire group absolute bottom-[clamp(1.5rem,5vh,3rem)] left-1/2 -ml-[3.5rem] flex size-[7rem] items-center justify-center rounded-full"
            >
              <svg
                viewBox="0 0 112 112"
                fill="none"
                className="absolute inset-0 size-full -rotate-90"
              >
                <circle
                  cx="56"
                  cy="56"
                  r="55"
                  stroke="currentColor"
                  strokeOpacity={0.35}
                  strokeWidth={1}
                />
                <circle
                  cx="56"
                  cy="56"
                  r="55"
                  stroke="currentColor"
                  strokeWidth={1}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
                />
              </svg>
              <p className="relative max-w-[5rem] text-center text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)]">
                {cta.text}
              </p>
            </motion.a>
          )}
        </motion.div>
      </div>
    </section>
  );
};

/* Start the intro only once the fonts and the hero picture are ready (max 2.5s),
   so text never swaps font and the picture never pops in during the animation. */
const HeroArchPoster = (props) => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const go = () => alive && setReady(true);
    const fonts = typeof document !== `undefined` && document.fonts;
    const loads = [];
    if (fonts && fonts.load) {
      [
        `500 1em "Cormorant Garamond"`,
        `500 italic 1em "Cormorant Garamond"`,
        `400 1em "sloop-script-three"`,
        `400 1em "Manrope Variable"`,
      ].forEach((f) => loads.push(fonts.load(f).catch(() => null)));
    }
    if (props.imageSrc && !/\.(mp4|webm)(\?|$)/i.test(props.imageSrc)) {
      loads.push(
        new Promise((res) => {
          const img = new Image();
          img.onload = img.onerror = () => res();
          img.src = props.imageSrc;
          if (img.decode) img.decode().then(res, res);
        }),
      );
    }
    if (props.scriptLogo) {
      loads.push(
        new Promise((res) => {
          const img = new Image();
          img.onload = img.onerror = () => res();
          img.src = props.scriptLogo;
        }),
      );
    }
    Promise.all(loads).then(go);
    const t = setTimeout(go, 2500);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [props.imageSrc, props.scriptLogo]);
  if (!ready) {
    return (
      <section
        aria-label="Hero"
        className="sticky top-0 z-[-1] h-svh bg-deep text-deep-foreground"
      />
    );
  }
  return <HeroArchPosterInner {...props} />;
};
export default HeroArchPoster;
