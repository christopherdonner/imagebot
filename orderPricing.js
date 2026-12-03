function calculateShippingCents(items, rates, subtotalCents = 0) {
  if (subtotalCents > 10000) {
    return 0;
  }

  const hasTshirt = items.some((item) => item.productType === 'tshirt');
  const hasPrint = items.some((item) => item.productType === 'print');

  return (hasTshirt ? rates.tshirt : 0) + (hasPrint ? rates.print : 0);
}

module.exports = { calculateShippingCents };