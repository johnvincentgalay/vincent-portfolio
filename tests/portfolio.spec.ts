import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"
import { items } from "../src/content/items.ts"
import { profile } from "../src/content/profile.ts"
import { pathFor } from "../src/inventory.ts"
import { readRoute } from "../src/routes.ts"

async function scan(page: Page) {
  const results = await new AxeBuilder({ page }).analyze()
  expect
    .soft(
      results.violations.map(({ id, nodes }) => [
        page.url(),
        id,
        nodes.map((n) => [n.target, n.failureSummary]),
      ]),
    )
    .toEqual([])
}

async function noOverflow(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  const overflow = await page.evaluate(() => {
    const problems = Array.from(
      document.querySelectorAll<HTMLElement>(
        "button:not(.skip),a,select,main,aside,h1,h2,nav,.slots,.viewer,.page,.nodes,.mast",
      ),
    )
      .filter((el) => el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0)
      .map((el) => el.outerHTML.slice(0, 90))
    if (document.documentElement.scrollWidth > innerWidth) problems.push("page")
    return problems
  })
  expect(overflow, page.url()).toEqual([])
}

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`Responsive portfolio at ${width}px`, async ({ page }, testInfo) => {
    const errors: string[] = []
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })
    page.on("pageerror", (error) => errors.push(error.message))
    page.on("response", (res) => {
      if (!res.ok()) errors.push(res.url())
    })
    await page.setViewportSize({ width, height: width < 500 ? 844 : width > 1500 ? 1080 : 900 })
    await page.goto("/")
    await expect(page.getByRole("heading", { name: profile.name })).toBeVisible()
    await noOverflow(page)
    await expect(page.locator(".slots button")).toHaveCount(items.length)
    await page.screenshot({
      path: testInfo.outputPath("inventory.png"),
      fullPage: true,
      animations: "disabled",
    })
    await page.getByRole("button", { name: "Command Block" }).click()
    await expect(page.locator("#inspection h2")).toHaveText("Command Block")
    await noOverflow(page)
    await page.getByRole("link", { name: "Inspect item" }).click()
    await expect(page.locator("main h1")).toHaveText("Command Block")
    await noOverflow(page)
    for (const path of ["skills", "quests", "profile", "hire", "projects/vincent", "missing"]) {
      await page.goto(`/#/${path}`)
      await expect(page.getByRole("main", { name: readRoute(`#/${path}`).title })).toBeFocused()
      await noOverflow(page)
    }
    expect(errors).toEqual([])
  })
}

test("Inventory filters, cycling, detail URL and selection restoration", async ({ page }) => {
  await page.goto("/")
  const filter = page.getByRole("combobox", { name: "Filter inventory" })
  await filter.selectOption("Personal")
  await expect(page.getByRole("button", { name: "Vincent Portfolio" })).toHaveCount(0)
  await page.getByRole("button", { name: "Previous item" }).click()
  await expect(page.locator("#inspection h2")).toHaveText("Chef’s Pan")
  await page.getByRole("button", { name: "Next item" }).click()
  await expect(page.locator("#inspection h2")).toHaveText("Laptop")
  await filter.selectOption("Project")
  await expect(page.getByRole("button", { name: "Next item" })).toHaveCount(0)
  await page.getByRole("link", { name: "Inspect project" }).click()
  await expect(page).toHaveURL(/#\/projects\/vincent$/)
  await expect(page.getByText("Working features")).toBeVisible()
  await page.goBack()
  await expect(filter).toHaveValue("Project")
})

test("Keyboard skip, navigation, selection, inspection and recovery", async ({ page }) => {
  await page.goto("/")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("button", { name: "Skip to content" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("main")).toBeFocused()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Tab")
  await expect(page.locator(".slots button").first()).toBeFocused()
  await page.keyboard.press("ArrowRight")
  const laptop = page.getByRole("button", { name: "Laptop" })
  await expect(laptop).toBeFocused()
  await expect(laptop).toHaveAttribute("aria-pressed", "true")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#\/items\/laptop$/)
  await expect(page.getByRole("main")).toBeFocused()
  await page.goto("/#/missing")
  await page.getByRole("link", { name: "Open inventory" }).click()
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible()
})

test("Dialogs restore focus and honor both reduced-motion controls", async ({ page }) => {
  await page.goto("/")
  const settings = page.getByRole("button", { name: "Interface settings" })
  await settings.click()
  await scan(page)
  await page.getByRole("checkbox").check()
  await page.keyboard.press("Escape")
  await expect(settings).toBeFocused()
  const model = page.locator(".model")
  await expect(model).toHaveCSS("animation-name", "none")
  await settings.click()
  await page.getByRole("checkbox").uncheck()
  await page.getByRole("button", { name: "Close", exact: true }).click()
  await expect(settings).toBeFocused()
  await expect(model).toHaveCSS("animation-name", "inspect")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(model).toHaveCSS("animation-name", "none")
  const art = page.getByRole("button", { name: /Enlarge/ })
  await art.click()
  await expect(page.getByRole("dialog")).toContainText("Temporary")
  await scan(page)
  await page.keyboard.press("Escape")
  await expect(art).toBeFocused()
})

test("Every item opens directly, reloads and uses local assets", async ({ page, baseURL }) => {
  const external: string[] = []
  page.on("request", (req) => {
    if (!req.url().startsWith(String(baseURL))) external.push(req.url())
  })
  for (const item of items) {
    await page.goto(`/${pathFor(item)}`)
    await page.reload()
    await expect(page.getByRole("heading", { name: item.name })).toBeVisible()
    await expect(page.locator("main img")).toHaveJSProperty("complete", true)
    expect(
      await page.locator("main img").evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0)
  }
  expect(external).toEqual([])
})

test("Tap navigation and recruiter path", async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
  })
  const page = await context.newPage()
  await page.goto("/")
  await page.getByRole("link", { name: "Skill Tree" }).tap()
  await page.getByRole("button", { name: "Data analysis" }).tap()
  await expect(page.locator("#branch h2")).toHaveText("Data analysis")
  await page.getByRole("link", { name: "Quest Log" }).tap()
  await expect(page.getByRole("heading", { name: "Find remote part-time work" })).toBeVisible()
  await page.getByRole("link", { name: "Profile", exact: true }).tap()
  await expect(page.getByText(profile.hometown, { exact: false }).last()).toBeVisible()
  await page.getByRole("link", { name: "Recruiter mode" }).tap()
  await expect(page.locator("main h1")).toHaveText(profile.name)
  await expect(page.locator("main")).toContainText(profile.availability)
  await page.getByRole("link", { name: "Back to inventory" }).tap()
  await expect(page.getByRole("button", { name: "Vincent Portfolio" })).toBeVisible()
  await context.close()
})

for (const width of [390, 1440]) {
  test(`axe scan at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of [
      "inventory",
      "skills",
      "profile",
      "quests",
      "hire",
      "projects/vincent",
      "missing",
    ]) {
      await page.goto(`/#/${path}`)
      await expect(page.getByRole("main", { name: readRoute(`#/${path}`).title })).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await scan(page)
    }
  })
}
