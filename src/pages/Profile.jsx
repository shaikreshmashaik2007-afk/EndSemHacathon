import React, { useState, useEffect } from "react";
import { Card, Form, Button, Badge } from "react-bootstrap";
import { motion } from "framer-motion";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    city: "",
    skills: "",
  });

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(u);
    if (u) {
      setForm({
        name: u.name || "",
        email: u.email || "",
        phone: u.phone || "",
        bio: u.bio || "",
        city: u.city || "",
        skills: u.skills || "",
      });
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, ...form };
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    // Update users list if present
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const idx = users.findIndex((u) => u.email === updatedUser.email);
    if (idx >= 0) {
      users[idx] = updatedUser;
      localStorage.setItem("users", JSON.stringify(users));
    }

    setUser(updatedUser);
    setEditMode(false);
    alert("Profile updated successfully!");
  };

  if (!user)
    return (
      <div style={{ textAlign: "center", marginTop: "4rem" }}>
        <h3>Please log in to view your profile.</h3>
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E3F2FD, #C5CAE9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <Card
        className="shadow-lg p-4"
        style={{
          maxWidth: 750,
          width: "100%",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          border: "none",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        }}
      >
        {/* Avatar and Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              margin: "0 auto 15px",
              background:
                "linear-gradient(135deg, #90CAF9, #42A5F5, #1E88E5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "42px",
              color: "white",
              fontWeight: "bold",
              textTransform: "uppercase",
              boxShadow: "0 4px 15px rgba(33,150,243,0.3)",
              transition: "0.3s",
            }}
          >
            {form.name ? form.name.charAt(0) : form.email.charAt(0)}
          </div>

          <h3 style={{ fontWeight: "700", color: "#1565C0" }}>
            {form.name || "Unnamed User"}
          </h3>
          <p style={{ color: "#666", fontSize: "0.95rem" }}>
            {form.bio
              ? form.bio
              : "Welcome to your profile dashboard! You can update your personal details below."}
          </p>

          <Button
            variant={editMode ? "danger" : "primary"}
            className="fw-semibold mt-2"
            style={{
              borderRadius: "10px",
              background: editMode
                ? "linear-gradient(90deg, #E53935, #D32F2F)"
                : "linear-gradient(90deg, #42A5F5, #1976D2)",
              border: "none",
              padding: "8px 25px",
            }}
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? "Cancel Edit" : "Edit Profile"}
          </Button>
        </div>

        {/* Profile Form */}
        <Form onSubmit={handleSave}>
          {/* Email */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>Email</Form.Label>
            <Form.Control
              value={form.email}
              disabled
              style={{
                backgroundColor: "#f1f4f9",
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
              }}
            />
          </Form.Group>

          {/* Full Name */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>Full Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              disabled={!editMode}
              onChange={handleChange}
              placeholder="Enter your full name"
              style={{
                borderRadius: "10px",
                border: "1px solid #cfd8dc",
                backgroundColor: editMode ? "#fff" : "#f1f4f9",
              }}
            />
          </Form.Group>

          {/* Phone Number */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>Phone Number</Form.Label>
            <Form.Control
              name="phone"
              value={form.phone}
              disabled={!editMode}
              onChange={handleChange}
              placeholder="Enter phone number"
              style={{
                borderRadius: "10px",
                border: "1px solid #cfd8dc",
                backgroundColor: editMode ? "#fff" : "#f1f4f9",
              }}
            />
          </Form.Group>

          {/* City */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>City</Form.Label>
            <Form.Control
              name="city"
              value={form.city}
              disabled={!editMode}
              onChange={handleChange}
              placeholder="Enter city"
              style={{
                borderRadius: "10px",
                border: "1px solid #cfd8dc",
                backgroundColor: editMode ? "#fff" : "#f1f4f9",
              }}
            />
          </Form.Group>

          {/* Bio */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>About Me</Form.Label>
            <Form.Control
              as="textarea"
              name="bio"
              value={form.bio}
              disabled={!editMode}
              onChange={handleChange}
              rows={3}
              placeholder="Write a short bio about yourself"
              style={{
                borderRadius: "10px",
                border: "1px solid #cfd8dc",
                backgroundColor: editMode ? "#fff" : "#f1f4f9",
              }}
            />
          </Form.Group>

          {/* Skills */}
          <Form.Group className="mb-4">
            <Form.Label style={{ fontWeight: "600" }}>Skills</Form.Label>
            <Form.Control
              name="skills"
              value={form.skills}
              disabled={!editMode}
              onChange={handleChange}
              placeholder="Enter skills separated by commas (e.g., React, Java, Python)"
              style={{
                borderRadius: "10px",
                border: "1px solid #cfd8dc",
                backgroundColor: editMode ? "#fff" : "#f1f4f9",
              }}
            />
            <div className="mt-2">
              {form.skills &&
                form.skills
                  .split(",")
                  .filter((s) => s.trim() !== "")
                  .map((s, i) => (
                    <Badge
                      key={i}
                      bg="primary"
                      className="me-2 mb-2"
                      style={{
                        fontWeight: "500",
                        backgroundColor: "#1976D2",
                        padding: "8px 10px",
                        borderRadius: "8px",
                      }}
                    >
                      {s.trim()}
                    </Badge>
                  ))}
            </div>
          </Form.Group>

          {/* Save Button */}
          {editMode && (
            <div style={{ textAlign: "center" }}>
              <Button
                type="submit"
                className="fw-semibold"
                style={{
                  padding: "10px 40px",
                  borderRadius: "10px",
                  background: "linear-gradient(90deg, #42A5F5, #1976D2)",
                  border: "none",
                  boxShadow: "0 4px 10px rgba(33, 150, 243, 0.3)",
                }}
              >
                Save Changes
              </Button>
            </div>
          )}
        </Form>
      </Card>
    </motion.div>
  );
}
