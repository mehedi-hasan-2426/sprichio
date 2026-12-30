import { protect } from "../src/server/protect.ts";

export default function Placement() {
  return null;
}

export const getServerSideProps = protect<Record<string, never>>(() => ({ redirect: { destination: "/learn", permanent: false } }));