import { forwardRef, useContext } from "react";
import PropTypes from "prop-types";
import { footer } from "../../../content/v4/footer";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { Container } from "./shared/Container";

const IST_LABEL = "Indian Standard Time (+5:30 hrs)";
const EST_LABEL = "Eastern Standard Time (-5:00 hrs)";

const LINK = "text-[16px] leading-[120%] whitespace-nowrap text-white/60 transition-colors duration-200 hover-fine:text-white";
const META = "text-[12px] leading-[120%] whitespace-nowrap text-white/40";
const M_LINK = "text-[16px] leading-[144%] whitespace-nowrap text-white/60 transition-colors duration-200 hover-fine:text-white";
const M_HEADING = "text-[16px] leading-[130%] font-medium whitespace-nowrap";
const M_BASE = "text-[12px] leading-[120%] whitespace-nowrap text-white/60 tabular-nums";

const mobileGroups = [...footer.groups].sort((a, b) => a.mobile.order - b.mobile.order);
const courseGroups = mobileGroups.filter((g) => !g.mobile.divided);
const dividedGroups = mobileGroups.filter((g) => g.mobile.divided);

function Logo() {
  return (
    <a href="#" aria-label={footer.logoAlt} className="block w-[109px]">
      <img src="/images/v4/homepage/footer/logo.svg" alt="" width={109} height={22} loading="lazy" decoding="async" className="block h-[22px] w-[109px]" />
    </a>
  );
}

function Social({ className }) {
  return (
    <ul className={`flex gap-4 ${className}`}>
      {footer.social.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            aria-label={s.label}
            className="flex size-[42px] items-center justify-center rounded-[8px] bg-v4-chip transition-[filter] duration-200 hover-fine:brightness-150"
          >
            <img src={s.icon} alt="" width={s.w} height={s.h} loading="lazy" decoding="async" style={{ width: s.w, height: s.h }} className="block max-w-none" />
          </a>
        </li>
      ))}
    </ul>
  );
}

Social.propTypes = {
  className: PropTypes.string,
};

// "Need help? Write to hi@outskill.com", under the social tiles.
function HelpLine({ className }) {
  return (
    <p className={`text-white/60 ${className}`}>
      {footer.help.text}{" "}
      <a
        href={`mailto:${footer.help.email}`}
        className="text-white underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover-fine:decoration-white"
      >
        {footer.help.email}
      </a>
    </p>
  );
}

HelpLine.propTypes = {
  className: PropTypes.string,
};

