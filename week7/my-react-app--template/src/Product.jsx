
const Product = ({ productName, price }) => {
    const calculateVat = () => {
        const vatRate = document.getElementById("vatRate").value;

        const priceWithVat =
            Number(price) + (Number(price) * Number(vatRate) / 100);

        document.getElementById("vatMessage").innerHTML =
            `<b style="color:green">
                Price including VAT: £${priceWithVat.toFixed(2)}
            </b>`;
    };

    return (
        <div>
            <h2>{productName}</h2>

            <p>Price: £{price}</p>

            <label>Enter VAT Rate (%): </label>

            <input
                type="number"
                id="vatRate"
            />

            <br />

            <button onClick={calculateVat}>
                Calculate VAT
            </button>

            <p id="vatMessage"></p>
        </div>
    );
};

export default Product;
