import React, { useState, useEffect } from "react";

const DateTime = () => {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formatDate = now.toLocaleDateString();
      const formatTime = now.toLocaleTimeString();

      setDateTime(`${formatDate} - ${formatTime}`);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return <h4 className="text-secondary">{dateTime}</h4>;  
};

export default DateTime;

