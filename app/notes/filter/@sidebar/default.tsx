import Link from "next/link";
import css from "./SidebarNotes.module.css";

enum Tag {
  Todo = "Todo",
  Work = "Work",
  Personal = "Personal",
  Meeting = "Meeting",
  Shopping = "Shopping",
}

interface TagItem {
  name: Tag;
  url: string;
}

const tags: TagItem[] = [
  { name: Tag.Todo, url: "/notes/filter/Todo" },
  { name: Tag.Work, url: "/notes/filter/Work" },
  { name: Tag.Personal, url: "/notes/filter/Personal" },
  { name: Tag.Meeting, url: "/notes/filter/Meeting" },
  { name: Tag.Shopping, url: "/notes/filter/Shopping" },
];

export default function SidebarNotes() {
  return (
    <ul className={css.menuList}>
      {/* список тегів */}
      <li className={css.menuItem}>
        <Link href="/notes/filter/all" className={css.menuLink}>
          All notes
        </Link>
      </li>

      {tags.map((tag) => (
        <li key={tag.url} className={css.menuItem}>
          <Link href={tag.url} className={css.menuLink}>
            {tag.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
