/** Pure validation, no network/storage; portable to Alpine. */
export function validateConsultation(values, branchIds) {
  /** @type {Record<string, string>} */
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2)
    errors.name = "Unesite ime i prezime.";
  if (!["phone", "email", "visit"].includes(values.method))
    errors.method = "Izaberite način komunikacije.";
  const validPhone = (value) =>
    /^\+?[\d\s().-]+$/.test(value.trim()) &&
    value.replace(/\D/g, "").length >= 7 &&
    value.replace(/\D/g, "").length <= 15;
  const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  if (values.method === "phone" && !validPhone(values.phone))
    errors.phone = "Unesite ispravan broj telefona (7–15 cifara).";
  if (values.method === "email" && !validEmail(values.email))
    errors.email = "Unesite ispravnu email adresu.";
  if (values.method === "visit") {
    if (!branchIds.includes(values.branch))
      errors.branch = "Izaberite poslovnicu.";
    if (!values.phone.trim() && !values.email.trim())
      errors.phone = "Za dogovor o poseti unesite telefon ili email.";
    if (values.phone.trim() && !validPhone(values.phone))
      errors.phone = "Unesite ispravan broj telefona (7–15 cifara).";
    if (values.email.trim() && !validEmail(values.email))
      errors.email = "Unesite ispravnu email adresu.";
  }
  return errors;
}
