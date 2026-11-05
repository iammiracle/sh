const handleStreetValidation = (street: string): Boolean => {
  if (
    /^[0-9]{1,4}(([\-\/][0-9]{1,4})|(\/[ABCDFGHJKLMNPRSTV]{1,2}))*$/.test(
      street
    )
  ) {
    return false
  }
  return true
}

export default handleStreetValidation
