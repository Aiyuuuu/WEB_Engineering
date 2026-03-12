import styles from './Settings.module.css';

const Settings = ({ settings, updateSettings }) => {
  return (
    <div className={styles.container}>
      <h3>Account Settings</h3>
      <div className={styles.settingGroup}>
        <span className={styles.label}>Language:</span>
        <select 
          className={styles.select} 
          value={settings.language}
          onChange={(e) => updateSettings({ language: e.target.value })}
        >
          <option value="English">English</option>
          <option value="Spanish">Spanish</option>
          <option value="French">French</option>
        </select>
      </div>
      <div className={styles.settingGroup}>
        <span className={styles.label}>Theme:</span>
        <select 
          className={styles.select}
          value={settings.theme}
          onChange={(e) => updateSettings({ theme: e.target.value })}
        >
          <option value="Light">Light</option>
          <option value="Dark">Dark</option>
        </select>
      </div>
    </div>
  );
};

export default Settings;


