const { test, expect, beforeEach, describe } = require('@playwright/test')
const helper = require('./helper')

const secondUser = {
  name: 'Other User',
  username: 'otheruser',
  password: 'otherpassword'
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      },
    })

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByLabel(/username/i)).toBeVisible()
    await expect(page.getByLabel(/password/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /login/i })).toBeVisible()
  })

  test('succeeds with correct credentials', async ({ page }) => {
    await helper.loginWith(page, 'mluukkai', 'salainen')
    await expect(page.getByText(/Matti Luukkainen logged in/i)).toBeVisible()
  })

  test('fails with wrong credentials', async ({ page }) => {
    await page.getByLabel(/username/i).fill('mluukkai')
    await page.getByLabel(/password/i).fill('wrongpassword')
    await page.getByRole('button', { name: /login/i }).click()

    await expect(page.getByText(/wrong username or password/i)).toBeVisible()
  })

  test('a new blog can be created when logged in', async ({ page }) => {
    await helper.loginWith(page, 'mluukkai', 'salainen')
    await helper.createBlog(
      page,
      'Playwright E2E Testing',
      'Matti Luukkainen',
      'https://example.com/playwright-e2e'
    )

    await expect(page.locator('.blog-title', { hasText: 'Playwright E2E Testing' })).toBeVisible()
  })

  test('a blog can be liked', async ({ page }) => {
    await helper.loginWith(page, 'mluukkai', 'salainen')
    await helper.createBlog(
      page,
      'Playwright E2E Testing',
      'Matti Luukkainen',
      'https://example.com/playwright-e2e'
    )

    await expect(page.locator('.blog-title', { hasText: 'Playwright E2E Testing' })).toBeVisible()
    await page.getByRole('button', { name: 'show', exact: true }).click()
    await page.getByRole('button', { name: 'like', exact: true }).click()

    await expect(page.getByText(/likes:\s*1/i)).toBeVisible()
  })

  test('a blog can be deleted', async ({ page }) => {
    await helper.loginWith(page, 'mluukkai', 'salainen')
    await helper.createBlog(
      page,
      'Playwright E2E Testing',
      'Matti Luukkainen',
      'https://example.com/playwright-e2e'
    )

    await expect(page.locator('.blog-title', { hasText: 'Playwright E2E Testing' })).toBeVisible()
    await page.getByRole('button', { name: 'show', exact: true }).click()
    page.once('dialog', async (dialog) => {
      await dialog.accept()
    })

    await page.getByRole('button', { name: /remove|delete/i }).click()
    await expect(page.locator('.blog-title', { hasText: 'Playwright E2E Testing' })).toBeHidden()
  })

  test('only the user who added the blog sees the delete button', async ({ page, request }) => {
    await request.post('http://localhost:3003/api/users', { data: secondUser })
    await helper.loginWith(page, 'mluukkai', 'salainen')
    await helper.createBlog(
      page,
      'Playwright E2E Testing',
      'Matti Luukkainen',
      'https://example.com/playwright-e2e'
    )

    await expect(page.locator('.blog-title', { hasText: 'Playwright E2E Testing' })).toBeVisible()

    await page.evaluate(() => window.localStorage.clear())
    await page.reload()

    await helper.loginWith(page, secondUser.username, secondUser.password)

    const blogItem = page.locator('.blog-content').filter({ hasText: 'Playwright E2E Testing' })
    await blogItem.getByRole('button', { name: 'show', exact: true }).click()

    await expect(blogItem.getByRole('button', { name: /remove/i })).toBeHidden()
  })

  test('blogs are arranged in order of likes, most likes first', async ({ page }) => {
    await helper.loginWith(page, 'mluukkai', 'salainen')

    const blogsToCreate = [
      { title: 'Least Liked Blog', author: 'Author One', url: 'https://example.com/1', likes: 1 },
      { title: 'Most Liked Blog', author: 'Author Two', url: 'https://example.com/2', likes: 3 },
      { title: 'Middle Liked Blog', author: 'Author Three', url: 'https://example.com/3', likes: 2 },
    ]

    for (const blog of blogsToCreate) {
      await helper.createBlog(page, blog.title, blog.author, blog.url)

      await expect(page.locator('.blog-title', { hasText: blog.title })).toBeVisible()

      const blogItem = page.locator('.blog-content').filter({ hasText: blog.title })
      await blogItem.getByRole('button', { name: 'show', exact: true }).click()

      for (let i = 0; i < blog.likes; i++) {
        await blogItem.getByRole('button', { name: /like/i }).click()
        await expect(blogItem).toContainText(new RegExp(`Likes:\\s*${i + 1}`, 'i'))
      }
    }

    const blogItems = page.locator('.blog-content')
    const count = await blogItems.count()
    const renderedLikes = []

    for (let i = 0; i < count; i++) {
      const text = await blogItems.nth(i).innerText()
      const match = text.match(/Likes:\s*(\d+)/i)
      if (match) {
        renderedLikes.push(Number(match[1]))
      }
    }

    expect(renderedLikes.length).toBe(blogsToCreate.length)

    const expectedSortedLikes = [...renderedLikes].sort((a, b) => b - a)
    expect(renderedLikes).toEqual(expectedSortedLikes)
    expect(renderedLikes).toEqual([3, 2, 1])
  })
})