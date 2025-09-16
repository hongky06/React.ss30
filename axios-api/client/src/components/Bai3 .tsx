import React, { useEffect, useState } from "react";
import axios from "axios";

function Loading() {
  return (
    <>
      <div style={overlayStyle}>
        <div style={spinnerStyle}></div>
      </div>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </>
  );
}

export default function Bai3() {
  const [nhiemvu, setNhiemvu] = useState<{ id: number; student_name: string }[]>([]);
  const [newName, setNewName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const API_URL = "http://localhost:3001/students";

  useEffect(() => {
    setLoading(true);
    axios


      .get(API_URL)
      .then((res) => setNhiemvu(res.data))
      .catch((err) => console.error("loi", err))
      .finally(() => {
        setTimeout(() => setLoading(false), 1000);
      });
  }, []);

  // Thêm mới
  const them = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setLoading(true);
    axios
      .post(API_URL, { student_name: newName })
      .then(() => axios.get(API_URL))
      .then((res) => setNhiemvu(res.data))
      .catch((err) => console.error(err))
      .finally(() => {
        setNewName("");
        setTimeout(() => setLoading(false), 2000);
      });
  };

  // Xóa
  const xoa = (id: number) => {
    setLoading(true);
    axios
      .delete(`${API_URL}/${id}`)
      .then(() => axios.get(API_URL))
      .then((res) => setNhiemvu(res.data))
      .catch((err) => console.error(err))
      .finally(() => {
        setTimeout(() => setLoading(false), 2000);
      });
  };

  return (
    // <div>
    //   <h3>Quản Lý Công Việc</h3>

    //   {loading && <Loading />}

    //   <form onSubmit={them}>
    //     <input
    //       type="text"
    //       value={newName}
    //       onChange={(e) => setNewName(e.target.value)}
    //       placeholder="Nhập công việc..."
    //     />
    //     <button type="submit">ADD</button>
    //   </form>

    //   <ul>
    //     {nhiemvu.map((e) => (
    //       <li key={e.id}>
    //         {e.student_name}
    //         <button type="button">Sửa</button>
    //         <button type="button" onClick={() => xoa(e.id)}>
    //           Xóa
    //         </button>
    //       </li>
    //     ))}
    //   </ul>
    // </div>
    <div
  style={{
    maxWidth: "450px",
    margin: "30px auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  }}
>
  <h3
    style={{
      textAlign: "center",
      marginBottom: "20px",
      fontWeight: "bold",
    }}
  >
    Quản Lý Công Việc
  </h3>

  {loading && <Loading />}

  <form
    onSubmit={them}
    style={{
      display: "flex",
      gap: "10px",
      marginBottom: "20px",
    }}
  >
    <input
      type="text"
      value={newName}
      onChange={(e) => setNewName(e.target.value)}
      placeholder="Nhập công việc..."
      style={{
        flex: 1,
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        outline: "none",
      }}
    />
    <button
      type="submit"
      style={{
        padding: "10px 16px",
        background: "#1976d2",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      ADD
    </button>
  </form>

  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
    {nhiemvu.map((e) => (
      <li
        key={e.id}
        style={{
          background: "#fafafa",
          padding: "12px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #eee",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>{e.student_name}</span>
        <div>
          <button
            type="button"
            style={{
              marginRight: "8px",
              border: "none",
              background: "#f1c40f",
              color: "#fff",
              padding: "6px 10px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Sửa
          </button>
          <button
            type="button"
            onClick={() => xoa(e.id)}
            style={{
              border: "none",
              background: "#e74c3c",
              color: "#fff",
              padding: "6px 10px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Xóa
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>

  );
}

// CSS inline
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0, 0, 0, 0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const spinnerStyle: React.CSSProperties = {
  width: "50px",
  height: "50px",
  border: "6px solid #f3f3f3",
  borderTop: "6px solid #3498db",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};
