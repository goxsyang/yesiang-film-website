// 內容管理系統 API 架構
// 可連接 Strapi / Sanity / Notion 等 Headless CMS

export interface BlogPostSEO {
  // 基本 SEO
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  
  // Open Graph (社群分享)
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'article';
  
  // 文章結構
  publishDate: string;
  modifiedDate: string;
  author: {
    name: string;
    url: string;
    image: string;
  };
  
  // AI SEO - 結構化資料
  articleSection: string;
  wordCount: number;
  readingTime: string;
  
  // 內部連結策略
  internalLinks?: {
    url: string;
    anchor: string;
    context: string;
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  status?: 'draft' | 'published' | 'archived';
  
  // 內容
  title: string;
  excerpt: string;
  content: string; // Markdown / HTML
  featuredImage: string;
  gallery?: string[];
  
  // 分類與標籤
  category: string;
  tags: string[];
  
  // 作者資訊
  author: string;
  authorRole: string;
  
  // 發布資訊
  publishDate: string;
  readTime: string;
  featured?: boolean;
  viewCount?: number;
  lastModified?: string;
  
  // SEO
  seo: BlogPostSEO;
}

// ============================================
// 範例：Notion API 整合（推薦給非技術人員）
// ============================================

export async function fetchPostsFromNotion(): Promise<BlogPost[]> {
  // 使用 Notion Integration Token
  // 文件：https://developers.notion.com/
  
  const NOTION_TOKEN = import.meta.env.VITE_NOTION_TOKEN;
  const DATABASE_ID = import.meta.env.VITE_NOTION_DATABASE_ID;
  
  const response = await fetch(`https://api.notion.com/v1/databases/${DATABASE_ID}/query`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${NOTION_TOKEN}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      filter: {
        property: 'Status',
        select: { equals: 'Published' }
      },
      sorts: [{ property: 'PublishDate', direction: 'descending' }]
    })
  });
  
  const data = await response.json();
  return data.results.map((page: any) => ({
    id: page.id,
    slug: page.properties.Slug?.url || page.id,
    title: page.properties.Title?.title[0]?.plain_text || '',
    excerpt: page.properties.Excerpt?.rich_text[0]?.plain_text || '',
    category: page.properties.Category?.select?.name || '',
    tags: page.properties.Tags?.multi_select?.map((t: any) => t.name) || [],
    publishDate: page.properties.PublishDate?.date?.start || '',
    readTime: page.properties.ReadTime?.rich_text[0]?.plain_text || '5 分鐘',
    featured: page.properties.Featured?.checkbox || false,
    viewCount: page.properties.ViewCount?.number || 0,
    author: page.properties.Author?.select?.name || '野象映畫',
    authorRole: page.properties.AuthorRole?.rich_text[0]?.plain_text || '',
    featuredImage: page.properties.FeaturedImage?.files[0]?.file?.url || '',
    seo: {
      title: page.properties.SEO_Title?.rich_text[0]?.plain_text || '',
      description: page.properties.SEO_Description?.rich_text[0]?.plain_text || '',
      keywords: page.properties.Keywords?.multi_select?.map((k: any) => k.name) || [],
      canonicalUrl: page.properties.CanonicalUrl?.url || '',
      ogTitle: page.properties.OG_Title?.rich_text[0]?.plain_text || '',
      ogDescription: page.properties.OG_Description?.rich_text[0]?.plain_text || '',
      ogImage: page.properties.OG_Image?.files[0]?.file?.url || '',
      ogType: 'article',
      publishDate: page.properties.PublishDate?.date?.start || '',
      modifiedDate: page.properties.ModifiedDate?.date?.start || '',
      author: {
        name: page.properties.Author?.select?.name || '野象映畫',
        url: page.properties.AuthorURL?.url || '',
        image: page.properties.AuthorImage?.files[0]?.file?.url || '',
      },
      articleSection: page.properties.Category?.select?.name || '',
      wordCount: page.properties.WordCount?.number || 0,
      readingTime: page.properties.ReadTime?.rich_text[0]?.plain_text || '5 分鐘',
      internalLinks: [],
    }
  }));
}

// ============================================
// 範例：Strapi API 整合（功能最完整）
// ============================================

export async function fetchPostsFromStrapi(): Promise<BlogPost[]> {
  const STRAPI_URL = import.meta.env.VITE_STRAPI_URL;
  
  const response = await fetch(
    `${STRAPI_URL}/api/posts?populate=*&filters[publishedAt][$notNull]=true&sort=publishedAt:desc`
  );
  
  const data = await response.json();
  return data.data.map((post: any) => ({
    id: post.id,
    slug: post.attributes.slug,
    title: post.attributes.title,
    content: post.attributes.content,
    excerpt: post.attributes.excerpt,
    featuredImage: post.attributes.featuredImage?.data?.attributes?.url,
    gallery: post.attributes.gallery?.data?.map((g: any) => g.attributes.url) || [],
    category: post.attributes.category?.data?.attributes?.name,
    tags: post.attributes.tags?.data?.map((t: any) => t.attributes.name),
    author: post.attributes.author,
    authorRole: post.attributes.authorRole,
    publishDate: post.attributes.publishDate,
    readTime: post.attributes.readTime,
    featured: post.attributes.featured,
    viewCount: post.attributes.viewCount || 0,
    lastModified: post.attributes.updatedAt,
    status: post.attributes.publishedAt ? 'published' : 'draft',
    seo: post.attributes.seo,
  }));
}

// ============================================
// 本地靜態資料（目前使用的方式）
// ============================================

export async function fetchPosts(): Promise<BlogPost[]> {
  // 優先嘗試從 CMS 獲取，失敗則使用本地資料
  try {
    if (import.meta.env.VITE_NOTION_TOKEN) {
      return await fetchPostsFromNotion();
    }
    if (import.meta.env.VITE_STRAPI_URL) {
      return await fetchPostsFromStrapi();
    }
  } catch (error) {
    console.warn('CMS fetch failed, using static data:', error);
  }
  
  // 動態導入本地資料
  const { blogPosts } = await import('../data/blog-posts');
  return blogPosts;
}

// ============================================
// AI SEO 優化工具
// ============================================

export function generateStructuredData(post: BlogPost): object {
  // 生成 Google 理解的 Schema.org 結構化資料
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    image: post.seo?.ogImage || post.featuredImage,
    datePublished: post.seo?.publishDate,
    dateModified: post.seo?.modifiedDate,
    author: {
      '@type': 'Person',
      name: post.seo?.author?.name || post.author,
      url: post.seo?.author?.url,
      image: post.seo?.author?.image,
    },
    publisher: {
      '@type': 'Organization',
      name: '野象映畫',
      logo: {
        '@type': 'ImageObject',
        url: 'https://yesiangfilm.com/images/logo.png',
      },
    },
    articleSection: post.seo?.articleSection || post.category,
    wordCount: post.seo?.wordCount,
    keywords: post.seo?.keywords?.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': post.seo?.canonicalUrl,
    },
  };
}

export function generateAIFriendlyContent(post: BlogPost): string {
  // 為 AI 搜尋優化內容格式
  // AI 偏好：清晰的標題層級、FAQ 格式、表格、條列式內容
  
  const sections = [
    `# ${post.title}`,
    ``,
    `## 摘要`,
    post.excerpt,
    ``,
    `## 本文目錄`,
    `// 自動生成目錄`,
    ``,
    post.content,
    ``,
    `## 常見問題 (FAQ)`,
    `// 自動提取 Q&A`,
    ``,
    `## 相關閱讀`,
    `// 自動推薦相關文章`,
  ];
  
  return sections.join('\n');
}
