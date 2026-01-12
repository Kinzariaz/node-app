import React, { useState } from "react";
import { Layout, Menu, Button, Modal, Input, Card, Row, Col, Switch, Tooltip, message } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, LoginOutlined, BulbOutlined, SaveOutlined } from "@ant-design/icons";
import 'antd/dist/reset.css';

const { Header, Content, } = Layout;
const { TextArea } = Input;

export default function App() {
  const [notes, setNotes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleAdd = () => { setTitle(""); setDesc(""); setEditIndex(null); setIsModalOpen(true); };
  const handleSave = () => { 
    if(!title.trim()) return;
    const newNotes = [...notes];
    if(editIndex !== null) newNotes[editIndex] = {title, desc};
    else newNotes.push({title, desc});
    setNotes(newNotes); setIsModalOpen(false);
  };
  const handleEdit = (i) => { setTitle(notes[i].title); setDesc(notes[i].desc); setEditIndex(i); setIsModalOpen(true); };
  const handleDelete = (i) => {
  Modal.confirm({
    title: "Kya aap is note ko delete karna chahte hain?",
    okText: "Haan",
    cancelText: "Nahi",
    onOk: () => {
      setNotes(prev => prev.filter((_, idx) => idx !== i));
      message.success("Note successfully delete ho gaya!");
    }
  });
};

  const handleGetStarted = () => setIsAccountOpen(true);
  const handleLogin = () => setIsAccountOpen(true);

  return (
    <Layout className={darkMode ? "dark-theme" : "light-theme"} style={{minHeight:"100vh"}}>
      {/* Navbar */}
      <Header style={{display:"flex", justifyContent:"space-between", alignItems:"center", background: darkMode?"#111":"#fff"}}>
        <div style={{fontWeight:"bold", fontSize:"20px"}}>📝 NoteNest</div>
        <Menu mode="horizontal" style={{flex:1, justifyContent:"center"}} items={[
          {key:"home", label:"Home"},
          {key:"features", label:"Features"},
          {key:"about", label:"About"},
          {key:"contact", label:"Contact"},
        ]}/>
        <div style={{display:"flex", gap:"10px"}}>
          <Tooltip title="Toggle Dark Mode">
            <Switch checked={darkMode} onChange={()=>setDarkMode(!darkMode)} checkedChildren={<BulbOutlined/>} unCheckedChildren={<BulbOutlined/>}/>
          </Tooltip>
          <Button icon={<LoginOutlined />} type="primary" onClick={handleLogin}>Login</Button>
        </div>
      </Header>

      {/* Header Section */}
      <Content style={{padding:"40px 60px", minHeight:"80vh"}}>
        <Row gutter={50} align="middle">
          <Col xs={24} md={10}>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="notes" style={{width:"100%", borderRadius:"15px", boxShadow:"0 6px 20px rgba(0,0,0,0.1)"}}/>
          </Col>
          <Col xs={24} md={14}>
            <h1 style={{fontSize:"36px", fontWeight:"bold"}}>Capture your ideas instantly 🖋️</h1>
            <p style={{color:"#555", marginBottom:"20px"}}>A clutter-free, beautiful Notes App to add, edit and organize your thoughts easily.</p>
            <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleGetStarted}>Get Started</Button>
          </Col>
        </Row>

        {/* Notes Section */}
        <div style={{marginTop:"50px"}}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px"}}>
            <h2>Your Notes</h2>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>Add Note</Button>
          </div>
          <Row gutter={[16,16]}>
            {notes.map((note,i)=>(
              <Col xs={24} sm={12} md={8} key={i}>
                <Card title={note.title} hoverable style={{borderRadius:"12px"}} actions={[
                  <EditOutlined onClick={()=>handleEdit(i)}/>,
                  <DeleteOutlined onClick={()=>handleDelete(i)}/>
                ]}>{note.desc}</Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Feature Cards */}
        <div style={{marginTop:"60px"}}>
          <h2>Features</h2>
          <Row gutter={[16,16]}>
            <Col xs={24} sm={12} md={8}>
              <Card title="🧹 Clutter-Free Design" hoverable style={{background:"#f0f5ff"}}>
                Minimal UI keeps focus. <Button type="link">Learn more</Button>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card title={<><SaveOutlined /> Auto-Save</>} hoverable style={{background:"#fffbe6"}}>
                Automatically saves notes. <Button type="link">Learn more</Button>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card title={<><BulbOutlined /> Light & Dark Mode</>} hoverable style={{background:"#f6ffed"}}>
                Switch themes easily. <Button type="link">Learn more</Button>
              </Card>
            </Col>
          </Row>
        </div>

        {/* Create Account / Login Modal */}
        <Modal title="Create Account" open={isAccountOpen} onCancel={()=>setIsAccountOpen(false)} footer={null}>
          <Input placeholder="Email" style={{marginBottom:"10px"}}/>
          <Input.Password placeholder="Password" style={{marginBottom:"10px"}}/>
          <Button type="primary" block>Create Account</Button>
          <p style={{marginTop:"10px", textAlign:"center"}}>Already have account? <Button type="link">Login</Button></p>
        </Modal>

        {/* Add/Edit Note Modal */}
        <Modal title={editIndex!==null?"Edit Note":"Add Note"} open={isModalOpen} onOk={handleSave} onCancel={()=>setIsModalOpen(false)} okText="Save">
          <Input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} style={{marginBottom:"10px"}}/>
          <TextArea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} rows={4}/>
        </Modal>
      </Content>

    </Layout>
  );
}






