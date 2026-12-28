const { test, expect } = require('@playwright/test')

test.describe('Pokedex', () => {

  test('opens Ivysaur and shows chlorophyll', async ({ page }) => {

    await page.goto('/')
    await page.getByRole('link', { name: 'ivysaur' }).click()

    await expect(page).toHaveURL('/pokemon/ivysaur')

    const ability = page.getByText('chlorophyll', { exact: true })

    await expect(ability).toBeVisible()

  })
})