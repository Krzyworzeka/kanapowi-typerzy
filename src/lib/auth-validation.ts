export function validNick(nick: string) {
  return (
    nick === nick.trim() &&
    nick.length >= 3 &&
    nick.length <= 32 &&
    !/[\x00-\x1f\x7f]/u.test(nick)
  );
}

export function validEmail(email: string) {
  return (
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)
  );
}

export function registrationErrors(input: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  if (typeof input.nick !== "string" || !validNick(input.nick)) {
    errors.nick = "Podaj nick o długości od 3 do 32 znaków.";
  }
  if (typeof input.email !== "string" || !validEmail(input.email)) {
    errors.email = "Podaj poprawny adres e-mail.";
  }
  if (typeof input.password !== "string" || input.password.length < 8) {
    errors.password = "Hasło musi mieć co najmniej 8 znaków.";
  }
  return errors;
}
