import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import './pageShell.scss'

// same header and footer around single-column pages
const PageShell = ({ children }) => (
    <div className='page-shell'>
        <Navbar />
        {children}
        <Footer />
    </div>
)

export default PageShell
