import React, { useState } from 'react';
import { Button, Form, Input, Divider } from 'antd';
import { GoogleOutlined, GithubOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import '../styles/Auth.css';
import logo from '../assets/ảnh bìa.jpg';

const Login = ({ toggleForm }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    console.log('Login values:', values);
    // Implement login logic here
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
          <h1>Have an account?</h1>
          <p>Login to access all the features of our services. Manage your learning in one place.</p>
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
          <h1>Login to your Account</h1>
          
          <Form
            name="login"
            className="login-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: 'Please input your Email!' }]}
            >
              <Input placeholder="johnsondoe@email.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please input your Password!' }]}
            >
              <Input.Password
                placeholder="••••••••••••"
                iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>
            
            <div className="password-forgot">
              <a href="#">Forgot your Password?</a>
            </div>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                className="login-form-button" 
                loading={loading}
              >
                Login
              </Button>
            </Form.Item>
          </Form>

          <Divider plain>Or</Divider>
          
          <div className="social-login">
            <Button icon={<GoogleOutlined />} className="social-button google">
              Sign in with Google
            </Button>
            <Button icon={<GithubOutlined />} className="social-button github">
              Sign in with GitHub
            </Button>
          </div>
          
          <div className="auth-footer">
            <p>Don't have an account? <a onClick={toggleForm}>SIGN UP HERE</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
