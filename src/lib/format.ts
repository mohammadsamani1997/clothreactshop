const persianNumberFormatter = new Intl.NumberFormat("fa-IR");

export function toPersianNumber(value: number | string): string {
  const numberValue = typeof value === "string" ? Number(value) : value;

  if (Number.isNaN(numberValue)) {
    return String(value);
  }

  return persianNumberFormatter.format(numberValue);
}

export function formatPriceToman(value: number): string {
  return `${toPersianNumber(value)} تومان`;
}
