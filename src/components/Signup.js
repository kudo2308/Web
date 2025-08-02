import React, { useState } from 'react';
import { Button, Form, Input, Divider, Checkbox } from 'antd';
import { GoogleOutlined, GithubOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import '../styles/Auth.css';
import logo from '../assets/ảnh bìa.jpg';

const Signup = ({ toggleForm }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    console.log('Signup values:', values);
    // Implement signup logic here
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="logo-container">
          <img src={logo} alt="Elearing Logo" className="logo" />
          <h2>Elearing</h2>
        </div>
        <div className="slogan-container">
          <h1>Don't have an account?</h1>
          <p>Register to access all the features of our services. Manage your business in one place. It's free</p>
        </div>
        <div className="social-icons">
          <span>&#xf09a;</span>
          <span>&#xf099;</span>
          <span>&#xf0d2;</span>
          <span>&#xf09b;</span>
        </div>
      </div>
      
      <div className="auth-right">
        <div className="auth-form">
          <h2>LET'S GET YOU STARTED</h2>
          <h1>Sign up</h1>
          
          <Form
            name="signup"
            className="signup-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              name="fullName"
              label="Your Name"
              rules={[{ required: true, message: 'Please input your name!' }]}
            >
              <Input placeholder="Johnson Doe" />
            </Form.Item>
            
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: 'Please input your email!' }]}
            >
              <Input placeholder="johnsondoe@email.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password 
                placeholder="••••••••••••"
                iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>
            
            <Form.Item
              name="agreement"
              valuePropName="checked"
              rules={[
                { required: true, message: 'Please agree to the terms of service' },
              ]}
              className="terms-checkbox"
            >
              <Checkbox>
                I agree to the all statements in <a href="#">Terms of service</a>
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                className="signup-form-button" 
                loading={loading}
              >
                Sign up
              </Button>
            </Form.Item>
          </Form>

          <Divider plain>Or</Divider>
          
          <div className="social-login">
            <Button icon={<GoogleOutlined />} className="social-button google">
              Sign up with Google
            </Button>
            <Button icon={<GithubOutlined />} className="social-button github">
              Sign up with GitHub
            </Button>
          </div>
          
          <div className="auth-footer">
            <p>Already have an account? <a onClick={toggleForm}>LOGIN HERE</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
