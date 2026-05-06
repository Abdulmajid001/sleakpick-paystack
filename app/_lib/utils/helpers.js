export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(
    value
  );

export const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
};

// Format a Supabase timestamp to a readable date and time
export const formatDateTime = (date) => {
  if (!date) return "";

  const newDate = new Date(date);

  // Options for formatting
  const options = {
    year: "numeric",
    month: "short", // e.g., "Dec"
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true, // 12-hour format with AM/PM
  };

  return newDate.toLocaleString("en-US", options);
};

// Mask customer name: "Tiffany Lawson" → "Ti***** La****"
export const maskName = (name = "") => {
  return name
    .split(" ")
    .map((part) =>
      part.length <= 2
        ? part[0] + "*"
        : part.slice(0, 2) + "*".repeat(part.length - 2)
    )
    .join(" ");
};

// Mask email: "tiffanylawson@gmail.com" → "ti****son@gmail.com"
export const maskEmail = (email = "") => {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;

  if (local.length <= 3) {
    return local[0] + "***@" + domain;
  }

  return (
    local.slice(0, 2) +
    "*".repeat(local.length - 4) +
    local.slice(-2) +
    "@" +
    domain
  );
};

// Mask mobile: "+2348012345678" → "+234****5678"
export const maskMobile = (mobile = "") => {
  if (mobile.length < 7) return mobile;

  return mobile.slice(0, 4) + "*".repeat(mobile.length - 8) + mobile.slice(-4);
};
