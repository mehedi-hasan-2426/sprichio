import { LessonPage } from "../../../src/components/LessonPage.tsx";
import { protect } from "../../../src/server/protect.ts";
import { lessonProps } from "../../../src/server/topics.ts";

export default LessonPage;
export const getServerSideProps = protect(({ params }) => lessonProps("a2", params?.n, params?.section));
