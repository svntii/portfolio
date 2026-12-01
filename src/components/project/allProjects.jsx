import { DateShortString } from "../date";
import { Page } from "../layout/page";
import { EntryList } from "../layout/entryList";

export function AllProjects({ allProjectsData }) {
  return (
    <Page title="My Projects 🧑‍💻" maxWidth={760}>
      <EntryList
        items={allProjectsData.map(({ id, date, end, title }) => ({
          href: `/project/${id}`,
          title,
          secondary: `${DateShortString({ dateString: date })} to ${DateShortString({ dateString: end })}`,
        }))}
      />
    </Page>
  );
}
