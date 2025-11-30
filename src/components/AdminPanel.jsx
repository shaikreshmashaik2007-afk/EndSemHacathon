import React, { useState } from "react";
import { Form, Button, Table, Card } from "react-bootstrap";

export default function AdminPanel() {
  const [tests, setTests] = useState(JSON.parse(localStorage.getItem("tests")) || []);
  const [newTest, setNewTest] = useState("");

  const addTest = () => {
    if (!newTest.trim()) return alert("Enter test name");
    const next = [...tests, newTest.trim()];
    setTests(next);
    localStorage.setItem("tests", JSON.stringify(next));
    setNewTest("");
  };

  const remove = (i) => {
    const next = tests.filter((_, idx) => idx !== i);
    setTests(next);
    localStorage.setItem("tests", JSON.stringify(next));
  };

  return (
    <Card className="p-4 glass" style={{ maxWidth: 900 }}>
      <h4 className="mb-3">Admin Panel</h4>
      <Form className="d-flex mb-3">
        <Form.Control value={newTest} onChange={e => setNewTest(e.target.value)} placeholder="New test name" />
        <Button variant="primary" className="ms-2" onClick={addTest}>Add</Button>
      </Form>

      <Table bordered hover>
        <thead className="table-dark">
          <tr><th>#</th><th>Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          {tests.length ? tests.map((t,i) => (
            <tr key={i}>
              <td>{i+1}</td>
              <td>{t}</td>
              <td><Button size="sm" variant="danger" onClick={()=>remove(i)}>Delete</Button></td>
            </tr>
          )) : (
            <tr><td colSpan={3} className="text-center text-muted">No tests</td></tr>
          )}
        </tbody>
      </Table>
    </Card>
  );
}
