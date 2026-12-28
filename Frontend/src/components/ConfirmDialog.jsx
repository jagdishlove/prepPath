import React, { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import './confirmDialog.scss'

const ConfirmDialog = ({ title, message, confirmLabel, busy, onConfirm, onCancel }) => {

    const dialogRef = useRef(null)

    // showModal keeps keyboard focus inside the dialog
    useEffect(() => {
        const dialog = dialogRef.current
        dialog.showModal()
        return () => dialog.close()
    }, [])

    return (
        <motion.dialog
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            ref={dialogRef}
            className='confirm-dialog'
            aria-labelledby='confirm-title'
            onCancel={(e) => { e.preventDefault(); if (!busy) onCancel() }}
        >
            <h2 id='confirm-title'>{title}</h2>
            <p>{message}</p>
            <div className='confirm-dialog__actions'>
                <button type='button' autoFocus onClick={onCancel} disabled={busy}>Cancel</button>
                <button type='button' className='confirm-dialog__danger' onClick={onConfirm} disabled={busy}>{confirmLabel}</button>
            </div>
        </motion.dialog>
    )
}

export default ConfirmDialog
