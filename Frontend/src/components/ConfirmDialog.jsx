import React, { useEffect, useRef } from 'react'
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
        <dialog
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
        </dialog>
    )
}

export default ConfirmDialog
