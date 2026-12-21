import { stories } from "../../../content/v4/stories";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { Container } from "./shared/Container";
import { Stories, StoriesMobile } from "./mondayMorning/Stories";
import { Videos, VideosMobile } from "./mondayMorning/Videos";
import { Community, CommunityMobile } from "./mondayMorning/Community";

const { community } = stories;

/**
 * storiesOnly: learner stories only, no video row and no community block (free workshops).
 * light: the section sits on white with an ink header; the stories card itself stays dark.
 */
export function MondayMorning({ content = stories, storiesOnly = false, light = false }) {
  const isMobile = useIsMobile();
  const v = { content, storiesOnly, light };
  return isMobile ? <MondayMorningMobile {...v} /> : <MondayMorningDesktop {...v} />;
}

function MondayMorningDesktop({ content, storiesOnly, light }) {
  return (
    <section aria-labelledby="v4-monday-title" className={`relative z-10 overflow-x-clip font-fira-sans ${light ? "bg-white py-[120px] text-v4-ink" : "bg-v4-ink pt-[92px] pb-[121px] text-white"}`}>
      <Container>
        <div className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase">{content.eyebrow}</p>
          <h2 id="v4-monday-title" className="text-[40px] leading-[120%] font-medium">{content.title}</h2>
          <p className={`text-[16px] leading-[150%] ${light ? "text-v4-ink/60" : "text-white/60"}`}>{content.sub}</p>
        </div>
        <div className={light ? "mt-8" : "mt-[46px]"}>
          <Stories content={content} />
        </div>
      </Container>

      {!storiesOnly && (
        <div className="mt-[120px]">
          <Videos />
        </div>
      )}

      {!storiesOnly && (<>
      <Container>
        <div className="flex flex-col gap-2 mt-[125px]" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase">{community.eyebrow}</p>
          <h2 className="max-w-[774px] text-[40px] leading-[120%] font-medium">{community.title}</h2>
          <p className="text-[16px] leading-[150%] text-white/60">{community.sub}</p>
        </div>
      </Container>
      <div className="mt-[42px]">
        <Community />
      </div>
      </>)}
    </section>
  );
}

function MondayMorningMobile({ content, storiesOnly, light }) {
  return (
    <section aria-labelledby="v4-monday-title" className={`relative z-10 overflow-x-clip font-fira-sans ${light ? "bg-white py-20 text-v4-ink" : "bg-v4-ink pt-[71px] pb-[71px] text-white"}`}>
      <Container>
        <div className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[12px] leading-[160%] tracking-[1.75px] uppercase">{content.eyebrow}</p>
          <h2 id="v4-monday-title" className="max-w-[291px] text-[28px] leading-[120%] font-medium">{content.title}</h2>
          <p className={`text-[16px] leading-[150%] ${light ? "text-v4-ink/60" : "text-white/60"}`}>{content.sub}</p>
        </div>
        <div className={light ? "mt-6" : "mt-16"}>
          <StoriesMobile content={content} />
        </div>
        {!storiesOnly && (<>
        <div className="mt-[60px]">
          <VideosMobile />
        </div>
        <div className="flex flex-col gap-2 mt-[87px]" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[12px] leading-[160%] tracking-[1.75px] uppercase">{community.eyebrow}</p>
          <h2 className="max-w-[260px] text-[28px] leading-[120%] font-medium">{community.title}</h2>
          <p className="text-[16px] leading-[150%] text-white/60">{community.sub}</p>
        </div>
        <div className="mt-8">
          <CommunityMobile />
        </div>
        </>)}
      </Container>
    </section>
  );
}
