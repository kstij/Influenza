import React from 'react';
import Link from 'next/link';

const OnaIconMark = () =>
<svg className="h-6 w-6 md:h-[3.125rem] md:w-[3.125rem]" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
    <path d="M48.355 14.643C49.356 15.643 50 17 50 18.57V31.5c0 1.571-.644 2.929-1.645 3.929L35.408 48.357C34.406 49.43 32.976 50 31.474 50H18.526c-1.573 0-2.932-.571-4.005-1.643L1.574 35.43C.572 34.429 0 33.07 0 31.5V18.571c0-1.571.572-2.928 1.574-4L14.52 1.643C15.594.643 16.953 0 18.526 0h12.948c1.502 0 2.932.643 3.934 1.714l12.947 12.929ZM38.14 32.586v-15.1c0-3.072-2.504-5.644-5.58-5.644H17.44c-3.148 0-5.651 2.572-5.651 5.643v15.101c0 3.072 2.503 5.572 5.65 5.572h15.123c3.076 0 5.58-2.5 5.58-5.572Z" fill="currentColor" />
  </svg>;


const footerLinks = {
  Platform: [
  { label: 'Background agents', href: '/cases/background-agent' },
  { label: 'Automations', href: '/cases/automations' },
  { label: 'Environments', href: '/cases/ona-environments' },
  { label: 'Governance', href: '/cases/ona-guardrails' },
  { label: 'Pricing', href: '/pricing' }],

  'Use cases': [
  { label: 'AI code review', href: '/cases/code-review' },
  { label: 'Code migration', href: '/cases/language-migrations' },
  { label: 'CVE remediation', href: '/cases/cve-remediation' },
  { label: 'Standardization', href: '/cases/standardization-at-scale' }],

  'Compare Ona': [
  { label: 'Claude Code', href: '/compare/claude-code' },
  { label: 'Cursor', href: '/compare/cursor' },
  { label: 'GitHub Copilot', href: '/compare/github-copilot' },
  { label: 'Devin', href: '/compare/devin' },
  { label: 'Codex', href: '/compare/codex' },
  { label: 'Factory', href: '/compare/factory' }],

  Resources: [
  { label: 'Blog', href: '/stories' },
  { label: 'Docs', href: '/docs' },
  { label: 'Changelog', href: '/docs/changelog' },
  { label: 'Events', href: '/events' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'Templates', href: '/templates' },
  { label: 'Videos', href: '/videos' },
  { label: 'Reports', href: '/whitepapers' }],

  Company: [
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' }]

};

const aiProviders = [
{ name: 'ChatGPT', icon: 'https://ona.com/images/ai-providers/chatgpt.svg', href: 'https://chatgpt.com/' },
{ name: 'Claude', icon: 'https://ona.com/images/ai-providers/claude.svg', href: 'https://claude.ai/' },
{ name: 'Gemini', icon: 'https://ona.com/images/ai-providers/gemini.svg', href: 'https://www.google.com/search' },
{ name: 'Grok', icon: 'https://ona.com/images/ai-providers/grok.svg', href: 'https://grok.com/' },
{ name: 'Perplexity', icon: 'https://ona.com/images/ai-providers/perplexity.svg', href: 'https://www.perplexity.ai/' }];


const GithubIcon = () =>
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path d="M10.001 1.625a8.331 8.331 0 0 1 8.334 8.334 8.346 8.346 0 0 1-5.677 7.906c-.417.083-.573-.177-.573-.396 0-.281.01-1.177.01-2.291 0-.782-.26-1.282-.562-1.542 1.854-.208 3.802-.917 3.802-4.115 0-.916-.323-1.656-.855-2.24.084-.208.375-1.062-.083-2.208 0 0-.698-.229-2.292.855a7.733 7.733 0 0 0-2.083-.282c-.708 0-1.417.094-2.083.282-1.594-1.073-2.292-.855-2.292-.855-.458 1.146-.167 2-.083 2.209a3.243 3.243 0 0 0-.854 2.24c0 3.187 1.937 3.906 3.791 4.114-.24.208-.458.573-.53 1.115-.48.218-1.678.572-2.428-.688-.156-.25-.625-.865-1.281-.854-.698.01-.282.396.01.552.354.198.76.937.854 1.177.167.469.709 1.365 2.802.98 0 .697.01 1.353.01 1.551 0 .219-.155.469-.572.396A8.329 8.329 0 0 1 1.668 9.96a8.331 8.331 0 0 1 8.333-8.334Z" fill="currentColor" />
  </svg>;


const LinkedinIcon = () =>
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path d="M16.375 2.5H3.625A1.125 1.125 0 0 0 2.5 3.625v12.75A1.125 1.125 0 0 0 3.625 17.5h12.75a1.125 1.125 0 0 0 1.125-1.125V3.625A1.125 1.125 0 0 0 16.375 2.5ZM7 15.25H4.75V8.5H7v6.75ZM5.875 7.187a1.313 1.313 0 1 1 1.35-1.312 1.335 1.335 0 0 1-1.35 1.313Zm9.375 8.063H13v-3.555c0-1.065-.45-1.447-1.035-1.447a1.304 1.304 0 0 0-1.215 1.395.498.498 0 0 0 0 .104v3.503H8.5V8.5h2.175v.975a2.332 2.332 0 0 1 2.025-1.05c1.163 0 2.52.645 2.52 2.745l.03 4.08Z" fill="currentColor" />
  </svg>;


const YoutubeIcon = () =>
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path fillRule="evenodd" clipRule="evenodd" d="M16.837 3.34c.753.233 1.345.918 1.547 1.789.364 1.577.366 4.87.366 4.87s0 3.294-.366 4.872c-.202.871-.794 1.556-1.547 1.789-1.364.423-6.837.423-6.837.423s-5.473 0-6.837-.423c-.753-.233-1.345-.918-1.547-1.79C1.25 13.294 1.25 10 1.25 10s0-3.294.366-4.871c.202-.871.794-1.556 1.547-1.79C4.527 2.918 10 2.918 10 2.918s5.473 0 6.837.423ZM12.927 10l-4.762 2.75v-5.5L12.928 10Z" fill="currentColor" />
  </svg>;


const XIcon = () =>
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path d="M14.503 2.917h2.401l-5.246 6 6.172 8.166h-4.833l-3.785-4.952-4.332 4.952H2.477l5.612-6.418-5.921-7.748h4.956l3.421 4.526 3.958-4.526Zm-.843 12.728h1.33L6.4 4.279H4.974l8.687 11.366Z" fill="currentColor" />
  </svg>;


export default function Footer() {
  return (
    <footer
      aria-label="Footer navigation"
      className="relative mt-5 md:mt-10 px-5 md:px-10 pb-5 md:pb-10 max-w-[1440px] mx-auto w-full">
      
      <div
        className="grid items-end grid-cols-3 md:grid-cols-20 p-5 md:p-6 rounded-xl gap-2.5 bg-white"
        style={{ boxShadow: '0 0 7.5rem 0 rgba(0, 0, 0, 0.07)' }}>
        
        {/* Logo */}
        <div className="order-1 md:mb-auto md:mt-0 mt-7 md:order-[unset] col-span-1 md:col-span-4">
          <OnaIconMark />
        </div>

        {/* Nav columns */}
        <div className="col-span-3 md:col-span-16 md:mt-0 mt-7 md:ml-auto grid grid-cols-2 md:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-8 order-3 lg:order-none">
          {Object.entries(footerLinks)?.map(([category, links]) =>
          <div key={category} className="col-span-1">
              <h3 className="text-[0.75rem] opacity-60 mb-2 lg:mb-4 font-medium">{category}</h3>
              <ul className="text-[0.75rem] xl:text-base gap-y-2 lg:gap-y-4 flex flex-col">
                {links?.map((link) =>
              <li key={link?.label} className="flex flex-col items-start">
                    <Link
                  href={link?.href}
                  className="leading-[1] relative transition-colors duration-200 hover:opacity-70">
                  
                      {link?.label}
                    </Link>
                  </li>
              )}
              </ul>
            </div>
          )}
        </div>

        {/* Legal links */}
        <div className="col-span-3 md:col-span-10 lg:col-span-10 mt-8 md:mt-12 order-4 lg:order-1">
          <ul className="footer-menu text-[0.75rem] sm:text-[0.725rem] lg:text-[0.75rem] gap-y-2 flex flex-col md:flex-row flex-wrap md:gap-x-[1em]">
            <li className="mb-2 md:mb-0 md:order-[-1]">
              <span className="opacity-60">&copy; 2026 Ona</span>
            </li>
            {[
            { label: 'Status', href: 'https://onastatus.com/', external: true },
            { label: 'Security', href: 'https://trust.ona.com', external: true },
            { label: 'Imprint', href: '/legal/imprint' },
            { label: 'Terms of service', href: '/legal/terms-of-service' },
            { label: 'Terms of use', href: '/legal/terms-of-use' },
            { label: 'Privacy policy', href: '/legal/privacy-policy' },
            { label: 'Cookie policy', href: '/legal/cookie-policy' }]?.
            map((item) =>
            <li key={item?.label} className="flex flex-col">
                <Link
                href={item?.href}
                target={item?.external ? '_blank' : undefined}
                rel={item?.external ? 'noopener noreferrer' : undefined}
                className="leading-[1] transition-colors duration-200 hover:opacity-70">
                
                  {item?.label}
                </Link>
              </li>
            )}
            <li>
              <button className="leading-[1] cursor-pointer transition-colors duration-200 hover:opacity-70">
                Cookie preferences
              </button>
            </li>
          </ul>
        </div>

        {/* Ask AI */}
        <div className="col-span-3 md:col-span-10 lg:col-span-6 mt-8 mb-4 lg:mb-0 md:mt-12 order-2 lg:order-2 flex flex-col items-start lg:items-center gap-2">
          <span className="text-[0.75rem] opacity-60">Ask AI about Ona</span>
          <ul className="footer-menu flex gap-3">
            {aiProviders?.map((provider) =>
            <li key={provider?.name}>
                <Link
                href={provider?.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={provider?.name}
                title={`Ask ${provider?.name} about Ona`}
                className="flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-200">
                
                  <img src={provider?.icon} alt={provider?.name} className="h-5 w-5" />
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Social links */}
        <ul className="footer-menu col-span-3 md:col-span-20 lg:col-span-4 mt-8 md:mt-12 order-5 lg:order-3 flex gap-x-4 lg:justify-end">
          {[
          { label: 'Github', href: 'https://github.com/gitpod-io', icon: <GithubIcon /> },
          { label: 'Linkedin', href: 'https://www.linkedin.com/company/ona-hq', icon: <LinkedinIcon /> },
          { label: 'Youtube', href: 'https://www.youtube.com/@ona_hq', icon: <YoutubeIcon /> },
          { label: 'X', href: 'https://x.com/ona_hq', icon: <XIcon /> }]?.
          map((social) =>
          <li key={social?.label}>
              <Link
              href={social?.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social?.label}
              className="flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-200">
              
                <i className="flex flex-col h-5 w-5">{social?.icon}</i>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </footer>);

}