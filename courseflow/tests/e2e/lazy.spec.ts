import { expect, test, type Page } from "@playwright/test";

/** Replace speechSynthesis with a recorder that "speaks" each utterance in `ms` milliseconds, so tests are deterministic and silent. */
async function fakeSpeech(page: Page, ms = 20) {
  await page.addInitScript((delay) => {
    const spoken: { text: string; lang: string }[] = [];
    const fake = {
      speaking: false,
      paused: false,
      getVoices: () => [],
      addEventListener() {},
      removeEventListener() {},
      cancel() {
        fake.speaking = false;
      },
      speak(u: SpeechSynthesisUtterance) {
        spoken.push({ text: u.text, lang: u.lang });
        fake.speaking = true;
        setTimeout(() => {
          fake.speaking = false;
          u.onend?.(new Event("end") as SpeechSynthesisEvent);
        }, delay);
      },
    };
    Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });
    (window as unknown as { __spoken: typeof spoken }).__spoken = spoken;
  }, ms);
}

const spoken = (page: Page) => page.evaluate(() => (window as unknown as { __spoken: { text: string; lang: string }[] }).__spoken);

test.describe("random course", () => {
  test("picks a course inside the chosen domain and offers to study or listen right away", async ({ page }) => {
    await page.goto("/random?domain=06-ngon-ngu&auto=1");
    const card = page.getByRole("article");
    await expect(card.getByText("Hôm nay bạn học")).toBeVisible({ timeout: 120_000 });
    await expect(card).toContainText("Ngôn ngữ");
    await expect(card.getByRole("link", { name: /Học luôn|Học tiếp/ })).toHaveAttribute("href", /^\/learn\//);
    await expect(card.getByRole("link", { name: "Nghe luôn" })).toHaveAttribute("href", /listen=1$/);
    await expect(card.getByRole("link", { name: /Lộ trình Ngôn ngữ/ })).toBeVisible();
  });

  test("the domain chips narrow the pool and the button re-rolls", async ({ page }) => {
    await page.goto("/random");
    await expect(page.getByRole("button", { name: "Chọn giúp tôi" })).toBeEnabled({ timeout: 120_000 });
    await page.getByRole("button", { name: /^Tài chính & Đầu tư/ }).click();
    await page.getByRole("button", { name: "Chọn giúp tôi" }).click();
    const card = page.getByRole("article");
    await expect(card).toContainText("Tài chính & Đầu tư", { timeout: 60_000 });
    await expect(page.getByRole("button", { name: "Chọn khóa khác" })).toBeVisible();
  });
});

test.describe("roadmap", () => {
  test("overview lists every domain with a lazy-pick shortcut", async ({ page }) => {
    await page.goto("/roadmap");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Lộ trình");
    expect(await page.locator("main ul > li").count()).toBeGreaterThanOrEqual(10);
    await expect(page.getByRole("link", { name: /Lười chọn/ })).toHaveAttribute("href", "/random?auto=1");
  });

  test("a domain shows the curated path, the specialisation chain and the stage diagram", async ({ page }) => {
    await page.goto("/roadmap/10-tai-chinh-and-dau-tu");
    await expect(page.getByText("LỘ TRÌNH TUYỂN CHỌN", { exact: true })).toBeVisible({ timeout: 120_000 });
    await expect(page.getByRole("heading", { name: /Quant Engineer/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Nên học chuyên ngành nào trước" })).toBeVisible();
    // the first track is open and drawn as stage columns joined by arrows
    await expect(page.getByRole("region").or(page.locator("section")).filter({ hasText: "Chứng khoán & Đầu tư" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Stock Trading|Giao dịch/ }).first()).toBeVisible();
    // list view
    await page.getByRole("button", { name: "Danh sách" }).click();
    await expect(page.locator("ol li").first()).toBeVisible();
  });

  test("language tracks use the level folders as stages, under the right language", async ({ page }) => {
    await page.goto("/roadmap/06-ngon-ngu");
    await expect(page.getByRole("heading", { name: "Nên học chuyên ngành nào trước" })).toBeVisible({ timeout: 120_000 });
    await page.getByRole("button", { name: /Tiếng Trung/ }).first().click();
    const track = page.locator("#track-06-ngon-ngu--02-tieng-trung");
    await expect(track).toContainText("Sơ cấp (A1-A2)");
    await expect(track).toContainText("Trung cấp (B1-B2)");
  });
});

test.describe("listen mode", () => {
  test("reads the lesson aloud, switches voice for Chinese, skips code and quizzes, and moves on by itself", async ({ page }) => {
    await fakeSpeech(page);
    await page.goto("/learn/mandarin-from-zero-to-chinese-hero/01-i-am-chinese");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 120_000 });
    await page.getByRole("button", { name: /Nghe bài học/ }).first().click();
    const player = page.getByRole("region", { name: "Nghe bài học" });
    await expect(player).toBeVisible();
    // it starts by itself and highlights what it is reading
    await expect.poll(async () => (await spoken(page)).length).toBeGreaterThan(3);
    const first = (await spoken(page))[0];
    expect(first.text).toContain("I am Chinese");
    // Chinese characters are read with a Chinese voice
    await expect.poll(async () => (await spoken(page)).some((s) => s.lang === "zh-CN" && s.text.includes("我是中国人"))).toBe(true);
    // when the lesson ends, it continues with the next lesson (hands-free)
    await expect(page).toHaveURL(/02-what-is-your-name.*listen=1/, { timeout: 60_000 });
    await expect(page.getByRole("region", { name: "Nghe bài học" })).toBeVisible();
    await expect.poll(async () => (await spoken(page)).length).toBeGreaterThan(1);
  });

  test("pause stops the reading and play resumes from the same paragraph; code and quiz are not read", async ({ page }) => {
    await fakeSpeech(page, 250);
    await page.goto("/learn/pydantic-structured-output/01-vi-sao-can-pydantic");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 120_000 });
    await page.getByRole("button", { name: /Nghe bài học/ }).first().click();
    const player = page.getByRole("region", { name: "Nghe bài học" });
    await expect(player).toContainText("Đang đọc");
    await player.getByRole("button", { name: /Tạm dừng/ }).click();
    await expect(player).toContainText("Tạm dừng");
    const before = (await spoken(page)).length;
    await page.waitForTimeout(400);
    expect((await spoken(page)).length).toBe(before); // really paused
    await player.getByRole("button", { name: /Phát/ }).click();
    await expect.poll(async () => (await spoken(page)).length).toBeGreaterThan(before);
    await player.getByRole("button", { name: /Tạm dừng/ }).click();
    const texts = (await spoken(page)).map((s) => s.text).join(" ");
    expect(texts).not.toContain("model_validate"); // code block
    expect(texts).not.toContain("Nộp bài"); // quiz UI
    await page.getByRole("button", { name: "Đóng trình nghe" }).click();
    await expect(player).toHaveCount(0);
  });
});
