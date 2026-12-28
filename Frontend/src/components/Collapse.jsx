import React from 'react'
import { AnimatePresence, motion } from 'motion/react'

// animate content opening and closing to its natural height
const Collapse = ({ open, children }) => (
    <AnimatePresence initial={false}>
        {open && (
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
            >
                {children}
            </motion.div>
        )}
    </AnimatePresence>
)

export default Collapse
