import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { profileInfo } from '@/data/profile';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
}

/**
 * SEO component for managing page meta tags
 * Handles title, description, and Open Graph tags
 */
export function SEOHead({ 
  title, 
  description, 
  image = '/og.jpg',
  type = 'website'
}: SEOHeadProps) {
  const location = useLocation();
  
  const fullTitle = title 
    ? `${title} | ${profileInfo.name}` 
    : `${profileInfo.name}: arquitetura, urbanismo e dados da cidade`;
  
  const defaultDescription =
    'Estudante de Arquitetura e Urbanismo na UFMT e pesquisador no ÉPURA. Mapas, código e projeto urbano em Cuiabá e no interior de Mato Grosso.';
  const fullDescription = description || defaultDescription;
  
  const baseUrl = window.location.origin;
  const fullUrl = `${baseUrl}${location.pathname}`;
  const fullImage = new URL(image, baseUrl).href;

  useEffect(() => {
    // Update document title
    document.title = fullTitle;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Standard meta tags
    updateMetaTag('description', fullDescription);
    
    // Open Graph tags
    updateMetaTag('og:title', fullTitle, true);
    updateMetaTag('og:description', fullDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:image', fullImage, true);
    updateMetaTag('og:site_name', profileInfo.name, true);
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', fullTitle);
    updateMetaTag('twitter:description', fullDescription);
    updateMetaTag('twitter:image', fullImage);

    // Additional SEO tags
    updateMetaTag('author', profileInfo.name);
    updateMetaTag('keywords', `${profileInfo.name}, arquitetura, urbanismo, GIS, QGIS, Python, Cuiabá`);
  }, [fullTitle, fullDescription, fullUrl, fullImage, type]);

  return null;
}
