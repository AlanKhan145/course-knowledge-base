import { expect, test } from "@playwright/test";

// Preview only: these tests never press "Áp dụng", so no lesson file on disk is renamed or deleted.
// The apply path (renames, links, trash, re-scan) is covered by tests/unit/lesson-ops.test.ts on a temporary library.
test.describe("sắp xếp & xóa bài (chỉ xem trước)", () => {
  test("moving a lesson shows which files would be renamed, and cancelling changes nothing", async ({ page }) => {
    await page.goto("/courses/stock-trading-investing-beginners-vietnamese");
    await page.getByRole("button", { name: /Sắp xếp & xóa bài/ }).click();
    await page.getByRole("button", { name: /Cổ phiếu và thị trường chứng khoán cơ bản/ }).first().click();
    const rows = page.locator("li[draggable=true]");
    await expect(rows.first()).toBeVisible({ timeout: 120_000 });
    const before = await rows.locator("span.truncate").allTextContents();

    const pos = rows.nth(1).locator("input[type=number]");
    await pos.fill("4");
    await pos.press("Enter");
    const moved = await rows.locator("span.truncate").allTextContents();
    expect(moved[3]).toBe(before[1]);
    expect(moved[1]).toBe(before[2]);

    await rows.nth(0).getByRole("button", { name: /Xóa bài/ }).click();
    await expect(page.getByText(/Sẽ xóa \(1\)/)).toBeVisible();
    await page.getByRole("button", { name: "Hoàn lại" }).click();
    await expect(page.getByText(/Sẽ xóa \(1\)/)).toHaveCount(0);

    await page.getByRole("button", { name: /Xem trước & áp dụng/ }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText(/File sẽ đổi tên/)).toBeVisible({ timeout: 60_000 });
    await expect(dialog).toContainText("02-risk-disclaimer.md");
    await expect(dialog).toContainText("04-risk-disclaimer.md");
    await expect(dialog.getByRole("button", { name: "Áp dụng", exact: true })).toBeEnabled();
    await dialog.getByRole("button", { name: "Hủy" }).click();
    await expect(dialog).toHaveCount(0);

    // nothing was applied: the order after a reload is the original one
    await page.reload();
    await page.getByRole("button", { name: /Cổ phiếu và thị trường chứng khoán cơ bản/ }).first().click();
    const hrefs = await page.locator('a[href^="/learn/stock-trading-investing-beginners-vietnamese/0"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")!.split("/").pop()));
    expect(hrefs).toContain("02-risk-disclaimer");
    expect(hrefs).not.toContain("04-risk-disclaimer");
  });

  test("the public server hides the feature and refuses the API", async ({ request }) => {
    test.skip(!process.env.PUBLIC_BASE_URL, "needs a server started with COURSEFLOW_MODE=public (PUBLIC_BASE_URL)");
    const r = await request.post(`${process.env.PUBLIC_BASE_URL}/api/lessons/manage`, { data: { course: "x", moduleId: "y", order: [], remove: [], apply: true } });
    expect(r.status()).toBe(403);
  });
});
