import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getContactsForDate, loadCallState, saveCallState, CallState } from "@/lib/scheduler";
import { CallsPanel } from "./CallsPanel";
import { DatePanel } from "./DatePanel";

function Home() {
  const today = new Date();
  const contacts = getContactsForDate(today);

  const [callState, setCallState] = useState<CallState>(() =>
    loadCallState(today)
  );

  useEffect(() => {
    saveCallState(today, callState);
  }, [callState]);

  const handleToggle = (index: 0 | 1) => {
    setCallState((prev) => {
      if (index === 0) {
        return { ...prev, contact1Checked: !prev.contact1Checked };
      } else {
        return { ...prev, contact2Checked: !prev.contact2Checked };
      }
    });
  };

  return (
    <div className="app-root">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="app-header"
      >
        <span className="app-title">Ring</span>
        <div className="header-dot" />
      </motion.header>

      {/* Main content */}
      <main className="app-main">
        {/* Mobile: Date on top */}
        <div className="md:hidden">
          <DatePanel date={today} />
        </div>

        {/* Mobile horizontal rule */}
        <div className="md:hidden app-divider-horizontal" />

        {/* Desktop layout: Calls | Divider | Date */}
        <div className="hidden md:flex flex-row h-full w-full">
          <div className="flex-1 pr-16 lg:pr-24">
            <CallsPanel
              contacts={contacts}
              checked={[callState.contact1Checked, callState.contact2Checked]}
              onToggle={handleToggle}
            />
          </div>

          {/* Vertical divider */}
          <div className="app-divider-vertical" />

          <div className="flex-1 pl-16 lg:pl-24">
            <DatePanel date={today} />
          </div>
        </div>

        {/* Mobile: Calls below date */}
        <div className="md:hidden mt-10">
          <CallsPanel
            contacts={contacts}
            checked={[callState.contact1Checked, callState.contact2Checked]}
            onToggle={handleToggle}
          />
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="app-footer"
      >
        <span className="footer-text">Stay connected, one call at a time.</span>
      </motion.footer>
    </div>
  );
}

export default Home;
