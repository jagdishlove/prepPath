import React from 'react'
import './loader.scss'

const Loader = ({ message = 'Loading...' }) => (
    <main className='loading-screen' role='status'>
        <div className='loader'>
            <span className='loader__spinner' />
            <p>{message}</p>
        </div>
    </main>
)

export default Loader
