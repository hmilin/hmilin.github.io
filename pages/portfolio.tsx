import type { NextPage } from "next";
import Image from "next/image";
import Layout from "components/Layout";
import homeStyles from "styles/Home.module.css";
import styles from "styles/Portfolio.module.css";

type ProjectAction = { label: string; href?: string };

const projects: {
  id: "food" | "yoga" | "calculator";
  title: string;
  description: string;
  actions: ProjectAction[];
  qr?: { src: string; width: number; height: number; caption: string };
}[] = [
  {
    id: "food",
    title: "先吃它",
    description: "食物保质期管理工具",
    qr: {
      src: "/portfolio/first-bite-qr.png",
      width: 400,
      height: 400,
      caption: "扫码体验APP",
    },
    actions: [
      {
        label: "Figma 链接",
        href: "https://www.figma.com/design/TgmGpXKbZFHKEWh1O0Bgh5/%E5%85%88%E5%90%83%E5%AE%83---%E7%95%99%E6%A1%A3?node-id=60016-890&t=r7n8md2RdMPPAyLn-1",
      },
      {
        label: "APP介绍",
        href: "https://apps.apple.com/us/app/%E5%85%88%E5%90%83%E5%AE%83-%E9%A3%9F%E6%9D%90%E4%BF%9D%E8%B4%A8%E6%9C%9F%E7%AE%A1%E7%90%86/id6761410875?l=zh-Hans-CN",
      },
    ],
  },
  {
    id: "calculator",
    title: "Pada 体脂计算器",
    description: "用于估算体脂率的小程序",
    actions: [
      {
        label: "Figma 链接",
        href: "https://www.figma.com/design/nInVMH0X83TWjkCmfAORRU/%E4%BD%93%E8%84%82%E9%92%B3%E5%8A%A9%E6%89%8B?node-id=304-7&t=BiqdHbtmU6iuNdoQ-1",
      },
    ],
    qr: {
      src: "/portfolio/pada-mini-program-qr.png",
      width: 671,
      height: 673,
      caption: "微信扫码打开小程序",
    },
  },
  {
    id: "yoga",
    title: "Pada Yoga",
    description: "自由的瑜伽练习平台",
    actions: [
      {
        label: "Figma 链接",
        href: "https://www.figma.com/design/C7RldqCA7xVRMIkBRgT04o/Pada-yoga?node-id=1-2&t=mQqUecmr0DrZQBh9-1",
      },
    ],
  },
];

const Portfolio: NextPage = () => (
  <Layout>
    <div className={styles.portfolio}>
      <div className={`${homeStyles.homeCard} ${homeStyles.portfolioCard}`}>
        <h1>作品集</h1>
      </div>

      <div className={styles.projects}>
        {projects.map(({ id, title, description, actions, qr }) => (
          <article className={`${styles.project} ${styles[id]}`} key={id}>
            <div className={styles.projectContent}>
              <h2>{title}</h2>
              <p>{description}</p>
              <ul className={styles.actions} aria-label="项目资源">
                {actions.map(({ label, href }) => (
                  <li key={label}>
                    {href ? (
                      <a className={styles.action} href={href} target="_blank">
                        {label}
                      </a>
                    ) : (
                      <button className={styles.action} type="button" disabled>
                        {label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {qr ? (
              <figure className={`${styles.projectArt} ${styles.qrPanel}`}>
                <Image
                  src={qr.src}
                  width={qr.width}
                  height={qr.height}
                  alt={`${title}二维码`}
                  unoptimized
                />
                <figcaption>{qr.caption}</figcaption>
              </figure>
            ) : (
              <div className={styles.projectArt} aria-hidden="true">
                <div className={styles.motif}>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  </Layout>
);

export default Portfolio;
