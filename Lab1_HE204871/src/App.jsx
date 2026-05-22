import { useState } from "react";
import "./App.css";

function App() {
  const [likes, setLikes] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const studentInfo = {
    avatar: "https://creator.nightcafe.studio/jobs/C3LUozz8Ul7QlJZhQ3VO/C3LUozz8Ul7QlJZhQ3VO--1--0urp7.jpg",
    name: "Đậu Quốc Mạnh",
    studentId: "HE204871",
    className: "SE2009",
    major: "Software Engineering",
    hobbies: ["Do Gym", "Travel", "Listening to Music", "Watch Film"],
  };

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      
      {/* CÂU 3: Thẻ Button điều khiển giao diện */}
      <button className="toggle-mode-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="profile-card">
        
        {/* CÂU 3 & 4: Thẻ Image & Hiển thị động thuộc tính avatar */}
        <div className="avatar-container">
          <img src={studentInfo.avatar} alt="Student Avatar" className="avatar" />
          <span 
            className={`status-dot ${isOnline ? "online" : "offline"}`}
            onClick={() => setIsOnline(!isOnline)} 
            title="Click để đổi trạng thái"
          ></span>
        </div>

        {/* CÂU 3 & 4: Sử dụng Heading, Paragraph và dấu {} để render data */}
        <h2 className="student-name">{studentInfo.name}</h2>
        <p className="student-detail"><b>Student ID:</b> {studentInfo.studentId}</p>
        <p className="student-detail"><b>Class:</b> {studentInfo.className}</p>
        <p className="student-detail"><b>Major:</b> {studentInfo.major}</p>
        
        {/* CÂU 4: Logic hiển thị Status text động */}
        <p className="student-detail">
          <b>Status:</b> {isOnline ? <span className="txt-online">Online</span> : <span className="txt-offline">Offline</span>}
        </p>

        {/* CÂU 3: Thẻ List (ul, li) hiển thị danh sách sở thích */}
        <div className="hobbies-section">
          <h3>Hobbies:</h3>
          <ul className="hobbies-list">
            {studentInfo.hobbies.map((hobby, index) => (
              <li key={index} className="hobby-item">{hobby}</li>
            ))}
          </ul>
        </div>

        {/* CÂU 3 & 4: Thẻ Button Like và hiển thị tổng số Like tăng dần */}
        <div className="like-section">
          <button className="like-btn" onClick={() => setLikes(likes + 1)}>
            ❤️ Likes
          </button>
          <span className="like-count"><b>{likes}</b> lượt thích</span>
        </div>

      </div>
    </div>
  );
}

export default App;