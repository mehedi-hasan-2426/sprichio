import { expect, test, type Page } from "@playwright/test";

async function enterAsGuest(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Start practising", exact: true }).click();
  await page.waitForURL((url) => url.pathname === "/learn");
}

async function sectionLinks(page: Page, topic = 1) {
  await page.goto(`/woche/${topic}`);
  const hrefs = await page.locator(`a[href^="/woche/${topic}/"]`).evaluateAll((as) => as.map((a) => ({ href: a.getAttribute("href") ?? "", text: a.textContent ?? "" })));
  return [...new Map(hrefs.map((h) => [h.href, h])).values()];
}

async function noHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, page.url()).toBeLessThanOrEqual(1);
}

test("guest sign-in control stays visible and stable while hovering", async ({ page }, testInfo) => {
  await enterAsGuest(page);
  const link = page.locator(".top").getByRole("link", { name: "Sign in", exact: true });
  const mobile = testInfo.project.name === "mobile";
  for (const appearance of ["light", "dark"]) {
    await page.mouse.move(0, 0);
    await page.evaluate((value) => { document.documentElement.dataset.appearance = value; }, appearance);
    await expect(link).toBeVisible();
    await noHorizontalScroll(page);
    expect(await link.evaluate((element) => getComputedStyle(element).borderTopStyle)).toBe("solid");
    expect(await link.evaluate((element) => getComputedStyle(element).textDecorationLine)).toBe("none");
    const initial = await link.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        x: rect.x, y: rect.y, width: rect.width, height: rect.height,
        color: style.color, background: style.backgroundColor, border: style.borderTopColor,
        transform: style.transform, transition: style.transitionDuration, animation: style.animationName,
      };
    });
    expect(initial.transition).toBe("0s");
    expect(initial.animation).toBe("none");
    expect(initial.transform).toBe("none");
    expect(initial.height).toBeGreaterThanOrEqual(44);
    for (const offset of mobile ? [] : [initial.height / 2, 1, initial.height - 1]) {
      await page.mouse.move(initial.x + initial.width / 2, initial.y + offset);
      const hovered = await link.evaluate((element) => {
        const style = getComputedStyle(element);
        return { background: style.backgroundColor, border: style.borderTopColor };
      });
      expect(await link.evaluate((element) => getComputedStyle(element).textDecorationLine)).toBe("none");
      const frames = await link.evaluate((element) => new Promise<{ x: number; y: number; width: number; height: number; color: string; background: string; border: string; transform: string; hovered: boolean }[]>((resolve) => {
        const frames: { x: number; y: number; width: number; height: number; color: string; background: string; border: string; transform: string; hovered: boolean }[] = [];
        const sample = () => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          frames.push({
            x: rect.x, y: rect.y, width: rect.width, height: rect.height,
            color: style.color, background: style.backgroundColor, border: style.borderTopColor,
            transform: style.transform, hovered: element.matches(":hover"),
          });
          if (frames.length < 30) requestAnimationFrame(sample);
          else resolve(frames);
        };
        requestAnimationFrame(sample);
      }));
      for (const frame of frames) {
        expect(frame).toEqual({
          x: initial.x, y: initial.y, width: initial.width, height: initial.height,
          color: initial.color, background: hovered.background, border: hovered.border,
          transform: "none", hovered: true,
        });
      }
    }
    await link.focus();
    await expect(link).toBeFocused();
    expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
    await page.locator(".account-actions").screenshot({ path: testInfo.outputPath(`guest-sign-in-${appearance}.png`) });
  }
  if (mobile) {
    for (const width of [320, 393]) {
      await page.setViewportSize({ width, height: 851 });
      await expect(link).toBeVisible();
      await noHorizontalScroll(page);
      await page.locator(".top").screenshot({ path: testInfo.outputPath(`guest-header-${width}.png`) });
    }
  }
  await link.click();
  await expect(page).toHaveURL((url) => url.pathname === "/");
  await expect(page.getByRole("button", { name: "Sign in with Google", exact: true })).toBeVisible();
});

