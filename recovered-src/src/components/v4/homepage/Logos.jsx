import PropTypes from "prop-types";
import { logos } from "../../../content/v4/logos";
import { Art } from "./shared/Art";
import { Container } from "./shared/Container";

export function Logos({ theme = "light" }) {
  const dark = theme === "dark";
  // Dark: white logos on the ink background (the logo art is black).
  const logoTone = dark ? "[filter:brightness(0)_invert(1)]" : "";
  return (
    <section aria-labelledby="v4-logos-title" className={`relative z-[1] h-[320px] ${dark ? "bg-v4-ink text-v4-cream" : "bg-white text-v4-ink"} pt-[60px] font-fira-sans mobile:h-auto mobile:pt-[71px] mobile:pb-[60px]`}>
      <Container className="flex flex-col items-center gap-6 mobile:gap-5">
        <header className="flex flex-col items-center gap-[6px] text-center leading-[135%] whitespace-nowrap mobile:whitespace-normal">
          <h2 id="v4-logos-title" className="text-[20px] font-medium mobile:text-[16px]">
            {logos.title}
          </h2>
          <p className={`text-[16px] ${dark ? "text-[rgba(255,255,255,0.56)]" : "text-[rgba(8,9,10,0.56)]"}`}>{logos.sub}</p>
        </header>
        {/* Desktop */}
        <div className={`flex flex-col items-center gap-5 mobile:hidden ${logoTone}`}>
          {logos.rows.map((row, r) => (
            <ul key={r} className="flex items-center justify-center" style={{ gap: row.gap }}>
              {row.logos.map((logo) => (
                <li key={logo.name}>
                  <span className="sr-only">{logo.name}</span>
                  <Art
                    width={logo.width}
                    height={logo.height}
                    clip={"clip" in logo ? logo.clip : false}
                    layers={logo.layers}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Mobile: 3-col grid, each logo scaled to fit */}
        <ul className={`hidden mobile:grid grid-cols-3 gap-x-4 gap-y-6 w-full ${logoTone}`}>
          {logos.rows.flatMap((row) => row.logos).map((logo) => (
            <li key={logo.name} className="flex items-center justify-center h-[56px] [zoom:0.82]">
              <span className="sr-only">{logo.name}</span>
              <Art
                width={logo.width}
                height={logo.height}
                clip={"clip" in logo ? logo.clip : false}
                layers={logo.layers}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

Logos.propTypes = { theme: PropTypes.oneOf(["light", "dark"]) };
