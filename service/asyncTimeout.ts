export default async function asyncTimeout(delay = 0) {
  delay = delay >= 0 ? delay : 0;
  return new Promise(resolve => {
    setTimeout(resolve, delay)
  })
}