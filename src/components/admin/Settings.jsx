import React, { useState } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaSave } from 'react-icons/fa';

export default function Settings() {
  const [settings, setSettings] = useState({
    siteName: 'Career Assessment Tool',
    allowSignups: true,
    requireEmailVerification: false,
    autoApproveUsers: true,
    maxAttemptsPerTest: 3,
    showResultsImmediately: true,
    notifyAdminOnNewUser: true,
    theme: 'dark'
  });

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3>Settings</h3>
            <p className="text-muted mb-0">Configure platform settings and preferences</p>
          </div>
          <Button onClick={handleSave}>
            <FaSave className="me-2" />
            Save Changes
          </Button>
        </div>

        <Form>
          <Row>
            <Col md={6}>
              <Card className="glass-light p-3 mb-4">
                <h5 className="mb-3">General Settings</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Site Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={settings.siteName}
                    onChange={e => setSettings({ ...settings, siteName: e.target.value })}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Theme</Form.Label>
                  <Form.Select
                    value={settings.theme}
                    onChange={e => setSettings({ ...settings, theme: e.target.value })}
                  >
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </Form.Select>
                </Form.Group>
              </Card>

              <Card className="glass-light p-3 mb-4">
                <h5 className="mb-3">Assessment Settings</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Maximum Attempts per Test</Form.Label>
                  <Form.Control
                    type="number"
                    value={settings.maxAttemptsPerTest}
                    onChange={e => setSettings({ ...settings, maxAttemptsPerTest: parseInt(e.target.value) })}
                  />
                </Form.Group>

                <Form.Check
                  type="switch"
                  label="Show Results Immediately"
                  checked={settings.showResultsImmediately}
                  onChange={e => setSettings({ ...settings, showResultsImmediately: e.target.checked })}
                  className="mb-3"
                />
              </Card>
            </Col>

            <Col md={6}>
              <Card className="glass-light p-3 mb-4">
                <h5 className="mb-3">User Management</h5>
                <Form.Check
                  type="switch"
                  label="Allow New Signups"
                  checked={settings.allowSignups}
                  onChange={e => setSettings({ ...settings, allowSignups: e.target.checked })}
                  className="mb-3"
                />

                <Form.Check
                  type="switch"
                  label="Require Email Verification"
                  checked={settings.requireEmailVerification}
                  onChange={e => setSettings({ ...settings, requireEmailVerification: e.target.checked })}
                  className="mb-3"
                />

                <Form.Check
                  type="switch"
                  label="Auto-approve New Users"
                  checked={settings.autoApproveUsers}
                  onChange={e => setSettings({ ...settings, autoApproveUsers: e.target.checked })}
                  className="mb-3"
                />
              </Card>

              <Card className="glass-light p-3">
                <h5 className="mb-3">Notifications</h5>
                <Form.Check
                  type="switch"
                  label="Notify Admin on New User Registration"
                  checked={settings.notifyAdminOnNewUser}
                  onChange={e => setSettings({ ...settings, notifyAdminOnNewUser: e.target.checked })}
                  className="mb-3"
                />
              </Card>
            </Col>
          </Row>
        </Form>
      </Card>
    </motion.div>
  );
}