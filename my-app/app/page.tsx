'use client'

import styles from "./page.module.css";
import { useEffect, useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState('');
  const [fetchFlag, setFetchFlag] = useState(0);
  const [list, setList] = useState([]);

  const handleAmount = (e: any) => {
    const value = e.target.value;

    setAmount(Number(value))
  }

  const handleDescription = (e: any) => {
    const value = e.target.value;

    setDescription(value);
  }

  const handleSubmit = async() => {
    const data = {
      amount,
      description,
    };

    await fetch('/api', {
      method: 'POST',
      body: JSON.stringify(data)
    })

    setFetchFlag((prev) => prev + 1);
  }

  useEffect(() => {
    const request = async() => {
      const data = await fetch('/api');
      const parsed = await data.json();

      console.log('parsed', parsed);

      setList(parsed.store);
    }

    request();
  }, [fetchFlag])

  return (
    <div className={styles.page}>
      <div>
        <div>
          <span>Transaction Amount</span>
          <input
            value={amount}
            onChange={handleAmount}
            placeholder="Transaction Amount" />
          <br />
          <span>Transaction Description</span>
          <input
            value={description}
            onChange={handleDescription}
            placeholder="Transaction Description"
          />
          <br />
          <button onClick={handleSubmit}>Submit</button>
        </div>
        <ul>
          {!!list && list.map((item, i) => (
            <li key={i}>{item.description} ${item.amount}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
