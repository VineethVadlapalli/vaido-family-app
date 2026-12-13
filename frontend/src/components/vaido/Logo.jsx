import { motion } from "framer-motion";

export const Logo = ({ size = 40 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    aria-hidden="true"
    initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
    animate={{ rotate: 0, scale: 1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 160, damping: 16 }}
  >
    <rect width="48" height="48" rx="14" fill="#0E7C7B" />
    <path d="M12 15 L24 35 L36 15" fill="none" stroke="#FAF8F5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="13" r="3.5" fill="#FFF3E4" />
  </motion.svg>
);
