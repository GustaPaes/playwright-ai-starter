import { expect, test } from '@playwright/test';

import { env } from '../../src/config/env';
import { GitHubRepositoryPage } from '../../src/pages/github-repository.page';

test.describe('public repository smoke', () => {
  test('opens the configured repository and exposes its main content', async ({ page }) => {
    const repository = new GitHubRepositoryPage(page);
    const expectedPath = new URL(env.baseUrl).pathname.replace(/^\//, '');

    const response = await repository.open(env.baseUrl);

    expect(response, 'Navigation must return an HTTP response.').not.toBeNull();
    expect(response?.ok(), `Unexpected navigation status: ${response?.status()}`).toBeTruthy();
    await expect(page).toHaveURL(env.baseUrl);
    await expect(repository.main).toBeVisible();
    await expect(repository.repositoryHeading(expectedPath)).toBeVisible();
    await expect.poll(() => repository.title()).toContain(expectedPath);
  });
});
