const delay = time =>
  new Promise((res, rej) => {
    res(console.log('resolving....'))
    setTimeout(res, time)
  })

arr = [
  {
    id: 1,
    name: 'x'
  },
  {
    id: 2,
    name: 'y'
  }
]
const asyncFunc1 = async () => {
  let newarr = []

  const asyncFunc = arr.map(async a => {
    console.log('Item..', a.id)
    await delay(50)
    console.log('Processed..', a.id)
    newarr.push(a.id)
  })
  console.log(asyncFunc)

  const newF = await Promise.all(asyncFunc)
  console.log('last..', newarr)
}
asyncFunc1()
