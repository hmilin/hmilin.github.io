import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import { useState } from "react";
import Link from "next/link";
import Layout from "components/Layout";
import PostCard from "components/PostCard";
import { postFilePaths, POSTS_PATH } from "utils/mdxUtils";
import styles from "styles/Home.module.css";

const filters = {
  product: {
    title: "产品笔记",
    categories: ["method", "case", "tool", "insight"],
    categoryKeys: ["method", "case", "tool", "insight"],
    labels: ["全部", "方法论", "案例相关", "工具使用", "灵感驿站"],
  },
  frontend: {
    title: "前端笔记",
    categories: ["native", "framework", "tool", "performance"],
    categoryKeys: ["native", "framework", "tool", "performance"],
    labels: ["全部", "原生基础", "框架相关", "工具使用", "性能提升"],
  },
} as const;

type NoteType = keyof typeof filters;
type Post = {
  title: string;
  description: string;
  date: string;
  cover?: string;
  path: string;
  category?: string;
};

const NotePage: NextPage<{ posts: Post[]; type: NoteType }> = ({ posts, type }) => {
  const config = filters[type];
  const [selectedCategory, setSelectedCategory] = useState("");
  const visiblePosts = selectedCategory
    ? posts.filter((post) => post.category === selectedCategory)
    : posts;
  return (
    <Layout cover={<h1>{config.title}</h1>}>
      <div className={styles.filters} aria-label="笔记分类">
        {config.labels.map((label, index) => {
          const category = index === 0 ? "" : config.categoryKeys[index - 1] ?? "";
          return <button
            type="button"
            key={label}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? styles.selectedFilter : styles.filter}
          >
            {label}
          </button>;
        })}
      </div>
      <div id="posts" className={styles.postContainer}>
        {visiblePosts.map((post) => (
          <Link key={post.path} href={`/posts/${post.path}`}>
            <PostCard {...post} />
          </Link>
        ))}
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: Object.keys(filters).map((type) => ({ params: { type } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const type = params?.type as NoteType;
  const config = filters[type];
  const posts = postFilePaths
    .map((filePath) => {
      const source = fs.readFileSync(path.join(POSTS_PATH, filePath));
      const { data } = matter(source);
      return { ...data, path: filePath.replace(/\.mdx?$/, "") } as Post & { public?: boolean };
    })
    .filter((post) => post.public !== false)
    .filter((post) =>
      type === "frontend"
        ? !post.category || config.categories.includes(post.category as never)
        : config.categories.includes(post.category as never),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return { props: { posts, type } };
};

export default NotePage;
