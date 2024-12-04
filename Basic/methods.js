const data = require('./data.json')
const log = a => console.log(a)

const activeproducts = data.products.filter(a => !a.availability)
// log(activeproducts.length)

const totalPrice = data.orders.reduce(
  (sum, order) => sum + order.total_price,
  0
)
//log(totalPrice)

const reviews = data.reviews.find(rev => rev.product_id == 101)
//log(reviews)

const sortedProducts = data.products.sort((a, b) => b.price - a.price)
//log(sortedProducts)

const shippedOrders = data.orders.find(order => order.status == 'shipped')
//log(shippedOrders)

// log(Math.max(...data.reviews.map(rev=>rev.rating)))
// log(data.reviews.find(rev => rev.rating == Math.max(...data.reviews.map(rev=>rev.rating))).product_id)

const highestRate = data.products.find(
  prod =>
    prod.id ==
    data.reviews.find(
      rev => rev.rating == Math.max(...data.reviews.map(rev => rev.rating))
    ).product_id
)
//log(highestRate)

const expensiveProduct = data.products.find(
  prod => prod.price == Math.max(...data.products.map(prod => prod.price))
)
//log(expensiveProduct)

const reducedExpensive = data.products.reduce((prod, current) =>
  current.price > prod.price ? current : prod
)
//log(reducedExpensive)

const userid = 1,
  productid = 101
//console.log(data.orders[0].product_ids.includes(productid))

const hasOrdered = data.orders.find(
  order => order.user_id == userid && order.product_ids.includes(productid)
)
//log(hasOrdered)

const avgRating =
  data.reviews
    .filter(rev => rev.product_id == productid)
    .reduce((total, current) => current.rating + total, 0) /
  data.reviews.filter(rev => rev.product_id == productid).length
//log(avgRating)

const revId = data.reviews.reduce((max, curr) =>
  max.review_id > curr.review_id ? max : curr
)
const newReview = {
  id: revId.review_id + 1,
  product_id: 101,
  user_id: 1,
  rating: 5,
  comment: 'veryNice'
}

data.reviews.push(newReview)
//log(data.reviews)

const products = data.products
const orders = data.orders

const sales = products.map(p => {
  totalSales =
    orders.filter(order => order.product_ids.includes(p.id)).length * p.price
  return totalSales
})
log(sales)



let data2 ={} ;
data2.users= JSON.parse(JSON.stringify(data.users))
data2.products = JSON.parse(JSON.stringify(data.products))
log(data2)
