import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const Home = () => {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [username, setUsername] = useState("");
    const token = localStorage.getItem('token') || '';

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
        const fetchData = async () => {
            const response = await axios.get('http://localhost:8081/api/students', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setStudents(response.data);
            console.log(response.data);
        }
        if (token) {
            fetchData();
        }
    }, [])

    if (!token) {
        navigate('/login');
    }

     // 👇 Hàm logout
    const handleLogout = () => {
        localStorage.removeItem("token"); // Xoá token
        navigate("/login");               // Điều hướng về login
    };

    return (
        <>

            <h1>Home</h1>
            {username && <p>Xin chào, <b>{username}</b> 👋</p>}
            {/* 👇 Nút Logout */}
            <button onClick={handleLogout} className="logout-btn">
                🚪 Logout
            </button>
            {students.length > 0 ? (
                <>
                    <table border={1}>
                        <thead>
                            <tr>
                                <td>ID</td>
                                <td>Name</td>
                                <td>Marks</td>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.marks}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            ) : (
                <p>No data.</p>
            )}
            {/* Nút thêm sinh viên mới */}
            <button
                onClick={() => navigate("/api/students/add")} // Click để chuyển đến trang thêm mới
                className="users-create-btn"
            >
                ➕ Thêm sinh viên mới
            </button>
        </>
    )
}
export default Home;