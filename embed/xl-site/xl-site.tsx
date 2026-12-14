import React, { useEffect } from 'react';
import type { FC } from 'react';
import clsx from 'clsx';
import styles from './xl-site.module.css';
import type { XlSiteProps } from './xl-site.props';

// The Xtreme Living site is kept in GitHub (BecauseMarketing2025/extreme-living, branch live-site, folder site/).
// This component defines a custom element, <xl-site>, that loads that page from GitHub and runs it in place,
// so pushing to the branch updates the live site (raw.githubusercontent caches about 5 minutes; media comes
// through jsDelivr).
const REPO = 'BecauseMarketing2025/extreme-living';
const BRANCH = 'live-site';
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/site/`;
const CDN = `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/site/`;

const rewrite = (text: string) => text.replace(/(["'(])img\//g, `$1${CDN}img/`);

function bannerOffset() {
  // Wix's free-plan banner sits above the page; the site's fixed header and pinned parts go below it.
  const ad = document.getElementById('WIX_ADS');
  const h = ad ? Math.max(0, Math.round(ad.getBoundingClientRect().bottom)) : 0;
  document.documentElement.style.setProperty('--xlb', `${h}px`);
}

function runScript(src: HTMLScriptElement, into: Node) {
  const s = document.createElement('script');
  s.textContent = rewrite(src.textContent || '');
  into.appendChild(s);
}

async function mount(host: HTMLElement) {
  const res = await fetch(`${RAW}index.html`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`xl-site: ${res.status}`);
  const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
  doc.head.querySelectorAll('link[rel="stylesheet"], link[rel="preconnect"], style').forEach((n) => {
    const c = n.cloneNode(true) as HTMLElement;
    if (c.tagName === 'STYLE') c.textContent = rewrite(c.textContent || '');
    c.setAttribute('data-xl-site', '');
    document.head.appendChild(c);
  });
  const lang = doc.documentElement.getAttribute('lang');
  if (lang) document.documentElement.setAttribute('lang', lang);
  bannerOffset();
  addEventListener('resize', bannerOffset, { passive: true });
  const headScripts = Array.from(doc.head.querySelectorAll('script'));
  const bodyScripts = Array.from(doc.body.querySelectorAll('script'));
  bodyScripts.forEach((s) => s.remove());
  headScripts.forEach((s) => runScript(s, document.head));
  host.innerHTML = rewrite(doc.body.innerHTML);
  bodyScripts.forEach((s) => runScript(s, host));
  if (location.hash) dispatchEvent(new HashChangeEvent('hashchange'));
  host.setAttribute('data-ready', '');
}

function define() {
  if (typeof window === 'undefined' || customElements.get('xl-site')) return;
  customElements.define(
    'xl-site',
    class extends HTMLElement {
      private started = false;
      connectedCallback() {
        if (this.started) return;
        this.started = true;
        mount(this).catch((e) => {
          console.error(e);
          this.textContent = 'The site could not load. Please refresh the page.';
        });
      }
    },
  );
}

const XlSite: FC<XlSiteProps> = ({ id, className }) => {
  useEffect(define, []);
  return (
    <div id={id} className={clsx('xl-site', styles.xlSite, className)}>
      {React.createElement('xl-site', { className: styles.host })}
    </div>
  );
};

export default XlSite;
