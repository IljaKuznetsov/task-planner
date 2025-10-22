/**
 * @param stringDate {String}
 */
const isIsoDate = (stringDate) => {
  return /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/.test(stringDate);
}

export const DateUtils = {
  isIsoDate
}
