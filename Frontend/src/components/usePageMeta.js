import { useEffect } from "react"

/**
 * @description set the browser title and meta description for the current page.
 */
export const usePageMeta = (title, description) => {
    useEffect(() => {
        document.title = `${title} | PrepPath`
        document.querySelector('meta[name="description"]')?.setAttribute("content", description)
    }, [ title, description ])
}
