import { useState, useEffect } from 'react';

function WelcomeMessage() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h1>Welcome!</h1>
      <p>Current Date & Time: {dateTime.toLocaleString()}</p>
    </div>
  );
}

export default WelcomeMessage;


