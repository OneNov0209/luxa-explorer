// Use lowercase monikers or operator addresses as keys.
export const LOGHI_VALIDATORI = {
  // 'onenov': '/logos/validators/onenov.png',
  // 'nodesafe': '/logos/validators/nodesafe.png',
  // 'luqman': '/logos/validators/luqman.png',
  // 'raqeem': '/logos/validators/raqeem.png',
};

export function ottieniLogoValidatore(validatore) {
  const indirizzoOperatore = (validatore.operator_address || '').toLowerCase();
  const moniker = (validatore.description?.moniker || '').trim().toLowerCase();
  return LOGHI_VALIDATORI[indirizzoOperatore] || LOGHI_VALIDATORI[moniker] || null;
}
