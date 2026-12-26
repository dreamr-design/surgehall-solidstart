import { MetaProvider } from '@solidjs/meta';
import { Router, useLocation } from '@solidjs/router';
import { FileRoutes } from '@solidjs/start/router';
import { Suspense } from 'solid-js';
import site from '~/site.config';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer
 * @param {object} props - The page as children
 */
function Layout(props) {
  const location = useLocation();
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="logo" href="/" aria-label="Surgehall Athletic Club home">
        <svg viewBox="0 0 52 34" aria-hidden="true"><path class="logo-plate" d="M9 0h43l-9 34H0z" /><path class="logo-beat" d="M5 19h11l4-9 5 16 5-12 3 5h12" /></svg>{' '}
        <span>Surgehall</span>
      </a>{' '}
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Home</a></li>
          <li><a href="/#schedule">Schedule</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Pricing</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
        </ul>
      </nav>
      <div class="header-actions">
        <a class="btn btn--sm" href="/contact/">Free class</a>
      </div>
    </div>
  </header>
{props.children}
<footer class="site-footer dark">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="logo" href="/" aria-label="Surgehall Athletic Club home">
            <svg viewBox="0 0 52 34" aria-hidden="true"><path class="logo-plate" d="M9 0h43l-9 34H0z" /><path class="logo-beat" d="M5 19h11l4-9 5 16 5-12 3 5h12" /></svg>{' '}
            <span>Surgehall</span>
          </a>
          <p>A heart-rate coded training club in Denver's RiNo district. Five zones, one floor, no coasting.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul><li><a href="/">Home</a></li><li><a href="/#schedule">Schedule</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/about/">About</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li></ul>
        </div>
        <div>
          <h2>Classes</h2>
          <ul><li><a href="/#classes">Ignite</a></li><li><a href="/#classes">Iron</a></li><li><a href="/#classes">Ride</a></li><li><a href="/#classes">Row</a></li><li><a href="/#classes">Flow</a></li></ul>
        </div>
        <div>
          <h2>Visit</h2>
          <ul><li>1180 Foundry Lane</li><li>Denver, CO 80216</li><li><a href="tel:+17205550147">720 555 0147</a></li><li><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></li></ul>
        </div>
      </div>
      <div class="legal"><span>&copy; {year} Surgehall Athletic Club</span><span>Train in every zone</span></div>
      <p class="theme-credit">Free theme by <a href="https://dreamrdesign.com" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
    </div>
    <div class="zonebar"></div>
  </footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#ff3b30" data-button-text-color="#000000"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}

export default function App() {
  return (
    <MetaProvider>
      <Router root={(props) => <Layout><Suspense>{props.children}</Suspense></Layout>}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
