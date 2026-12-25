var cart = ["Milk", "Bread", "Eggs", "Rice", "Sugar"];
console.log(cart)
console.log(cart.length)

console.log(cart[0])
console.log(cart[4])

// 1task done

// 2nd task
cart.push("mango")
console.log(cart)

cart.unshift("apple")
console.log(cart)

// 3d task
cart.pop()
console.log(cart)

cart.shift()
console.log(cart)

// 4th task

cart.splice(3, 1)
console.log(cart)

cart.splice(0, 1 , "neneo")
console.log(cart)

cart.splice(0, 0, "gama")
console.log(cart)

// task 5 
 var newfakecart = cart.slice(1, 3)
 console.log(newfakecart)

 console.log()