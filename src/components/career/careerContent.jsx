import { CareerTimeline } from "./careerTimeline";
import { Page } from "../layout/page";

export function CareerContent() {
  return (
    <Page title="My Job Journey 🚀" maxWidth={1100}>
      <CareerTimeline />
    </Page>
  );
}
