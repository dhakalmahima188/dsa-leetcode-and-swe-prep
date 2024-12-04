//find the gap in between 0-9 , if I enter 2 -3 it need to give 0-2 3-9
const range = {
  start: 0,
  end: 9
}

const data = [
  {
    start: 7,
    end: 8
  },
  {
    start: 2,
    end: 3
  },
  {
    start: 4,
    end: 5
  }
]

const sortedData = data.sort((a, b) => a.start - b.start)
//console.log({ sortedData })
// 2-5 5-7 7-8

const newDat = []
let currstart = range.start

for (i = 0; i < sortedData.length; i++) {
  const dat = sortedData[i]
  if (dat.start > currstart) {
    newDat.push({
      start: currstart,
      end: dat.start
    })
  }
  currstart = dat.end
  if (currstart < range.end && i == sortedData.length-1) {
    newDat.push({
      start: currstart,
      end: range.end
    })
  }
}

console.log(newDat)
