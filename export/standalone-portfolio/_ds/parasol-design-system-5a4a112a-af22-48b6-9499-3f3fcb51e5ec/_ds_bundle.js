/* @ds-bundle: {"format":4,"namespace":"ParasolDesignSystem_5a4a11","components":[{"name":"Accent","sourcePath":"components/brand/Accent.jsx"},{"name":"Frame","sourcePath":"components/brand/Frame.jsx"},{"name":"GinghamField","sourcePath":"components/brand/GinghamField.jsx"},{"name":"Marquee","sourcePath":"components/brand/Marquee.jsx"},{"name":"MenuRow","sourcePath":"components/brand/MenuRow.jsx"},{"name":"StripeBand","sourcePath":"components/brand/StripeBand.jsx"},{"name":"StripeWipe","sourcePath":"components/brand/StripeWipe.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Notice","sourcePath":"components/core/Notice.jsx"},{"name":"PaperCard","sourcePath":"components/core/PaperCard.jsx"},{"name":"Rule","sourcePath":"components/core/Rule.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"ChoiceGroup","sourcePath":"components/forms/ChoiceGroup.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"}],"sourceHashes":{"components/brand/Accent.jsx":"dc7fceff25c3","components/brand/Frame.jsx":"60e6fd05c555","components/brand/GinghamField.jsx":"0e5cc0e94298","components/brand/Marquee.jsx":"41f1a8ecf707","components/brand/MenuRow.jsx":"e5da47d105c0","components/brand/StripeBand.jsx":"8ff88b48c4cf","components/brand/StripeWipe.jsx":"c70300d0bc78","components/core/Button.jsx":"9d703285b2b0","components/core/Eyebrow.jsx":"52716fc5169c","components/core/Notice.jsx":"c2f6e98258f6","components/core/PaperCard.jsx":"4efb8758afaa","components/core/Rule.jsx":"5fe22d062db7","components/core/SectionHeader.jsx":"5aa9ac8c9f58","components/core/TextLink.jsx":"343e57294102","components/forms/Checkbox.jsx":"a25c71d7bf3e","components/forms/ChoiceGroup.jsx":"54f2812e9dad","components/forms/Input.jsx":"09bc0e599e8c","components/forms/Select.jsx":"21bdc917372c","components/forms/Textarea.jsx":"7dfe3285d043","components/navigation/NavBar.jsx":"50401b8517ba","ui_kits/marketing_site/About.jsx":"9eb39a94a6a9","ui_kits/marketing_site/CaseStudy.jsx":"92f2f3ebd85f","ui_kits/marketing_site/ClientBand.jsx":"ea645b229175","ui_kits/marketing_site/FrontOfHouse.jsx":"acfa686590c4","ui_kits/marketing_site/Hero.jsx":"a6f7a021e3cc","ui_kits/marketing_site/Inquiry.jsx":"2adcba01de7b","ui_kits/marketing_site/Menu.jsx":"6b79b1bc5635","ui_kits/marketing_site/Process.jsx":"e6f52083d1ea","ui_kits/marketing_site/Site.jsx":"fe1a3f69a9bb","ui_kits/marketing_site/SiteFooter.jsx":"31452baecb9e","ui_kits/marketing_site/Testimonial.jsx":"d07d5c911b54","ui_kits/marketing_site/WhoFor.jsx":"a406fac06169","ui_kits/marketing_site/Work.jsx":"0d987ce8ef67","ui_kits/marketing_site/image-slot.js":"fff26d081c8d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ParasolDesignSystem_5a4a11 = window.ParasolDesignSystem_5a4a11 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Accent.jsx
try { (() => {
/* Instrument Serif Italic — the warm, personal register against the grotesk. ONE phrase per
   screen: the hero line, the "front of house" phrase, a pull quote. Never body, never labels,
   never a button. Optically ~6% larger than the grotesk beside it, since the serif reads small. */
