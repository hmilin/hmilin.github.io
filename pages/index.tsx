import type { NextPage } from "next";
import Link from "next/link";
import Layout from "../components/Layout";
import styles from "../styles/Home.module.css";

const Home: NextPage = () => {
  return (
    <Layout>
      <div className={styles.homeSections}>
        <Link href="/about" className={`${styles.homeCard} ${styles.introCard}`}>
          <h1>个人简介</h1>
          <p>前端开发 · 产品设计 · 持续探索</p>
        </Link>
        <Link href="/portfolio" className={`${styles.homeCard} ${styles.portfolioCard}`}>
          <h2>作品集</h2>
        </Link>
        <Link href="/notes/frontend" className={`${styles.homeCard} ${styles.notesCard}`}>
          <h2>笔记</h2>
        </Link>
      </div>
    </Layout>
  );
};

export default Home;
