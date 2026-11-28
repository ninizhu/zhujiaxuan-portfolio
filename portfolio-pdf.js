// V2 Photography portfolio PDF.
const href = 'https://pub-884e290f6d3a4d8393df8e7f09c24dcc.r2.dev/portfolios/v2/photography-portfolio.pdf';

export function addPortfolioLink(container) {
  const fallback = container.querySelector('[data-portfolio-pdf]');
  if (fallback) fallback.href = href;
}

for (const container of document.querySelectorAll('.opening-actions, .header-actions')) {
  addPortfolioLink(container);
}
