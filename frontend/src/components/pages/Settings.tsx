import { useTheme } from "../../Context/ThemeContext";

const Settings = () => {
  const { theme } = useTheme();

  const userSettings = {
    username: "Praveen_Y",
    email: "praveen@example.com",
    language: "English (IN)",
    theme: "Light",
    notifications: true,
  };

  // Theme-based colors
  const textColor = theme === "light" ? "text-white" : "text-black";
  const subTextColor = theme === "light" ? "text-white" : "text-black";

  return (
    <div className="p-10 w-full space-y-8">
      {/* Header */}
      <h1 className={`text-2xl font-semibold mb-6 ${textColor}`}>
        Settings
      </h1>

      {/* Profile Info */}
      <div className="shadow-md rounded-xl p-6">
        <h2 className={`text-lg font-semibold mb-4 ${textColor}`}>
          Profile Information
        </h2>
        <div className={`space-y-2 ${subTextColor}`}>
          <p>
            <span className="font-medium">Username:</span> {userSettings.username}
          </p>
          <p>
            <span className="font-medium">Email:</span> {userSettings.email}
          </p>
        </div>
      </div>

      {/* Preferences */}
      <div className="shadow-md rounded-xl p-6">
        <h2 className={`text-lg font-semibold mb-4 ${textColor}`}>Preferences</h2>
        <div className={`space-y-2 ${subTextColor}`}>
          <p>
            <span className="font-medium">Language:</span> {userSettings.language}
          </p>
          <p>
            <span className="font-medium">Theme:</span> {userSettings.theme}
          </p>
          <p>
            <span className="font-medium">Notifications:</span>{" "}
            {userSettings.notifications ? "Enabled" : "Disabled"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
