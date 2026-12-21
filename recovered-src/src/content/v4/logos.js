const A = "/images/v4/homepage/logos";

export const logos = {
  title: "Elevate your Professional Network",
  sub: "Discover Your Place Among Professionals from Leading Brands",
  rows: [
    {
      gap: 28,
      logos: [
        { name: "Microsoft", width: 104, height: 43, layers: [{ src: `${A}/microsoft.svg`, left: -2, top: 11, width: 104, height: 21, fit: "fill" }] },
        {
          name: "Adobe",
          width: 117,
          height: 42,
          layers: [
            { src: `${A}/adobe-mark.svg`, inset: "23.81% 66.67% 23.81% 11.97%", fit: "fill" },
            { src: `${A}/adobe-word.svg`, inset: "33.33% 17.95% 33.33% 39.32%", fit: "fill" },
          ],
        },
        { name: "Amazon", width: 97, height: 42, layers: [{ src: `${A}/amazon.svg`, left: 17, top: 15, width: 67, height: 20, fit: "fill" }] },
        { name: "Swiggy", width: 116, height: 43, layers: [{ src: `${A}/swiggy.svg`, left: 19, top: 11, width: 78, height: 22, fit: "fill" }] },
      ],
    },
    {
      gap: 20,
      logos: [
        {
          name: "CRED",
          width: 106,
          height: 44,
          layers: [
            { fill: "#08090a", left: 18, top: 9, width: 68, height: 27, mask: { src: `${A}/cred-mask.png`, size: "68px 26px", position: "0px 1px" } },
          ],
        },
        { name: "Google", width: 101, height: 44, layers: [{ src: `${A}/google.svg`, left: 20, top: 14, width: 63, height: 20, fit: "fill" }] },
        { name: "Uber", width: 75, height: 44, layers: [{ src: `${A}/uber.svg`, left: 14, top: 14, width: 48, height: 16, fit: "fill" }] },
        {
          name: "Infosys",
          width: 96,
          height: 44,
          layers: [
            {
              src: `${A}/infosys.svg`,
              left: 14.5,
              top: 8.5,
              width: 72,
              height: 27,
              clip: true,
              crop: { left: "4.86%", top: "5.56%", width: "93.06%", height: "92.59%" },
            },
          ],
        },
        {
          name: "Disney+",
          width: 75,
          height: 49,
          clip: true,
          layers: [
            { src: `${A}/disney.svg`, left: 8, top: 8, width: 60, height: 33, clip: true, crop: { left: "0%", top: "0%", width: "183.33%", height: "96.97%" } },
          ],
        },
      ],
    },
  ],
};
