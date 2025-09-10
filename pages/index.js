import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, Radio, Button, message, Table, Card } from 'antd';

const { Option } = Select;

export default function StudentRegistrationForm() {
  const [form] = Form.useForm();
  const [submissions, setSubmissions] = useState([]);

  const columns = [
    {
      title: 'Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Date of Birth',
      dataIndex: 'dob',
      key: 'dob',
    },
    {
      title: 'Gender',
      dataIndex: 'gender',
      key: 'gender',
    },
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade',
    },
    {
      title: 'Extracurricular',
      dataIndex: 'extracurricular',
      key: 'extracurricular',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      sorter: (a, b) => a.score - b.score,
      defaultSortOrder: null,
    },
  ];

  const onFinish = (values) => {
    const dobFormatted = values.dob ? values.dob.format('YYYY-MM-DD') : '';
    const score = Math.floor(Math.random() * 101);

    const entry = {
      key: `${Date.now()}-${Math.random()}`,
      fullName: values.fullName,
      email: values.email,
      dob: dobFormatted,
      gender: values.gender,
      grade: values.grade,
      extracurricular: values.extracurricular,
      score,
    };

    setSubmissions((prev) => [entry, ...prev]);
    message.success('Registration successful!');
    console.log('Form Values:', entry);
    form.resetFields();
  };

  return (
    <div style={{ maxWidth: 900, margin: '32px auto', padding: 20 }}>
      <Card title="Student Registration" bordered>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="fullName"
            label="Full Name"
            rules={[{ required: true, message: 'Full name is required' }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Please enter a valid email address' },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            name="dob"
            label="Date of Birth"
            rules={[{ required: true, message: 'Please pick the date of birth' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="gender"
            label="Gender"
            rules={[{ required: true, message: 'Please select gender' }]}
          >
            <Radio.Group>
              <Radio value="Male">Male</Radio>
              <Radio value="Female">Female</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="grade"
            label="Grade"
            rules={[{ required: true, message: 'Please select grade' }]}
          >
            <Select placeholder="Select grade">
              <Option value="X">X</Option>
              <Option value="XI">XI</Option>
              <Option value="XII">XII</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="extracurricular"
            label="Extracurricular Activity"
            rules={[{ required: true, message: 'Please select an extracurricular activity' }]}
          >
            <Select placeholder="Select activity">
              <Option value="Basketball">Basketball</Option>
              <Option value="Futsal">Futsal</Option>
              <Option value="Music">Music</Option>
              <Option value="Flag Raising Team">Flag Raising Team</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Register
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <div style={{ marginTop: 24 }}>
        <Card title="Submissions" bordered>
          <Table
            columns={columns}
            dataSource={submissions}
            pagination={{ pageSize: 5 }}
            locale={{ emptyText: 'No submissions yet' }}
          />
        </Card>
      </div>
    </div>
  );
}
