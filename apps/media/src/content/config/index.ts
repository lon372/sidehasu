---
export interface BlogPost {
  id: string;
  title: string;
  description: string;
  pubDate: Date;
  category: string;
  tags: string[];
  image?: string;
  affiliateLinks?: AffiliateLink[];
}

export interface AffiliateLink {
  name: string;
  url: string;
  asp: string;
  cta?: string;
}
---
