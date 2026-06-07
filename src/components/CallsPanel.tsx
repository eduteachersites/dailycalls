import { motion } from "framer-motion";
import { ContactItem } from "./ContactItem";

interface CallsPanelProps {
  contacts: [string, string];
  checked: [boolean, boolean];
  onToggle: (index: 0 | 1) => void;
}

export function CallsPanel({ contacts, checked, onToggle }: CallsPanelProps) {
  const bothDone = checked[0] && checked[1];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="section-label mb-8"
      >
        Today's Calls
      </motion.h2>

      <div className="flex flex-col gap-8">
        <ContactItem
          name={contacts[0]}
          checked={checked[0]}
          index={0}
          onToggle={() => onToggle(0)}
        />
        <ContactItem
          name={contacts[1]}
          checked={checked[1]}
          index={1}
          onToggle={() => onToggle(1)}
        />
      </div>

      {/* Completion message */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: bothDone ? 1 : 0, y: bothDone ? 0 : 6 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-10 pointer-events-none"
      >
        <p
          className="text-[#7A9E7E] text-sm tracking-widest uppercase"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500 }}
        >
          Both calls done — well done.
        </p>
      </motion.div>
    </div>
  );
}
