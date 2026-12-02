// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function validateContact(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  else if (name.length > 120) errors.name = 'Keep your name under 120 characters.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
  if (!str(input.projectType)) errors.projectType = 'Choose what you need.'
  const message = str(input.message)
  if (message.length < 20) errors.message = 'Tell me a little more (at least 20 characters).'
  else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  return errors
}
