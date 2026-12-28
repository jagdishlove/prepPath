import { createContext, useCallback, useContext, useEffect, useState } from "react"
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
            {snackbar && (
                <div
                    key={snackbar.id}
                    className={`snackbar snackbar--${snackbar.type}`}
                    role={snackbar.type === "error" ? "alert" : "status"}
                >
                    <span>{snackbar.message}</span>
                    <button type='button' className='snackbar__close' onClick={() => setSnackbar(null)} aria-label='Close'>&times;</button>
                </div>
            )}
        </SnackbarContext.Provider>
    )
}

export const useSnackbar = () => useContext(SnackbarContext)
