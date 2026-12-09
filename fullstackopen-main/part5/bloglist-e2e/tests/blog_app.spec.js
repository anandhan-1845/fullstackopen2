const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen',
      },
    })

    await page.goto('/')
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrongpassword')

      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(
        page.getByText('Matti Luukkainen logged in')
      ).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'React patterns',
        'Michael Chan',
        'https://reactpatterns.com/'
      )

      await expect(
        page.getByRole('link', { name: 'React patterns Michael Chan' })
      ).toBeVisible()
    })

    describe('and a blog exists', () => {
      beforeEach(async ({ page }) => {
        await createBlog(
          page,
          'Canonical string reduction',
          'Edsger W. Dijkstra',
          'https://www.cs.utexas.edu/~EWD/'
        )
      })

      test('the blog can be liked', async ({ page }) => {
        await page
          .getByRole('link', {
            name: 'Canonical string reduction Edsger W. Dijkstra',
          })
          .click()

        await expect(page.getByText('0 likes')).toBeVisible()
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText('1 likes')).toBeVisible()
      })

      test('the user who added the blog can delete it', async ({ page }) => {
        await page
          .getByRole('link', {
            name: 'Canonical string reduction Edsger W. Dijkstra',
          })
          .click()

        page.on('dialog', (dialog) => dialog.accept())
        await page.getByRole('button', { name: 'remove' }).click()

        await expect(
          page.getByRole('link', {
            name: 'Canonical string reduction Edsger W. Dijkstra',
          })
        ).not.toBeVisible()
      })
    })
  })
})