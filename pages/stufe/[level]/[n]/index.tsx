import { TopicPage } from "../../../../src/components/TopicPage.tsx";
import { protect } from "../../../../src/server/protect.ts";
import { topicProps } from "../../../../src/server/topics.ts";

export default TopicPage;
export const getServerSideProps = protect(({ params }) => topicProps(params?.level, params?.n));