function Accent({
  as = "span",
  size,
  tone,
  children,
  style,
  ...rest
}) {
  return React.createElement(as, {
    className: "accent",
    style: {
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      letterSpacing: "var(--track-accent)",
      fontSize: size === "xl" ? "var(--fs-accent-xl)" : size === "l" ? "var(--fs-accent-l)" : undefined,
      color: tone === "deep" ? "var(--text-display-on-deep)" : tone === "accent" ? "var(--text-accent)" : undefined,
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Accent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Accent.jsx", error: String((e && e.message) || e) }); }

// components/brand/GinghamField.jsx
try { (() => {
/* The quiet pattern: powder gingham on paper, 24px scale. Exactly one place per page —
   the inquiry section or the footer, never both, and never on the same screen as a stripe. */
function GinghamField({
  as = "div",
  children,
  style,
  ...rest
}) {
  return React.createElement(as, {
    className: "gingham-field",
    style,
    ...rest
  }, children);
}
Object.assign(__ds_scope, { GinghamField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/GinghamField.jsx", error: String((e && e.message) || e) }); }

// components/brand/Marquee.jsx
try { (() => {
/* Constant linear speed, tuned to the stripe rhythm. Never eased, never paused on hover. */
function Marquee({
  items = [],
  tone = "ink",
  duration,
  height,
  style,
  ...rest
}) {
  const color = tone === "paper" ? "var(--text-label-on-deep)" : tone === "deep" ? "var(--espresso)" : "var(--text-label)";
  const run = items.concat(items);
  return React.createElement("div", {
    style: {
      overflow: "hidden",
      width: "100%",
      height,
      display: "flex",
      alignItems: "center",
      ...style
    },
    ...rest
  }, React.createElement("div", {
    style: {
      display: "flex",
      flex: "0 0 auto",
      width: "max-content",
      gap: "var(--sp-6)",
      alignItems: "center",
      animation: "parasol-marquee " + (duration || "var(--marquee-dur)") + " linear infinite"
    }
  }, run.map((it, i) => React.createElement("span", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--sp-6)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      color,
      whiteSpace: "nowrap"
    }
  }, [it, React.createElement("span", {
    key: "d",
    "aria-hidden": "true",
    style: {
      width: "5px",
      height: "5px",
      background: "var(--ember)",
      opacity: 0.8
    }
  })]))));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/brand/MenuRow.jsx
try { (() => {
/* A menu line: name, leader dots, price. The dots are a repeating radial-gradient rather than a
   dotted border so they stay evenly spaced and vertically centred at any width. */
function MenuRow({
  name,
  price,
  note,
  includes,
  style,
  ...rest
}) {
  return React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      padding: "var(--sp-4) 0",
      borderBottom: "var(--hairline-soft)",
      ...style
    },
    ...rest
  }, [React.createElement("div", {
    key: "line",
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--sp-3)"
    }
  }, [React.createElement("span", {
    key: "n",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-s)",
      letterSpacing: "var(--track-display-s)",
      lineHeight: 1.1,
      flex: "0 1 auto"
    }
  }, name), React.createElement("span", {
    key: "l",
    "aria-hidden": "true",
    style: {
      flex: "1 1 auto",
      minWidth: "var(--sp-6)",
      height: "1px",
      alignSelf: "flex-end",
      marginBottom: "0.34em",
      backgroundImage: "radial-gradient(circle, var(--mocha-34) 0 1px, transparent 1.5px)",
      backgroundSize: "6px 3px",
      backgroundRepeat: "repeat-x",
      backgroundPosition: "left bottom"
    }
  }), price ? React.createElement("span", {
    key: "p",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-s)",
      letterSpacing: "var(--track-display-s)",
      lineHeight: 1.1,
      flex: "0 0 auto",
      whiteSpace: "nowrap"
    }
  }, price) : null]), note ? React.createElement("p", {
    key: "d",
    style: {
      margin: 0,
      maxWidth: "56ch",
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.5,
      color: "var(--text-body)"
    }
  }, note) : null, includes && includes.length ? React.createElement("p", {
    key: "i",
    style: {
      margin: 0,
      maxWidth: "62ch",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      lineHeight: 1.7,
      color: "var(--text-muted)"
    }
  }, includes.join(" · ")) : null]);
}
Object.assign(__ds_scope, { MenuRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/MenuRow.jsx", error: String((e && e.message) || e) }); }

// components/brand/StripeBand.jsx
try { (() => {
/* Flat run of the locked stripe — no scallop. Section divider, or the fill layer under a
   button label. Same 48px / 1:1 / buttermilk + paper as the awning, always. */
function StripeBand({
  height = "var(--sp-4)",
  style,
  ...rest
}) {
  return React.createElement("div", {
    "aria-hidden": "true",
    style: {
      height,
      width: "100%",
      backgroundImage: "var(--stripe-band)",
      backgroundSize: "calc(var(--stripe-w) * 2) 100%",
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { StripeBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StripeBand.jsx", error: String((e && e.message) || e) }); }

// components/brand/StripeWipe.jsx
try { (() => {
/* THE transition. A striped panel sweeps in from the left (staggered, power4.inOut, ~500ms) and
   clears to the right (~400ms). Stripes are only ever animated here — that is what keeps this
   legible as the transition rather than an effect. */
function StripeWipe({
  active = false,
  columnWidth = 48,
  onComplete,
  style
}) {
  const [count, setCount] = React.useState(16);
  const [pos, setPos] = React.useState(active ? "cover" : "left");
  React.useEffect(() => {
    const fit = () => setCount(Math.ceil(window.innerWidth / columnWidth) + 1);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [columnWidth]);
  /* 40ms per stripe as specified, capped so a wide viewport still sweeps in under half a second. */
  const step = Math.min(40, Math.round(480 / Math.max(count, 1)));
  React.useEffect(() => {
    let t;
    if (active) {
      setPos("cover");
      t = setTimeout(() => onComplete && onComplete(), 500 + count * step);
    } else {
      setPos(p => p === "cover" ? "right" : p);
      t = setTimeout(() => setPos("left"), 400 + count * step);
    }
    return () => clearTimeout(t);
  }, [active]);
  /* Each column scales from its own edge — a translate would only shift a column by its own
     width and leave the viewport covered. */
  const shown = pos === "cover";
  const dur = shown ? "var(--dur-wipe-out)" : "var(--dur-wipe-in)";
  return React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "fixed",
      inset: 0,
      zIndex: "var(--z-transition)",
      display: "flex",
      pointerEvents: shown ? "auto" : "none",
      ...style
    }
  }, Array.from({
    length: count
  }, (_, i) => React.createElement("span", {
    key: i,
    style: {
      flex: "1 1 0",
      background: i % 2 ? "var(--paper)" : "var(--buttermilk)",
      transform: shown ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: pos === "right" ? "right center" : "left center",
      transitionProperty: pos === "left" ? "none" : "transform",
      transitionDuration: dur,
      transitionTimingFunction: "var(--ease-power4-inout)",
      transitionDelay: pos === "left" ? "0ms" : i * step + "ms"
    }
  })));
}
Object.assign(__ds_scope, { StripeWipe });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StripeWipe.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
/* Label is grotesk caps and names its outcome. On hover the fill wipes in from the left in
   the house stripe (260ms); the label crossfades to espresso. No lift, no shadow. */
const BUTTON_SIZES = {
  m: {
    padding: "16px 30px",
    fontSize: "var(--fs-label)",
    letterSpacing: "var(--track-label)"
  },
  s: {
    padding: "11px 20px",
    fontSize: "var(--fs-label)",
    letterSpacing: "var(--track-label-tight)"
  }
};
function Button({
  variant = "primary",
  tone = "ink",
  size = "m",
  href,
  type = "button",
  disabled = false,
  full = false,
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const ink = tone === "ink";
  const striped = variant !== "ghost" && !disabled;
  const wiped = striped && hover;
  const skin = {
    primary: ink ? {
      background: "var(--espresso)",
      borderColor: "var(--espresso)",
      color: "var(--paper)"
    } : {
      background: "var(--paper)",
      borderColor: "var(--paper)",
      color: "var(--espresso)"
    },
    secondary: ink ? {
      background: "transparent",
      borderColor: "var(--espresso)",
      color: "var(--espresso)"
    } : {
      background: "transparent",
      borderColor: "var(--paper)",
      color: "var(--paper)"
    },
    ghost: ink ? {
      background: hover && !disabled ? "var(--state-hover-soft)" : "transparent",
      borderColor: "transparent",
      color: "var(--espresso)"
    } : {
      background: hover && !disabled ? "var(--paper-24)" : "transparent",
      borderColor: "transparent",
      color: "var(--paper)"
    }
  }[variant] || {};
  const css = {
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
    display: full ? "flex" : "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--sp-2)",
    width: full ? "100%" : "auto",
    textAlign: "center",
    whiteSpace: "nowrap",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--fw-label)",
    textTransform: "uppercase",
    lineHeight: "var(--lh-label)",
    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "var(--radius-2)",
    textDecoration: "none",
    backgroundImage: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    filter: press && !disabled ? "brightness(0.94)" : "none",
    outlineColor: ink ? "var(--focus-ring)" : "var(--focus-ring-on-deep)",
    /* filter ONLY. This button's tone and variant are flipped from scroll position when it sits in
       the nav, so a transitioned background-color or color would freeze at its over-hero value and
       render a paper label on the paper bar. The hover effect is carried by the stripe layer's
       transform, which is a literal and interpolates safely. */
    transitionProperty: "filter",
    transitionDuration: "var(--dur-btn)",
    transitionTimingFunction: "var(--ease-power2)",
    ...(BUTTON_SIZES[size] || BUTTON_SIZES.m),
    ...skin,
    color: wiped ? "var(--espresso)" : skin.color,
    ...style
  };
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onFocus: () => setHover(true),
    onBlur: () => setHover(false),
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  };
  const inner = [striped ? React.createElement("span", {
    key: "stripe",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "var(--stripe-band)",
      backgroundSize: "calc(var(--stripe-w) * 2) 100%",
      transform: wiped ? "translateX(0)" : "translateX(-101%)",
      transitionProperty: "transform",
      transitionDuration: "var(--dur-btn)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }) : null, React.createElement("span", {
    key: "label",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, children)];
  if (href && !disabled) return React.createElement("a", {
    href,
    onClick,
    style: css,
    ...handlers,
    ...rest
  }, inner);
  return React.createElement("button", {
    type,
    disabled,
    onClick,
    style: css,
    ...handlers,
    ...rest
  }, inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
/* 11px grotesk caps, 0.14em tracking. Eyebrows, captions, form labels, footer lines.
   This texture does an enormous amount of the work; use it constantly. */
const EYEBROW_TONES = {
  ink: "var(--text-label)",
  paper: "var(--text-label-on-deep)",
  accent: "var(--text-accent)",
  deep: "var(--espresso)"
};
/* Block usages take the full line. Shrink-to-fit boxes measure tracked caps a hair short and
   drop the last word to a second line, which looks like a mistake. */
const EYEBROW_BLOCK = {
  p: 1,
  div: 1,
  figcaption: 1,
  li: 1
};
function Eyebrow({
  tone = "ink",
  as = "p",
  size = "s",
  children,
  style,
  ...rest
}) {
  return React.createElement(as, {
    style: {
      margin: 0,
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-label)",
      fontSize: size === "l" ? "var(--fs-label-l)" : "var(--fs-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      lineHeight: "var(--lh-label)",
      paddingRight: "0.14em",
      maxWidth: "none",
      textWrap: "wrap",
      width: EYEBROW_BLOCK[as] ? "100%" : undefined,
      color: EYEBROW_TONES[tone] || EYEBROW_TONES.ink,
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/brand/Frame.jsx
try { (() => {
/* Portfolio and collage frame. With no image it is a generous powder or buttermilk field
   with a caps caption — never stock photography. Hover: scale 1.02 plus a powder tint,
   400ms. No lift, no shadow. */
const FRAME_TONES = {
  powder: "var(--surface-frame)",
  buttermilk: "var(--surface-frame-alt)",
  warm: "var(--paper-warm)",
  espresso: "var(--espresso-lift)"
};
function Frame({
  src,
  alt = "",
  ratio = "4 / 5",
  tone = "powder",
  label,
  caption,
  rotate = 0,
  href,
  lazy = true,
  slotId,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const media = React.createElement("span", {
    key: "m",
    style: {
      position: "relative",
      display: "block",
      overflow: "hidden",
      borderRadius: "var(--radius-1)",
      background: FRAME_TONES[tone] || FRAME_TONES.powder,
      aspectRatio: ratio
    }
  }, [slotId && !src ? React.createElement("image-slot", {
    key: "slot",
    id: slotId,
    shape: "rect",
    fit: "cover",
    placeholder: label || "Drop a photo",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%"
    }
  }) : src ? React.createElement("img", {
    key: "img",
    src,
    alt,
    loading: lazy ? "lazy" : "eager",
    decoding: "async",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transform: hover ? "scale(1.02)" : "scale(1)",
      transitionProperty: "transform",
      transitionDuration: "var(--dur-img)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }) : React.createElement("span", {
    key: "ph",
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "flex-end",
      padding: "var(--sp-3)",
      transform: hover ? "scale(1.02)" : "scale(1)",
      transitionProperty: "transform",
      transitionDuration: "var(--dur-img)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }, label ? React.createElement(__ds_scope.Eyebrow, {
    as: "span",
    tone: tone === "espresso" ? "paper" : "ink"
  }, label) : null), React.createElement("span", {
    key: "tint",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--image-tint)",
      opacity: hover ? 0.18 : 0,
      transitionProperty: "opacity",
      transitionDuration: "var(--dur-img)",
      transitionTimingFunction: "var(--ease-power2)",
      pointerEvents: "none"
    }
  })]);
  const inner = [href ? React.createElement("a", {
    key: "a",
    href,
    style: {
      display: "block",
      backgroundImage: "none"
    }
  }, media) : media, caption ? React.createElement(__ds_scope.Eyebrow, {
    key: "c",
    as: "figcaption",
    style: {
      marginTop: "var(--sp-2)"
    }
  }, caption) : null];
  return React.createElement("figure", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    "data-parasol-frame": "",
    style: {
      margin: 0,
      transform: rotate ? "rotate(" + rotate + "deg)" : undefined,
      ...style
    },
    ...rest
  }, inner);
}
Object.assign(__ds_scope, { Frame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Frame.jsx", error: String((e && e.message) || e) }); }

// components/core/Notice.jsx
try { (() => {
/* Empty and error states get direction, not mood: what happened, what to do next.
   A top rule carries the state; no icons, no tinted panels, no emoji. */
function Notice({
  tone = "info",
  title,
  children,
  style,
  ...rest
}) {
  const accent = tone === "error" ? "var(--rule-accent)" : tone === "success" ? "var(--espresso)" : "var(--border-hairline)";
  return React.createElement("div", {
    role: tone === "error" ? "alert" : "status",
    style: {
      borderTop: "var(--rule-w-heavy) solid " + accent,
      paddingTop: "var(--sp-3)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      maxWidth: "var(--measure-narrow)",
      ...style
    },
    ...rest
  }, [title ? React.createElement(__ds_scope.Eyebrow, {
    key: "t",
    tone: tone === "error" ? "accent" : "ink"
  }, title) : null, children ? React.createElement("p", {
    key: "b",
    style: {
      margin: 0,
      fontSize: "var(--fs-body-s)",
      lineHeight: "var(--lh-body)",
      color: "var(--text-body)"
    }
  }, children) : null]);
}
Object.assign(__ds_scope, { Notice });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Notice.jsx", error: String((e && e.message) || e) }); }

// components/core/PaperCard.jsx
try { (() => {
/* Printed-collateral surface: hairline edge, 2px radius, no shadow, no lift on hover.
   Cards are for pricing tiers and form panels — not for the services list. */
const CARD_PADS = {
  s: "var(--sp-4)",
  m: "var(--sp-6)",
  l: "var(--sp-7)"
};
const CARD_TONES = {
  paper: {
    background: "var(--surface-card)",
    color: "var(--text-body)",
    borderColor: "var(--border-hairline)"
  },
  powder: {
    background: "var(--surface-field-soft)",
    color: "var(--text-body)",
    borderColor: "transparent"
  },
  buttermilk: {
    background: "var(--buttermilk)",
    color: "var(--text-body)",
    borderColor: "transparent"
  },
  deep: {
    background: "var(--surface-field-deep)",
    color: "var(--text-on-deep)",
    borderColor: "transparent"
  },
  none: {
    background: "transparent",
    color: "inherit",
    borderColor: "var(--border-hairline)"
  }
};
function PaperCard({
  tone = "paper",
  pad = "m",
  edge = true,
  as = "div",
  children,
  style,
  ...rest
}) {
  const t = CARD_TONES[tone] || CARD_TONES.paper;
  return React.createElement(as, {
    style: {
      background: t.background,
      color: t.color,
      border: edge ? "1px solid " + t.borderColor : "none",
      borderRadius: "var(--radius-1)",
      padding: CARD_PADS[pad] || CARD_PADS.m,
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { PaperCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PaperCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Rule.jsx
try { (() => {
/* Hairlines separate; the short ember rule marks. Never both on the same element. */
function Rule({
  tone = "hairline",
  width = "100%",
  vertical = false,
  style,
  ...rest
}) {
  const color = {
    hairline: "var(--border-hairline)",
    soft: "var(--border-hairline-soft)",
    onDeep: "var(--border-on-deep)",
    accent: "var(--rule-accent)"
  }[tone] || "var(--border-hairline)";
  const thick = tone === "accent" ? "var(--rule-w-heavy)" : "var(--rule-w)";
  return React.createElement("span", {
    "aria-hidden": "true",
    style: vertical ? {
      display: "block",
      width: thick,
      height: width,
      background: color,
      flex: "0 0 auto",
      ...style
    } : {
      display: "block",
      height: thick,
      width: tone === "accent" && width === "100%" ? "var(--sp-6)" : width,
      background: color,
      flex: "0 0 auto",
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Rule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rule.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader.jsx
try { (() => {
/* Eyebrow + display heading + optional lead. The heading sits in an overflow mask so a GSAP
   single-line reveal can run without gating visibility: the text is painted and in flow whether
   or not JS runs. */
const HEADER_TONES = {
  ink: {
    title: "var(--text-display)",
    lead: "var(--text-body)",
    eyebrow: "ink"
  },
  deep: {
    title: "var(--text-display-on-deep)",
    lead: "var(--text-on-deep)",
    eyebrow: "paper"
  },
  cool: {
    title: "var(--espresso)",
    lead: "var(--text-on-field-body)",
    eyebrow: "deep"
  }
};
const HEADER_SIZES = {
  m: "var(--fs-display-m)",
  l: "var(--fs-display-l)",
  xl: "var(--fs-display-xl)"
};
function SectionHeader({
  eyebrow,
  title,
  lead,
  tone = "ink",
  align = "left",
  size = "l",
  accent,
  as = "h2",
  id,
  split = true,
  style,
  ...rest
}) {
  const t = HEADER_TONES[tone] || HEADER_TONES.ink;
  let body = title;
  if (accent && typeof title === "string" && title.includes(accent)) {
    const [before, after] = title.split(accent);
    body = [before, React.createElement("span", {
      key: "a",
      className: "accent",
      style: {
        fontFamily: "var(--font-accent)",
        fontStyle: "italic",
        fontWeight: 400,
        letterSpacing: "var(--track-accent)"
      }
    }, accent), after];
  }
  /* split: heading and lead sit side by side so a section opener fills the page width instead of
     stranding two thirds of it empty. Centre alignment or no lead falls back to one column. */
  const banded = split && lead && align !== "center";
  return React.createElement("header", {
    className: banded ? "parasol-header parasol-header--split" : "parasol-header",
    style: banded ? {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      columnGap: "var(--sp-7)",
      rowGap: "var(--sp-4)",
      alignItems: "end",
      ...style
    } : {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)",
      alignItems: align === "center" ? "center" : "flex-start",
      textAlign: align,
      ...style
    },
    ...rest
  }, [eyebrow ? React.createElement(__ds_scope.Eyebrow, {
    key: "e",
    tone: t.eyebrow,
    style: banded ? {
      gridColumn: "1 / -1"
    } : undefined
  }, eyebrow) : null, React.createElement("span", {
    key: "m",
    style: {
      display: "block",
      overflow: "hidden",
      paddingBottom: "0.08em"
    }
  }, React.createElement(as, {
    id,
    "data-parasol-reveal": "line",
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: HEADER_SIZES[size] || HEADER_SIZES.l,
      lineHeight: size === "m" ? "var(--lh-display-s)" : "var(--lh-display)",
      letterSpacing: size === "m" ? "var(--track-display-s)" : "var(--track-display)",
      color: t.title,
      textWrap: "balance"
    }
  }, body)), lead ? React.createElement("p", {
    key: "l",
    style: {
      margin: 0,
      maxWidth: "var(--measure-narrow)",
      fontSize: banded ? "var(--fs-body)" : "var(--fs-body-l)",
      lineHeight: "var(--lh-body)",
      color: t.lead,
      textWrap: "pretty",
      paddingBottom: banded ? "0.4em" : 0
    }
  }, lead) : null]);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/TextLink.jsx
try { (() => {
/* The only moving --ember in the system: a 2px underline draws left to right in 220ms and
   retracts the same way. */
function TextLink({
  href = "#",
  tone = "ink",
  onClick,
  children,
  style,
  ...rest
}) {
  const [on, setOn] = React.useState(false);
  return React.createElement("a", {
    href,
    onClick,
    onMouseEnter: () => setOn(true),
    onMouseLeave: () => setOn(false),
    onFocus: () => setOn(true),
    onBlur: () => setOn(false),
    style: {
      color: tone === "ink" ? "var(--text-body)" : "var(--text-on-deep)",
      textDecoration: "none",
      paddingBottom: "1px",
      backgroundImage: "linear-gradient(var(--rule-accent), var(--rule-accent))",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "0 100%",
      backgroundSize: (on ? "100%" : "0%") + " 2px",
      transitionProperty: "background-size",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)",
      outlineColor: tone === "ink" ? "var(--focus-ring)" : "var(--focus-ring-on-deep)",
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/* 18px square, hairline edge, espresso fill when checked. The tick is drawn with borders. */
function Checkbox({
  label,
  id,
  name,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [on, setOn] = React.useState(Boolean(checked ?? defaultChecked));
  const isOn = checked === undefined ? on : checked;
  const fid = id || name || label;
  return React.createElement("label", {
    htmlFor: fid,
    style: {
      display: "inline-flex",
      alignItems: "flex-start",
      gap: "var(--sp-2)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      fontSize: "var(--fs-body-s)",
      color: "var(--text-body)",
      ...style
    }
  }, [React.createElement("input", {
    key: "i",
    id: fid,
    name: name || fid,
    type: "checkbox",
    checked: isOn,
    disabled,
    onChange: e => {
      setOn(e.target.checked);
      if (onChange) onChange(e);
    },
    style: {
      position: "absolute",
      opacity: 0,
      width: "18px",
      height: "18px",
      margin: 0
    }
  }), React.createElement("span", {
    key: "b",
    "aria-hidden": "true",
    style: {
      position: "relative",
      flex: "0 0 auto",
      width: "18px",
      height: "18px",
      marginTop: "3px",
      borderRadius: "var(--radius-1)",
      border: "1px solid " + (isOn ? "var(--espresso)" : "var(--border-hairline)"),
      background: isOn ? "var(--espresso)" : "var(--surface-card)",
      transitionProperty: "background-color, border-color",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }, React.createElement("span", {
    style: {
      position: "absolute",
      left: "4px",
      top: "2px",
      width: "8px",
      height: "4px",
      borderLeft: "2px solid var(--paper)",
      borderBottom: "2px solid var(--paper)",
      transform: "rotate(-45deg)",
      opacity: isOn ? 1 : 0,
      transitionProperty: "opacity",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  })), React.createElement("span", {
    key: "t"
  }, label)]);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/ChoiceGroup.jsx
try { (() => {
/* Chips for the "what you're after" multi-select. Pill radius is reserved for chips
   and nowhere else in the system. */
function ChoiceGroup({
  label,
  name,
  options = [],
  value = [],
  onChange,
  multiple = true,
  style,
  ...rest
}) {
  const [picked, setPicked] = React.useState(value);
  const set = v => {
    const next = multiple ? picked.includes(v) ? picked.filter(x => x !== v) : picked.concat([v]) : [v];
    setPicked(next);
    if (onChange) onChange(next);
  };
  const gid = (name || "choices") + "-label";
  return React.createElement("div", {
    role: "group",
    "aria-labelledby": label ? gid : undefined,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-3)",
      ...style
    },
    ...rest
  }, [label ? React.createElement(__ds_scope.Eyebrow, {
    key: "l",
    id: gid
  }, label) : null, React.createElement("div", {
    key: "c",
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--sp-2)"
    }
  }, options.map(o => {
    const v = typeof o === "string" ? o : o.value;
    const t = typeof o === "string" ? o : o.label;
    const on = picked.includes(v);
    return React.createElement("button", {
      key: v,
      type: "button",
      role: multiple ? "checkbox" : "radio",
      "aria-checked": on,
      onClick: () => set(v),
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: "var(--fs-label)",
        fontWeight: "var(--fw-label)",
        textTransform: "uppercase",
        letterSpacing: "var(--track-label)",
        lineHeight: 1,
        padding: "12px 18px",
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        flex: "0 0 auto",
        border: "1px solid " + (on ? "var(--espresso)" : "var(--border-hairline)"),
        background: on ? "var(--espresso)" : "transparent",
        color: on ? "var(--paper)" : "var(--text-body)",
        transitionProperty: "background-color, color, border-color",
        transitionDuration: "var(--dur-btn)",
        transitionTimingFunction: "var(--ease-power2)"
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = "var(--state-hover-soft)";
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = "transparent";
      }
    }, t);
  })), React.createElement("input", {
    key: "h",
    type: "hidden",
    name,
    value: picked.join(", ")
  })]);
}
Object.assign(__ds_scope, { ChoiceGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ChoiceGroup.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const FIELD_BASE = {
  width: "100%",
  boxSizing: "border-box",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--fs-body)",
  lineHeight: "var(--lh-body)",
  color: "var(--text-body)",
  background: "var(--surface-card)",
  border: "1px solid var(--border-hairline)",
  borderRadius: "var(--radius-1)",
  padding: "13px 14px",
  outlineOffset: "0px",
  transitionProperty: "border-color, box-shadow",
  transitionDuration: "var(--dur-link)",
  transitionTimingFunction: "var(--ease-power2)"
};
function fieldSkin(focused, invalid) {
  return {
    borderColor: invalid ? "var(--ember)" : focused ? "var(--vista)" : "var(--border-hairline)",
    boxShadow: focused ? "0 0 0 var(--focus-width) var(--focus-ring)" : "none"
  };
}
/* Label floats above the box on focus or once filled. Validation runs on blur, never per keystroke. */
function FloatLabel({
  htmlFor,
  children,
  up,
  invalid
}) {
  return React.createElement("label", {
    htmlFor,
    style: {
      position: "absolute",
      left: up ? "0px" : "15px",
      top: up ? "0px" : "36px",
      zIndex: 1,
      whiteSpace: "nowrap",
      paddingRight: "0.14em",
      fontFamily: "var(--font-sans)",
      fontSize: up ? "var(--fs-label)" : "var(--fs-body)",
      fontWeight: up ? "var(--fw-label)" : "var(--fw-body)",
      textTransform: up ? "uppercase" : "none",
      letterSpacing: up ? "var(--track-label)" : "0",
      lineHeight: "var(--lh-label)",
      color: invalid ? "var(--text-accent)" : up ? "var(--espresso)" : "var(--text-muted)",
      pointerEvents: "none",
      transitionProperty: "top, left, font-size, letter-spacing, color",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }, children);
}
function Input({
  label,
  id,
  name,
  type = "text",
  value,
  defaultValue,
  placeholder,
  required = false,
  error,
  hint,
  onChange,
  onBlur,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const [filled, setFilled] = React.useState(Boolean(value || defaultValue));
  const fid = id || name || label;
  const up = focused || filled;
  return React.createElement("div", {
    style: {
      position: "relative",
      paddingTop: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      ...style
    }
  }, [React.createElement(FloatLabel, {
    key: "l",
    htmlFor: fid,
    up,
    invalid: Boolean(error)
  }, required && up ? label + " *" : label), React.createElement("input", {
    key: "i",
    id: fid,
    name: name || fid,
    type,
    value,
    defaultValue,
    required,
    placeholder: up ? placeholder : "",
    "aria-invalid": error ? "true" : undefined,
    onFocus: () => setFocused(true),
    onBlur: e => {
      setFocused(false);
      setFilled(Boolean(e.target.value));
      if (onBlur) onBlur(e);
    },
    onChange: e => {
      if (onChange) onChange(e);
    },
    style: {
      ...FIELD_BASE,
      ...fieldSkin(focused, Boolean(error))
    }
  }), error ? React.createElement("span", {
    key: "e",
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      color: "var(--text-accent)"
    }
  }, error) : hint ? React.createElement("span", {
    key: "h",
    style: {
      fontSize: "var(--fs-body-s)",
      color: "var(--text-muted)"
    }
  }, hint) : null]);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const FIELD_BASE = {
  width: "100%",
  boxSizing: "border-box",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--fs-body)",
  lineHeight: "var(--lh-body)",
  color: "var(--text-body)",
  background: "var(--surface-card)",
  border: "1px solid var(--border-hairline)",
  borderRadius: "var(--radius-1)",
  padding: "13px 14px",
  outlineOffset: "0px",
  transitionProperty: "border-color, box-shadow",
  transitionDuration: "var(--dur-link)",
  transitionTimingFunction: "var(--ease-power2)"
};
function fieldSkin(focused, invalid) {
  return {
    borderColor: invalid ? "var(--ember)" : focused ? "var(--vista)" : "var(--border-hairline)",
    boxShadow: focused ? "0 0 0 var(--focus-width) var(--focus-ring)" : "none"
  };
}
/* Label floats above the box on focus or once filled. Validation runs on blur, never per keystroke. */
function FloatLabel({
  htmlFor,
  children,
  up,
  invalid
}) {
  return React.createElement("label", {
    htmlFor,
    style: {
      position: "absolute",
      left: up ? "0px" : "15px",
      top: up ? "0px" : "36px",
      zIndex: 1,
      whiteSpace: "nowrap",
      paddingRight: "0.14em",
      fontFamily: "var(--font-sans)",
      fontSize: up ? "var(--fs-label)" : "var(--fs-body)",
      fontWeight: up ? "var(--fw-label)" : "var(--fw-body)",
      textTransform: up ? "uppercase" : "none",
      letterSpacing: up ? "var(--track-label)" : "0",
      lineHeight: "var(--lh-label)",
      color: invalid ? "var(--text-accent)" : up ? "var(--espresso)" : "var(--text-muted)",
      pointerEvents: "none",
      transitionProperty: "top, left, font-size, letter-spacing, color",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }, children);
}

/* Native select. The caret is drawn in CSS, not an icon — this system has no icon set. */
function Select({
  label,
  id,
  name,
  options = [],
  value,
  defaultValue,
  placeholder = "Choose one",
  required = false,
  error,
  onChange,
  onBlur,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const [filled, setFilled] = React.useState(Boolean(value || defaultValue));
  const fid = id || name || label;
  const up = true; /* a select always shows its own value, so the label stays above it */
  return React.createElement("div", {
    style: {
      position: "relative",
      paddingTop: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      ...style
    }
  }, [React.createElement(FloatLabel, {
    key: "l",
    htmlFor: fid,
    up,
    invalid: Boolean(error)
  }, required && up ? label + " *" : label), React.createElement("span", {
    key: "w",
    style: {
      position: "relative",
      display: "block"
    }
  }, [React.createElement("select", {
    key: "s",
    id: fid,
    name: name || fid,
    value,
    defaultValue,
    required,
    "aria-invalid": error ? "true" : undefined,
    onFocus: () => setFocused(true),
    onBlur: e => {
      setFocused(false);
      setFilled(Boolean(e.target.value));
      if (onBlur) onBlur(e);
    },
    onChange: e => {
      setFilled(Boolean(e.target.value));
      if (onChange) onChange(e);
    },
    style: {
      ...FIELD_BASE,
      ...fieldSkin(focused, Boolean(error)),
      appearance: "none",
      WebkitAppearance: "none",
      paddingRight: "42px",
      cursor: "pointer",
      color: up ? "var(--text-body)" : "var(--text-muted)"
    }
  }, [React.createElement("option", {
    key: "p",
    value: ""
  }, placeholder)].concat(options.map(o => React.createElement("option", {
    key: typeof o === "string" ? o : o.value,
    value: typeof o === "string" ? o : o.value
  }, typeof o === "string" ? o : o.label)))), React.createElement("span", {
    key: "c",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: "16px",
      top: "50%",
      marginTop: "-2px",
      width: "9px",
      height: "6px",
      background: "var(--espresso)",
      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
      pointerEvents: "none"
    }
  })]), error ? React.createElement("span", {
    key: "e",
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      color: "var(--text-accent)"
    }
  }, error) : null]);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
const FIELD_BASE = {
  width: "100%",
  boxSizing: "border-box",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--fs-body)",
  lineHeight: "var(--lh-body)",
  color: "var(--text-body)",
  background: "var(--surface-card)",
  border: "1px solid var(--border-hairline)",
  borderRadius: "var(--radius-1)",
  padding: "13px 14px",
  outlineOffset: "0px",
  transitionProperty: "border-color, box-shadow",
  transitionDuration: "var(--dur-link)",
  transitionTimingFunction: "var(--ease-power2)"
};
function fieldSkin(focused, invalid) {
  return {
    borderColor: invalid ? "var(--ember)" : focused ? "var(--vista)" : "var(--border-hairline)",
    boxShadow: focused ? "0 0 0 var(--focus-width) var(--focus-ring)" : "none"
  };
}
/* Label floats above the box on focus or once filled. Validation runs on blur, never per keystroke. */
function FloatLabel({
  htmlFor,
  children,
  up,
  invalid
}) {
  return React.createElement("label", {
    htmlFor,
    style: {
      position: "absolute",
      left: up ? "0px" : "15px",
      top: up ? "0px" : "36px",
      zIndex: 1,
      whiteSpace: "nowrap",
      paddingRight: "0.14em",
      fontFamily: "var(--font-sans)",
      fontSize: up ? "var(--fs-label)" : "var(--fs-body)",
      fontWeight: up ? "var(--fw-label)" : "var(--fw-body)",
      textTransform: up ? "uppercase" : "none",
      letterSpacing: up ? "var(--track-label)" : "0",
      lineHeight: "var(--lh-label)",
      color: invalid ? "var(--text-accent)" : up ? "var(--espresso)" : "var(--text-muted)",
      pointerEvents: "none",
      transitionProperty: "top, left, font-size, letter-spacing, color",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)"
    }
  }, children);
}
function Textarea({
  label,
  id,
  name,
  rows = 5,
  value,
  defaultValue,
  placeholder,
  required = false,
  error,
  hint,
  onChange,
  onBlur,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const [filled, setFilled] = React.useState(Boolean(value || defaultValue));
  const fid = id || name || label;
  const up = focused || filled;
  return React.createElement("div", {
    style: {
      position: "relative",
      paddingTop: "22px",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      ...style
    }
  }, [React.createElement(FloatLabel, {
    key: "l",
    htmlFor: fid,
    up,
    invalid: Boolean(error)
  }, required && up ? label + " *" : label), React.createElement("textarea", {
    key: "t",
    id: fid,
    name: name || fid,
    rows,
    value,
    defaultValue,
    required,
    placeholder: up ? placeholder : "",
    "aria-invalid": error ? "true" : undefined,
    onFocus: () => setFocused(true),
    onBlur: e => {
      setFocused(false);
      setFilled(Boolean(e.target.value));
      if (onBlur) onBlur(e);
    },
    onChange: e => {
      if (onChange) onChange(e);
    },
    style: {
      ...FIELD_BASE,
      ...fieldSkin(focused, Boolean(error)),
      resize: "vertical",
      minHeight: "120px"
    }
  }), error ? React.createElement("span", {
    key: "e",
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      color: "var(--text-accent)"
    }
  }, error) : hint ? React.createElement("span", {
    key: "h",
    style: {
      fontSize: "var(--fs-body-s)",
      color: "var(--text-muted)"
    }
  }, hint) : null]);
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/* Sits transparent on the hero field; after 80px of scroll it condenses and gains a paper
   bar (300ms). It never hides and reappears on scroll direction. */
function NavBar({
  brand = "Parasol",
  links = [],
  cta,
  condenseAt = 80,
  tone = "field",
  onNavigate,
  style,
  ...rest
}) {
  const [condensed, setCondensed] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const el = document.scrollingElement || document.documentElement;
    const onScroll = () => setCondensed(el.scrollTop > condenseAt);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, [condenseAt]);
  const onField = tone === "field" && !condensed;
  const ink = onField ? "var(--paper)" : "var(--espresso)";
  const go = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
    setOpen(false);
  };
  const navLink = l => React.createElement("a", {
    key: l.href,
    href: l.href,
    onClick: e => go(e, l.href),
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      color: ink,
      textDecoration: "none",
      backgroundImage: "linear-gradient(var(--rule-accent), var(--rule-accent))",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "0 100%",
      backgroundSize: "0% 2px",
      transitionProperty: "background-size",
      transitionDuration: "var(--dur-link)",
      transitionTimingFunction: "var(--ease-power2)",
      paddingBottom: "2px",
      outlineColor: onField ? "var(--focus-ring-on-deep)" : "var(--focus-ring)"
    },
    onMouseEnter: e => {
      e.currentTarget.style.backgroundSize = "100% 2px";
    },
    onMouseLeave: e => {
      e.currentTarget.style.backgroundSize = "0% 2px";
    }
  }, l.label);

  /* NEVER TRANSITION A SCROLL-DERIVED STATE.
     A transition only advances while the renderer is producing animation frames. In a headless
     render, a background tab, a print pass or a throttled preview it never runs, so the property
     FREEZES AT ITS INITIAL VALUE. This bar's initial value is invisible, so gating its paint on a
     transition made the whole nav vanish over the page and silently swallow clicks — the same
     failure mode as a reveal animation that ships blank.
     Interaction states (hover, focus) are safe to transition, because they can only be entered in a
     live browser that is already producing frames. States derived from scroll position or from mount
     must be instant. */
  const backdrop = React.createElement("span", {
    key: "bd",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      zIndex: 0,
      pointerEvents: "none",
      backgroundColor: "var(--paper)",
      borderBottom: "1px solid var(--border-hairline)",
      opacity: condensed ? 1 : 0
    }
  });
  return React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: "var(--z-nav)",
      isolation: "isolate",
      paddingTop: condensed ? "var(--sp-3)" : "var(--sp-4)",
      paddingBottom: condensed ? "var(--sp-3)" : "var(--sp-4)",
      paddingLeft: "var(--gutter)",
      paddingRight: "var(--gutter)",
      ...style
    },
    ...rest
  }, [backdrop, React.createElement("div", {
    key: "bar",
    style: {
      position: "relative",
      zIndex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--sp-6)",
      maxWidth: "var(--container)",
      margin: "0 auto"
    }
  }, [React.createElement("a", {
    key: "b",
    href: "#top",
    onClick: e => go(e, "#top"),
    /* font-size only. `ink` is scroll-derived, so a transitioned `color` would freeze at its
       initial --paper and render the wordmark paper-on-paper over the condensed bar. */
    style: {
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontSize: condensed ? "1.5rem" : "1.75rem",
      letterSpacing: "var(--track-accent)",
      color: ink,
      textDecoration: "none",
      backgroundImage: "none",
      transitionProperty: "font-size",
      transitionDuration: "var(--dur-nav)",
      transitionTimingFunction: "var(--ease-power2)",
      lineHeight: 1
    }
  }, brand), React.createElement("nav", {
    key: "n",
    "aria-label": "Primary",
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--sp-5)"
    }
  }, [React.createElement("div", {
    key: "l",
    className: "parasol-nav-links",
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--sp-5)"
    }
  }, links.map(navLink)), cta ? React.createElement(__ds_scope.Button, {
    key: "c",
    size: "s",
    href: cta.href,
    tone: onField ? "paper" : "ink",
    variant: onField ? "secondary" : "primary",
    onClick: e => go(e, cta.href)
  }, cta.label) : null, React.createElement("button", {
    key: "m",
    type: "button",
    "aria-label": open ? "Close menu" : "Open menu",
    "aria-expanded": open,
    className: "parasol-nav-toggle",
    onClick: () => setOpen(!open),
    style: {
      display: "none",
      flexDirection: "column",
      gap: "4px",
      background: "transparent",
      border: 0,
      padding: "8px",
      cursor: "pointer"
    }
  }, [0, 1, 2].map(i => React.createElement("span", {
    key: i,
    style: {
      display: "block",
      width: "22px",
      height: "1px",
      background: ink
    }
  })))])]), open ? React.createElement("div", {
    key: "panel",
    style: {
      position: "fixed",
      inset: 0,
      zIndex: "var(--z-overlay)",
      background: "var(--espresso)",
      padding: "var(--sp-8) var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)"
    }
  }, [React.createElement("button", {
    key: "x",
    type: "button",
    onClick: () => setOpen(false),
    style: {
      alignSelf: "flex-end",
      background: "transparent",
      border: 0,
      color: "var(--paper)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      cursor: "pointer"
    }
  }, "Close"), React.createElement("div", {
    key: "ll",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)"
    }
  }, links.map(l => React.createElement("a", {
    key: l.href,
    href: l.href,
    onClick: e => go(e, l.href),
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-m)",
      color: "var(--paper)",
      textDecoration: "none",
      backgroundImage: "none",
      letterSpacing: "var(--track-display)"
    }
  }, l.label))), React.createElement(__ds_scope.Eyebrow, {
    key: "e",
    tone: "paper"
  }, "Central Valley, California")]) : null]);
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/About.jsx
try { (() => {
const {
  Frame,
  TextLink,
  Accent
} = window.ParasolDesignSystem_5a4a11;
function About() {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--surface-warm)",
      borderTop: "var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "about-grid",
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "grid",
      gridTemplateColumns: "0.85fr 1.15fr",
      gap: "var(--sp-8)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "4 / 5",
    tone: "warm",
    label: "The two of us",
    slotId: "about-1"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "Two of us, in ", /*#__PURE__*/React.createElement(Accent, null, "Modesto")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-l)",
      lineHeight: "var(--lh-body)"
    }
  }, "We started doing this for one salon and one restaurant on the same block. We still work that way: a small number of clients, in person when we can, and photography we take ourselves."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-s)",
      color: "var(--text-muted)"
    }
  }, "We work across Modesto, Stockton, Turlock, Ripon and Tracy \u2014 and remotely for people who send good reference."), /*#__PURE__*/React.createElement(TextLink, {
    href: "#inquiry",
    style: {
      fontSize: "var(--fs-body)"
    }
  }, "Say hello"))));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/CaseStudy.jsx
try { (() => {
const {
  Eyebrow,
  Frame,
  Rule,
  TextLink,
  Button,
  Accent
} = window.ParasolDesignSystem_5a4a11;
const FACTS = [["Client", "Lark & Bloom"], ["Where", "Turlock, California"], ["What we did", "Branding, site, social"], ["When", "Spring 2026"]];
function CaseStudy({
  onBack,
  onInquiry
}) {
  return /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("header", {
    style: {
      background: "var(--paper)",
      padding: "calc(var(--sp-9) + var(--sp-4)) 0 var(--sp-7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    href: "#work",
    onClick: e => {
      e.preventDefault();
      onBack && onBack();
    },
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)"
    }
  }, "Back to work"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      maxWidth: "26ch",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-xl)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "A salon that photographs as well as it ", /*#__PURE__*/React.createElement(Accent, null, "feels")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "54ch",
      fontSize: "var(--fs-body-l)",
      lineHeight: "var(--lh-body)"
    }
  }, "Lark & Bloom had a good room, a full book, and a feed that looked like someone else's business. We rebuilt all three surfaces in six weeks."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-warm)",
      paddingTop: "var(--sp-6)",
      paddingBottom: "var(--sp-6)",
      borderTop: "var(--hairline)",
      borderBottom: "var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "16 / 9",
    tone: "warm",
    label: "The featured photograph",
    slotId: "case-hero"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--paper)",
      padding: "var(--sp-8) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "facts-grid",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "var(--sp-6)"
    }
  }, FACTS.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)"
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    tone: "soft"
  }), /*#__PURE__*/React.createElement(Eyebrow, null, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-s)"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "case-body",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--sp-8)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-l)",
      lineHeight: "var(--lh-body)"
    }
  }, "We spent a morning in the room, photographed the parts guests notice \u2014 the entry, the towels, the way the light lands at two o'clock \u2014 and built the brand outward from those. The site is six pages and one booking handoff. The feed follows a monthly plan we shoot in one day."), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Accent, {
    as: "p",
    style: {
      margin: 0,
      fontSize: "var(--fs-display-m)",
      lineHeight: 1.28,
      color: "var(--espresso)"
    }
  }, "\u201CNew clients tell us the room looks exactly like the photos. That never used to happen.\u201D"), /*#__PURE__*/React.createElement("footer", {
    style: {
      marginTop: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    as: "span"
  }, "Owner, Lark & Bloom")))), /*#__PURE__*/React.createElement("div", {
    className: "case-grid",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--sp-6)"
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "4 / 5",
    tone: "warm",
    label: "Wordmark",
    caption: "Wordmark and palette",
    slotId: "case-1"
  }), /*#__PURE__*/React.createElement(Frame, {
    ratio: "4 / 5",
    tone: "buttermilk",
    label: "Site",
    caption: "Home and booking",
    slotId: "case-2"
  }), /*#__PURE__*/React.createElement(Frame, {
    ratio: "4 / 5",
    tone: "powder",
    label: "Grid",
    caption: "First month of posts",
    slotId: "case-3"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--sp-6)",
      flexWrap: "wrap",
      borderTop: "var(--hairline)",
      paddingTop: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body)"
    }
  }, "Next \u2014 Verano Room"), /*#__PURE__*/React.createElement(Button, {
    onClick: onInquiry
  }, "Start an inquiry")))));
}
Object.assign(window, {
  CaseStudy
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/CaseStudy.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/ClientBand.jsx
try { (() => {
const {
  Marquee
} = window.ParasolDesignSystem_5a4a11;
const CLIENTS = ["Lark & Bloom", "Verano Room", "The Ripon Social", "Palm Court", "Casa Turlock", "Fig & Vine", "Almond & Oak"];
function ClientBand() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-accent)",
      padding: "var(--sp-4) 0",
      borderBottom: "var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement(Marquee, {
    items: CLIENTS,
    tone: "deep"
  }));
}
Object.assign(window, {
  ClientBand,
  CLIENTS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/ClientBand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/FrontOfHouse.jsx
try { (() => {
const {
  Accent,
  Frame
} = window.ParasolDesignSystem_5a4a11;

/* The studio's own concept, stated once and given the whole width. No opener label: the sentence
   IS the section. The single saturated blue block on the page. */
function FrontOfHouse() {
  return /*#__PURE__*/React.createElement("section", {
    id: "idea",
    style: {
      background: "var(--surface-cool)",
      padding: "var(--section-y) 0",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "idea-grid",
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "grid",
      gridTemplateColumns: "1.35fr 0.65fr",
      columnGap: "var(--sp-8)",
      rowGap: "var(--sp-6)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      overflow: "hidden",
      paddingBottom: "0.1em"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    "data-parasol-reveal": "line",
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)",
      color: "var(--espresso)",
      textWrap: "balance",
      maxWidth: "26ch"
    }
  }, "Your brand, your site and your feed are ", /*#__PURE__*/React.createElement(Accent, null, "one room"), ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "50ch",
      fontSize: "var(--fs-body-l)",
      lineHeight: "var(--lh-body)",
      color: "var(--espresso)"
    }
  }, "Restaurants and salons already have a word for the part of the business a guest actually experiences: front of house. Online is the same thing, and it should feel like the same place.")), /*#__PURE__*/React.createElement(Frame, {
    ratio: "3 / 4",
    tone: "warm",
    label: "In the room",
    slotId: "idea-1"
  })));
}
Object.assign(window, {
  FrontOfHouse
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/FrontOfHouse.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Hero.jsx
try { (() => {
const {
  Button,
  Frame,
  Accent,
  TextLink
} = window.ParasolDesignSystem_5a4a11;

/* Warm-dark opening field. The brief's blue hero read cold and tech-like at full bleed, so the
   saturated blue moved to one mid-page block and espresso opens instead — same palette, warmer
   entrance. The photographs are the first argument, so they take half the screen. */
function Hero({
  onInquiry,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      background: "var(--surface-hero)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-split",
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "calc(var(--sp-9) + var(--sp-4)) var(--gutter) var(--sp-8)",
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: "var(--sp-8)",
      alignItems: "center",
      minHeight: "min(820px, 94svh)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    "data-hero-mark": true,
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-xl)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)",
      color: "var(--paper)",
      textWrap: "balance"
    }
  }, "We run the ", /*#__PURE__*/React.createElement(Accent, {
    tone: "deep"
  }, "front of house"), " for places people love going."), /*#__PURE__*/React.createElement("p", {
    "data-hero-line": true,
    style: {
      margin: 0,
      maxWidth: "38ch",
      fontSize: "var(--fs-body-l)",
      lineHeight: 1.5,
      color: "var(--paper-70)"
    }
  }, "A small studio in the Central Valley. We make salons, restaurants and venues look as good online as they do in person."), /*#__PURE__*/React.createElement("div", {
    "data-hero-cta": true,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--sp-4)",
      flexWrap: "wrap",
      marginTop: "var(--sp-1)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "paper",
    href: "#inquiry",
    onClick: onInquiry
  }, "Start an inquiry"), /*#__PURE__*/React.createElement(TextLink, {
    tone: "paper",
    href: "#work",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate("#work");
    },
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)"
    }
  }, "See the work")), /*#__PURE__*/React.createElement("p", {
    "data-hero-eyebrow": true,
    style: {
      margin: 0,
      marginTop: "var(--sp-3)",
      paddingTop: "var(--sp-4)",
      borderTop: "var(--hairline-on-deep)",
      width: "100%",
      maxWidth: "42ch",
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.6,
      color: "var(--paper-70)"
    }
  }, "Branding, websites and social media, sold separately. Four clients at a time, out of Modesto.")), /*#__PURE__*/React.createElement("div", {
    className: "hero-art",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "auto auto",
      gap: "var(--sp-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-hero-photo": true,
    "data-depth": "0.06",
    style: {
      gridColumn: "1 / -1"
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "16 / 11",
    tone: "warm",
    label: "The room",
    slotId: "hero-1",
    lazy: false
  })), /*#__PURE__*/React.createElement("div", {
    "data-hero-photo": true,
    "data-depth": "0.03"
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "1 / 1",
    tone: "buttermilk",
    label: "A detail",
    slotId: "hero-2",
    lazy: false
  })), /*#__PURE__*/React.createElement("div", {
    "data-hero-photo": true,
    "data-depth": "0.045"
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "1 / 1",
    tone: "powder",
    label: "Something printed",
    slotId: "hero-3",
    lazy: false
  })))), /*#__PURE__*/React.createElement("div", {
    className: "stripe-band",
    style: {
      height: "var(--sp-2)"
    }
  }));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Inquiry.jsx
