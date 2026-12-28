import React, { useEffect } from 'react'
import { Link } from 'react-router'
import { usePageMeta } from '../../components/usePageMeta'
import PageShell from '../../components/PageShell'
import './marketing.scss'

const NotFound = () => {

    usePageMeta('Page not found', 'The page you are looking for does not exist.')

    // keep missing pages out of search results
    useEffect(() => {
        const meta = document.createElement('meta')
        meta.name = 'robots'
        meta.content = 'noindex'
        document.head.appendChild(meta)
        return () => meta.remove()
    }, [])

    return (
        <PageShell>
        <main className='not-found'>
            <p className='not-found__code'>404</p>
            <h1>Page not found</h1>
            <p>The page you are looking for does not exist or has moved.</p>
            <Link to='/' className='cta'>Back to home</Link>
        </main>
        </PageShell>
    )
}

export default NotFound
