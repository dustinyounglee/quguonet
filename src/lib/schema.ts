/**
 * JSON-LD 结构化数据构造器
 * Organization 作为全站发布者实体，被其它 schema 通过 @id 引用。
 */
import { SITE, IOT } from './site';

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const AREA_SERVED = [
  { '@type': 'Country', name: '中国' },
  { '@type': 'AdministrativeArea', name: '广东省' },
  { '@type': 'City', name: '佛山市' },
  { '@type': 'Place', name: '粤港澳大湾区' },
  { '@type': 'Place', name: '香港' },
];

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
    areaServed: AREA_SERVED,
    knowsLanguage: ['zh-CN', 'en'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'sales',
      email: SITE.email,
      areaServed: ['CN', 'HK'],
      availableLanguage: ['zh-CN'],
    },
    award: [SITE.qualification],
    knowsAbout: [
      '外贸独立站建设',
      '海外 GEO 优化',
      '外贸 Google SEO',
      'B2B 制造业出海获客',
      'AI 企业邮箱',
      '企业邮箱私有化部署',
      '外贸询盘处理',
      'WhatsApp 外贸接入',
      'ERP 与企业信息化',
      '物联网设备管理',
    ],
    brand: [
      { '@type': 'Brand', name: '趣果私邮', url: 'https://quguo.email' },
      { '@type': 'Brand', name: IOT.name, url: IOT.url },
      { '@type': 'Brand', name: 'Relayme', url: 'https://relayme.cn' },
    ],
    ...(SITE.sameAs.length > 0 ? { sameAs: SITE.sameAs } : {}),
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
  serviceType: string;
  audience?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: { '@id': ORG_ID },
    areaServed: AREA_SERVED,
    audience: {
      '@type': 'BusinessAudience',
      audienceType: opts.audience ?? '中国内地及粤港澳大湾区制造工厂与外贸 B2B 企业',
    },
  };
}

export function productSchema(opts: {
  name: string;
  description: string;
  url: string;
  category?: string;
  sites?: string[];
  offers?: { name: string; price: number; priceCurrency: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    '@id': opts.url + '#software',
    sameAs: opts.sites,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: opts.category,
    operatingSystem: 'Web, Linux, NAS',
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
