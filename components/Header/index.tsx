import type { NextPage } from "next";
import Link from "next/link";
import classNames from "classnames";

import HouseSvg from "../Icons/house.svg";
import BoxSvg from "../Icons/box.svg";
import LibrarySvg from "../Icons/library_books.svg";
import UserSvg from "../Icons/face.svg";
import SearchSvg from "../Icons/search.svg";
import MenuSvg from "../Icons/menu.svg";
import CloseSvg from "../Icons/close.svg";
import AutoStoriesSvg from "../Icons/auto_stories.svg";
import DeviceHubSvg from "../Icons/device_hub.svg"
import BookSvg from "../Icons/book.svg"

import styles from "./index.module.css";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menus = [
  {
    link: "/",
    title: "首页",
    icon: <HouseSvg />,
  },
  {
    link: "/portfolio",
    title: "作品集",
    icon: <DeviceHubSvg />,
  },
  // {
  //   link: "/notes/product",
  //   title: "产品笔记",
  //   icon: <AutoStoriesSvg />,
  // },
  {
    link: "/notes/frontend",
    title: "前端笔记",
    icon: <BookSvg />,
  },
  {
    link: "/about",
    title: "关于",
    icon: <UserSvg />,
  },
];

const Header: NextPage<{}> = () => {
  const pathname = usePathname();

  const [open, setopen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.mobileNav}>
        <div className={styles.menuIcon} onClick={() => setopen(true)}>
          <MenuSvg />
        </div>
        <Link className={styles.searchBtn} href="/search">
          <SearchSvg />
        </Link>
      </div>
      <nav className={classNames(styles.nav, open ? styles.open : "")}>
        <div className={styles.closeIcon} onClick={() => setopen(false)}>
          <CloseSvg />
        </div>
        <Link className={styles.searchBtn} href="/search">
          <SearchSvg />
        </Link>
        {menus.map(({ link, title, icon }) => (
          <Link
            key={title}
            href={link}
            className={
              link === pathname ||
              (link === "/notes/frontend" && pathname.startsWith("/category/"))
                ? styles.active
                : ""
            }
            scroll
            onClick={() => setopen(false)}
          >
            <div className={styles.icon}>{icon}</div>
            <div className={styles.title}>{title}</div>
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
