// Import các thư viện cần thiết
import React, {useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Hook để điều hướng
import axios from "axios"; // Thư viện để gọi API
import "./StudentDetails.css"; // Import CSS riêng cho component này
import { jwtDecode } from "jwt-decode";

// Component StudentDetails
export default function StudentDetails() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token") || "";

    // State để lưu thông tin student
    const [student, setStudent] = useState({
        id: "",
        name: "",
        marks: ""
    });

    const [username, setUsername] = useState("");

    // Hàm xử lý khi người dùng nhập liệu vào form
    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Hàm xử lý khi submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token) {
            alert("Bạn chưa đăng nhập!");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8081/api/students", student, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert("Thêm mới thành công!");
            navigate("/");
        } catch (err) {
            console.error("Error submitting form:", err.response?.data || err.message);
            alert("Có lỗi xảy ra khi thêm mới!");
        }
    };

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }
        // Giải mã token để lấy username
        try {
            const decoded = jwtDecode(token);
            setUsername(decoded.sub || decoded.username || "Unknown User");
        } catch (error) {
            console.error("Invalid token:", error);
            navigate('/login');
        }
    }, [])

    // Render giao diện
    return (
        <>
        {username && <p>Xin chào, <b>{username}</b> 👋</p>}
        <div className="student-details-container">
            <div className="student-details-card">
                <h1 className="student-details-title">➕ Thêm mới</h1>

                <form onSubmit={handleSubmit}>
                    {/* Field Name */}
                    <div className="student-details-form-group">
                        <label className="student-details-label">Name:</label>
                        <input
                            name="name"
                            value={student.name}
                            onChange={handleChange}
                            className="student-details-input"
                            required
                        />
                    </div>

                    {/* Field Marks */}
                    <div className="student-details-form-group">
                        <label className="student-details-label">Marks:</label>
                        <input
                            name="marks"
                            value={student.marks}
                            onChange={handleChange}
                            className="student-details-input"
                            required
                        />
                    </div>

                    {/* Container chứa các nút */}
                    <div className="student-details-button-container">
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="student-details-btn student-details-btn-secondary"
                        >
                            🔙 Quay lại
                        </button>

                        <button
                            type="submit"
                            className="student-details-btn student-details-btn-primary"
                        >
                            ✅ Thêm mới
                        </button>
                    </div>
                </form>
            </div>
        </div>
        </>
    );
}
