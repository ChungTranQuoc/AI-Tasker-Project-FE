export const OTP_LENGTH = 6;

export const normalizeOtp = (value: string) =>
  value
    .normalize("NFKC")
    .replace(/\D/g, "")
    .slice(0, OTP_LENGTH);
