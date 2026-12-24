import { expect, Locator, Page, test } from '@playwright/test';

/**
 * Runs a leaf step with `{ box: true }` so internal Playwright locator calls
 * are grouped under a clean plain-English step title in the HTML report.
 */
export async function reportStep<T>(title: string, action: () => Promise<T>): Promise<T> {
  return test.step(title, action, { box: true });
}

/**
 * Navigates to a URL under a plain-English boxed step.
 */
export async function gotoStep(page: Page, url: string, label: string): Promise<void> {
  await reportStep(`Navigate to ${label} ("${url}")`, async () => {
    await page.goto(url);
  });
}

/**
 * Asserts the current page URL matches or does not match a pattern under a plain-English boxed step.
 */
export async function expectUrlStep(
  page: Page,
  pattern: RegExp,
  label: string,
  negate = false,
  options?: { timeout?: number }
): Promise<void> {
  await reportStep(label, async () => {
    if (negate) {
      await expect(page).not.toHaveURL(pattern, options);
    } else {
      await expect(page).toHaveURL(pattern, options);
    }
  });
}

/**
 * Asserts a locator is visible under a plain-English boxed step.
 */
export async function expectVisibleStep(
  locator: Locator,
  label: string,
  options?: { scroll?: boolean }
): Promise<void> {
  await reportStep(`Expected ${label} is visible`, async () => {
    if (options?.scroll) {
      await locator.scrollIntoViewIfNeeded();
    }
    await expect(locator).toBeVisible();
  });
}

/**
 * Asserts a locator is attached to the DOM under a plain-English boxed step.
 */
export async function expectAttachedStep(locator: Locator, label: string): Promise<void> {
  await reportStep(`Expected ${label} is present in DOM`, async () => {
    await expect(locator).toBeAttached();
  });
}

/**
 * Asserts a locator is hidden under a plain-English boxed step.
 */
export async function expectHiddenStep(locator: Locator, label: string): Promise<void> {
  await reportStep(`Expected ${label} is hidden`, async () => {
    await expect(locator).toBeHidden();
  });
}

/**
 * Asserts a locator is enabled under a plain-English boxed step.
 */
export async function expectEnabledStep(locator: Locator, label: string): Promise<void> {
  await reportStep(`Expected ${label} is enabled`, async () => {
    await expect(locator).toBeEnabled();
  });
}

/**
 * Verifies visibility/enabled state and clicks a locator under a plain-English boxed step.
 */
export async function clickStep(
  locator: Locator,
  label: string,
  options?: { scroll?: boolean; checkEnabled?: boolean }
): Promise<void> {
  await reportStep(`Click ${label}`, async () => {
    if (options?.scroll) {
      await locator.scrollIntoViewIfNeeded();
    }
    if (options?.checkEnabled) {
      await expect(locator).toBeEnabled();
    } else {
      await expect(locator).toBeVisible();
    }
    await locator.click();
  });
}

/**
 * Fills an input/textbox under a plain-English boxed step.
 */
export async function fillStep(
  locator: Locator,
  value: string,
  label: string,
  options?: { clickFirst?: boolean }
): Promise<void> {
  await reportStep(`Enter ${label}`, async () => {
    if (options?.clickFirst) {
      await locator.click();
    }
    await locator.fill(value);
  });
}
