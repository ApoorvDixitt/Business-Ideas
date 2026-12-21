import PropTypes from "prop-types";
import { useState } from "react";
import { hero } from "../../../content/v4/hero";
import { LeadModal } from "../homepage/shared/LeadModal";

/**
 * Page wrapper for the workshop pages: every "#register" button on the page (hero, fee card, sticky bar)
 * opens the same lead popup as the homepage, wired to this page's form. Clicks are caught here, so the
 * buttons themselves stay plain links.
 */
export function LeadPopupRoot({ formId, programId, className, children }) {
  const [open, setOpen] = useState(false);
  const onClick = (e) => {
    const a = e.target.closest?.('a[href="#register"]');
    if (!a) return;
    e.preventDefault();
    setOpen(true);
  };
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className={className} onClick={onClick}>
      {children}
      <LeadModal
        open={open}
        onClose={() => setOpen(false)}
        askEmail
        title={hero.lead.modalTitle}
        subtitle={hero.lead.modalSubtitle}
        cta={hero.lead.modalCta}
        formId={formId}
        programId={programId}
      />
    </div>
  );
}

LeadPopupRoot.propTypes = {
  formId: PropTypes.number.isRequired,
  programId: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.node,
};
