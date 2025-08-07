var displaySum = function outputSumOfEvenNumbers(stopAt) {
    // Mathematical formula: sum of even numbers from 0 to n-1
    // Even numbers: 0, 2, 4, ..., (largest even < stopAt)
    var largestEven = stopAt % 2 === 0 ? stopAt - 2 : stopAt - 1;
    var count = Math.floor(largestEven / 2) + 1; // Number of even numbers
    var sum = count * (largestEven + 0) / 2; // Arithmetic sequence sum formula
  
    console.log('sum === %s', sum);
    clearInterval(interval);
  };
  
  var interval = setInterval(function() {
    console.log("I'm alive!!");
  }, 200);
  
  console.time('sum took');
  displaySum(199999999);
  console.timeEnd('sum took');