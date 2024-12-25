const mapp = new Map()
mapp.set('id', 1)
mapp.set('fruit','apple')

for (const [key, value] of mapp) {
    console.log(key,value,typeof mapp)
}

const sett = new Set()
sett.add(1)
sett.add(2);

const listt = Array.from(sett) //kunai pani iterable lai array ma convert gardincha

console.log({ sett, listt })
console.log(typeof sett, typeof listt)

let arr = ['fruit', 'veg', 'meat', 'grain']
arr.splice(arr.indexOf('veg'), 1)
console.log(arr)
