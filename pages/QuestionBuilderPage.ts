import { Page } from '@playwright/test';
import { reportStep } from '../utils/reportSteps';

export class QuestionBuilderPage {
  constructor(private page: Page) {}

  // Helper: Delay between actions
  async delay(ms: number = 500) {
    await this.page.waitForTimeout(ms);
  }

  // Helper: Click Edit Question button by index (default 0 = first)
  async editQuestion(index: number = 0) {
    const buttons = this.page.getByRole('button', { name: 'Edit question', exact: true });
    if (index === 0) {
      await buttons.first().click();
    } else {
      await buttons.nth(index).click();
    }
    await this.delay();
  }

  // Helper: Select main question type from dropdown
  async selectQuestionType(type: string) {
  await this.delay();
  await this.page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await this.delay();

    // Some types are options, some are text
    const option = this.page.getByRole('option', { name: type });
    if (await option.count()) {
      await option.click();
    } else {
      await this.page.getByText(type, { exact: true }).click();
    }
    await this.delay();
  }

  // Helper: Select subtype from dropdown
  async selectSubtype(subtype: string) {
    await this.page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
    await this.delay();
    const option = this.page.getByRole('option', { name: subtype, exact: true });
    if (await option.count()) {
      await option.click();
    } else {
      await this.page.getByText(subtype, { exact: true }).click();
    }
    await this.delay();
  }

  // Helper: Fill question text
  async fillQuestionText(text: string, type: string, subtype: string) {
    await this.page.getByRole('textbox', { name: 'Enter your question here' }).fill(text + (type) + '_' + (subtype));
    await this.delay();
  }

  // Helper: Fill placeholder text
  async fillPlaceholderText(text: string) {
    await this.page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(text);
    await this.delay();
  }

  // Helper: Fill min/max/step values (for number, slider, etc)
  async fillMinMaxStep(min?: string, max?: string, step?: string) {
    if (min !== undefined) {
      const minInput = this.page.getByPlaceholder('e.g., 10').or(this.page.getByPlaceholder('0', { exact: true })).or(this.page.getByPlaceholder('e.g., 1'));
      await minInput.first().fill(min);
      await this.delay();
    }
    if (max !== undefined) {
      const maxInput = this.page.getByPlaceholder('e.g., 500').or(this.page.getByPlaceholder('100')).or(this.page.getByPlaceholder('e.g., 5'));
      await maxInput.first().fill(max);
      await this.delay();
    }
    if (step !== undefined) {
      const stepInput = this.page.getByPlaceholder('1', { exact: true });
      await stepInput.first().fill(step);
      await this.delay();
    }
  }
// Helper: Fill min/max/step values for rating fields (e.g., 1-5 stars)
async fillMinMaxRatingStep(min?: string, max?: string, step?: string) {
  // Fill minimum value if provided
  if (min !== undefined) {
    const minInput = this.page.getByPlaceholder('1', { exact: true });
    await minInput.first().click();
    await this.delay();
    await minInput.first().fill(min);
    await this.delay();
  }
  // Fill maximum value if provided
  if (max !== undefined) {
    const maxInput = this.page.getByPlaceholder('5', { exact: true });
    await maxInput.first().click();
    await this.delay();
    await maxInput.first().fill(max);
    await this.delay();
  }
  // Fill step value if provided (if applicable)
  if (step !== undefined) {
    const stepInput = this.page.getByPlaceholder('Step', { exact: true });
    await stepInput.first().click();
    await this.delay();
    await stepInput.first().fill(step);
    await this.delay();
  }
}

  // Helper: Fill options for choice questions
  async fillOptions(options: string[]) {
    for (let i = 0; i < options.length; i++) {
      await this.page.getByRole('button', { name: 'Add Option' }).click();
      await this.delay();
      const optionName = i === 0 ? 'Option' : `Option ${i + 1}`;
      await this.page.getByRole('textbox', { name: optionName }).fill(options[i]);
      await this.delay();
    }
    // Dismiss dropdown if needed
    if (await this.page.locator('._root_1bgri_1').count()) {
      await this.page.locator('._root_1bgri_1').click();
      await this.delay();
    }
  }

  // Helper: Fill items for ranking
  async fillRankingItems(items: string[]) {
    for (let i = 0; i < items.length; i++) {
      await this.page.getByRole('button', { name: 'Add Item' }).click();
      await this.delay();
      const itemName = i === 0 ? 'Item' : `Item ${i + 1}`;
      await this.page.getByRole('textbox', { name: itemName }).fill(items[i]);
      await this.delay();
    }
  }

