
const hello = () => {                  // common js me aise export karte hai
console.log('Harshit boss')
}
const ahello = (name) => {
    console.log('Hello' + name)
    }

module.exports = {hello, ahello};  // agar ek se jyada export karne ho to object me karna padta hai
