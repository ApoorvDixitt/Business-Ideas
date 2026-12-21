import PropTypes from "prop-types";
import { useState } from "react";
import { hero } from "../../../../content/v4/hero";
import { GlowButton } from "./GlowButton";
import { LEAD_FORM_ID } from "../../../../utils/leadFlow";
import { LeadModal } from "./LeadModal";

/**
 * A CTA button that opens the lead popup (email, name and phone).
 * variant "glow" = the lime GlowButton; "plain" = a bare <button> styled by `className`.
 */
export function LeadButton({ variant = "glow", id, className = "", glowLime = false, children }) {
  const [open, setOpen] = useState(false);
  const openModal = (e) => {
    e.preventDefault();
    setOpen(true);
  };
  return (
    <>
      {variant === "glow" ? (
        <GlowButton variant="primary" glowLime={glowLime} id={id} href="#" onClick={openModal} className={className}>
          {children}
        </GlowButton>
      ) : (
        <button type="button" id={id} onClick={openModal} className={className}>
          {children}
        </button>
      )}
      <LeadModal
        open={open}
        onClose={() => setOpen(false)}
        askEmail
        formId={LEAD_FORM_ID}
        title={hero.lead.modalTitle}
        subtitle={hero.lead.modalSubtitle}
        cta={hero.lead.modalCta}
      />
    </>
  );
}

LeadButton.propTypes = {
  variant: PropTypes.oneOf(["glow", "plain"]),
  id: PropTypes.string,
  className: PropTypes.string,
  glowLime: PropTypes.bool,
  children: PropTypes.node.isRequired,
};
