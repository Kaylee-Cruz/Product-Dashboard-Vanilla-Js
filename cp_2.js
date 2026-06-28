// API Target URL
const url = 'https://www.course-api.com/javascript-store-products';

/**
 * Step 1: Fetch product data using Promise based syntax
 * Logs each product's name to the console.
 */
function fetchProductsThen() {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(products => {
            console.log("--- Product Names (from fetchProductsThen) ---");
            products.forEach(product => {
                // Safeguard check for API data structure 
                const name = product.fields ? product.fields.name : 'Unknown';
                console.log(name);
            });
        })
        .catch(error => {
            console.error("Error encountered inside fetchProductsThen:", error);
        });
}

/**
 * Step 2: Fetch product data using async/await and try/catch syntax
 * Hands off structural rendering data or triggers custom error utility.
 */
async function fetchProductsAsync() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const products = await response.json();
        
        // Pass the results to the display function
        displayProducts(products);
    } catch (error) {
        // Step 2: Call handleError if the fetch fails
        handleError(error);
    }
}

/**
 * Step 3: Extract information and dynamically create DOM element structures
 * for the first 5 items inside the collection.
 */
function displayProducts(products) {
    const container = document.getElementById('product-container');
    
    // Clear out container placeholders safely before population
    container.innerHTML = '';

    // Extract exactly the first 5 elements
    const topFiveProducts = products.slice(0, 5);

    topFiveProducts.forEach(product => {
        // Destructuring properties from the typical API structure format
        const fields = product.fields || {};
        const name = fields.name || 'Unnamed item';
        
        // Formats prices assuming structure is provided in pennies
        const priceValue = fields.price ? (fields.price / 100).toFixed(2) : '0.00';
        const formattedPrice = `$${priceValue}`;
        
        // Extracting image resource locations safely
        const imgUrl = fields.image && fields.image[0] ? fields.image[0].url : 'https://via.placeholder.com/150';

        // Element node construction rules
        const card = document.createElement('div');
        card.classList.add('product-card');

        const imageElement = document.createElement('img');
        imageElement.src = imgUrl;
        imageElement.alt = name;

        const titleElement = document.createElement('h3');
        titleElement.textContent = name;

        const priceElement = document.createElement('p');
        priceElement.textContent = formattedPrice;

        // Construct tree structure hierarchy links
        card.appendChild(imageElement);
        card.appendChild(titleElement);
        card.appendChild(priceElement);

        // Inject finished item block into target wrapper component
        container.appendChild(card);
    });
}

/**
 * Step 4: Custom error formatting utility function
 */
function handleError(error) {
    console.log(`An error occurred: ${error.message}`);
}

// Step 5: Call execution sequences at program script terminal bottom context
fetchProductsThen();
fetchProductsAsync();