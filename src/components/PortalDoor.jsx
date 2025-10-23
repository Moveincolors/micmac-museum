import { motion } from "framer-motion";
import { Link } from "astro/components";
export default function PortalDoor({ label, color, slug }) {
  return (
    <Link href={`/museum/${slug}`}>
      <motion.div whileHover={{ scale: 1.1 }} className={`rounded-xl p-4 text-white text-center shadow-xl cursor-pointer bg-${color}-500 transition-all`}>
        <span>{label}</span>
      </motion.div>
    </Link>
  );
}