function FooterMobile({ timezone }) {
  return (
    <Container>
      <Logo />
      {/* Five 42px tiles need 274px; below that (320 wide) the gaps give way. */}
      <Social className="pt-[25px] gap-[min(16px,calc((100%-210px)/4))]" />
      <HelpLine className="mt-5 text-[14px] leading-[140%]" />

      <div className="mt-[42px] h-px bg-white/10" />

      {/* Course groups: link left, meta right */}
      <div className="flex flex-col gap-6 pt-[42px]">
        {courseGroups.map((group) => (
          <nav key={group.title} aria-label={group.mobile.title ?? group.title}>
            <p className={M_HEADING}>{group.mobile.title ?? group.title}</p>
            <ul className="flex flex-col gap-[18px] pt-3">
              {group.links.map((link) => (
                <li key={link.label} className="flex items-center justify-between gap-4">
                  <a href={link.href} className={`${M_LINK} shrink-0`}>{link.label}</a>
                  {link.meta && (
                    <span className="min-w-0 text-right text-[12px] leading-[120%] text-white/40 tabular-nums">
                      {link.mobileMeta ?? link.meta}
                      {link.free && (
                        <>{", "}<span className="text-[#c4f64a]">{footer.freeLabel}</span></>
                      )}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* "Outskill" block under its own divider */}
      {dividedGroups.map((group) => (
        <nav key={group.title} aria-label={group.mobile.title ?? group.title} className="mt-8 border-t border-white/10 pt-[42px]">
          <p className={M_HEADING}>{group.mobile.title ?? group.title}</p>
          <ul className="flex flex-col gap-[18px] pt-5">
            {group.links.map((link) => (
              <li key={link.label} className="flex items-baseline gap-2">
                <a href={link.href} className={M_LINK}>{link.label}</a>
                {link.badge && <span className="text-[12px] leading-[120%] text-[#c4f64a]">{link.badge}</span>}
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <div className="mt-[37px] h-px bg-white/10" />

      {/* Base: selectors, legal links, copyright */}
      <div className={`${M_BASE} flex flex-col gap-3 pt-6`}>
        <div className="flex items-center gap-[18px]">
          <span className="flex items-center gap-[6px]">
            <img src={footer.globe.mobile} alt="" width={12} height={12} loading="lazy" decoding="async" />
            {timezone}
          </span>
          <span className="flex items-center gap-[3px]">
            <span className="w-3 text-center">{footer.currency.symbol}</span>
            {footer.currency.code}
          </span>
        </div>
        <p className="flex items-center gap-2">
          {footer.legal.links.map((l, i) => (
            <span key={l.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">·</span>}
              <a href={l.href} className="transition-colors duration-200 hover-fine:text-white">{l.label}</a>
            </span>
          ))}
        </p>
        <p>{footer.legal.copyright}</p>
      </div>
    </Container>
  );
}

function FooterDesktop({ timezone }) {
  return (
    <Container grid>
      {/* Brand and social */}
      <div className="col-[1/span_5] flex flex-col">
        <Logo />
        <Social className="pt-8" />
        <HelpLine className="mt-6 text-[16px] leading-[130%]" />
      </div>

      {/* Newsletter */}
      <div className="col-[7/span_4] flex flex-col" style={{ fontFeatureSettings: '"ss04" 1' }}>
        <div className="flex flex-col gap-1 whitespace-nowrap">
          <p className="text-[20px] leading-[135%] font-medium">{footer.newsletter.title}</p>
          <p className="text-[16px] leading-[120%] text-white/60">{footer.newsletter.sub}</p>
        </div>
        <div className="pt-[21px] w-full">
          <iframe
            src="https://embeds.beehiiv.com/a086d7f5-5e02-4e85-ae52-9cda825501ed?slim=true"
            title="Outskill newsletter signup"
            data-test-id="beehiiv-embed"
            height="52"
            frameBorder="0"
            scrolling="no"
            style={{ margin: 0, borderRadius: 0, backgroundColor: "transparent", width: "100%" }}
          />
        </div>
      </div>

      <div className="col-span-10 pt-[52px]">
        <div className="h-px bg-white/10" />
      </div>

      {/* Link groups */}
      {footer.groups.map((group) => (
        <nav key={group.title} aria-label={group.title} className={`${group.col} flex flex-col pt-[52px]`}>
          <p className="text-[16px] leading-[130%] font-medium whitespace-nowrap" style={{ fontFeatureSettings: '"salt" 1' }}>
            {group.title}
          </p>
          <ul className="flex flex-col gap-5 pt-5">
            {group.links.map((link) => (
              <li key={link.label} className="flex flex-col">
                <span className="flex items-baseline gap-2">
                  <a href={link.href} className={LINK}>{link.label}</a>
                  {link.badge && <span className="text-[12px] leading-[120%] text-[#c4f64a]">{link.badge}</span>}
                </span>
                {link.meta && (
                  <span className={`${META} pt-1`}>
                    {link.meta}
                    {link.free && (
                      <>{", "}<span className="text-[#c4f64a]">{footer.freeLabel}</span></>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <div className="col-span-10 pt-[52px]">
        <div className="h-px bg-white/10" />
      </div>

      {/* Legal bar */}
      <div className={`${META} col-span-10 flex items-center justify-between pt-7`}>
        <p className="flex items-center gap-2">
          <span>{footer.legal.copyright}</span>
          {footer.legal.links.map((l) => (
            <span key={l.label} className="flex items-center gap-2">
              <span aria-hidden="true">·</span>
              <a href={l.href} className="transition-colors duration-200 hover-fine:text-white/70">{l.label}</a>
            </span>
          ))}
        </p>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-[6px]">
            <img src={footer.globe.desktop} alt="" width={12} height={12} loading="lazy" decoding="async" />
            {timezone}
          </span>
          <span className="flex items-center gap-[3px]">
            <span className="w-3 text-center">{footer.currency.symbol}</span>
            {footer.currency.code}
          </span>
        </div>
      </div>
    </Container>
  );
}

export const Footer = forwardRef(function Footer(_, ref) {
  const isMobile = useIsMobile();
  const { currency } = useContext(CurrencyContext);
  const timezone = currency === "USD" ? EST_LABEL : IST_LABEL;
  return (
    <footer
      ref={ref}
      className="min-h-[922px] bg-v4-footer py-[120px] text-white font-fira-sans mobile:min-h-0 mobile:pt-[60px] mobile:pb-[calc(40px+env(safe-area-inset-bottom))]"
    >
      {isMobile ? <FooterMobile timezone={timezone} /> : <FooterDesktop timezone={timezone} />}
    </footer>
  );
});
