/** Proposed prices, in cents so sums stay exact. Every price on the site comes from here. */
export const PLUS_FEE = 599;
export const EXAMPLE_TAX = 48;

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