test("public intro is indexable, interactive and private-data free", async ({ page, request }, testInfo) => {
  const apiRequests: string[] = [];
  page.on("request", (sent) => { if (new URL(sent.url()).pathname.startsWith("/api/")) apiRequests.push(sent.url()); });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page).toHaveTitle("Sprichio | Deutsch lernen und online üben");
  await expect(page.locator(".logo-word").first()).toHaveText("Sprichio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sprichio");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://sprichio.de/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator(".landing")).not.toContainText("A2");
  await expect(page.getByRole("img", { name: "Anna and Max at a café table" })).toBeVisible();
  await expect(page.locator("canvas.particles, .signin-screen, .signin-content")).toHaveCount(0);
  const bootstrap = JSON.parse(await page.locator("#__NEXT_DATA__").textContent() ?? "{}") as { props: { pageProps: Record<string, unknown> } };
  expect(Object.keys(bootstrap.props.pageProps).sort()).toEqual(["configured", "denied"]);
  const privateRoute = await request.get("/learn", { maxRedirects: 0 });
  expect(privateRoute.status()).toBe(307);
  expect(privateRoute.headers().location).toBe("/");
  expect(privateRoute.headers()["x-robots-tag"]).toContain("noindex");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const locations = await page.evaluate((xml) => {
    const parsed = new DOMParser().parseFromString(xml, "application/xml");
    if (parsed.querySelector("parsererror")) throw new Error("Invalid sitemap XML");
    return Array.from(parsed.getElementsByTagName("loc"), (node) => node.textContent);
  }, sitemap);
  expect(locations).toEqual(["https://sprichio.de/"]);
  const hero = page.locator(".landing-hero");
  expect(await hero.evaluate((element) => getComputedStyle(element).backgroundImage)).toContain("landing-bg");
  await noHorizontalScroll(page);
  await page.screenshot({ path: testInfo.outputPath("intro-light.png"), fullPage: true });
  await page.getByRole("switch", { name: "Dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-appearance", "dark");
  await page.screenshot({ path: testInfo.outputPath("intro-dark.png"), fullPage: true });
  await page.getByRole("button", { name: "bei", exact: true }).click();
  await expect(page.locator(".landing-answer")).toContainText("Not quite");
  await page.getByRole("button", { name: "mit", exact: true }).click();
  await expect(page.locator(".landing-answer")).toContainText("Richtig");
  await expect(page.locator(".landing-gap")).toHaveText("mit");
  expect(apiRequests).toEqual([]);
  if (testInfo.project.name === "mobile") {
    await page.setViewportSize({ width: 320, height: 740 });
    await noHorizontalScroll(page);
    await page.screenshot({ path: testInfo.outputPath("intro-320.png"), fullPage: true });
  } else {
    await page.setViewportSize({ width: 820, height: 900 });
    await noHorizontalScroll(page);
    await page.screenshot({ path: testInfo.outputPath("intro-tablet.png"), fullPage: true });
  }
});

test("guest entry failures keep the intro usable", async ({ page }) => {
  await page.route("**/api/guest", (route) => route.fulfill({ status: 503, body: "Unavailable" }));
  await page.goto("/");
  await page.getByRole("button", { name: "Start practising", exact: true }).click();
  await expect(page.locator(".landing").getByRole("alert")).toContainText("your saved progress has not changed");
  await expect(page.getByRole("button", { name: "Start practising", exact: true })).toBeEnabled();
  await expect(page).toHaveURL((url) => url.pathname === "/");
});

test("guest practice survives returning to the public intro", async ({ page }) => {
  await enterAsGuest(page);
  await page.goto("/woche/2/gespraech");
  await page.getByRole("button", { name: "Show all" }).click();
  const item = page.locator("fieldset.item").first();
  await item.getByRole("button").first().click();
  await expect(item.locator(".feedback")).toBeVisible();
  const feedback = await item.locator(".feedback").textContent();
  await page.goto("/");
  await page.getByRole("button", { name: "Start practising", exact: true }).click();
  await page.waitForURL((url) => url.pathname === "/learn");
  await page.goto("/woche/2/gespraech");
  await page.getByRole("button", { name: "Show all" }).click();
  await expect(page.locator("fieldset.item").first().locator(".feedback")).toHaveText(feedback ?? "");
});

