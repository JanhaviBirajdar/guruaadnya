import { useEffect } from 'react';

export function SeoHead({ title, description }) {
  useEffect(() => {
    const baseTitle = 'Guru Aadnya Charitable Trust';
    document.title = title ? `${title} | ${baseTitle}` : `${baseTitle} — Animal Rescue, Care & Protection`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
