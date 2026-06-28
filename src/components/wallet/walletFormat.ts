export function formatWalletMoney(value: number, currency = "VND") {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatSignedWalletMoney(value: number) {
  const formatted = formatWalletMoney(Math.abs(value));

  return `${value >= 0 ? "+" : "-"}${formatted}`;
}
