function wave(str){
  let res = [] 
  let count = 0
  let temp = ""
  let alphabet = "abcdefghijklmnopqrstuvwxyz"
  while (count < str.length) {
    for (let i = 0; i < str.length; i++) {
      if (alphabet.includes(str[i]) && count === i) {
        temp += str[i].toUpperCase()
      } else if (str[i] === " ") {
        temp += str[i]
      } else {
        temp += str[i]
      }
      if (temp.length === str.length && str !== temp) {
        res.push(temp)
        temp = ""
      } else if (temp.length === str.length) {
        temp = ""
      }
    }
    count++
  }
  return res
}