  // Helper: Fill rows/columns for matrix grid
  async fillMatrixRows(rows: string[]) {
    for (let i = 0; i < rows.length; i++) {
      await this.page.getByRole('button', { name: 'Add Row' }).click();
      await this.delay();
      const rowName = i === 0 ? 'Row' : `Row ${i + 1}`;
      await this.page.getByRole('textbox', { name: rowName }).fill(rows[i]);
      await this.delay();
    }
  }
  async fillMatrixColumns(columns: string[]) {
    for (let i = 0; i < columns.length; i++) {
      await this.page.getByRole('button', { name: 'Add Column' }).click();
      await this.delay();
      const colName = i === 0 ? 'Column' : `Column ${i + 1}`;
      await this.page.getByRole('textbox', { name: colName }).fill(columns[i]);
      await this.delay();
    }
  }

  // Helper: Fill date/time values for different date/time question types
  async fillDateTimeValues(values: { start: string; end: string } | { time: string } | { dateTime: string } | { startTime: string; endTime: string } | {}) {
    if ('start' in values && 'end' in values) {
      await this.page.getByRole('textbox').nth(1).fill(values.start);
      await this.delay();
      await this.page.getByRole('textbox').nth(2).fill(values.end);
      await this.delay();
    } else if ('time' in values) {
      await this.page.getByRole('textbox', { name: 'Time' }).fill(values.time);
      await this.delay();
    } else if ('dateTime' in values) {
      await this.page.getByRole('textbox', { name: 'Date Time' }).fill(values.dateTime);
      await this.delay();
    } else if ('startTime' in values && 'endTime' in values) {
      await this.page.getByRole('textbox').nth(1).fill(values.startTime);
      await this.delay();
      await this.page.getByRole('textbox').nth(2).fill(values.endTime);
      await this.delay();
    }
  }

  // Main: Fill any question dynamically
  async fillQuestion(params: {
    index?: number, // question index (default 0)
    type: string,   // main type, e.g. 'Single Choice'
    subtype?: string, // subtype, e.g. 'Radio Buttons'
    question: string, // question text
    options?: string[], // for choice questions
    rows?: string[],    // for matrix
    columns?: string[], // for matrix
    items?: string[],   // for ranking
    min?: string,       // for min value
    max?: string,       // for max value
    step?: string,      // for slider
    placeholderText?: string, // for text input
    dateTimeValues?: 
    | { start: string; end: string } // Date Range
    | { time: string }               // Time Picker
    | { dateTime: string }           // Date Time Picker
    | { startTime: string; endTime: string } // Time Range
    | { }                            // Date Picker (no extra fields)
  }) {
    const {
      index = 0, type, subtype, question,
      options, rows, columns, items,
      min, max, step, placeholderText, dateTimeValues
    } = params;

    const label = `Configure question ${index + 1}: ${type}${subtype ? ` (${subtype})` : ''}`;
    await reportStep(label, async () => {
      await this.editQuestion(index);
      await this.fillQuestionText(question,type,subtype?subtype:'');
      await this.selectQuestionType(type);

      // If a subtype is provided, select it
      if (subtype) {
        await this.selectSubtype(subtype);
      }

      // Fill based on type/subtype
      switch (type) {
        case 'Single Choice':
        case 'Multiple Choice':
          if (options) await this.fillOptions(options);
          break;
        case 'Text Input':
          if (subtype === 'Short Text' || subtype === 'Long Text' || subtype === 'Number Input') {
            await this.fillMinMaxStep(min, max);
          }
          if (placeholderText) await this.fillPlaceholderText(placeholderText);
          break;
        case 'Ranking':
          if (items) await this.fillRankingItems(items);
          if(subtype === 'Numbered Ranking') 
            {
                if (min || max) await this.fillMinMaxStep(min, max);
            }
          if (min || max) await this.fillMinMaxStep(min, max);
          break;
        case 'Matrix Grid':
          if (rows) await this.fillMatrixRows(rows);
          if (columns) await this.fillMatrixColumns(columns);
          break;
        case 'Slider':
          await this.fillMinMaxStep(min, max, step);
          break;
        case 'Date Time':
          if (dateTimeValues) await this.fillDateTimeValues(dateTimeValues);
          break;
        case 'Rating Scale':
        // For certain subtypes, we skip filling min and max
        if (!['Emoji Scale', 'Thumbs Up Down', 'Heart Rating'].includes(subtype ?? '')) {
          if (min || max) await this.fillMinMaxRatingStep(min, max);
        }
        break;
      }
    });
  }
}
