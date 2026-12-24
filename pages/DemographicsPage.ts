import { Locator, Page, test } from '@playwright/test';
import { clickStep, expectVisibleStep, reportStep } from '../utils/reportSteps';

/**
 * Page Object for configuring target demographics in the survey builder.
 */
export class DemographicsPage {
  readonly newDemographicSetButton: Locator;
  readonly setNameInput: Locator;
  readonly descriptionInput: Locator;
  readonly applyButton: Locator;
  readonly createDemographicSetButton: Locator;
  readonly genderButton: Locator;
  readonly ethnicityButton: Locator;
  readonly sexButton: Locator;
  readonly ageAppliedButton: Locator;
  readonly ageMinInput: Locator;
  readonly ageMaxInput: Locator;
  readonly genderAppliedButton: Locator;

  constructor(private readonly page: Page) {
    this.newDemographicSetButton = page.getByRole('button', { name: /new demographic set/i });
    this.setNameInput = page.getByRole('textbox', { name: 'Demographic set name' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description (optional)' });
    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.createDemographicSetButton = page.getByRole('button', {
      name: 'Create Demographic Set',
    });
    this.genderButton = page.getByRole('button', { name: 'Gender ›' });
    this.ethnicityButton = page.getByRole('button', { name: 'Ethnicity ›' });
    this.sexButton = page.getByRole('button', { name: 'Sex ›' });
    this.ageAppliedButton = page.getByRole('button', { name: 'Age Applied ›' });
    this.ageMinInput = page.getByPlaceholder('Min');
    this.ageMaxInput = page.getByPlaceholder('Max');
    this.genderAppliedButton = page.getByRole('button', { name: 'Gender Applied ›' });
  }

  async expectLoaded(): Promise<void> {
    await expectVisibleStep(this.newDemographicSetButton, 'New Demographic Set button');
  }

  async expectDemographicSetVisible(setName: string): Promise<void> {
    await expectVisibleStep(
      this.page.getByText(setName).first(),
      `demographic set "${setName}"`
    );
  }

  async openNewDemographicSetForm(setName: string, description: string): Promise<void> {
    await reportStep('Open New Demographic Set form and enter details', async () => {
      await this.newDemographicSetButton.click();
      await this.setNameInput.click();
      await this.setNameInput.fill(setName);
      await this.setNameInput.press('Tab');
      await this.descriptionInput.fill(description);
      await this.applyButton.click();
    });
  }

  async configureGenderFilter(): Promise<void> {
    await reportStep('Configure Gender demographic filter', async () => {
      await this.genderButton.click();
      await this.applyButton.click();
    });
  }

  async configureEthnicityFilter(): Promise<void> {
    await reportStep('Configure Ethnicity demographic filter', async () => {
      await this.ethnicityButton.click();
      await this.page.getByText('Asian').click();
      await this.page.getByRole('checkbox', { name: 'Black' }).check();
      await this.page.getByText('Hispanic').click();
      await this.page.getByText('Middle Eastern').click();
      await this.page.getByText('Other').click();
      await this.page.locator('label').filter({ hasText: 'White' }).click();
      await this.page.getByText('AsianBlackHispanicWhiteMiddle').click();
      await this.page.getByText('Native American').click();
      await this.page.getByText('Prefer not to say').click();
      await this.applyButton.click();
    });
  }

  async configureSexFilter(): Promise<void> {
    await reportStep('Configure Sex demographic filter', async () => {
      await this.sexButton.click();
      await this.page.getByText('Male', { exact: true }).click();
      await this.page.getByText('Female').click();
      await this.applyButton.click();
    });
  }

  async configureAgeRangeFilter(minAge = '12', maxAge = '50'): Promise<void> {
    await reportStep(`Configure Age range demographic filter (${minAge}-${maxAge})`, async () => {
      await this.ageAppliedButton.click();
      await this.ageAppliedButton.click();
      await this.ageMinInput.click();
      await this.ageMinInput.fill(minAge);
      await this.ageMaxInput.click();
      await this.ageMaxInput.fill(maxAge);
      await this.applyButton.click();
    });
  }

  async configureGenderAppliedFilter(): Promise<void> {
    await reportStep('Configure Gender Applied demographic filter', async () => {
      await this.genderAppliedButton.click();
      await this.page.getByText('Male', { exact: true }).click();
      await this.page.getByText('GenderMaleFemaleNon-').click();
      await this.page.getByText('Female', { exact: true }).click();
      await this.page.locator('label').filter({ hasText: 'Other' }).click();
      await this.applyButton.click();
    });
  }

  async createDemographicSet(setName: string, description: string): Promise<void> {
    await test.step(`Create demographic set "${setName}"`, async () => {
      await this.openNewDemographicSetForm(setName, description);
      await this.configureGenderFilter();
      await this.configureEthnicityFilter();
      await this.configureSexFilter();
      await this.configureAgeRangeFilter('12', '50');
      await this.configureGenderAppliedFilter();
      await clickStep(this.createDemographicSetButton, 'Create Demographic Set button');
    });
  }
}
