const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    bg: "bg-orange-100",
    text: "text-orange-800",
    border: "border-orange-300",
  },
  processing: {
    label: "Processing",
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-300",
  },
  delivered: {
    label: "Delivered",
    bg: "bg-green-100",
    text: "text-green-800",
    border: "border-green-300",
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-red-100",
    text: "text-red-800",
    border: "border-red-300",
  },
};

const DEFAULT_CONFIG = {
  label: "Unknown",
  bg: "bg-gray-100",
  text: "text-gray-800",
  border: "border-gray-300",
};

const StatusBadge = ({ status }) => {
  // status: 'Pending', 'Processing', 'Delivered'
  const normalizedStatus = status?.toLowerCase();
  const { label, bg, text, border } =
    STATUS_CONFIG[normalizedStatus] || DEFAULT_CONFIG;

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-lg font-semibold border ${bg} ${text} ${border}`}
    >
      {label}
    </span>
  );
};

export default StatusBadge;
