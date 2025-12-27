import { useEffect, useState } from "react";
import { messaging } from "./firebase";
import { getToken, onMessage } from "firebase/messaging";

const JWT_TOKEN =
  "";

function App() {
  const [token, setToken] = useState("");

  const getFcmToken = async () => {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      alert("Notification permission denied");
      return;
    }

    try {
      const currentToken = await getToken(messaging, {
        vapidKey:
          "BF8Xj-xRaEmofXTnglsOufozyK6x9kDYRXg3Srz-eNsm5pIVmDcAixSSRBSdG-cPdxsFD6V01PIZPEo58AGRgKc",
      });

      if (currentToken) {
        console.log("FCM Token:", currentToken);
        setToken(currentToken);

        const response = await fetch(
          "https://try.hmjti-uinam.or.id/api/fcm-token",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: `Bearer ${JWT_TOKEN}`,
            },
            body: JSON.stringify({
              token: currentToken,
            }),
          }
        );

        const result = await response.json();
        console.log("Response backend:", result);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    onMessage(messaging, (payload) => {
      alert(
        payload?.notification?.title +
          "\n" +
          payload?.notification?.body
      );
    });
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>FCM PWA Test</h1>
      <button onClick={getFcmToken}>🔔 Enable Notification</button>

      {token && (
        <>
          <h3>FCM Token:</h3>
          <textarea rows="6" cols="70" value={token} readOnly />
        </>
      )}
    </div>
  );
}

export default App;
