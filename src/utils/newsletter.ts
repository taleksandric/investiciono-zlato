/** Local validation only. Never log, persist or transmit subscriber data in the prototype. */
export function validateNewsletter(email: string, consent: boolean) {
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    email.trim().length > 254
  )
    return "Unesite ispravnu email adresu.";
  if (!consent) return "Potvrdite saglasnost za prijem biltena.";
  return null;
}
