const log=(a=>console.log(a))

const name = 'mahima'
let rev = ''
for (i = name.length - 1; i >= 0; i--) {
  rev = rev + name[i]
}
console.log(rev)

const rev2 =name.split('').reverse().join('')
const rev3 =[...name].reverse().join('')
log(rev3)