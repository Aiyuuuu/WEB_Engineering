import styles from './Profile.module.css';

const Profile = () => {
  return (
    <div className={styles.container}>
      <h3 className={styles.profileHeader}>Profile Details</h3>
      <p className={styles.label}>Name:</p>
      <p className={styles.text}>Ayan Tahir</p>
      <p className={styles.label}>Email:</p>
      <p className={styles.text}>ayan@gmail.com</p>
    </div>
  );
};

export default Profile;
