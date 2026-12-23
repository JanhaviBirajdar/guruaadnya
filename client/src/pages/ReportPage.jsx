import React from 'react';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { RescueReportForm } from '../components/Forms.jsx';
import { WhatsAppIcon } from '../components/Icons.jsx';
import { CURATED_PHOTOS } from '../data/mediaAssets.js';

export function ReportPage() {
  const { trust } = useTrust();
  const whatsapp = trust?.contact?.whatsapp?.trim();
  const waHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        'URGENT: I am reporting an injured or distressed animal.'
      )}`
    : null;

  return (
    <div>
      <SeoHead
        title="Report an Animal in Need"
        description="Log exact location details and injury observations so the Guru Aadnya rescue desk can coordinate immediate animal welfare support."
      />
      <PageBanner
        eyebrow="Field Dispatch"
        title="Report an Animal in Need"
        lead="Submit exact location particulars and clinical observations so our rescue desk can coordinate response."
        bgImage={CURATED_PHOTOS.rescueOps.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Incident Log"
            title="Rescue Dispatch Form"
            lead="Please remain near the animal if it is safe to do so until coordinates are confirmed."
          />

          <div className="split-layout">
            <RescueReportForm idPrefix="report-page" />
            <div className="urgent-callout">
              <span className="eyebrow no-line" style={{ color: 'var(--oxblood)' }}>
                Critical Care Protocol
              </span>
              <h3>If the Case Is Life-Threatening</h3>
              <p>
                Do not await a delayed reply. If it is safe to transport the animal, convey it
                immediately to the nearest veterinary clinic, or contact an adjacent municipal or
                charitable animal helpline. We operate a compact field team and may already be
                attending an active emergency.
              </p>
              <p style={{ marginBottom: waHref ? '16px' : 0, fontWeight: 600 }}>
                Rescue WhatsApp Desk: {trust?.contact?.phone || '+91 91305 96695'}
              </p>
              {waHref && (
                <a className="btn btn-whatsapp btn-sm" href={waHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Message Rescue Desk on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
