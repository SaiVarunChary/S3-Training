import React, { useState, useRef } from "react";

const ProductInvoice = () => {
  const productID = useRef();
  const productName = useRef();
  const price = useRef();
  const quantity = useRef();

  const [pid, setPid] = useState();
  const [name, setName] = useState();
  const [pprice, setPprice] = useState();
  const [pquantity, setPquantity] = useState();
  const [total, setTotal] = useState();
  const [discount, setDiscount] = useState();
  const [gst, setGST] = useState();
  const [final, setFinal] = useState();
  const [show, setShow] = useState(false);

  const bill = () => {
    setPid(productID.current.value);
    setName(productName.current.value);
    setPprice(price.current.value);
    setPquantity(quantity.current.value);

    let Amount = Number(price.current.value) * Number(quantity.current.value);
    setTotal(Amount);
    let discount = 0;

    if (Amount < 20000) {
      discount = (Amount / 100) * 15;
    } else if (Amount >= 20000 && Amount <= 50000) {
      discount = (Amount / 100) * 21;
    } else {
      discount = (Amount / 100) * 31;
    }
    setDiscount(discount);
    let gst = 0.18 * Amount;
    setGST(gst);

    let FB = Amount - discount + gst;
    setFinal(FB);
    setShow(true);
  };

  return (
    <>
      <div>
        <h1>Product Invoice</h1>
        Product ID : <input type="number" ref={productID} required /> <br />
        Product Name : <input type="text" ref={productName} required /> <br />
        Price : <input type="number" ref={price} required /> <br />
        Quantity : <input type="number" ref={quantity} required />
        <button onClick={bill}>PrintInvoice</button>
        <hr></hr>
      </div>
      {show && (
          <>
            <h2>Invoice Details</h2>
            <p>Product ID : {pid}</p>
            <p>Product Name :{name}</p>
            <p>Product Price: {pprice}</p>
            <p>Product Quantity :{pquantity}</p>
            <p>Total :{total}</p>
            <p>Discount : {discount}</p>
            <p>GST : {gst} </p>
            <p>Final Bill" : {final}</p>
          </>
        )}
    </>
  );
};

export default ProductInvoice;
