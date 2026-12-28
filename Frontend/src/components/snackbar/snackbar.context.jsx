import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import "./snackbar.scss"

const SnackbarContext = createContext()

export const SnackbarProvider = ({ children }) => {

    const [ snackbar, setSnackbar ] = useState(null)

    const showSnackbar = useCallback((message, type = "error") => {
        setSnackbar({ message, type, id: Date.now() })
    }, [])

    useEffect(() => {
        if (!snackbar) return
        const timer = setTimeout(() => setSnackbar(null), 5000)
        return () => clearTimeout(timer)
    }, [ snackbar ])

    return (
        <SnackbarContext.Provider value={showSnackbar}>
            {children}
            <AnimatePresence>
                {snackbar && (
                    <motion.div
                        key={snackbar.id}
                        className={`snackbar snackbar--${snackbar.type}`}
                        role={snackbar.type === "error" ? "alert" : "status"}
                        initial={{ opacity: 0, y: 24, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.95 }}
                    >
                        <span>{snackbar.message}</span>
                        <button type='button' className='snackbar__close' onClick={() => setSnackbar(null)} aria-label='Close'>&times;</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </SnackbarContext.Provider>
    )
}

export const useSnackbar = () => useContext(SnackbarContext)
