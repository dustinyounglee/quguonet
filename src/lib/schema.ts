/**
 * JSON-LD 结构化数据构造器
 * Organization 作为全站发布者实体，被其它 schema 通过 @id 引用。
 */
import { SITE } from './site';

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: SITE.nameEn,
    url: SITE.url,
    logo: `${SITE.url}/brand/logo-wordmark.png`,
    image: `${SITE.url}/og-default.png`,
    description: SITE.description,
    slogan: SITE.slogan,
    foundingDate: SITE.founded,
    foundingLocation: { '@type': 'Place', name: '中国广东省佛山市' },
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address,
      addressLocality: '佛山市',
      addressRegion: '广东省',
      addressCountry: 'CN',
    },
    location: [
      {
        '@type': 'Place',
        name: '佛山总部',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.address,
          addressLocality: '佛山市',
          addressRegion: '广东省',
          addressCountry: 'CN',
        },
      },
      {
        '@type': 'Place',
        name: '香港办公室',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.addressHK,
          addressLocality: 'Hong Kong',
          addressCountry: 'HK',
        },
      },
    ],
    areaServed: { '@type': 'Country', name: 'CN' },
    knowsLanguage: ['zh-CN'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'sales',
      email: SITE.email,
      areaServed: 'CN',
      availableLanguage: ['zh-CN'],
    },
    knowsAbout: [
      'AI Agent 开发',
      'AI 应用定制开发',
      '大模型应用落地',
      'LLM 集成',
      'RAG 知识库',
      '大模型私有化部署',
      'Prompt 工程',
      'DeepSeek 私有化部署',
      '国产大模型选型',
      '企业知识库',
    ],
    sameAs: SITE.sameAs,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.nameEn,
    description: SITE.description,
    inLanguage: 'zh-CN',
    publisher: { '@id': ORG_ID },
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  features?: { title: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: opts.url,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'CN' },
    ...(opts.features?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: opts.name,
            itemListElement: opts.features.map((f) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: f.title },
            })),
          },
        }
      : {}),
  };
}

export function productSchema(opts: {
  name: string;
  description: string;
  url: string;
  category?: string;
  offers?: { name: string; price: number; priceCurrency: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: opts.category ?? 'BusinessApplication',
    operatingSystem: 'Web',
    provider: { '@id': ORG_ID },
    offers: opts.offers?.map((offer) => ({ '@type': 'Offer', ...offer })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  /** 'Article'（博客）| 'TechArticle'（深度技术指南） */
  articleType?: 'Article' | 'TechArticle';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.articleType ?? 'Article',
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': opts.url },
    image: opts.image ? new URL(opts.image, SITE.url).href : `${SITE.url}/og-default.png`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: 'zh-CN',
    author: { '@type': 'Organization', name: opts.author ?? SITE.name, '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.url, SITE.url).href,
    })),
  };
}
