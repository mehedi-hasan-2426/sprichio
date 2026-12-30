import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Inline, Item } from "../lib/types.ts";

export function InlineText({ segs }: { segs: Inline[] }) {
  return (
    <>
      {segs.map((s, k) => {
        let node: ReactNode = s.t;
        if (s.i) node = <em>{node}</em>;
        if (s.b) node = <strong>{node}</strong>;
        if (s.href?.startsWith("https://")) {
          node = (
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {node}
            </a>
          );
        } else if (s.href?.startsWith("/")) {
          node = <Link href={s.href}>{node}</Link>;
        }
        return <span key={k}>{node}</span>;
      })}
    </>
  );
}

interface Group {
  start: number;
  blocks: Block[];
  pair: boolean;
}

export const isPaired = (blocks: Block[]) => blocks.some((block) => block.kind === "quote" && block.pair);

function groupBlocks(blocks: Block[]): Group[] {
  const groups: Group[] = [];
  blocks.forEach((block, k) => {
    const next = blocks[k + 1];
    const pair = block.kind === "h" && next?.kind === "quote" && next.pair === true;
    const last = groups[groups.length - 1];
    if (!last || pair || (last.pair && block.kind === "h")) groups.push({ start: k, blocks: [block], pair });
    else last.blocks.push(block);
  });
  return groups;
}

export function Blocks({ blocks, items, renderItem, idPrefix }: BlocksProps) {
  if (!isPaired(blocks)) return <BlockList blocks={blocks} items={items} renderItem={renderItem} idPrefix={idPrefix} start={0} />;
  return (
    <>
      {groupBlocks(blocks).map((group) => {
        const list = (part: Block[], start: number) => <BlockList blocks={part} items={items} renderItem={renderItem} idPrefix={idPrefix} start={start} />;
        const [title] = group.blocks;
        if (!group.pair || title?.kind !== "h") return <div key={group.start}>{list(group.blocks, group.start)}</div>;
        const label = title.text.map((segment) => segment.t).join("");
        return (
          <div key={group.start} className="read-pair">
            <div className="read-text" role="region" aria-label={`Text: ${label}`} tabIndex={0}>{list(group.blocks.slice(0, 2), group.start)}</div>
            <div className="read-tasks">
              {list(group.blocks.slice(2), group.start + 2)}
              {idPrefix ? <a className="read-back" lang="en" href={`#${idPrefix}-${group.start}`}>Back to the text</a> : null}
            </div>
          </div>
        );
      })}
    </>
  );
}

interface BlocksProps {
  blocks: Block[];
  items?: Record<string, Item>;
  renderItem?: (item: Item) => ReactNode;
  idPrefix?: string;
}

function BlockList({ blocks, items, renderItem, idPrefix, start }: BlocksProps & { start: number }) {
  return (
    <>
      {blocks.map((b, index) => {
        const k = index + start;
        switch (b.kind) {
          case "h":
            return (
              <h3 key={k} id={idPrefix ? `${idPrefix}-${k}` : undefined}>
                <InlineText segs={b.text} />
              </h3>
            );
          case "p":
            return (
              <p key={k}>
                <InlineText segs={b.text} />
              </p>
            );
          case "list":
            return (
              <ul key={k} className={b.checks ? "checks" : undefined}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <InlineText segs={it} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={k} className="table-wrap">
                <table className={b.variant === "vocabulary" ? "vocab-table" : undefined}>
                  <thead>
                    <tr>
                      {b.header.map((h, j) => (
                        <th key={j} scope="col">
                          <InlineText segs={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, i) => (
                          <td key={i} data-label={b.header[i]?.map((segment) => segment.t).join("")}>
                            <InlineText segs={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "quote":
            return (
              <blockquote key={k}>
                {b.lines.map((l, j) => (
                  <p key={j} className={b.pair ? "pre" : undefined}>
                    <InlineText segs={l} />
                  </p>
                ))}
              </blockquote>
            );
          case "code":
            return <pre key={k}>{b.text}</pre>;
          case "item": {
            const item = items?.[b.itemId];
            return item && renderItem ? <div key={k}>{renderItem(item)}</div> : null;
          }
        }
      })}
    </>
  );
}
