import React, { useEffect, useState } from "react";
import { Input, Button, Tabs, List, Checkbox, Space, Typography, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import axios from "axios";

const { TabPane } = Tabs;
const { Text } = Typography;

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

export default function Bai1() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskName, setTaskName] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
        axios
        .get("http://localhost:3000/students")
        .then((res) => setTasks(res.data) )
        .catch((err) => (console.error("loi", err)))
        
  }, [])



  const addTask = () => {
    if (!taskName.trim()) return;
    setTasks([...tasks, { id: Date.now(), name: taskName, completed: false }]);
    setTaskName("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const clearAll = () => {
    setTasks([]);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>
      <h2 style={{ textAlign: "center" }}>Quản lý công việc</h2>

      <Space.Compact style={{ width: "100%", marginBottom: 16 }}>
        <Input
          placeholder="Nhập tên công việc"
          value={taskName}
          onChange={e => setTaskName(e.target.value)}
          onPressEnter={addTask}
        />
        <Button type="primary" onClick={addTask}>
          Thêm công việc
        </Button>
      </Space.Compact>

      <Tabs defaultActiveKey="all" onChange={setFilter}>
        <TabPane tab="Tất cả" key="all" />
        <TabPane tab="Hoàn thành" key="completed" />
        <TabPane tab="Đang thực hiện" key="active" />
      </Tabs>

      <List
        dataSource={filteredTasks}
        renderItem={task => (
          <List.Item
            actions={[
              <Button type="text" icon={<EditOutlined />} />,
              <Button danger type="text" icon={<DeleteOutlined />} onClick={() => deleteTask(task.id)} />
            ]}
          >
            <Checkbox checked={task.completed} onChange={() => toggleTask(task.id)}>
              <Text delete={task.completed}>{task.name}</Text>
            </Checkbox>
          </List.Item>
        )}
      />

      <Space style={{ marginTop: 16, justifyContent: "space-between", width: "100%" }}>
        <Popconfirm title="Xóa công việc hoàn thành?" onConfirm={clearCompleted}>
          <Button danger>Xóa công việc hoàn thành</Button>
        </Popconfirm>
        <Popconfirm title="Xóa tất cả công việc?" onConfirm={clearAll}>
          <Button danger>Xóa tất cả công việc</Button>
        </Popconfirm>
      </Space>
    </div>
  );
}
