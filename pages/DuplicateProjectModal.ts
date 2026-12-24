import { Locator, Page, test } from '@playwright/test';
import {
  clickStep,
  expectEnabledStep,
  expectHiddenStep,
  expectVisibleStep,
} from '../utils/reportSteps';

export type ProjectStatus = 'draft' | 'active';

export class DuplicateProjectModal {
  readonly modal: Locator;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly closeButton: Locator;
  readonly headerBackButton: Locator;
  readonly footerBackButton: Locator;
  readonly duplicateButton: Locator;
  readonly projectList: Locator;
  readonly projectCards: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Choose a project to duplicate' });
    this.modal = page.locator('[class*="_modal_"]').filter({ has: this.heading });
    this.subtitle = this.modal.getByText(
      'Showing your most recent projects. The programming will be copied — sample is always wiped.'
    );
    this.closeButton = this.modal.getByRole('button', { name: 'Close modal' });
    this.headerBackButton = this.modal.locator('[class*="_header_"]').getByRole('button', {
      name: 'Back',
    });
    this.footerBackButton = this.modal.locator('[class*="_footer_"]').getByRole('button', {
      name: 'Back',
      exact: true,
    });
    this.duplicateButton = this.modal.getByRole('button', {
      name: 'Duplicate this project',
      exact: true,
    });
    this.projectList = this.modal.locator('[class*="_recentList_"]');
    this.projectCards = this.projectList.locator('[class*="_recentCard_"]');
  }

  async expectVisible(): Promise<void> {
    await test.step('Verify "Choose a project to duplicate" modal is visible', async () => {
      await expectVisibleStep(this.modal, 'Choose a project to duplicate modal');
      await expectVisibleStep(this.heading, 'Choose a project to duplicate heading');
      await expectVisibleStep(this.subtitle, 'duplicate project subtitle');
      await expectVisibleStep(this.closeButton, 'Close modal button');
      await expectVisibleStep(this.headerBackButton, 'Header Back button');
      await expectVisibleStep(this.footerBackButton, 'Footer Back button');
      await expectVisibleStep(this.duplicateButton, 'Duplicate this project button');
    });
  }

  async expectProjectsLoaded(): Promise<void> {
    await expectVisibleStep(this.projectCards.first(), 'at least one recent project card');
  }

  getProjectCard(projectTitle: string | RegExp): Locator {
    return this.projectCards.filter({
      has: this.page.locator('[class*="_recentTitle_"]', { hasText: projectTitle }),
    });
  }

  getProjectCardByIndex(index = 0): Locator {
    return this.projectCards.nth(index);
  }

  getProjectCardsByStatus(status: ProjectStatus): Locator {
    return this.projectCards.filter({
      has: this.page.locator('[class*="_statusPill_"]', {
        hasText: new RegExp(`^${status}$`, 'i'),
      }),
    });
  }

  async getProjectTitles(): Promise<string[]> {
    const titles = await this.projectCards.locator('[class*="_recentTitle_"]').allTextContents();
    return titles.map((title) => title.trim());
  }

  private async selectCard(card: Locator, label: string): Promise<void> {
    await clickStep(card, label, { scroll: true });
    await expectEnabledStep(this.duplicateButton, 'Duplicate this project button');
  }

  async selectProject(projectTitle: string | RegExp): Promise<void> {
    await test.step(`Select project "${projectTitle.toString()}"`, async () => {
      await this.selectCard(
        this.getProjectCard(projectTitle).first(),
        `project "${projectTitle.toString()}"`
      );
    });
  }

  async selectProjectByIndex(index = 0): Promise<void> {
    await test.step(`Select recent project at index ${index}`, async () => {
      await this.selectCard(this.getProjectCardByIndex(index), `recent project #${index + 1}`);
    });
  }

  async selectProjectByStatus(status: ProjectStatus, index = 0): Promise<void> {
    await test.step(`Select ${status} project at index ${index}`, async () => {
      await this.selectCard(
        this.getProjectCardsByStatus(status).nth(index),
        `${status} project #${index + 1}`
      );
    });
  }

  async duplicate(): Promise<void> {
    await clickStep(this.duplicateButton, 'Duplicate this project button', {
      checkEnabled: true,
    });
  }

  async duplicateProject(projectTitle: string | RegExp): Promise<void> {
    await this.selectProject(projectTitle);
    await this.duplicate();
  }

  async back(source: 'header' | 'footer' = 'footer'): Promise<void> {
    await test.step(`Navigate back from Duplicate modal (${source})`, async () => {
      const backButton = source === 'header' ? this.headerBackButton : this.footerBackButton;
      await clickStep(backButton, `Back button (${source})`, { checkEnabled: true });
      await expectHiddenStep(this.heading, 'Choose a project to duplicate modal');
    });
  }

  async close(): Promise<void> {
    await test.step('Close Duplicate modal', async () => {
      await clickStep(this.closeButton, 'Close modal button');
      await expectHiddenStep(this.heading, 'Choose a project to duplicate modal');
    });
  }
}
