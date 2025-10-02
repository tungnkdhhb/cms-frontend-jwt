// Import các thư viện cần thiết
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Hook để lấy params từ URL và điều hướng
import axios from "axios"; // Thư viện để gọi API
import "./Register.css"; // Import CSS riêng cho component này

// Component Register dùng để đăng ký
export default function Register() {
    
    // Hook để điều hướng giữa các trang
    const navigate = useNavigate();

    // State để lưu thông tin user
    const [user, setUser] = useState({
        id: "",
        username: "",
        password: ""
    });

    // Hàm xử lý khi người dùng nhập liệu vào form
    const handleChange = (e) => {
        const { name, value } = e.target; // Lấy name và value từ input
        setUser((prev) => ({
            ...prev,        // Giữ nguyên các field khác
            [name]: value   // Cập nhật field đang thay đổi
        }));
    };

    // Hàm xử lý khi submit form
    const handleSubmit = (e) => {
        e.preventDefault(); // Ngăn chặn hành vi mặc định của form

        // Tạo request tùy thuộc vào chế độ (tạo mới hay cập nhật)
        const request = axios.post("http://localhost:8081/register", user);         // POST để tạo mới

        // Thực hiện request
        request
            .then((res) => {
                // Hiển thị thông báo thành công
                alert(" Đăng ký thành công!");
                navigate("/"); // Điều hướng về trang chủ
            })
            .catch((err) => console.error("Error submitting form:", err)); // Xử lý lỗi
    };

    // Render giao diện
    return (
        <div className="user-details-container">
            <div className="user-details-card">
                {/* Tiêu đề động tùy thuộc vào chế độ */}
                <h1 className="user-details-title">
                    "➕ Đăng ký"
                </h1>

                {/* Form nhập liệu */}
                <form onSubmit={handleSubmit}>

                    {/* Field UserName */}
                    <div className="user-details-form-group">
                        <label className="user-details-label">UserName:</label>
                        <input
                            name="username"
                            value={user.username}
                            onChange={handleChange}
                            className="user-details-input"
                        />
                    </div>

                    {/* Field Password */}
                    <div className="user-details-form-group">
                        <label className="user-details-label">Password:</label>
                        <input
                            name="password"
                            value={user.password}
                            onChange={handleChange}
                            className="user-details-input"
                        />
                    </div>

                    {/* Container chứa các nút */}
                    <div className="user-details-button-container">
                        {/* Nút quay lại */}
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="user-details-btn user-details-btn-secondary"
                        >
                            🔙 Quay lại
                        </button>

                        {/* Nút submit - text động tùy thuộc vào chế độ */}
                        <button
                            type="submit"
                            className="user-details-btn user-details-btn-primary"
                        >
                            ✅ "Đăng ký"
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}