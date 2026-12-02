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

test("delete a file", async ({ page }) => {
    await page.goto("/");

    const row = page.getByRole("listitem").filter({ hasText: "Welcome.txt"});
    await expect(row).toBeVisible();

    await page.getByRole("button", { name: "Delete Welcome.txt" }).click();

    const dialog = page.getByRole("dialog", { name: "Delete" });
    await expect(dialog).toContainText("Welcome.txt");
    await dialog.getByRole("button", { name: "Confirm" }).click();

    await expect(row).toHaveCount(0);
});

test("cancel delete keeps the file", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Delete Welcome.txt" }).click();
    await page
        .getByRole("dialog", { name: "Delete" })
        .getByRole("button", { name: "Cancel" })
        .click();

    await expect(
        page.getByRole("listitem").filter({ hasText: "Welcome.txt" }),
    ).toBeVisible();
});