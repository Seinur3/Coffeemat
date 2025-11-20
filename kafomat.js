document.addEventListener('DOMContentLoaded', function() {
    //Get references to all interactive elements
    const drinkSelect = document.getElementById('drink');
    const sugarOptions = document.getElementById('sugarOptions');
    const saltOptions = document.getElementById('saltOptions');
    const rumOption = document.getElementById('rumOption');
  
    //Function that shows or hides options depending on the selected drink
    function updateOptions() {
      let drink = drinkSelect.value;
  
      // Hide all optional sections by default
      sugarOptions.style.display = 'none';
      saltOptions.style.display = 'none';
      rumOption.style.display = 'none';
  
      // Show sugar oprions for coffee drinks
      if (drink === 'espresso' || drink === 'cappuccino' || drink === 'latte') {
        sugarOptions.style.display = 'block';
      }
      //Show salt options only for soup
      if (drink === 'soup') {
        saltOptions.style.display = 'block';
      }
      //Show rum option only for tea
      if (drink === 'tea') {
        rumOption.style.display = 'block';
      }
    }
    //When the user changes the drink, update visible options
    drinkSelect.addEventListener('change', updateOptions);

    updateOptions(); //Hide all options on initial page load
    
    //Handle form submission and calculate the final price
    document.getElementById('orderForm').addEventListener('submit', function(event) {
      event.preventDefault(); //Prevent page reload
  
      let drink = drinkSelect.value;
      let price = 0;
   
      //Base prices for each drink
      switch(drink) {
        case 'espresso': price = 7; break;
        case 'cappuccino': price = 8; break;
        case 'latte': price = 9; break;
        case 'soup': price = 10; break;
        case 'tea': price = 6; break;
        default: price = 0;
      }
  
      // Addiotional ingridients for coffee(sugar), each level adds 1 Kč
      if (drink === 'espresso' || drink === 'cappuccino' || drink === 'latte') {
        let sugarAmount = parseInt(document.querySelector('input[name="sugar"]:checked').value);
        price += sugarAmount * 1; 
      }
      
      // Addiotional ingridients for soup(salt), each level adds 0,5 Kč
      if (drink === 'soup') {
        let saltAmount = parseInt(document.querySelector('input[name="salt"]:checked').value);
        price += saltAmount * 0.5; 
      }
  
      // Addiotional ingridients for tea(rum), If checked, adds 5 Kč
      if (drink === 'tea') {
        if (document.getElementById('rum').checked) {
          price += 5; 
        }
      }
  
      //Display the final calculated price
      alert(`Total price: ${price} Kč`);
    });
  });
  