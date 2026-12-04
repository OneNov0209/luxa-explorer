// Use lowercase monikers or operator addresses as keys.
export const VALIDATOR_LOGOS = {
  // 'onenov': '/logos/validators/onenov.png',
  // 'nodesafe': '/logos/validators/nodesafe.png',
  // 'luqman': '/logos/validators/luqman.png',
  // 'raqeem': '/logos/validators/raqeem.png',
};

export function getValidatorLogo(validator) {
  const operatorAddress = (validator.operator_address || '').toLowerCase();
  const moniker = (validator.description?.moniker || '').trim().toLowerCase();
  return VALIDATOR_LOGOS[operatorAddress] || VALIDATOR_LOGOS[moniker] || null;
}
