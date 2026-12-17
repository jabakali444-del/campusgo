const roundMoney = (amount) =>
  Math.round((amount + Number.EPSILON) * 100) / 100;

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function isStoreOpen(store, date = new Date()) {
  if (store.alwaysOpen) return true;

  const currentMinutes = date.getHours() * 60 + date.getMinutes();
  return (
    currentMinutes >= timeToMinutes(store.open) &&
    currentMinutes < timeToMinutes(store.close)
  );
}

function printingPrice(job, prices) {
  const pageCount = Number(job.pages);
  const copyCount = Number(job.copies);

  if (
    !Number.isInteger(pageCount) ||
    pageCount <= 0 ||
    pageCount > 200 ||
    !Number.isInteger(copyCount) ||
    copyCount <= 0
  ) {
    throw Error("Pages must be 1-200 and copies must be positive integers.");
  }

  const pricePerPage = job.color ? prices.colorPerPage : prices.bwPerPage;
  const bindingPrice =
    job.binding === "spiral"
      ? prices.spiralBinding
      : job.binding === "staple"
        ? prices.stapleBinding
        : 0;

  // Duplex changes the number of sheets, not the number of page sides billed.
  return roundMoney(
    pageCount * copyCount * pricePerPage + copyCount * bindingPrice,
  );
}

function subtotal(cart) {
  return roundMoney(
    cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
  );
}

function totals(cart, delivery) {
  const orderSubtotal = subtotal(cart);
  const deliveryFee =
    orderSubtotal > delivery.freeDeliveryAbove ? 0 : delivery.fee;

  return {
    subtotal: orderSubtotal,
    deliveryFee,
    total: roundMoney(orderSubtotal + deliveryFee),
    meetsMinimum: orderSubtotal >= delivery.minimumSubtotal,
  };
}

function slotEligibility(slot, date, prepMinutes, delivery, store) {
  if (!isStoreOpen(store, date)) {
    return { valid: false, reason: "Store is currently closed" };
  }

  const currentMinutes = date.getHours() * 60 + date.getMinutes();
  const breakEndMinutes = timeToMinutes(slot.end);
  const estimatedReadyMinutes =
    currentMinutes +
    prepMinutes +
    delivery.estimatedTravelMinutes +
    delivery.safetyBufferMinutes;

  if (currentMinutes >= breakEndMinutes) {
    return { valid: false, reason: "Break has already ended" };
  }
  if (estimatedReadyMinutes > breakEndMinutes) {
    return { valid: false, reason: "Not enough time to prepare and deliver" };
  }
  if (estimatedReadyMinutes > timeToMinutes(store.close)) {
    return { valid: false, reason: "Store closes before delivery is ready" };
  }

  return {
    valid: true,
    reason: "Delivery fits your break",
    estimatedMinutes: estimatedReadyMinutes,
  };
}

function validateUniversityEmail(email) {
  return /^[^\s@]+@ua\.edu\.lb$/i.test(email.trim());
}

function canCancel(status) {
  return status === "Received";
}

module.exports = {
  money: roundMoney,
  toMinutes: timeToMinutes,
  isStoreOpen,
  printingPrice,
  subtotal,
  totals,
  slotEligibility,
  validateUniversityEmail,
  canCancel,
};
