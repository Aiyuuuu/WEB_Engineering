import { useState } from 'react';
import styles from './App.module.css';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Orders from './components/Orders';

function App() {
  const [activeTab, setActiveTab] = useState('Profile');
  const [settings, setSettings] = useState({
    language: 'English',
    theme: 'Light'
  });

  const renderContent = () => {
    if (activeTab === 'Profile') return <Profile />;
    if (activeTab === 'Settings') {
      return (
        <Settings 
          settings={settings} 
          updateSettings={(newSettings) => setSettings({...settings, ...newSettings})} 
        />
      );
    }
    if (activeTab === 'Orders') return <Orders />;
    return null;
  };

  return (
    <div className={`${styles.dashboardContainer} ${settings.theme === 'Dark' ? styles.darkTheme : ''}`}>
      <h2 className={styles.title}>User Dashboard</h2>
      <div className={styles.tabs}>
        <button 
          className={`${styles.tabButton} ${activeTab === 'Profile' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('Profile')}
        >
          Profile
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'Settings' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('Settings')}
        >
          Settings
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'Orders' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('Orders')}
        >
          Orders
        </button>
      </div>
      <div className={styles.content}>
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
