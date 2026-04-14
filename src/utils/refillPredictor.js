// Refill prediction utility

/**
 * Calculate remaining pills and days until refill needed
 * @param {Object} medicine - { quantity, times, startDate }
 * @returns {{ remaining, daysLeft, needsRefill, percentLeft }}
 */
export const predictRefill = (medicine) => {
  const { quantity, times, startDate } = medicine;
  if (!quantity || !times || !startDate) {
    return { remaining: null, daysLeft: null, needsRefill: false, percentLeft: 100 };
  }

  const dosesPerDay = times.length;
  const start = new Date(startDate);
  const now = new Date();

  // Calculate days elapsed since start
  const msPerDay = 86400000;
  const daysElapsed = Math.max(0, Math.floor((now - start) / msPerDay));

  // Calculate pills consumed
  const pillsConsumed = daysElapsed * dosesPerDay;
  const remaining = Math.max(0, quantity - pillsConsumed);

  // How many days of medicine left
  const daysLeft = dosesPerDay > 0 ? Math.floor(remaining / dosesPerDay) : Infinity;
  const percentLeft = quantity > 0 ? Math.round((remaining / quantity) * 100) : 0;

  return {
    remaining,
    daysLeft,
    needsRefill: daysLeft <= 5,
    percentLeft,
    dosesPerDay,
  };
};

/**
 * Get refill urgency level
 */
export const getRefillUrgency = (daysLeft) => {
  if (daysLeft === null || daysLeft === Infinity) return 'none';
  if (daysLeft <= 2) return 'critical';
  if (daysLeft <= 5) return 'warning';
  if (daysLeft <= 10) return 'low';
  return 'none';
};
