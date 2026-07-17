function counterii(init){
    let number = init;
    return {
        increment: function() {
            number += 1
            return number
        }, 
        decrement: function() {
            number -= 1
            return number
        },
        reset: function() {
            number = init 
            return number
        }
    }
}

let counter = counterii(5);
console.log(counter.increment())
console.log(counter.increment())
console.log(counter.decrement())
console.log(counter.increment())
console.log(counter.reset())
