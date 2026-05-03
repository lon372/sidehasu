import fs from 'fs';
import path from 'path';

const title = process.argv[2];
if (!title) {
  console.log('使用方法: npm run new-post -- "記事タイトル"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^\w\s-]/g, '')
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-');

const date = new Date().toISOString().split('T')[0];
const fileName = `${slug}.mdx`;
const filePath = path.join('src', 'content', 'blog', fileName);

const template = `---
import BlogLayout from '../../layouts/BlogLayout.astro';
import AffiliateBox from '../../components/AffiliateBox.astro';

export const pubDate = new Date('${date}');
export const title = '${title}';
export const description = '記事の説明をここに書きます（SEO用）';
export const category = 'カテゴリ名';
export const tags = ['タグ1', 'タグ2'];
---

<BlogLayout title={title} description={description} pubDate={pubDate} category={category} tags={tags}>

## はじめに

ここに導入文を書きます

## 見出し1

本文

## まとめ

まとめ

</BlogLayout>
`;

fs.writeFileSync(filePath, template);
console.log(`記事を作成しました: ${filePath}`);