try { (() => {
const {
  GinghamField,
  Input,
  Textarea,
  Select,
  ChoiceGroup,
  Checkbox,
  Button,
  Notice,
  Rule
} = window.ParasolDesignSystem_5a4a11;

/* A real form. Labels in tracked caps, validation on blur, submit says "Send inquiry" and
   the success state says "Inquiry sent" — the button keeps its name through the flow. */
const BUSINESS_TYPES = ["Salon or spa", "Restaurant or bar", "Wedding venue or planner", "Studio or gym", "Consumer brand", "Something else"];
const BUDGETS = ["Under $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "Over $25,000", "Monthly retainer"];
function Inquiry() {
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [services, setServices] = React.useState([]);
  const check = (key, label) => e => setErrors(prev => Object.assign({}, prev, {
    [key]: e.target.value.trim() ? undefined : label
  }));
  const submit = e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const next = {};
    if (!String(data.get("name") || "").trim()) next.name = "Add your name";
    if (!String(data.get("business") || "").trim()) next.business = "Add a business name";
    setErrors(next);
    if (!Object.keys(next).length) setSent(true);
  };
  return /*#__PURE__*/React.createElement(GinghamField, {
    as: "section",
    id: "inquiry",
    style: {
      padding: "var(--section-y) 0",
      borderTop: "var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "inquiry-grid",
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "grid",
      gridTemplateColumns: "0.8fr 1.2fr",
      gap: "var(--sp-8)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      maxWidth: "18ch",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "Tell us about the room"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-l)",
      lineHeight: "var(--lh-body)",
      maxWidth: "32ch"
    }
  }, "We read every inquiry ourselves and answer within two business days."), /*#__PURE__*/React.createElement(Rule, {
    tone: "soft",
    style: {
      width: "100%"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.7,
      color: "var(--text-muted)"
    }
  }, "hello@parasol.studio", /*#__PURE__*/React.createElement("br", null), "Modesto, California")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--paper)",
      border: "var(--hairline)",
      borderRadius: "var(--radius-1)",
      padding: "var(--sp-6)"
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement(Notice, {
    tone: "success",
    title: "Inquiry sent"
  }, "We have it. Expect a reply from one of us within two business days \u2014 usually with two or three questions about the room."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "s",
    onClick: () => setSent(false)
  }, "Send another inquiry")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    noValidate: true,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-pair",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    name: "name",
    required: true,
    error: errors.name,
    onBlur: check("name", "Add your name")
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Business",
    name: "business",
    required: true,
    error: errors.business,
    onBlur: check("business", "Add a business name")
  })), /*#__PURE__*/React.createElement("div", {
    className: "field-pair",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Business type",
    name: "business_type",
    options: BUSINESS_TYPES
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Budget range",
    name: "budget",
    options: BUDGETS
  })), /*#__PURE__*/React.createElement(ChoiceGroup, {
    label: "What you're after",
    name: "services",
    options: ["Branding", "Web design", "Social media"],
    onChange: setServices,
    style: {
      marginTop: "var(--sp-2)"
    }
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Site or Instagram",
    name: "link",
    type: "url",
    hint: "Whichever is more current."
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Anything else",
    name: "message",
    rows: 4,
    hint: "A paragraph is plenty."
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Send me the occasional note about new work.",
    name: "list"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--sp-4)",
      marginTop: "var(--sp-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit"
  }, "Send inquiry"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body-s)",
      color: "var(--text-muted)"
    }
  }, services.length ? services.length + " of 3 selected" : "Pick one or more services"))))));
}
Object.assign(window, {
  Inquiry,
  BUSINESS_TYPES,
  BUDGETS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Inquiry.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Menu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  MenuRow,
  Accent,
  TextLink
} = window.ParasolDesignSystem_5a4a11;

/* Services and pricing are one section, set as a menu — the artefact every one of these clients
   already prints. No numbered markers: a menu does not number its dishes, and these are à la
   carte. Deliberately type-only, so the page rests between the hero photographs and the work. */
const COURSES = [{
  name: "Branding",
  price: "From $4,200",
  note: "Wordmark, palette, type, and the printed pieces that follow. Enough of a system to hand to anyone.",
  includes: ["Wordmark and palette", "Type system and rules", "Menu, card and signage art", "Files and a short guide"]
}, {
  name: "Web design",
  price: "From $6,500",
  note: "One site that loads fast, reads well on a phone at a table, and books the appointment.",
  includes: ["Up to six pages", "Copy written with you", "Booking handoff", "Two rounds of changes"]
}, {
  name: "Social media",
  price: "From $1,800 / month",
  note: "Monthly content built from real photography of your room and your people. We answer comments in your voice.",
  includes: ["12 posts and 8 stories", "One shoot day a month", "Captions, posting, replies", "A one-page monthly report"]
}];
function Menu({
  onInquiry
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--surface-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-wrap",
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "0 auto",
      padding: "0 var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "var(--sp-5)",
      flexWrap: "wrap",
      borderBottom: "var(--rule-w-heavy) solid var(--espresso)",
      paddingBottom: "var(--sp-3)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "Three services, ", /*#__PURE__*/React.createElement(Accent, null, "\xE0 la carte")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "26ch",
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.5,
      color: "var(--text-muted)"
    }
  }, "Take one, take all three. Most clients start with the brand.")), /*#__PURE__*/React.createElement("div", null, COURSES.map(c => /*#__PURE__*/React.createElement(MenuRow, _extends({
    key: c.name
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "var(--sp-5)",
      flexWrap: "wrap",
      paddingTop: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "52ch",
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.5,
      color: "var(--text-muted)"
    }
  }, "Every project is quoted after the coffee, so these are floors rather than averages. Retainers run in three-month terms. All three together is quoted as one project, which is usually less than the sum."), /*#__PURE__*/React.createElement(TextLink, {
    href: "#inquiry",
    onClick: e => {
      e.preventDefault();
      onInquiry && onInquiry();
    },
    style: {
      fontSize: "var(--fs-body)",
      whiteSpace: "nowrap"
    }
  }, "Ask what yours would cost"))));
}
Object.assign(window, {
  Menu,
  COURSES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Menu.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Process.jsx
try { (() => {
const {
  Accent
} = window.ParasolDesignSystem_5a4a11;

/* The only numbered section on the site, because it is the only one where order carries
   information the reader needs. Set as a run of rows rather than a five-across grid, so it reads
   as a sequence rather than five equal cards. */
const STEPS = [{
  n: "01",
  name: "Coffee",
  body: "Thirty minutes, no deck. What the room is like, who comes in, what is not working. We say yes or point you elsewhere."
}, {
  n: "02",
  name: "Plan",
  body: "We visit, or you send photos. We audit what exists and put the scope and the dates in writing."
}, {
  n: "03",
  name: "Build",
  body: "Brand, site or social — whichever you bought. Two rounds of changes, both scheduled up front."
}, {
  n: "04",
  name: "Launch",
  body: "We ship it, hand over the files, and teach one person on your team how to keep it going."
}, {
  n: "05",
  name: "Run it",
  body: "On a retainer we take the feed from here: monthly plan, one shoot day, posting, and a single page of numbers."
}];
function Process() {
  return /*#__PURE__*/React.createElement("section", {
    id: "process",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--surface-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      maxWidth: "24ch",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "It starts with ", /*#__PURE__*/React.createElement(Accent, null, "coffee")), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column"
    }
  }, STEPS.map(s => /*#__PURE__*/React.createElement("li", {
    key: s.n,
    className: "process-row",
    style: {
      display: "grid",
      gridTemplateColumns: "56px 148px 1fr",
      gap: "var(--sp-4)",
      alignItems: "baseline",
      padding: "var(--sp-4) 0",
      borderTop: "var(--hairline-soft)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-label)",
      letterSpacing: "var(--track-label)",
      color: "var(--text-accent)"
    }
  }, s.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-s)",
      lineHeight: 1.2,
      letterSpacing: "var(--track-display-s)"
    }
  }, s.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.55
    }
  }, s.body))))));
}
Object.assign(window, {
  Process,
  STEPS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Process.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Site.jsx
try { (() => {
const {
  NavBar,
  StripeWipe
} = window.ParasolDesignSystem_5a4a11;

/* Shell: nav, view switching through the stripe wipe, Lenis smooth scroll, and one GSAP
   matchMedia block for every reveal. */
/* No "Pricing" link: prices live on the menu, so a separate pricing page would be a second
   answer to the same question. */
const NAV_LINKS = [{
  label: "Work",
  href: "#work"
}, {
  label: "Services",
  href: "#services"
}, {
  label: "Process",
  href: "#process"
}, {
  label: "About",
  href: "#about"
}];
function Site({
  initialView = "home"
}) {
  const [view, setView] = React.useState(initialView);
  const [wiping, setWiping] = React.useState(false);
  const pending = React.useRef(null);
  const lenisRef = React.useRef(null);
  const goTo = href => {
    if (view !== "home") {
      pending.current = {
        view: "home",
        href
      };
      setWiping(true);
      return;
    }
    const el = href === "#top" ? null : document.querySelector(href);
    const y = el ? el.getBoundingClientRect().top + window.scrollY - 72 : 0;
    if (lenisRef.current) lenisRef.current.scrollTo(y, {
      duration: 0.9
    });else window.scrollTo({
      top: y,
      behavior: "smooth"
    });
  };
  const route = next => {
    pending.current = {
      view: next
    };
    setWiping(true);
  };
  const covered = () => {
    const p = pending.current || {};
    setView(p.view || "home");
    window.scrollTo(0, 0);
    if (lenisRef.current) lenisRef.current.scrollTo(0, {
      immediate: true
    });
    setWiping(false);
    if (p.href) setTimeout(() => goTo(p.href), 420);
    pending.current = null;
  };
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap) return;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    gsap.defaults({
      duration: 0.6,
      ease: "power3.out"
    });
    let raf;
    if (window.Lenis && !lenisRef.current) {
      const lenis = new window.Lenis({
        lerp: 0.09
      });
      lenisRef.current = lenis;
      if (window.ScrollTrigger) lenis.on("scroll", window.ScrollTrigger.update);
      raf = t => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    /* Every reveal is a fromTo with immediateRender:false, so the start state is applied only
       once the tween begins. Content paints from the first frame; a throttled ticker (background
       tab, headless render, print) can never leave the page blank. gsap.from is banned here. */
    const REVEAL = {
      immediateRender: false,
      overwrite: "auto"
    };
    const mm = gsap.matchMedia();
    mm.add({
      isDesktop: "(min-width: 901px)",
      isMobile: "(max-width: 900px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    }, ctx => {
      const {
        isDesktop,
        reduceMotion
      } = ctx.conditions;
      if (view === "home") {
        gsap.timeline({
          defaults: {
            duration: reduceMotion ? 0 : 0.6
          }
        }).fromTo("[data-hero-eyebrow]", {
          autoAlpha: 0
        }, {
          ...REVEAL,
          autoAlpha: 1
        }, 0).fromTo("[data-hero-mark]", {
          y: 16,
          autoAlpha: 0
        }, {
          ...REVEAL,
          y: 0,
          autoAlpha: 1,
          duration: reduceMotion ? 0 : 0.7
        }, 0.08).fromTo("[data-hero-photo]", {
          y: 24,
          autoAlpha: 0
        }, {
          ...REVEAL,
          y: 0,
          autoAlpha: 1,
          stagger: {
            each: 0.08
          }
        }, 0.2).fromTo("[data-hero-line]", {
          y: 12,
          autoAlpha: 0
        }, {
          ...REVEAL,
          y: 0,
          autoAlpha: 1
        }, 0.42).fromTo("[data-hero-cta]", {
          y: 12,
          autoAlpha: 0
        }, {
          ...REVEAL,
          y: 0,
          autoAlpha: 1
        }, 0.5);
      }
      gsap.utils.toArray('[data-parasol-reveal="line"]').forEach(el => {
        gsap.fromTo(el, {
          yPercent: 100
        }, {
          ...REVEAL,
          yPercent: 0,
          duration: reduceMotion ? 0 : 0.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });
      gsap.fromTo("[data-work-item]", {
        y: 20,
        autoAlpha: 0
      }, {
        ...REVEAL,
        y: 0,
        autoAlpha: 1,
        duration: reduceMotion ? 0 : 0.6,
        stagger: {
          each: 0.05
        },
        scrollTrigger: {
          trigger: ".work-grid",
          start: "top 85%",
          once: true
        }
      });
      if (isDesktop && !reduceMotion) {
        gsap.utils.toArray("[data-hero-photo]").forEach(el => {
          gsap.to(el, {
            y: () => -(window.innerHeight * parseFloat(el.dataset.depth || 0.04)),
            ease: "none",
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom top",
              scrub: true
            }
          });
        });
      }
      return () => {};
    });
    /* Watchdog: if the ticker has not advanced shortly after mount, motion is not running here —
       plant everything in its final state rather than leave a reveal mid-flight. */
    const settle = setTimeout(() => {
      if (gsap.ticker.frame > 1) return;
      gsap.set("[data-hero-photo], [data-hero-eyebrow], [data-hero-mark], [data-hero-line], [data-hero-cta], [data-work-item]", {
        autoAlpha: 1,
        y: 0,
        clearProps: "transform,visibility,opacity"
      });
      gsap.set('[data-parasol-reveal="line"]', {
        yPercent: 0,
        clearProps: "transform"
      });
    }, 400);
    return () => {
      clearTimeout(settle);
      mm.revert();
      if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach(t => t.kill());
      if (raf) gsap.ticker.remove(raf);
    };
  }, [view]);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavBar, {
    brand: "Parasol",
    links: NAV_LINKS,
    cta: {
      label: "Start an inquiry",
      href: "#inquiry"
    },
    onNavigate: goTo,
    tone: view === "home" ? "field" : "paper",
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0
    }
  }), view === "home" ? /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onInquiry: e => {
      e.preventDefault();
      goTo("#inquiry");
    },
    onNavigate: goTo
  }), /*#__PURE__*/React.createElement(ClientBand, null), /*#__PURE__*/React.createElement(Work, {
    onOpenCase: () => route("case")
  }), /*#__PURE__*/React.createElement(FrontOfHouse, null), /*#__PURE__*/React.createElement(Menu, {
    onInquiry: () => goTo("#inquiry")
  }), /*#__PURE__*/React.createElement(WhoFor, null), /*#__PURE__*/React.createElement(Process, null), /*#__PURE__*/React.createElement(Testimonial, null), /*#__PURE__*/React.createElement(About, null), /*#__PURE__*/React.createElement(Inquiry, null)) : /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(CaseStudy, {
    onBack: () => route("home"),
    onInquiry: () => goTo("#inquiry")
  })), /*#__PURE__*/React.createElement(SiteFooter, {
    onNavigate: goTo
  }), /*#__PURE__*/React.createElement(StripeWipe, {
    active: wiping,
    onComplete: covered
  }));
}
Object.assign(window, {
  Site,
  NAV_LINKS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/SiteFooter.jsx
try { (() => {
const {
  Eyebrow,
  TextLink,
  Accent
} = window.ParasolDesignSystem_5a4a11;

/* Espresso field. No scallop — the awning was cut in review; the stripe rule above the footer
   carries the house device instead. */
function SiteFooter({
  onNavigate
}) {
  const nav = [["Work", "#work"], ["Services", "#services"], ["Process", "#process"], ["About", "#about"], ["Inquiry", "#inquiry"]];
  const capsLink = {
    fontFamily: "var(--font-sans)",
    fontSize: "var(--fs-label)",
    fontWeight: "var(--fw-label)",
    textTransform: "uppercase",
    letterSpacing: "var(--track-label)"
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--surface-hero)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stripe-band",
    style: {
      height: "var(--sp-2)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "footer-grid",
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "var(--sp-8) var(--gutter) var(--sp-6)",
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr 1fr",
      gap: "var(--sp-7)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-3)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontSize: "var(--fs-display-m)",
      letterSpacing: "var(--track-accent)",
      color: "var(--paper)",
      lineHeight: 1
    }
  }, "Parasol"), /*#__PURE__*/React.createElement(Accent, {
    tone: "deep",
    as: "p",
    style: {
      margin: 0,
      fontSize: "var(--fs-body-l)",
      maxWidth: "28ch",
      lineHeight: 1.3
    }
  }, "Coffee first, contracts later."), /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "paper",
    style: {
      marginTop: "var(--sp-2)"
    }
  }, "Central Valley, California")), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Footer",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      alignItems: "flex-start"
    }
  }, nav.map(([label, href]) => /*#__PURE__*/React.createElement(TextLink, {
    key: href,
    tone: "paper",
    href: href,
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(href);
    },
    style: capsLink
  }, label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-2)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    tone: "paper",
    href: "https://instagram.com",
    style: capsLink
  }, "Instagram"), /*#__PURE__*/React.createElement(TextLink, {
    tone: "paper",
    href: "mailto:hello@parasol.studio",
    style: capsLink
  }, "hello@parasol.studio"), /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "paper",
    style: {
      marginTop: "var(--sp-3)"
    }
  }, "\xA9 2026 Parasol Studio"))));
}
Object.assign(window, {
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Testimonial.jsx
try { (() => {
const {
  Eyebrow,
  Accent,
  Frame
} = window.ParasolDesignSystem_5a4a11;
function Testimonial() {
  return /*#__PURE__*/React.createElement("section", {
    id: "testimonial",
    style: {
      background: "var(--surface-hero)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "quote-grid",
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      gap: "var(--sp-6)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: "1 / 1",
    tone: "warm",
    label: "Owner",
    slotId: "quote-1",
    style: {
      width: "132px"
    }
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-4)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Accent, {
    size: "l",
    tone: "deep",
    as: "p",
    style: {
      margin: 0,
      lineHeight: 1.24,
      maxWidth: "34ch"
    }
  }, "New clients tell us the room looks exactly like the photos. That never used to happen."), /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "paper"
  }, "Owner, Lark & Bloom \u2014 Turlock"))));
}
Object.assign(window, {
  Testimonial
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Testimonial.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/WhoFor.jsx
try { (() => {
const {
  Accent
} = window.ParasolDesignSystem_5a4a11;

/* A filter written as writing, not as UI. The categories sit inline in the accent face, which
   reads as confidence rather than as a tag cloud. Per the non-compete, no clinical or
   medical-aesthetic categories appear. */
function WhoFor() {
  return /*#__PURE__*/React.createElement("section", {
    id: "who",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--surface-warm)",
      borderTop: "var(--hairline)",
      borderBottom: "var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "who-wrap",
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "34ch",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-m)",
      lineHeight: "var(--lh-display-s)",
      letterSpacing: "var(--track-display-s)",
      textWrap: "balance"
    }
  }, "We work with businesses people choose for how they make them feel."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "60ch",
      fontSize: "var(--fs-body-l)",
      lineHeight: 1.6
    }
  }, /*#__PURE__*/React.createElement(Accent, null, "Salons and spas. Restaurants and bars. Wedding venues and the people who plan them. Studios and gyms. Boutiques, and consumer brands with something worth photographing."), " If the room is good, our job is to make the internet agree."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "58ch",
      fontSize: "var(--fs-body-s)",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "We take four clients at a time, so we say no often. Not for you if you want volume posting, the cheapest quote, or twelve rounds of revisions \u2014 we will tell you early rather than take the work.")));
}
Object.assign(window, {
  WhoFor
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/WhoFor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/Work.jsx
try { (() => {
const {
  Frame,
  TextLink,
  Accent
} = window.ParasolDesignSystem_5a4a11;

/* Photography carries this section, so the type gets out of the way: one heading, one link, then
   the grid. Mixed ratios and spans so it reads as a printed spread rather than six equal boxes. */
const WORK = [{
  id: "work-1",
  label: "Lark & Bloom",
  caption: "Lark & Bloom — brand, site, social",
  ratio: "4 / 5",
  tone: "warm",
  span: 2
}, {
  id: "work-2",
  label: "Verano Room",
  caption: "Verano Room — site",
  ratio: "16 / 10",
  tone: "powder",
  span: 4
}, {
  id: "work-3",
  label: "The Ripon Social",
  caption: "The Ripon Social — social",
  ratio: "16 / 10",
  tone: "warm",
  span: 4
}, {
  id: "work-4",
  label: "Palm Court",
  caption: "Palm Court — brand",
  ratio: "4 / 5",
  tone: "buttermilk",
  span: 2
}, {
  id: "work-5",
  label: "Casa Turlock",
  caption: "Casa Turlock — site + social",
  ratio: "1 / 1",
  tone: "warm",
  span: 3
}, {
  id: "work-6",
  label: "Fig & Vine",
  caption: "Fig & Vine — brand, menus",
  ratio: "1 / 1",
  tone: "powder",
  span: 3
}];
function Work({
  onOpenCase
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "work",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--surface-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "0 var(--gutter)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--sp-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: "var(--sp-6)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      maxWidth: "22ch",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-display)",
      fontSize: "var(--fs-display-l)",
      lineHeight: "var(--lh-display)",
      letterSpacing: "var(--track-display)"
    }
  }, "Rooms that look ", /*#__PURE__*/React.createElement(Accent, null, "right"), " online"), /*#__PURE__*/React.createElement(TextLink, {
    href: "#case",
    onClick: e => {
      e.preventDefault();
      onOpenCase && onOpenCase();
    },
    style: {
      fontSize: "var(--fs-body)",
      whiteSpace: "nowrap"
    }
  }, "Open a case study")), /*#__PURE__*/React.createElement("div", {
    className: "work-grid",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: "var(--sp-4)"
    }
  }, WORK.map(w => /*#__PURE__*/React.createElement("div", {
    key: w.id,
    "data-work-item": true,
    style: {
      gridColumn: "span " + w.span
    }
  }, /*#__PURE__*/React.createElement(Frame, {
    ratio: w.ratio,
    tone: w.tone,
    label: w.label,
    caption: w.caption,
    href: "#case",
    slotId: w.id
  }))))));
}
Object.assign(window, {
  Work,
  WORK
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/Work.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing_site/image-slot.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever a design needs an image.
 * You control the slot's shape; it sizes to its container by default. When the search_stock_photos tool
 * is available, prefill the slot by default — write the photo's URL into
 * src (with credit/credit-href); the user can still fill or replace it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The sidecar is a SIBLING of the HTML file that uses this component: the
 * read is a document-relative fetch, and the host resolves the bridge's
 * sidecar writes into the previewed file's directory to match (same
 * contract as design_canvas.jsx). Pages in the same directory share one
 * sidecar; keep slot ids distinct across them.
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          Initial framing baseline: cover | contain.   (default 'cover')
 *                cover starts the image filling the frame (overflow cropped);
 *                contain starts it fully visible (letterboxed). Either way the
 *                user can always pan/scale from there — double-click, or the
 *                Edit control, enters reframe mode (drag to move, scroll or
 *                corner-handles to scale; Escape / click-out commits). The
 *                crop persists alongside the image in the sidecar.
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. Prefill it with a real
 *                photo via search_stock_photos when that tool is available
 *                (set credit/credit-href from the result). A user drop
 *                overrides it; clearing the drop reveals src again.
 *   credit       Attribution text shown as a small overlay at the
 *                bottom-left of the filled slot. REQUIRED whenever src
 *                points at any Unsplash host (images.unsplash.com,
 *                plus.unsplash.com, …): an Unsplash src with no credit
 *                renders an error tile INSTEAD of the photo (Unsplash
 *                terms forbid showing their photos unattributed). Use the
 *                exact form 'Photo by {photographer name} on Unsplash' —
 *                the overlay then links the name to credit-href and
 *                'Unsplash' to the Unsplash homepage, and links back to
 *                unsplash.com automatically get the required utm referral
 *                params appended at render time. The credit belongs to
 *                the src image, so it only shows while src is what's
 *                displayed — a user-dropped image hides it.
 *   credit-href  Link for the photographer's name in the credit overlay
 *                (their Unsplash profile URL from the stock-photo search
 *                results). http(s) URLs only — anything else renders the
 *                name as plain text.
 *
 * Sizing: the slot fills its container by default (width/height 100%).
 * Put it in a sized wrapper — absolutely positioned, a grid cell, a fixed
 * frame — and it takes exactly that box. When the parent's height is
 * indefinite (ordinary flow), it falls back to full width at a 3:2 aspect
 * ratio instead of collapsing. In a shrink-to-fit parent (a float,
 * width:max-content, an unsized absolute wrapper), percentages have
 * nothing to resolve against — size the slot or its wrapper explicitly
 * there. For a fixed-size slot, set
 * width/height on the element itself (inline style), which overrides the
 * default. When
 * layering content above a slot (full-bleed layouts), make the overlay
 * click-through — pointer-events: none on scrims/text plates, re-enabled
 * on interactive children — so the slot's hover controls stay reachable.
 * Keep the slot's bottom-left corner visually clear as well: the credit
 * overlay renders there, and a dark fade or text plate covering it hides
 * the attribution Unsplash's terms require — end the fade above that
 * corner, or keep it nearly transparent where the credit sits.
 *
 * Usage:
 *   <div style="position:relative;width:100%;height:100%">      <!-- full-bleed: -->
 *     <image-slot id="bg" shape="rect"></image-slot>            <!-- fills the wrapper -->
 *   </div>
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */
/* END USAGE */

(() => {
  const STATE_FILE = '.image-slots.state.json';

  // Unsplash terms require visible attribution wherever their photos
  // display, and every link back to unsplash.com must carry utm referral
  // params. Two render-time rules enforce that here:
  //  - an Unsplash-src slot with NO credit attribute renders an error
  //    tile INSTEAD of the photo (an uncredited Unsplash photo on screen
  //    is itself the terms violation, so it never renders bare);
  //  - rendered credit links pointing at unsplash.com get the referral
  //    params appended when absent (credit-href values live in page
  //    content that can't be edited after the fact).
  // Keep the utm_source value in sync with UTM_SOURCE in
  // platform/web-agent/unsplash.ts — this file is a project-local
  // artifact and cannot import it (equality is pinned by tests).
  const UNSPLASH_HOMEPAGE_HREF = 'https://unsplash.com/?utm_source=claude_design&utm_medium=referral';
  // Host rule mirrors the hotlink validator that admits Unsplash srcs into
  // pages in the first place (cdn$ in unsplash.ts: apex or any subdomain)
  // — Unsplash+ results serve from plus.unsplash.com, not just images.*,
  // and an admitted-but-uncredited photo must error whatever unsplash
  // host it rides on.
  // Trailing-dot FQDNs (images.unsplash.com.) are the same host to the
  // browser but would miss the regex — strip one dot so the check fails
  // CLOSED (unrecognized-but-real Unsplash srcs must error, not render).
  const isUnsplashHost = u => {
    try {
      return /(^|\.)unsplash\.com$/.test(new URL(u, document.baseURI).hostname.replace(/\.$/, ''));
    } catch {
      return false;
    }
  };
  // Render-time referral normalization for links back to Unsplash:
  // appends utm_source/utm_medium when absent, preserves every existing
  // query param, never overwrites an existing utm_source, and passes
  // non-Unsplash URLs through untouched. Input is an ABSOLUTE validated
  // http(s) URL (the credit render funnel resolves + validates first).
  const withReferral = href => {
    try {
      const u = new URL(href);
      if (!/(^|\.)unsplash\.com$/.test(u.hostname.replace(/\.$/, ''))) {
        return href;
      }
      if (!u.searchParams.has('utm_source')) {
        u.searchParams.set('utm_source', 'claude_design');
      }
      if (!u.searchParams.has('utm_medium')) {
        u.searchParams.set('utm_medium', 'referral');
      }
      return u.toString();
    } catch (e) {
      return href;
    }
  };
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  // Unload-time flush: save()'s serialization defers a mid-RTT re-fire to a
  // .then that never runs in an unloading document, silently dropping a
  // pagehide commit. Post the current slots immediately instead — content
  // is a superset snapshot of any in-flight save's, the write is a
  // whole-file last-writer-wins replace, and postMessage FIFO delivers it
  // to the host after the in-flight one, so a backend-side reorder at
  // worst reproduces the dropped-commit outcome this flush improves on.
  // Guarded on the initial sidecar read: pre-hydration slots can miss
  // other slots' persisted entries, and flushing it would clobber them —
  // that narrow case stays best-effort (the in-memory merge in load()
  // cannot happen in an unloading document anyway).
  function flushNow() {
    if (!loaded) return;
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    try {
      Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {});
    } catch (e) {}
  }
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet =
  // Fill the container by default: slots are usually placed inside a
  // sized wrapper (a hero frame, a grid cell, an inset:0 layer) and are
  // expected to take that box — a fixed intrinsic size would render as
  // a small tile in the corner of a full-bleed wrapper instead.
  // aspect-ratio is the companion fallback that keeps a bare slot
  // visible when the parent's height is indefinite: height:100%
  // resolves to auto there, and the ratio then derives height from
  // width instead of letting the slot collapse to zero height.
  // Explicit width/height on the element override all of this.
  // color:inherit (not a fixed near-black): the placeholder chrome —
  // empty-state icon/caption (currentColor) and the dashed ring — must
  // read on dark decks too, and the slide's own text color is the one
  // color guaranteed to contrast with the slide background. The soft
  // look comes from opacity on those parts, not from a baked-in alpha.
  ':host{display:block;position:relative;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;' + '  width:100%;height:100%;aspect-ratio:3/2}' + '.empty .cap,.empty .sub{opacity:.75}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(127,127,127,.08)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  // popover=manual promotes the spill to the top layer on reframe, so it is
  // not clipped by any overflow:hidden / clip-path / scroll-container
  // ancestor (a plain z-index can't escape overflow clipping). UA popover
  // defaults (inset:0;margin:auto) are reset; _applyView sets viewport px.
  '.spill{position:fixed;margin:0;inset:auto;border:0;padding:0;background:transparent;' + '  overflow:visible;transform:translate(-50%,-50%);z-index:1;cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px}' + '.empty:hover .sub{opacity:1}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed currentColor;' + '  opacity:.35;transition:border-color .12s,opacity .12s}' + ':host([data-over]) .ring{border-color:#c96442;opacity:1}' + ':host([data-filled]) .ring{display:none}' +
  // Controls overlay INSIDE the frame, pinned to the top-right corner, so
  // a full-bleed slot in an overflow:hidden container still shows them
  // (the old below-mask placement got clipped). Credit sits bottom-left,
  // so top-right avoids collision. The blurred pill background keeps them
  // legible over the image.
  // The UA [popover] base rule styles the element in EVERY state (only
  // display:none is gated on :not(:popover-open), and the display:flex
  // below overrides that) — so the UA resets live HERE, like .spill's,
  // or the ordinary hover-state strip renders as a bordered Canvas box
  // centered by margin:auto. inset:auto precedes top/right (shorthand).
  '.ctl{position:absolute;inset:auto;top:8px;right:8px;margin:0;border:0;padding:0;' + '  background:transparent;overflow:visible;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' +
  // While reframing, the spill owns the top layer and would swallow every
  // click on the in-frame controls. Promoting .ctl into the top layer
  // ABOVE the spill (shown after it — later popovers stack higher) keeps
  // Edit-as-toggle and Replace clickable mid-reframe. _applyView pins it
  // to the frame's top-right in viewport px (translateX(-100%)
  // right-aligns against the computed left edge); inset:auto clears the
  // base rule's top/right so the inline left/top position it alone.
  '.ctl:popover-open{position:fixed;inset:auto;transform:translateX(-100%)}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}' +
  // Replacement in flight: after a src swap the browser keeps painting
  // the PREVIOUS image until the new one decodes, so a Replace would
  // flash the old photo and then pop. Hide the stale frame (visibility,
  // not display — _applyView geometry still applies) and spin until the
  // new image reports in (load/error clears data-swapping).
  ':host([data-swapping]) .frame img{visibility:hidden}' + '.loading{position:absolute;inset:0;display:none;align-items:center;' + '  justify-content:center;pointer-events:none}' + ':host([data-swapping]) .loading{display:flex}' + '.loading::after{content:"";width:22px;height:22px;border-radius:50%;' + '  border:2px solid rgba(127,127,127,.25);border-top-color:currentColor;' + '  animation:om-slot-spin .7s linear infinite}' + '@keyframes om-slot-spin{to{transform:rotate(360deg)}}' +
  // Reduced motion: the static two-tone ring still reads as "working".
  '@media (prefers-reduced-motion:reduce){.loading::after{animation:none}}' + '.credit{position:absolute;left:6px;bottom:6px;max-width:calc(100% - 12px);display:none;' + '  padding:3px 7px;border-radius:5px;background:rgba(0,0,0,.55);color:#fff;' + '  font:10px/1.2 system-ui,-apple-system,sans-serif;text-decoration:none;' + '  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;backdrop-filter:blur(6px)}' +
  // The credit is a SPAN holding one or two <a>s (Unsplash's prescribed
  // form links the photographer AND Unsplash) — anchors style inline so
  // the overlay reads as one line of text.
  '.credit a{color:inherit;text-decoration:none}' + '.credit a:hover,.credit a:focus-visible{text-decoration:underline}' + ':host([data-filled][data-credit]) .credit{display:block}' +
  // Exports must ship JUST the image — no hover controls, no credit chip
  // (the host marks <html data-om-exporting> for the capture window; the
  // page-level hide script can't reach shadow DOM, this rule can).
  ':host-context([data-om-exporting]) .ctl,' + ':host-context([data-om-exporting]) .credit{display:none !important}' +
  // Print must ship just the image too: the hover-gated controls can be
  // mid-hover when print() fires, and the credit chip is screen chrome —
  // the same rule the capture window gets, keyed on print media instead
  // of the host's data-om-exporting mark (the print path sets no mark).
  '@media print{.ctl,.credit{display:none !important}}' +
  // No export-window mask rules here on purpose: the export capture
  // releases the replacement mask by REMOVING data-swapping (the
  // shadow-root pass in pages/export/shared.ts HIDE_EXPORT_CHROME_SCRIPT)
  // — attribute removal works in every engine (:host-context is
  // Chromium-only), is scoped by construction to slots actually
  // mid-swap, and hides the spinner through the same gate. A masked img
  // would otherwise be silently dropped from PPTX decks (the capture
  // walk skips visibility:hidden imgs).
  // Attribution error tile: REPLACES the photo when an Unsplash src has
  // no credit attribute — rendering the photo uncredited is the terms
  // violation, so the photo must not appear at all.
  // Calm and neutral on purpose (review feedback): the tile informs the
  // user; the fix instructions are machine-facing (usage docblock, tool
  // description, and the turn-end scan's bounce copy name the attributes
  // for the agent).
  '.attr-error{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  background:#f2f1ef;color:#6e6c66;user-select:none;' + '  font:13px/1.45 system-ui,-apple-system,sans-serif}' + '.attr-error svg{opacity:.55}' + '.attr-error .cap{max-width:92%;font-weight:500;letter-spacing:.01em}' + ':host([data-attribution-error]) .attr-error{display:flex}' + ':host([data-attribution-error]) .ring{display:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  const warnIcon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/>' + '<path d="M12 9v4"/><path d="M12 17h.01"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'placeholder', 'src', 'id', 'credit', 'credit-href'];
    }

    /** Duplicate-slide hook (called by deck-stage, see its
     *  _remintDuplicateIds): copy this id's stored image, if any, under a
     *  freshly minted key and return that key — so a duplicated slide's
     *  slot keeps its dropped photo instead of reverting to the
     *  placeholder. 'isFree' is the caller's uniqueness check (document
     *  ids); candidates must ALSO be unused in the sidecar, which can
     *  hold keys from other pages sharing the project root. (An EMPTY
     *  slot on another page leaves no sidecar entry, so its id is not
     *  detectable here — a minted key can collide with it and that slot
     *  would show this photo. Same blast radius as two pages reusing an
     *  id by hand, which the shared sidecar already permits.) Returns null
     *  when no id could be minted (caller strips the id, today's
     *  behavior). */
    static cloneSlot(fromId, isFree) {
      if (typeof fromId !== 'string' || !fromId) return null;
      // Pre-hydration the store can't veto candidates or source the copy
      // — degrade to the strip (today's behavior) rather than mint
      // against keys we can't see yet. Any rendered (= droppable) slot
      // means load() has already settled.
      if (!loaded) return null;
      const stem = fromId.replace(/-\d+$/, '') || fromId;
      for (let n = 2; n < 100; n++) {
        const toId = stem + '-' + n;
        if (toId === fromId) continue;
        if (slots[toId] !== undefined) {
          // Reuse a key holding this exact value (bytes AND crop) if no
          // live element here owns it — a duplicate op the host refused
          // after minting leaves such a key behind, and reusing keeps
          // refused retries from accumulating one orphaned copy per
          // attempt. Full equality (not just bytes) so a byte-identical
          // key another PAGE owns with its own crop is stepped past, not
          // adopted or rewritten. (Entries without .u never match.)
          const prev = getSlot(toId);
          const cur = getSlot(fromId);
          if (!(prev && cur && prev.u && prev.u === cur.u && prev.s === cur.s && prev.x === cur.x && prev.y === cur.y && (typeof isFree !== 'function' || isFree(toId)))) continue;
          return toId;
        }
        if (typeof isFree === 'function' && !isFree(toId)) continue;
        const v = getSlot(fromId);
        if (v) setSlot(toId, Object.assign({}, v));
        return toId;
      }
      return null;
    }
    constructor() {
      super();
      // clonable: rail thumbnails deep-clone slides and carry this shadow
      // along; reuse an already-cloned root so upgrade-after-clone works.
      // (Deliberately NOT serializable — a getHTML consumer would embed
      // multi-MB sidecar data-URLs into serialized page HTML.)
      const root = this.shadowRoot || this.attachShadow({
        mode: 'open',
        clonable: true
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="attr-error" part="attribution-error">' + warnIcon + '    <div class="cap">This photo needs attribution</div></div>' + '  <div class="loading" part="loading"></div>' + '  <div class="ring" part="ring"></div>' + '</div>' +
      // Outside .frame, like .spill/.ctl — the frame's overflow:hidden +
      // border-radius/clip-path would cut the credit off on circle/pill/mask.
      // A SPAN, not an <a>: the prescribed Unsplash credit holds two links
      // (photographer + Unsplash), built per-render in _render().
      '<span class="credit" part="credit"></span>' + '<div class="spill" popover="manual" data-dc-edit-transparent>' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' +
      // data-dc-edit-transparent: the DC editor's edit-mode picker lets
      // clicks through for chrome marked with it (EDIT_TRANSPARENT_SEL)
      // — without it, Replace/Edit clicks in Edit mode are swallowed by
      // element selection and the controls look dead.
      '<div class="ctl" popover="manual" data-dc-edit-transparent><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="edit" title="Reframe image">Edit</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ctl = root.querySelector('.ctl');
      this._credit = root.querySelector('.credit');
      this._attrError = root.querySelector('.attr-error');
      // Credit clicks open the link, not browse/reframe.
      this._credit.addEventListener('click', e => e.stopPropagation());
      this._credit.addEventListener('dblclick', e => e.stopPropagation());
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      // Encode-in-flight marker (the owning _ingest generation): while set,
      // the same-src "nothing in flight" clear in _render must not fire —
      // the stored value still points at the OLD image until the encode
      // lands, so that clear would unmask the stale image mid-replace.
      this._swapGen = 0;
      // Render-owned swap in flight: set when _render assigns a new src,
      // cleared only by the img's own load/error (or the empty branch).
      // img.complete CANNOT stand in for this — setting src only QUEUES
      // the current-request swap (a microtask), so synchronously after an
      // assignment, complete still reports the OLD settled request. The
      // pick path does exactly that: the host sets src, credit, and
      // credit-href back-to-back in one task, and renders #2/#3 would
      // read the stale complete === true and drop the mask one render
      // after it was set.
      this._loadPending = false;
      // See _render's empty branch: a transient attribution-error wipe of a
      // showing image must make the follow-up render a replacement (spinner),
      // not a first fill (blank frame).
      this._hidShowing = false;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        // The hidden controls are opacity-0 but still tabbable — without
        // this gate a keyboard user could drive them on a read-only share
        // link (mirrors the dblclick handler's editable gate).
        if (!this.hasAttribute('data-editable')) return;
        if (act === 'replace') {
          this._exitReframe(true);
          // Host-owned picker (Unsplash modal; it also offers local import).
          this.dispatchEvent(new CustomEvent('image-slot:pick', {
            bubbles: true,
            composed: true,
            detail: {
              id: this.id || null
            }
          }));
        }
        if (act === 'edit') {
          if (!this._reframes()) return;
          if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      // load/error also release the replacement-in-flight mask (via the
      // single discipline in _releaseMask): the swap is only revealed once
      // the new image can actually paint (on error the frame shows its
      // background, same as a fresh slot with a broken src).
      this._img.addEventListener('load', () => {
        this._loadPending = false;
        this._releaseMask(true);
        this._applyView();
      });
      this._img.addEventListener('error', () => {
        this._loadPending = false;
        this._releaseMask(true);
      });
      // Gated only on editable — any filled slot can be repositioned/scaled,
      // regardless of fit. Share links (no writeFile) stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
          const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // The host may inject window.omelette.writeFile AFTER the first render;
      // re-render on hover so the editable-gated controls reliably appear.
      this.addEventListener('pointerenter', this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('pointerenter', this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      // commit=false: a disconnect is not a user intent — committing here
      // would persist whatever half-finished drag a React remount or DOM
      // splice happened to interrupt. Deliberate exits commit on their own
      // paths (Escape/click-out/toggle), and unloads commit via pagehide.
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._signalReframe(true);
      // Best-effort commit when the document unloads mid-reframe (a host
      // navigation racing the enter signal, a manual reload, tab close):
      // the sidecar write rides the host bridge, which outlives this
      // document, so the crop survives even though the mode dies with the
      // DOM. Held on the instance so _exitReframe detaches exactly what
      // was attached.
      this._pagehide = () => {
        this._exitReframe(true);
        flushNow();
      };
      window.addEventListener('pagehide', this._pagehide);
      // Promote spill to the top layer, then keep it pinned over the frame:
      // scroll/resize cover the common cases, and a per-frame rect check
      // catches layout shifts that fire neither (an image above finishing
      // load, streamed DOM pushing the slot down, an ancestor transform
      // change) so the overlay can't detach from the frame.
      try {
        this._spill.showPopover();
      } catch {}
      // After the spill, so the controls stack above it in the top layer.
      try {
        this._ctl.showPopover();
      } catch {}
      this._reposition = () => {
        if (this.hasAttribute('data-reframe')) this._applyView();
      };
      window.addEventListener('scroll', this._reposition, true);
      window.addEventListener('resize', this._reposition);
      this._lastRect = '';
      this._watch = () => {
        if (!this.hasAttribute('data-reframe')) return;
        const r = this.getBoundingClientRect();
        const key = r.left + ',' + r.top + ',' + r.width + ',' + r.height;
        if (key !== this._lastRect) {
          this._lastRect = key;
          this._applyView();
        }
        this._watchId = requestAnimationFrame(this._watch);
      };
      this._watchId = requestAnimationFrame(this._watch);
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (this._reposition) {
        window.removeEventListener('scroll', this._reposition, true);
        window.removeEventListener('resize', this._reposition);
        this._reposition = null;
      }
      if (this._watchId) {
        cancelAnimationFrame(this._watchId);
        this._watchId = 0;
      }
      if (this._pagehide) {
        window.removeEventListener('pagehide', this._pagehide);
        this._pagehide = null;
      }
      try {
        this._spill.hidePopover();
      } catch {}
      try {
        this._ctl.hidePopover();
      } catch {}
      this._ctl.style.left = '';
      this._ctl.style.top = '';
      if (commit) this._commitView();
      this._signalReframe(false);
    }

    // Reframe state lives only in this DOM until commit, invisible to the
    // host's dirty signals — announce enter/exit so the host can hold
    // auto-reloads for exactly the gesture (the guest bundle forwards
    // image-slot:reframe to the host as imageSlotReframe). Dispatched on
    // the element (composed, so it escapes shadow roots) while connected;
    // a disconnected exit (disconnectedCallback) falls back to document so
    // the host still hears it.
    _signalReframe(active) {
      const target = this.isConnected ? this : document;
      target.dispatchEvent(new CustomEvent('image-slot:reframe', {
        bubbles: true,
        composed: true,
        detail: {
          active: active,
          id: this.id || null
        }
      }));
    }

    // Public: host's "Import from computer" calls this to run local browse.
    openFilePicker() {
      this._exitReframe(true);
      this._input.click();
    }

    // A src write is a newer intent for this slot's content — the host
    // pick path (setImageSlotImage) or an agent edit — so it must win
    // over any encode still in flight from an earlier drop: left live,
    // that encode lands later, passes _ingest's gen guard, and its
    // setSlot silently overwrites the pick (the stored value shadows
    // src in _render). Bumping _gen kills the encode before its own
    // _swapGen clear runs, so clear the dead claim here too — otherwise
    // _releaseMask (gated on !_swapGen) never fires and the pick's
    // spinner is stranded. src ONLY: the pick sets credit/credit-href
    // in the same task, and clearing _swapGen on those would let the
    // same-src branch unmask the old image mid-encode.
    attributeChangedCallback(name, oldVal, newVal) {
      if (name === 'src' && oldVal !== newVal) {
        this._gen++;
        this._swapGen = 0;
      }
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      // Replacing a shown image: surface the swap through the encode too,
      // not just the decode — otherwise the old photo sits there with no
      // feedback while the canvas re-encode runs. An empty slot keeps its
      // placeholder (no spinner) until the encode lands, as before.
      // _swapGen guards the mask against re-renders DURING the encode
      // (pointerenter, ResizeObserver, another slot's store write): the
      // stored value still resolves to the old image there, so _render's
      // same-src clear would otherwise unmask it mid-replace.
      if (this.hasAttribute('data-filled')) {
        this.setAttribute('data-swapping', '');
        this._swapGen = gen;
      }
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        // Clear BEFORE setSlot: its synchronous re-render must see no
        // pending encode, so a byte-identical re-upload (same data URL, no
        // load event coming) still clears the mask via the complete branch.
        this._swapGen = 0;
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._swapGen = 0;
        // Reveal the kept old image — unless another replacement (a
        // remote pick's src swap) is still in flight, in which case the
        // mask stays until THAT image settles (its load/error releases).
        this._releaseMask();
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is available on any filled slot — the user can
    // always reposition/scale. `fit` only sets the initial baseline (see
    // _geom): contain starts fully-visible, cover starts frame-filling.
    _reframes() {
      return this.hasAttribute('data-filled');
    }

    // The single release discipline for the replacement-in-flight mask
    // (data-swapping). The mask comes off only when BOTH hold:
    //  - no encode is pending (_swapGen) — mid-encode the stored value
    //    still resolves to the old image, so any reveal paints it;
    //  - the frame img has settled on its current src — an unsettled src
    //    means some replacement is still in flight (e.g. a remote pick),
    //    whoever started it, and revealing would paint the previous
    //    frame. The load/error listeners pass settled=true (the event IS
    //    the settlement signal, per spec complete is true by then);
    //    other callers rely on the complete flag (covers loaded AND
    //    failed).
    // Every release path funnels through here EXCEPT _render's empty
    // branch (the img is being cleared — nothing will ever settle).
    _releaseMask(settled) {
      if (!this._swapGen && !this._loadPending && (settled || this._img.complete)) {
        this.removeAttribute('data-swapping');
      }
    }

    // Baseline geometry, shared by clamp/apply/resize. `base` is the scale at
    // view-scale s=1: cover = fill the frame (overflow on the looser axis),
    // contain = fit fully inside (letterboxed). Zooming a contain image past
    // s where it overflows naturally becomes a crop. Null until the img has
    // loaded (naturalWidth is 0 before that) or when the slot has no layout
    // box — ResizeObserver fires with a 0×0 rect under display:none, and
    // clamping against a degenerate 1×1 frame would silently pull the stored
    // pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
      const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
      return {
        iw,
        ih,
        fw,
        fh,
        base
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      // Top-layer controls: pin to the frame's top-right in viewport px
      // (the same 8px inset as the in-frame layout; unscaled — top-layer UI
      // reads as chrome, not page content). BEFORE the geometry branch:
      // placement needs only the frame rect, and a not-yet-loaded or broken
      // src must not leave the promoted strip floating unpositioned. Gated
      // on the popover actually being open: without the Popover API,
      // showPopover() threw (swallowed in _enterReframe), .ctl stays in
      // its in-frame absolute layout, and viewport-px coordinates would
      // shove it off-frame — and matches(':popover-open') itself throws
      // there (unknown pseudo-class), hence the try/catch.
      if (this.hasAttribute('data-reframe')) {
        let onTop = false;
        try {
          onTop = this._ctl.matches(':popover-open');
        } catch {}
        if (onTop) {
          const r = this.getBoundingClientRect();
          this._ctl.style.left = r.right - 8 + 'px';
          this._ctl.style.top = r.top + 8 + 'px';
        }
      }
      if (!g) {
        // Dimensions not known yet (before img load) — centered fit so there
        // is no flash of an unpositioned image before the geometry lands.
        const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = contain ? 'contain' : 'cover';
        return;
      }
      // Baseline (cover-fill or contain-fit) × view scale. Width/height and
      // left/top are all frame-% — depends only on the frame aspect ratio, so
      // a responsive resize keeps the same crop. The spill layer mirrors the
      // same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      if (this.hasAttribute('data-reframe')) {
        // Top-layer spill: position in viewport px over the frame. The top
        // layer escapes ancestor transforms entirely, so EVERY term must be
        // in viewport units: getBoundingClientRect gives the frame's scaled
        // origin AND size, and the rect/layout ratio rescales the ghost —
        // sizing from layout px alone renders it 1/scale too large under a
        // scaled deck slide. Inner ghost + handles stay box-relative.
        const r = this.getBoundingClientRect();
        const sx = g.fw ? r.width / g.fw : 1;
        const sy = g.fh ? r.height / g.fh : 1;
        this._spill.style.width = g.iw * k * sx + 'px';
        this._spill.style.height = g.ih * k * sy + 'px';
        this._spill.style.left = r.left + (50 + this._view.x) / 100 * r.width + 'px';
        this._spill.style.top = r.top + (50 + this._view.y) / 100 * r.height + 'px';
      }
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      // An Unsplash src with no credit attribute must NOT render — showing
      // the photo uncredited is the Unsplash-terms violation itself. The
      // error tile replaces the photo until the credit is written. A
      // user-dropped image is the user's own content and always renders.
      // Trimmed: credit is agent/user-editable content, and a whitespace-
      // only value must count as missing — otherwise it would suppress the
      // error tile AND render an empty credit box (no text, no links),
      // exactly the unattributed state this gate exists to prevent.
      const credit = (this.getAttribute('credit') || '').trim();
      const attrError = !!(!credit && !this._userUrl && srcAttr && isUnsplashHost(srcAttr));
      this.toggleAttribute('data-attribution-error', attrError);
      if (url && !attrError) {
        const prev = this._img.getAttribute('src');
        if (prev !== url) {
          // Replacing an already-shown image: mark the swap BEFORE setting
          // src so the stale frame is never revealed (see the data-swapping
          // stylesheet rules). First fill (prev empty) keeps the existing
          // placeholder-until-load behavior — no spinner. _hidShowing
          // covers the pick path's transient attribution-error wipe: prev
          // is gone, but an image WAS showing, so this is a replacement.
          if (prev || this._hidShowing) this.setAttribute('data-swapping', '');
          // Mark the swap BEFORE assigning src: complete keeps reporting
          // the old settled request until the browser's
          // update-the-image-data microtask runs, so same-task re-renders
          // (the pick path's credit/credit-href setAttributes) need this
          // flag, not complete, to know a load is in flight.
          this._loadPending = true;
          this._img.src = url;
          this._ghost.src = url;
        } else {
          // Same-src re-render — release if settled, so an ingest-set
          // spinner can't stick after a byte-identical re-upload (same
          // data URL, no further load event ever fires).
          this._releaseMask();
        }
        this._hidShowing = false;
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this.removeAttribute('data-swapping');
        // The src is being removed — no load/error will ever fire for it.
        this._loadPending = false;
        // A transient attribution-error wipe of a showing image happens on
        // the pick path: the host sets src one setAttribute before credit,
        // so render N hides the old image (attrError) and render N+1
        // restores a URL. Remember the wipe so that restore renders as a
        // replacement (spinner), not a first fill (blank frame).
        this._hidShowing = attrError && !!this._img.getAttribute('src');
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        // The error tile owns the blocked-photo state; .empty stays for
        // the genuinely-empty slot.
        this._empty.style.display = attrError ? 'none' : 'flex';
        this.removeAttribute('data-filled');
      }

      // Credit belongs to the author src, so a user drop hides it.
      // textContent + the http(s)-only funnel keep external strings inert.
      const showCredit = !!(url && credit && !this._userUrl && !attrError);
      this._credit.textContent = '';
      if (showCredit) {
        // Validate once (resolved against the document, http(s) only),
        // then append the terms-required utm referral params to links
        // that point back at unsplash.com.
        let href = '';
        const rawHref = this.getAttribute('credit-href') || '';
        if (rawHref) {
          try {
            const u = new URL(rawHref, document.baseURI);
            if (u.protocol === 'http:' || u.protocol === 'https:') {
              href = withReferral(u.href);
            }
          } catch {}
        }
        const mkLink = (text, linkHref) => {
          const a = document.createElement('a');
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
          a.setAttribute('href', linkHref);
          a.textContent = text;
          return a;
        };
        // Unsplash's prescribed credit is TWO links — the photographer's
        // name to their profile (credit-href) and 'Unsplash' to the
        // homepage. Render that split whenever the text has the canonical
        // shape; other text keeps the legacy single-link rendering.
        const m = /^Photo by (.+) on Unsplash$/.exec(credit);
        if (m) {
          this._credit.appendChild(document.createTextNode('Photo by '));
          this._credit.appendChild(href ? mkLink(m[1], href) : document.createTextNode(m[1]));
          this._credit.appendChild(document.createTextNode(' on '));
          this._credit.appendChild(mkLink('Unsplash', UNSPLASH_HOMEPAGE_HREF));
        } else if (href) {
          this._credit.appendChild(mkLink(credit, href));
        } else {
          this._credit.textContent = credit;
        }
      }
      this.toggleAttribute('data-credit', showCredit);
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing_site/image-slot.js", error: String((e && e.message) || e) }); }

__ds_ns.Accent = __ds_scope.Accent;

__ds_ns.Frame = __ds_scope.Frame;

__ds_ns.GinghamField = __ds_scope.GinghamField;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.MenuRow = __ds_scope.MenuRow;

__ds_ns.StripeBand = __ds_scope.StripeBand;

__ds_ns.StripeWipe = __ds_scope.StripeWipe;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Notice = __ds_scope.Notice;

__ds_ns.PaperCard = __ds_scope.PaperCard;

__ds_ns.Rule = __ds_scope.Rule;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.ChoiceGroup = __ds_scope.ChoiceGroup;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.NavBar = __ds_scope.NavBar;

})();
