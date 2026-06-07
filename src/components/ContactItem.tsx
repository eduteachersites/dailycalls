import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ContactItemProps {
  name: string;
  checked: boolean;
  index: number;
  onToggle: () => void;
}

export function ContactItem({
  name,
  checked,
  index,
  onToggle,
}: ContactItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.15, ease: "easeOut" }}
      className="group flex items-start gap-5 cursor-pointer select-none"
      onClick={onToggle}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      {/* Custom checkbox */}
      <div className="flex-shrink-0 mt-3">
        <motion.div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            checked
              ? "border-[#7A9E7E] bg-[#7A9E7E]"
              : "border-[#C8C5C0] bg-transparent group-hover:border-[#7A9E7E]"
          }`}
          animate={{
            scale: checked ? [1, 1.15, 1] : 1,
          }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: checked ? 1 : 0,
              scale: checked ? 1 : 0.5,
            }}
            transition={{ duration: 0.2 }}
          >
            <Check size={12} strokeWidth={3} className="text-white" />
          </motion.div>
        </motion.div>
      </div>

      {/* Name */}
      <div className="relative overflow-hidden">
        <span
          className={`contact-name block transition-colors duration-300 ${
            checked ? "text-[#C0BCB5]" : "text-[#1C1A17]"
          }`}
        >
          {name}
        </span>
        {/* Strikethrough overlay */}
        <motion.div
          className="absolute left-0 top-1/2 h-[2px] bg-[#7A9E7E] rounded-full -translate-y-1/2"
          initial={{ width: "0%" }}
          animate={{ width: checked ? "100%" : "0%" }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
