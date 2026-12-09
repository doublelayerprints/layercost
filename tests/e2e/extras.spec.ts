import { expect, test } from '@playwright/test'

test('imposta la quantità di un extra di riga e la conserva', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/#/calculator')
  await page.locator('input[aria-label="Ore"]').first().fill('10')
  await page.locator('input[aria-label="Grammi materiale 1"]').fill('100')

  const bag = page.getByRole('checkbox', { name: /Sacchetto zip/ })
  await bag.check()

  const quantity = page.getByLabel('Quantità di Sacchetto zip')
  await quantity.fill('5')
  await expect(page.getByText('0,40 €').first()).toBeVisible()

  await page.reload()
  await expect(page.getByRole('checkbox', { name: /Sacchetto zip/ })).toBeChecked()
  await expect(page.getByLabel('Quantità di Sacchetto zip')).toHaveValue('5')
  await expect(page.getByText('0,40 €').first()).toBeVisible()

  expect(errors).toEqual([])
})
