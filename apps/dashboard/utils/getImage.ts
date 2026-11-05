export const getImageFileFromURL = async (
  url: string,
  name: string,
  type?: string
) => {
  const data = await fetch(url).then((res) => res.blob())
  const file = new File([data], name, { type })

  return file
}
