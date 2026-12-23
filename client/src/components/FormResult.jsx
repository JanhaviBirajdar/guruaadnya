import React, { useState } from 'react';
import { useTrust } from '../context/TrustContext.jsx';

export function FormResult({ result, error }) {
  const { trust } = useTrust();
  const [copied, setCopied] = useState(false);

  if (error) {
    return (
      <div className="form-status error" role="alert">
        <strong>Submission Notice:</strong> {error}
      </div>
    );
  }

  if (!result) return null;

  const whatsapp = trust?.contact?.whatsapp?.trim();
  const waHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(result.summary)}`
    : null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="form-status" aria-live="polite">
      <p style={{ marginBottom: '8px' }}>
        <strong>Sent to Guru Aadnya Trust Desk</strong>
        {result.id ? ` · Reference #${String(result.id).slice(-6).toUpperCase()}` : ''}
      </p>
      <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
        {waHref
          ? 'Your submission has been forwarded to guruadnya4wellbeing@gmail.com. You may also dispatch this formatted summary directly via WhatsApp.'
          : 'Your submission has been forwarded to guruadnya4wellbeing@gmail.com. You may copy the formal summary below for your records.'}
      </p>
      <textarea
        className="dispatch-preview"
        readOnly
        rows={6}
        value={result.summary}
      />
      <div className="btn-row" style={{ marginTop: '12px' }}>
        <button type="button" className="btn btn-outline" onClick={handleCopy}>
          {copied ? 'Summary Copied' : 'Copy Summary'}
        </button>
        {waHref && (
          <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">
            Dispatch via WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
