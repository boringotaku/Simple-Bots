const axios = require('axios');
const cheerio = require('cheerio');

const PRODUCT_URL = 'https://shopatsc.com/products/playstation-5-console-d-chassis?pr_prod_strat=e5_desc&pr_rec_id=96e8ea174&pr_rec_pid=7314718261387&pr_ref_pid=7847132299403&pr_seq=uniform'; // Replace with actual product URL

async function checkPrice() {
    try {
        const PRICE_THRESHOLD = process.argv[2] ? parseInt(process.argv[2], 10) : 60000;
        const { data } = await axios.get(PRODUCT_URL, {
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        const $ = cheerio.load(data);

        // Adjust selector based on actual site structure
        const priceLines = $('[data-product-price], .product-price, .price').first().text().split('\n');
        const mrpLine = priceLines.find(line => line.trim().startsWith('MRP'));
        const priceText = mrpLine ? mrpLine.replace(/[^\d]/g, '') : '';
        const price = parseInt(priceText, 10);

        if (!isNaN(price)) {
            if (price < PRICE_THRESHOLD) {
                console.log(`Price is below ₹${PRICE_THRESHOLD}: ₹${price}`);
            } else {
                console.log(`Price is ₹${price}, which is above threshold.`);
            }
        } else {
            console.log('Could not find price on the page.');
        }
    } catch (err) {
        console.error('Error fetching product page:', err.message);
    }
}

checkPrice();