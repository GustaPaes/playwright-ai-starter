import type { Locator, Page, Response } from '@playwright/test';

export class GitHubRepositoryPage {
  readonly main: Locator;

  constructor(private readonly page: Page) {
    this.main = page.getByRole('main');
  }

  async open(url: string): Promise<Response | null> {
    return this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  repositoryHeading(repositoryPath: string): Locator {
    return this.main.getByRole('heading', { name: repositoryPath, level: 1 });
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}