test("level switch keeps A2 or B1 and shows A1 and B2 as soon", async ({ page }, testInfo) => {
  await enterAsGuest(page);
  await expect(page.getByRole("heading", { name: "Learn German", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Today" })).toHaveCount(0);
  await expect(page.locator('a[href="/einstufung"]')).toHaveCount(0);
  const levels = page.getByRole("group", { name: "Level" });
  const radio = (name: string) => levels.getByRole("radio", { name, exact: true });
  await expect(radio("A1 soon")).toBeDisabled();
  await expect(radio("B2 soon")).toBeDisabled();
  await expect(radio("A2")).toBeChecked();
  await expect(radio("B1")).toBeEnabled();
  const optionOf = (name: string) => levels.locator("label").filter({ has: page.getByRole("radio", { name, exact: true }) });
  const thumb = levels.locator(".level-thumb");
  const thumbOver = async (name: string) => {
    const label = optionOf(name);
    await expect.poll(async () => {
      const [slider, target] = await Promise.all([thumb.boundingBox(), label.boundingBox()]);
      return slider && target ? Math.abs(slider.x - target.x) + Math.abs(slider.width - target.width) : 999;
    }).toBeLessThan(2);
  };
  await thumbOver("A2");
  expect(await thumb.evaluate((element) => getComputedStyle(element).transitionDuration)).not.toBe("0s");

  await radio("A2").focus();
  await page.keyboard.press("ArrowRight");
  await expect(radio("B1")).toBeChecked();
  await expect(radio("B1")).toBeFocused();
  await expect(page).toHaveURL((url) => url.searchParams.get("level") === "b1");
  await expect(page.getByRole("heading", { name: "Continue: Zeit und Alltag" })).toBeVisible();
  await thumbOver("B1");
  await page.keyboard.press("ArrowRight");
  await expect(radio("A2")).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(radio("B1")).toBeChecked();

  await page.reload();
  await expect(radio("B1")).toBeChecked();
  await page.locator(".top").getByRole("link", { name: "Learn", exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/learn");
  await expect(radio("B1")).toBeChecked();
  for (const appearance of ["light", "dark"]) {
    await page.evaluate((value) => { document.documentElement.dataset.appearance = value; }, appearance);
    await noHorizontalScroll(page);
    await page.screenshot({ path: testInfo.outputPath(`levels-b1-${appearance}.png`), fullPage: true });
  }
  await page.getByRole("link", { name: "Open topic 1" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/stufe/b1/1");
  await expect(page.getByText("B1 · Topic 1 · At your own pace")).toBeVisible();
  await expect(page.locator('.sidebar a.side-topic-link[href="/stufe/b1/1"]')).toHaveCount(1);
  await page.goto("/stufe/b1/1/uebungen");
  const exercise = page.locator("form.item").first();
  await exercise.getByRole("textbox").first().fill("waren");
  await exercise.getByRole("button", { name: "Check" }).click();
  await expect(exercise.locator(".feedback.ok")).toContainText("Correct");
  await noHorizontalScroll(page);
  await page.screenshot({ path: testInfo.outputPath("b1-exercise.png"), fullPage: true });

  await page.goto("/learn");
  await radio("A2").check();
  await expect(radio("A2")).toBeChecked();
  await expect(page.getByRole("heading", { name: /^Continue:/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Short day, 15 minutes" })).toHaveAttribute("href", "/kurz");

  await page.goto("/einstufung");
  await expect(page).toHaveURL((url) => url.pathname === "/learn");
  await page.goto("/learn?level=b2");
  await expect(page).toHaveURL((url) => url.pathname === "/learn");
  await expect(radio("A2")).toBeChecked();
  await page.goto("/plan");
  await expect(page.getByText("Einstufungstest")).toHaveCount(0);

  await page.goto("/learn");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await thumb.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const appearance of ["light", "dark"]) {
    await page.evaluate((value) => { document.documentElement.dataset.appearance = value; }, appearance);
    await noHorizontalScroll(page);
    await page.screenshot({ path: testInfo.outputPath(`levels-a2-${appearance}.png`), fullPage: true });
  }
  if (testInfo.project.name === "mobile") {
    await page.setViewportSize({ width: 320, height: 740 });
    await noHorizontalScroll(page);
    const box = await levels.boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 320).toBe(true);
    for (const name of ["A1 soon", "A2", "B1", "B2 soon"]) {
      const option = await optionOf(name).boundingBox();
      expect(option?.height ?? 0, name).toBeGreaterThanOrEqual(44);
    }
    await page.screenshot({ path: testInfo.outputPath("levels-320.png"), fullPage: true });
  }
});

test("Sprichio icons have transparent corners and visible pixels", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"][type="image/png"]')).toHaveAttribute("href", "/apple-touch-icon.png");
  await expect(page.locator('link[rel="icon"][type="image/png"]')).toHaveAttribute("sizes", "180x180");
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute("href", "/favicon.svg");
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute("sizes", "any");
  const png = await request.get("/apple-touch-icon.png", { headers: { "User-Agent": "Googlebot-Image" } });
  expect(png.status()).toBe(200);
  expect(png.headers()["content-type"]).toContain("image/png");
  expect(png.headers()["x-robots-tag"] ?? "").not.toMatch(/noindex|none/i);
  const bytes = await png.body();
  expect(bytes.readUInt32BE(16)).toBe(180);
  expect(bytes.readUInt32BE(20)).toBe(180);
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "Sprichio");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://sprichio.de/og-image.jpg");
  const icons = await page.evaluate(async () => {
    const results = [];
    for (const path of ["/favicon.svg", "/apple-touch-icon.png"]) {
      const image = new Image();
      image.src = path;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      context.drawImage(image, 0, 0, 64, 64);
      const pixels = context.getImageData(0, 0, 64, 64).data;
      results.push({ path, cornerAlpha: pixels[3], visible: pixels.some((value, index) => index % 4 === 3 && value > 0) });
    }
    return results;
  });
  for (const icon of icons) {
    expect(icon.cornerAlpha, icon.path).toBe(0);
    expect(icon.visible, icon.path).toBe(true);
  }
  await noHorizontalScroll(page);
  await page.screenshot({ path: test.info().outputPath("sprichio-intro.png"), fullPage: true });
});

test("public intro stays still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.locator(".landing-hero").evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  const heroChildren = await page.locator(".landing-hero-content > *").evaluateAll((elements) => elements.map((element) => getComputedStyle(element).animationName));
  expect(heroChildren.every((name) => name === "none")).toBe(true);
  await noHorizontalScroll(page);
});

test("guest can open week 1 and gap fields keep their width while typing", async ({ page }) => {
  await enterAsGuest(page);
  await expect(page.getByRole("link", { name: "Sprichio home" })).toBeVisible();
  await noHorizontalScroll(page);
  const links = await sectionLinks(page);
  await noHorizontalScroll(page);
  expect(links.length).toBeGreaterThan(3);
  let gap = page.locator("input.blank").first();
  for (const link of links) {
    await page.goto(link.href);
    if ((await gap.count()) > 0) break;
  }
  gap = page.locator("input.blank").first();
  await expect(gap).toBeVisible();
  const before = await gap.evaluate((el) => el.getBoundingClientRect().width);
  await gap.fill("Zusammenarbeit");
  const after = await gap.evaluate((el) => el.getBoundingClientRect().width);
  expect(after).toBe(before);
});

test("rubric scores move with arrow keys", async ({ page }) => {
  await enterAsGuest(page);
  const speaking = (await sectionLinks(page)).find((l) => /speak|sprechen/i.test(l.text + l.href));
  expect(speaking).toBeTruthy();
  await page.goto(speaking?.href ?? "/woche/1");
  const group = page.locator(".rubric").getByRole("radiogroup").first();
  await expect(group).toBeVisible();
  await group.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { checked: true })).toHaveText("1");
  await expect(group.getByRole("radio", { name: "1" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(group.getByRole("radio", { checked: true })).not.toHaveText("1");
});

test("checkpoint shows telc-style reading, writing and speaking and scores a reading answer", async ({ page }) => {
  await enterAsGuest(page);
  for (const checkpoint of [1, 2, 3]) {
    await page.goto(`/checkpoint/${checkpoint}`);
    await expect(page.getByText("telc-aligned practice, not a full mock exam.")).toHaveCount(0);
    await expect(page.getByText("Official format and free practice test:", { exact: false })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "What now?", exact: true })).toHaveCount(0);
    await expect(page.getByText("Not all areas are done yet.", { exact: true })).toHaveCount(0);
    for (const name of ["Lesen (reading)", "Schreiben (writing)", "Sprechen (speaking)"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(page.locator(".ads li")).toHaveCount(8);
    await noHorizontalScroll(page);
  }
  await page.goto("/checkpoint/1");
  const first = page.locator("fieldset.item").first();
  await first.getByRole("button", { name: /den Vermieter/ }).click();
  await expect(first.getByText("Correct.")).toBeVisible();
});

test("writing shows one task at a time", async ({ page }) => {
  await enterAsGuest(page);
  const writing = (await sectionLinks(page)).find((l) => /writ|schreib/i.test(l.text + l.href));
  expect(writing).toBeTruthy();
  await page.goto(writing?.href ?? "/woche/1");
  await expect(page.locator(".writing")).toHaveCount(1);
  const first = await page.locator(".writing .task").textContent();
  await page.getByRole("button", { name: "Next task" }).click();
  await expect(page.locator(".writing .task")).not.toHaveText(first ?? "");
  await expect(page.getByText(/^Task 2 of \d+$/)).toBeVisible();
});

test("B1 reading keeps text and questions together and explains answers from the text", async ({ page }, testInfo) => {
  await enterAsGuest(page);
  await page.goto("/stufe/b1/9/lesen");
  const pair = page.locator(".read-pair").nth(1);
  const [text, tasks] = await Promise.all([pair.locator(".read-text").boundingBox(), pair.locator(".read-tasks").boundingBox()]);
  if (!text || !tasks) throw new Error("reading layout missing");
  if (testInfo.project.name === "desktop") expect(tasks.x).toBeGreaterThan(text.x + text.width);
  else {
    expect(tasks.y).toBeGreaterThanOrEqual(text.y + text.height);
    await expect(pair.getByRole("link", { name: "Back to the text" })).toBeVisible();
  }
  const question = pair.locator("fieldset.item").first();
  const wrong = question.getByRole("button", { name: /Detlef/ });
  await wrong.click();
  await question.getByRole("button", { name: /Robert/ }).click();
  await expect(question).toContainText("keine größere Wohnung leisten konnten");
  await noHorizontalScroll(page);
  await page.goto("/stufe/b1/9/schreiben");
  await expect(page.locator(".task-points li")).toHaveCount(4);
  await noHorizontalScroll(page);
});

test("topic rows are one large link and text links are not blue", async ({ page }) => {
  await enterAsGuest(page);
  await page.goto("/learn?level=b1");
  const rows = page.locator(".topic-list a");
  await expect(rows).toHaveCount(12);
  for (const row of await rows.all()) expect((await row.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
  for (const appearance of ["light", "dark"]) {
    await page.evaluate((value) => { document.documentElement.dataset.appearance = value; }, appearance);
    expect(await rows.first().evaluate((element) => getComputedStyle(element).textDecorationLine)).toBe("none");
    const footer = await page.getByRole("link", { name: "Privacy and licences" }).evaluate((element) => {
      const style = getComputedStyle(element);
      return { line: style.textDecorationLine, color: style.color, around: getComputedStyle(element.parentElement ?? element).color };
    });
    expect(footer.line).toBe("underline");
    expect(footer.color).toBe(footer.around);
  }
  await noHorizontalScroll(page);
  await rows.nth(8).click();
  await expect(page).toHaveURL((url) => url.pathname === "/stufe/b1/9");
});

test("flashcards page loads for guests", async ({ page }) => {
  await enterAsGuest(page);
  await page.goto("/karten");
  await expect(page.locator("main")).toBeVisible();
  await noHorizontalScroll(page);
});

test("two-way prepositions switch between wo and wohin in the scene", async ({ page }) => {
  await enterAsGuest(page);
  await page.goto("/grammatik/prepositions/two-way");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Two-way prepositions: wo or wohin");
  const line = page.locator(".scene-line");
  await expect(line).toContainText("Der Ball liegt auf dem Tisch.");
  await page.getByRole("button", { name: /^Wohin\?/ }).click();
  await expect(line).toContainText("Ich lege den Ball auf den Tisch.");
  await page.getByRole("group", { name: "Preposition" }).getByRole("button", { name: "unter", exact: true }).click();
  await expect(line).toContainText("Der Ball rollt unter den Tisch.");
  await expect(page.getByRole("heading", { name: "Common mistakes" })).toBeVisible();
  await noHorizontalScroll(page);
  await page.getByRole("link", { name: "Skip to the 15 exercises" }).click();
  await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeInViewport();
});

test("Practise more keeps Grammar selected inside lessons", async ({ page }, testInfo) => {
  await enterAsGuest(page);
  const grammar = (await sectionLinks(page, 6)).find((link) => /grammar|grammatik/i.test(link.text + link.href));
  expect(grammar).toBeTruthy();
  const topicRoute = grammar?.href ?? "/woche/6";
  await page.goto(topicRoute);
  const links = await page.locator(".more-grammar a").evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
  expect(links.length).toBeGreaterThan(0);
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const grammarTab = navigation.getByRole("link", { name: "Grammar", exact: true });
  for (const width of testInfo.project.name === "mobile" ? [393] : [820, 1280]) {
    await page.setViewportSize({ width, height: 851 });
    for (const [index, href] of links.entries()) {
      await page.goto(topicRoute);
      await page.locator(".more-grammar a").nth(index).click();
      await expect(page).toHaveURL((url) => url.pathname === href);
      await expect(grammarTab).toHaveAttribute("aria-current", "page");
      await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(page.getByRole("heading", { name: "The rule in short", exact: true })).toHaveCount(0);
      await expect(page.locator(".grammar-rule")).toHaveCount(0);
      await expect(page.getByRole("heading", { name: "How it works", exact: true })).toBeVisible();
      await noHorizontalScroll(page);
    }
    await page.reload();
    await expect(grammarTab).toHaveAttribute("aria-current", "page");
    await navigation.screenshot({ path: testInfo.outputPath(`grammar-selected-${width}.png`) });
  }
  await page.goto("/material/grammatik");
  await expect(grammarTab).toHaveAttribute("aria-current", "page");
  await page.goto("/learn");
  await expect(grammarTab).not.toHaveAttribute("aria-current", "page");
  await expect(navigation.getByRole("link", { name: "Learn", exact: true })).toHaveAttribute("aria-current", "page");
});

test("grammar asks for A2 or B1 first and labels B1 topics as B1", async ({ page }, testInfo) => {
  await enterAsGuest(page);
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await navigation.getByRole("link", { name: "Grammar", exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/material/grammatik" && !url.search);
  await expect(page.getByRole("heading", { name: "Grammar", exact: true, level: 1 })).toBeVisible();
  const levels = page.getByRole("list", { name: "Grammar levels" });
  await expect(levels.getByRole("link")).toHaveCount(2);
  await expect(page.locator('a[href^="/grammatik/"]')).toHaveCount(0);
  await expect(page.getByText("B2 grammar is coming soon", { exact: false })).toBeVisible();
  for (const link of await levels.getByRole("link").all()) expect((await link.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
  for (const appearance of ["light", "dark"]) {
    await page.evaluate((value) => { document.documentElement.dataset.appearance = value; }, appearance);
    await noHorizontalScroll(page);
    await page.screenshot({ path: testInfo.outputPath(`grammar-levels-${appearance}.png`), fullPage: true });
  }
  await page.evaluate(() => { document.documentElement.dataset.appearance = "light"; });

  await levels.getByRole("link", { name: /B1 grammar/ }).click();
  await expect(page).toHaveURL((url) => url.searchParams.get("level") === "b1");
  await expect(page.getByRole("heading", { name: "B1 grammar", level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: /Passive: present/ })).toContainText("B1");
  await expect(page.getByText("Extension")).toHaveCount(0);
  await noHorizontalScroll(page);
  await page.screenshot({ path: testInfo.outputPath("grammar-b1-list.png"), fullPage: true });

  await page.getByRole("link", { name: /Relative clauses/ }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/grammatik/clauses/relative");
  await expect(page.getByText("B1 · 15 exercises")).toBeVisible();
  await expect(page.getByRole("heading", { name: "How it works", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Grammar", exact: true })).toHaveAttribute("aria-current", "page");
  await noHorizontalScroll(page);
  await page.screenshot({ path: testInfo.outputPath("grammar-b1-topic.png"), fullPage: true });
  const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
  await crumbs.getByRole("link", { name: "B1", exact: true }).click();
  await expect(page).toHaveURL((url) => url.searchParams.get("level") === "b1");
  await crumbs.getByRole("link", { name: "Grammar", exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/material/grammatik" && !url.search);

  await levels.getByRole("link", { name: /A2 grammar/ }).click();
  await expect(page.getByRole("heading", { name: "A2 grammar", level: 1 })).toBeVisible();
  await expect(page.locator('a[href^="/grammatik/passive-voice/"]')).toHaveCount(0);
  await expect(page.locator('a[href="/grammatik/cases/dative"]')).toHaveCount(1);
  await page.goto("/stufe/b1/3/grammatik");
  await expect(page.locator('.more-grammar a[href="/grammatik/passive-voice/present"]')).toHaveCount(1);
  await page.goto("/stufe/b1/1/wortschatz");
  await expect(page.locator("table.vocab-table tbody tr")).toHaveCount(30);
  await noHorizontalScroll(page);
});

test("tables keep words whole on phones, tablets and desktop", async ({ page }, testInfo) => {
  testInfo.setTimeout(480_000);
  await enterAsGuest(page);
  const routes = ["/material/grammatik"];
  for (const level of ["a2", "b1"]) {
    const list = `/material/grammatik?level=${level}`;
    await page.goto(list);
    const lessons = await page.locator('a[href^="/grammatik/"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href") ?? ""))]);
    expect(lessons.length, list).toBeGreaterThan(0);
    routes.push(list, ...lessons);
  }
  for (let topic = 1; topic <= 12; topic += 1) {
    const links = await sectionLinks(page, topic);
    const grammar = links.find((link) => /grammar|grammatik/i.test(link.text + link.href));
    const vocab = links.find((link) => /wortschatz/i.test(link.href));
    expect(grammar, `topic ${topic} grammar section`).toBeTruthy();
    expect(vocab, `topic ${topic} vocabulary section`).toBeTruthy();
    routes.push(grammar?.href ?? `/woche/${topic}`, vocab?.href ?? `/woche/${topic}`, `/stufe/b1/${topic}/wortschatz`);
  }
  let foundVowelChange = false;
  if (testInfo.project.name === "mobile") {
    await page.setViewportSize({ width: 295, height: 851 });
    await page.goto("/grammatik/prepositions/dative");
    await noHorizontalScroll(page);
    await page.getByRole("figure", { name: "Always dative", exact: true }).screenshot({ path: testInfo.outputPath("dative-prepositions-295.png") });
  }
  for (const width of testInfo.project.name === "mobile" ? [320, 393] : [820, 1280]) {
    await page.setViewportSize({ width, height: 851 });
    for (const route of routes) {
      await page.goto(route);
      await noHorizontalScroll(page);
      if (route.startsWith("/grammatik/")) {
        await expect(page.getByRole("heading", { name: "The rule in short", exact: true })).toHaveCount(0);
        await expect(page.locator(".grammar-rule")).toHaveCount(0);
      }
      const broken = await page.locator("table").evaluateAll((tables) => {
        const broken: string[] = [];
        for (const table of tables) {
          const walker = document.createTreeWalker(table, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode();
          while (node) {
            for (const word of (node.textContent ?? "").matchAll(/[\p{L}\p{M}]{2,}/gu)) {
              const range = document.createRange();
              range.setStart(node, word.index);
              range.setEnd(node, word.index + word[0].length);
              const lines = new Set(Array.from(range.getClientRects(), (rect) => Math.round(rect.top)));
              if (lines.size > 1) broken.push(word[0]);
            }
            node = walker.nextNode();
          }
        }
        return broken;
      });
      const heading = page.getByRole("heading", { name: /Present tense with a vowel change/i }).first();
      if (await heading.count()) {
        foundVowelChange = true;
        const table = heading.locator("xpath=following-sibling::div[contains(@class, 'table-wrap')][1]");
        await table.evaluate((element) => { element.scrollLeft = 0; });
        await table.screenshot({ path: testInfo.outputPath(`vowel-change-${width}.png`) });
      }
      expect(broken, `${route} at ${width}px`).toEqual([]);
      const tables = page.locator(".table-wrap, .gv-scroll").filter({ has: page.locator("table:not(.vocab-table)") });
      for (const table of await tables.all()) {
        const reachable = await table.evaluate((wrapper) => {
          wrapper.scrollLeft = wrapper.scrollWidth;
          const last = wrapper.querySelector("tr:last-child td:last-child");
          const rect = wrapper.getBoundingClientRect();
          const cell = last?.getBoundingClientRect();
          return !cell || (cell.left >= rect.left - 1 && cell.right <= rect.right + 1);
        });
        expect(reachable, `${route} last column at ${width}px`).toBe(true);
      }
    }
  }
  expect(foundVowelChange, "reported vowel-change table was checked").toBe(true);
});

test("every grammar lesson fits the screen without sideways scrolling", async ({ page }) => {
  await enterAsGuest(page);
  for (const slug of ["cases/nominative-accusative-dative", "prepositions/places", "prepositions/time", "verbs/separable", "adjectives/endings", "conjunctions/subordinate"]) {
    await page.goto(`/grammatik/${slug}`);
    await expect(page.getByRole("heading", { name: "How it works" })).toBeVisible();
    await noHorizontalScroll(page);
  }
});

test("topic conversation reveals lines, translates them and fits the screen", async ({ page }) => {
  await page.addInitScript(() => {
    const calls: string[] = [];
    Object.defineProperty(window, "conversationSpeechCalls", { value: calls });
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        getVoices: () => [{ lang: "de-DE", name: "Anna" }, { lang: "de-DE", name: "Conrad" }],
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        cancel: () => undefined,
        speak: () => calls.push("speak"),
      },
    });
  });
  await enterAsGuest(page);
  await page.goto("/woche/2/gespraech");
  await expect(page.getByRole("heading", { name: "Im Café" })).toBeVisible();
  await expect(page.getByRole("img", { name: /At the café/ })).toBeVisible();
  const audioButtons = page.locator(".talk-view").getByRole("button", { name: /^(Sound|Listen first)$|^Listen:/ });
  await expect(audioButtons).toHaveCount(0);
  await page.getByRole("button", { name: "Play conversation", exact: true }).click();
  await expect(page.locator(".bubble")).toHaveCount(1);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.getByRole("button", { name: "Next line" }).click();
  await expect(page.locator(".bubble").first()).toContainText("Was möchten Sie bestellen?");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator(".bubble-en").first()).toHaveText("Hello! What would you like to order?");
  await noHorizontalScroll(page);
  await page.screenshot({ path: test.info().outputPath("conversation-no-audio.png"), fullPage: true });
  await page.getByRole("button", { name: "Show all" }).click();
  await expect(page.locator(".bubble")).toHaveCount(11);
  await expect(page.getByText("Line 11 of 11")).toBeVisible();
  await expect(audioButtons).toHaveCount(0);
  await expect(page.getByText(/Audio needs a German voice|Text hidden\. Listen/)).toHaveCount(0);
  await page.getByRole("button", { name: "richtig" }).first().click();
  await noHorizontalScroll(page);
  await page.getByRole("button", { name: "Play again", exact: true }).click();
  await expect(page.locator(".bubble")).toHaveCount(1);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  expect(await page.evaluate(() => Reflect.get(window, "conversationSpeechCalls"))).toEqual([]);
});

test("buttons keep their place under a resting pointer and answer a press", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "hover needs a fine pointer");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Start practising", exact: true });
  await expect(button).toBeVisible();
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  await page.mouse.move(0, 0);
  const rest = await button.boundingBox();
  if (!rest) throw new Error("Start button has no box");
  for (const offset of [0.5, rest.height - 0.5]) {
    await page.mouse.move(rest.x + rest.width / 2, rest.y + offset);
    const frames = await button.evaluate((element) => new Promise<{ y: number; height: number; hovered: boolean }[]>((resolve) => {
      const seen: { y: number; height: number; hovered: boolean }[] = [];
      const sample = () => {
        const box = element.getBoundingClientRect();
        seen.push({ y: box.y, height: box.height, hovered: element.matches(":hover") });
        if (seen.length < 40) requestAnimationFrame(sample);
        else resolve(seen);
      };
      requestAnimationFrame(sample);
    }));
    for (const frame of frames) {
      expect(frame.hovered).toBe(true);
      expect(Math.abs(frame.y - rest.y)).toBeLessThan(0.01);
      expect(Math.abs(frame.height - rest.height)).toBeLessThan(0.01);
    }
  }
  await page.mouse.move(rest.x + rest.width / 2, rest.y + rest.height / 2);
  await page.mouse.down();
  await expect.poll(() => button.evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).a)).toBeLessThan(0.99);
  await page.mouse.up();
});

test("level slider follows the pointer through quick changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await enterAsGuest(page);
  const levels = page.getByRole("group", { name: "Level" });
  const thumb = levels.locator(".level-thumb");
  const style = await thumb.evaluate((element) => {
    const css = getComputedStyle(element);
    return { property: css.transitionProperty, duration: parseFloat(css.transitionDuration) * 1000 };
  });
  expect(style.property).toBe("transform");
  expect(style.duration).toBeGreaterThanOrEqual(200);
  expect(style.duration).toBeLessThanOrEqual(300);
  const name = levels.locator(".level-name").first();
  expect(await name.evaluate((element) => getComputedStyle(element.closest("label") ?? element).transitionDuration)).toBe(`${style.duration / 1000}s`);
  const b1 = levels.getByRole("radio", { name: "B1", exact: true });
  const a2 = levels.getByRole("radio", { name: "A2", exact: true });
  const b1Label = levels.locator("label").filter({ has: page.getByRole("radio", { name: "B1", exact: true }) });
  await b1.check();
  await a2.check();
  await b1.check();
  await expect(b1).toBeChecked();
  await expect.poll(async () => {
    const [slider, target] = await Promise.all([thumb.boundingBox(), b1Label.boundingBox()]);
    return slider && target ? Math.abs(slider.x - target.x) : 999;
  }).toBeLessThan(2);
});
