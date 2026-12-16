import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, profile } from "../src/data/projects";

test("desktop navigation, gallery, detail links and contact", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator('nav [aria-current]')).toHaveText("Home");
  await page.getByText("Explore Projects").click();
  await expect(page.locator('nav [aria-current]')).toHaveText("Projects");
  await page.getByRole("button", { name: "목록 보기" }).click();
  await expect(page.locator(".work-list article")).toHaveCount(2);
  await page.getByRole("button", { name: "그리드 보기" }).click();
  await expect(page.locator(".work-grid article")).toHaveCount(2);
  for (const project of projects) {
    await page.locator("article").filter({ hasText: project.title }).getByRole("link").click();
    await expect(page.locator("h1")).toContainText(project.title);
    await expect(page.locator("main section")).toHaveCount(7);
    for (const href of [project.demo, project.repo, project.commit]) {
      await expect(page.locator('main a[href="' + href + '"]').first()).toBeVisible();
    }
    await page.locator(".detail > .text-link").click();
    await expect(page.locator("nav [aria-current]")).toHaveText("Projects");
  }
  await page.locator("nav").getByText("About").click();
  await expect(page.locator("nav [aria-current]")).toHaveText("About");
  await page.locator("nav").getByText("Contact").click();
  await expect(page.locator("nav [aria-current]")).toHaveText("Contact");
  await expect(page.locator(".address a")).toHaveAttribute("href", "mailto:" + profile.email);
  const contact = page.getByRole("region", { name: "Contact" });
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
  const tistory = contact.getByRole("link", { name: "티스토리" });
  await expect(tistory).toBeVisible();
  await expect(tistory).toHaveAttribute("href", profile.tistory);
  await page.getByText("Back to top").click();
  await expect(page.locator("nav [aria-current]")).toHaveText("Home");
  expect(errors).toEqual([]);
});

test("mobile navigation by keyboard, theme persistence and reduced motion", async ({ page }) => {
  await page.setViewportSize({width: 375, height: 812});
  await page.goto("/");
  const menu = page.getByRole("button", {name: "메뉴 열기"});
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.getByRole("button", {name: "다크 모드로 전환"}).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await menu.click();
  await page.locator("nav").getByText("About").click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("#about h2")).toBeInViewport();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

for (const route of ["/", "/projects/taskify", "/projects/dayhop"]) {
  test("responsive layout and accessibility " + route, async ({page}) => {
    await page.goto(route, {waitUntil:"networkidle"});
    for (const width of [320, 375, 430, 740, 768, 932, 1024, 1280, 1440]) {
      await page.setViewportSize({width, height:850});
      await page.evaluate(() => document.fonts.ready);
      const sizes = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        clipped: [...document.querySelectorAll("p,h1,h2,h3,dd,.line")].filter(el => el.scrollWidth > el.clientWidth + 3).map(el => el.textContent),
        loaded: [...document.images].every(image => image.naturalWidth > 0),
      }));
      expect(sizes, "viewport " + width).toEqual({width,clipped:[],loaded:true});
    }
    for (const width of [1440,375]) {
      await page.setViewportSize({width,height:850});
      if (width===375) await page.getByRole("button", {name:"다크 모드로 전환"}).click();
      const result = await new AxeBuilder({page}).analyze();
      expect(result.violations.map(v => [v.id,v.nodes.map(n => n.target)])).toEqual([]);
    }
  });
}

test("scroll animation follows reading progress", async ({page}) => {
  await page.emulateMedia({reducedMotion: "no-preference"});
  await page.goto("/",{waitUntil:"networkidle"});
  const rotation = () => page.locator(".wordmark svg").evaluate(el => getComputedStyle(el).rotate);
  const initial = await rotation();
  await page.mouse.wheel(0, 510);
  await expect.poll(rotation).not.toBe(initial);
  await expect(page.locator("nav [aria-current]")).toHaveText("Projects");
  await page.getByText("Explore Projects").scrollIntoViewIfNeeded();
});
