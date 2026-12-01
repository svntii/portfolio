import Date from "../date";
import { Page } from "../layout/page";
import { EntryList } from "../layout/entryList";

export function AllBlogs({
  allPostsData,
}: {
  allPostsData: { id: string; date: string; title: string }[];
}) {
  return (
    <Page title="All Posts 📑" maxWidth={760}>
      <EntryList
        items={allPostsData.map(({ id, date, title }) => ({
          href: `/blog/${id}`,
          title,
          secondary: <Date dateString={date} />,
        }))}
      />
    </Page>
  );
}
