// This is the first Task //
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
const numbers = [5, 10, 15, 20];
console.log(sumArray(numbers)); 

// This is the second Task //
 const names = ["Ali", "Sara", "Omar", "Aya", "Mohammed"];

        function longNames(namesArray) {
            return namesArray.filter(name => name.length >= 4);
        }

        function showResult() {
            const output = longNames(names);
            document.getElementById("result").innerHTML = 
                "Result: " + JSON.stringify(output);
        }
// This is the third Task //
       function wordFrequencyCounter(str) {
        const words=str.toLowerCase().split(/\W+/);
        const wordFrequency=new Map();
        for(let word of words){
            if(word==="") continue;
            if(wordFrequency.has(word)){
                wordFrequency.set(word,wordFrequency.get(word)+1);
            }else{
                wordFrequency.set(word,1);
            }
       }
         return wordFrequency;
         }
            function Show(){
                const input="Hello world hello everyone in the world.";
                const output=wordFrequencyCounter(input)
                document.getElementById("Results").innerHTML=
                "Result: "+JSON.stringify(Array.from (output.entries()));
            }
// Anything I did not know how to do it or use it I searched on youtube and understood it. //