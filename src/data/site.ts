// Site-wide details. These move to Sanity "site settings" when Sanity is wired up.

export const site = {
  name: 'Pacific Premier Insurance Associates',
  tagline: 'Insurance for California real estate and the people who own it.',
  phone: '858-386-4443',
  phoneHref: 'tel:+18583864443',
  email: 'hello@pacpremier.com',
  emailHref: 'mailto:hello@pacpremier.com',
  addressLines: ['3517 Camino Del Rio S, Suite 215, PMB 1601', 'San Diego, CA 92108'],

  // COMPLIANCE TEXT. Copied word for word from the design files.
  // Do not change, reword, move or remove without Erik's approval (see CLAUDE.md).
  // The disclaimer is still a draft until Erik approves it.
  copyright: '© 2026 Pacific Premier Insurance Associates',
  license: 'CA License #0H79333',
  disclaimer:
    'The information on this site is general and isn’t a description of any policy. Coverage depends on the terms, conditions and exclusions of the policy as issued. Sending us a form or email doesn’t bind or change coverage. Coverage isn’t in place until we confirm it with you.',
};

export const nav = {
  home: '/',
  about: '/about-us/',
  advisors: '/for-advisors/',
  contact: '/contact/',
};
