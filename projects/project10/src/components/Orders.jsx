import styles from './Orders.module.css';

const Orders = () => {
  return (
    <div className={styles.container}>
      <h3>Order History</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Order ID</th>
            <th className={styles.th}>Date</th>
            <th className={styles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={styles.td}>#1234</td>
            <td className={styles.td}>Mar 10, 2026</td>
            <td className={styles.td}>Delivered</td>
          </tr>
          <tr>
            <td className={styles.td}>#5678</td>
            <td className={styles.td}>Mar 11, 2026</td>
            <td className={styles.td}>Shipped</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Orders;


