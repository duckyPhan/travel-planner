import { test, expect } from "@playwright/test";

test.describe("Planner Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load planner page with input form", async ({ page }) => {
    // Check main heading
    await expect(page.locator("h1")).toContainText("Vietnam Travel Planner");

    // Check input form elements exist
    await expect(page.locator('label:has-text("Destination")')).toBeVisible();
    await expect(page.locator('label:has-text("Start Date")')).toBeVisible();
    await expect(page.locator('label:has-text("End Date")')).toBeVisible();
    await expect(page.locator('label:has-text("Trip Style")')).toBeVisible();
    await expect(page.locator('button:has-text("Generate Plan")')).toBeVisible();
  });

  test("should show empty state before plan generation", async ({ page }) => {
    // Should show "No plan generated yet" message
    await expect(page.locator("text=No plan generated yet")).toBeVisible();
  });

  test("should load destinations in dropdown", async ({ page }) => {
    const destinationSelect = page.locator("#destination");
    await expect(destinationSelect).toBeVisible();

    // Wait for the dropdown to have options beyond the default "Select destination..."
    // Give it some time for the fetch to complete
    await page.waitForTimeout(2000);

    // Check some Vietnam destinations are loaded
    const options = await destinationSelect.locator("option").count();
    expect(options).toBeGreaterThan(5);
  });

  test("should generate a plan with valid inputs", async ({ page }) => {
    // Select destination
    const destinationSelect = page.locator("#destination");
    await destinationSelect.selectOption({ index: 1 }); // Select first destination

    // Set dates
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const twoWeeksLater = new Date(today);
    twoWeeksLater.setDate(today.getDate() + 14);

    await page.locator("#startDate").fill(nextWeek.toISOString().split("T")[0]);
    await page.locator("#endDate").fill(twoWeeksLater.toISOString().split("T")[0]);

    // Select trip style
    await page.locator("#tripStyle").selectOption("vacation_3_5_day");

    // Click generate
    await page.locator('button:has-text("Generate Plan")').click();

    // Wait for response
    await page.waitForResponse(
      (response) =>
        response.url().includes("/api/planner/plan") &&
        response.status() === 200
    );

    // Check itinerary appears
    await expect(page.locator("text=Why This Is The Best Plan")).toBeVisible();
    await expect(page.locator("text=Your Itinerary")).toBeVisible();
  });

  test("should show regenerate controls after plan generation", async ({ page }) => {
    // Generate a plan first
    const destinationSelect = page.locator("#destination");
    await destinationSelect.selectOption({ index: 1 });

    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const twoWeeksLater = new Date(today);
    twoWeeksLater.setDate(today.getDate() + 14);

    await page.locator("#startDate").fill(nextWeek.toISOString().split("T")[0]);
    await page.locator("#endDate").fill(twoWeeksLater.toISOString().split("T")[0]);
    await page.locator('button:has-text("Generate Plan")').click();

    // Wait for visible content instead of API response
    await expect(page.locator("text=Why This Is The Best Plan")).toBeVisible({ timeout: 30000 });

    // Check regenerate controls exist
    await expect(page.locator("text=Adjust Your Plan")).toBeVisible();
    await expect(page.locator("text=More Budget")).toBeVisible();
    await expect(page.locator("text=Less Budget")).toBeVisible();
    await expect(page.locator("text=Full Regenerate")).toBeVisible();
  });

  test("should persist plan in session and restore on refresh", async ({ page }) => {
    // Generate a plan
    const destinationSelect = page.locator("#destination");
    await destinationSelect.selectOption({ index: 1 });

    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const twoWeeksLater = new Date(today);
    twoWeeksLater.setDate(today.getDate() + 14);

    await page.locator("#startDate").fill(nextWeek.toISOString().split("T")[0]);
    await page.locator("#endDate").fill(twoWeeksLater.toISOString().split("T")[0]);
    await page.locator('button:has-text("Generate Plan")').click();

    await page.waitForResponse(
      (response) =>
        response.url().includes("/api/planner/plan") &&
        response.status() === 200,
      { timeout: 30000 }
    );

    // Verify plan is displayed
    await expect(page.locator("text=Why This Is The Best Plan")).toBeVisible();

    // Refresh the page
    await page.reload();

    // Verify plan is restored from session
    await expect(page.locator("text=Why This Is The Best Plan")).toBeVisible();

    // Verify input values are also restored
    const destinationValue = await destinationSelect.inputValue();
    expect(destinationValue).toBeTruthy();
  });

  test("should validate date range", async ({ page }) => {
    // Try to submit with invalid dates (end before start)
    const destinationSelect = page.locator("#destination");
    await destinationSelect.selectOption({ index: 1 });

    const today = new Date();
    await page.locator("#startDate").fill(today.toISOString().split("T")[0]);
    await page.locator("#endDate").fill(today.toISOString().split("T")[0]); // Same day

    await page.locator('button:has-text("Generate Plan")').click();

    // Should show error
    await expect(page.locator("text=End date must be after start date")).toBeVisible();
  });
});