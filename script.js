class PricingCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'Plan';
    const price = this.getAttribute('price') || '$0.00';
    const features = JSON.parse(this.getAttribute('features') || '[]');
    const buttonText = this.getAttribute('button-text') || 'Get Started';

    // Get styles from the external CSS file
    const styles = document.querySelector('link[href="style.css"]').sheet;
    let styleText = '';
    for (const rule of styles.cssRules) {
      styleText += rule.cssText;
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        ${styleText}
      </style>
      <div class="pricing-card">
        <h2 class="pricing-card__title">${title}</h2>
        <p class="pricing-card__price">${price}</p>
        <ul class="pricing-card__features">
          ${features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        <button class="pricing-card__button">${buttonText}</button>
      </div>
    `;
  }
}

customElements.define('pricing-card', PricingCard);