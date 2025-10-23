import { motion } from "framer-motion";
export default function FloatingOrb() {
  return (
    <motion.div className="w-48 h-48 rounded-full bg-cover bg-center mx-auto absolute top-20 z-10" style={{ backgroundImage: "url('/assets/img/mic-orb.png')" }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }} />
  );
}
