const loginWith = async (page, username, password) => {
  await page.getByLabel(/username/i).fill(username)
  await page.getByLabel(/password/i).fill(password)
  await page.getByRole('button', { name: /login/i }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('button', { name: 'createNewBlog' }).click()
  await page.getByPlaceholder('Write the title here').fill(title)
  await page.getByPlaceholder('Write the author here').fill(author)
  await page.getByPlaceholder('Write the url here').fill(url)
  await page.getByRole('button', { name: 'create', exact: true }).click()
  await page.locator('.blog-title', { hasText: title }).waitFor()
}

module.exports= { loginWith, createBlog }