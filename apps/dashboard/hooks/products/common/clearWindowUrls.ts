export const clearWindowUrls = (urls: string[]) => {
  urls.forEach((url) => {
    URL.revokeObjectURL(url)
  })
}
