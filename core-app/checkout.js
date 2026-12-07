/**
 * Joe Fenix Method - Stripe Checkout & Protocol Routing Integration
 * Official Lines: MAN, LADY, APEX, LONGEVITY 55+, TEENS 14-22 (Rule 90+4)
 */
const STRIPE_PROTOCOLS = {
  man: { name: 'HAZR MAN // Executive (90+4 Cycle)', amount: 44700 },
  lady: { name: 'HAZR LADY // Leader (90+4 Cycle)', amount: 44700 },
  apex: { name: 'HAZR APEX // Athletes & Founders (90+4 Cycle)', amount: 47700 },
  long: { name: 'HAZR LONGEVITY 55+ // Master Tier (90+4 Cycle)', amount: 47700 },
  teens: { name: 'HAZR TEENS 14-22 // Parents Edition (90+4 Cycle)', amount: 35700 }
};

class HAZRCheckout {
  constructor(stripeSecretKey) {
    this.apiKey = stripeSecretKey;
    this.apiUrl = 'https://stripe.com/v1/checkout/sessions';
  }

  async createSession(customerEmail, profileKey = 'man', matrixData = {}) {
    const selected = STRIPE_PROTOCOLS[profileKey] || STRIPE_PROTOCOLS.man;
    const hubBase = 'https://welcome.joe-fenix-method.com';
    const params = new URLSearchParams();

    params.append('payment_method_types[]', 'card');
    params.append('mode', 'payment');
    if (customerEmail) params.append('customer_email', customerEmail);

    params.append('line_items[0][price_data][currency]', 'eur');
    params.append('line_items[0][price_data][product_data][name]', selected.name);
    params.append('line_items[0][price_data][unit_amount]', String(selected.amount));
    params.append('line_items[0][quantity]', '1');

    params.append('success_url', hubBase + '/?checkout=success&profile=' + profileKey);
    params.append('cancel_url', hubBase + '/?profile=' + profileKey);
    params.append('metadata[protocol_profile]', profileKey);
    params.append('metadata[hpa_index]', String(matrixData.hpaOverloadIndex || 'N/A'));
    params.append('metadata[mvp_target]', '-70mV');

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + this.apiKey,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    if (!response.ok) {
      throw new Error('Stripe Checkout Error: ' + response.statusText);
    }

    return await response.json();
  }
}

if (typeof module !== 'undefined') module.exports = HAZRCheckout;

