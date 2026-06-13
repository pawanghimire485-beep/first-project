async function fetchCityInfo() { 
    const response = await fetch('https://ppxqtoxhwkxteprormzd.supabase.co/functions/v1/get-prices') 
        const data = await response.json();
         console.log(data);
         let gold_price = data.goldPrice;  
            let silver_price = data.silverPrice   ;
              document.getElementById('gold-price').innerText = `Price is: ${gold_price} NPR per tola`    ;
                 document.getElementById('silver-price').innerText = `Price is: ${silver_price} NPR per tola` } fetchCityInfo(); 