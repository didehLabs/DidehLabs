import React from 'react'
import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  canonical?: string
}

const SEO: React.FC<SEOProps> = ({
  title = 'didehLabs | Technology. Systems. Transformation.',
  description = 'We help organisations modernise operations, digitise processes, automate workflows and build intelligent systems.',
  canonical = 'https://www.didehlabs.com.ng/',
}) => (
  <Helmet>
    <html lang="en" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </Helmet>
)

export default SEO
