const handleImageName = (neededName: string, fileName: string) => {
  const extension = fileName.split('.')[1]
  return neededName + '.' + extension
}

export default handleImageName
