import type { GetServerSideProps, GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { getServerSession } from "next-auth/next";
import { authConfigured, authOptions } from "./auth.ts";
import type { CourseSession } from "./auth.ts";
import { canAccess } from "../lib/access.ts";
import { courseNav } from "./load.ts";
import { isGuest } from "../lib/guest.ts";
import { DEFAULT_LEVEL, LEVEL_COOKIE, parseLevel } from "../lib/levels.ts";
import type { LevelId } from "../lib/levels.ts";

export function levelOf(context: GetServerSidePropsContext): LevelId {
  return parseLevel(context.params?.level) ?? parseLevel(context.query.level) ?? parseLevel(context.req.cookies[LEVEL_COOKIE]) ?? DEFAULT_LEVEL;
}

export function protect<Props extends object>(loader: (context: GetServerSidePropsContext) => GetServerSidePropsResult<Props> | Promise<GetServerSidePropsResult<Props>>): GetServerSideProps<Props> {
  return async (context) => {
    context.res.setHeader("Cache-Control", "private, no-store, max-age=0");
    context.res.setHeader("X-Robots-Tag", "noindex, nofollow");
    context.res.setHeader("Vary", "Cookie");
    const session = authConfigured() ? await getServerSession(context.req, context.res, authOptions) as CourseSession | null : null;
    const authenticated = Boolean(session?.accountKey && canAccess(session.user?.email, true, process.env.ALLOWED_EMAILS));
    const guest = !authenticated && isGuest(context.req.cookies);
    if (!authenticated && !guest) {
      return { redirect: { destination: "/", permanent: false } };
    }
    const result = await loader(context);
    if (!("props" in result)) return result;
    const props = await result.props;
    const level = parseLevel((props as { level?: unknown }).level) ?? levelOf(context);
    return { props: { ...props, session: authenticated ? session : null, guest, courseNav: courseNav(level) } };
  };
}