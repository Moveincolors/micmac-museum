import { motion } from "framer-motion";
export default function GoatStatue() {
  return (
    <motion.img src="/assets/img/goat-statue.png" alt="Goat Statue" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.5 }} className="absolute bottom-8 mx-auto w-40" />
  );
}
