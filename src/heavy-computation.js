var displaySum = function outputSumOfEvenNumbers(stopAt) {
    var sum = 0;
  
    for (var i = 0; i < stopAt; i++) {
      if (i % 2 === 0) {
        sum += i;
      }
    }
  
    console.log('sum === %s', sum);
    clearInterval(interval);
  };
  
  var interval = setInterval(function() {
    console.log("I'm alive!!");
  }, 200);
  
  console.time('sum took');
  displaySum(199999999);
  console.timeEnd('sum took');