import { GlowButton } from "../components/v4/homepage/shared/GlowButton";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-v4-ink font-fira-sans text-v4-cream px-6 text-center">
      <p className="text-[14px] leading-[160%] tracking-[1.75px] uppercase text-v4-cream/40">404</p>
      <h1 className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">Page not found</h1>
      <p className="max-w-[400px] text-[16px] leading-[150%] text-v4-cream/60">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-2">
        <GlowButton
          variant="primary"
          href="/"
          className="!h-[46px] !px-8 !text-[16px]"
        >
          Go to homepage
        </GlowButton>
      </div>
    </div>
  );
}
