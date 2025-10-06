function currency(n) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export { currency };
