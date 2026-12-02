import {test, expect} from "@playwright/test";


test("create a folder", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "New folder" }).click();

    const dialog = page.getByRole("dialog", { name: "New folder" });
    await dialog.getByPlaceholder("New folder name").fill("Test folder");
    await dialog.getByRole("button", { name: "Create Folder" }).click();

    const row = page.getByRole("listitem").filter({ hasText: "Test folder" });
    await expect(row).toBeVisible();
});