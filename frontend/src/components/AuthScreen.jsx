import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { MessageSquare } from 'lucide-react';

const AuthScreen = ({ onAuthenticated }) => {
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    // Mock verification - in real app, verify with backend
    if (otp.length === 6) {
      onAuthenticated();
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: 'linear-gradient(135deg, #1a2b34 0%, #111b21 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'var(--whatsapp-dark-panel)',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'var(--whatsapp-green)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <MessageSquare size={40} color="white" />
          </div>
          <h1 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '28px', marginBottom: '8px' }}>WhatsApp</h1>
          <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
            {step === 'phone' ? 'Enter your phone number to get started' : 'Enter the 6-digit code'}
          </p>
        </div>

        {step === 'phone' ? (
          <form onSubmit={handleSendOTP}>
            <div style={{ marginBottom: '20px' }}>
              <Label htmlFor="name" style={{ color: 'var(--whatsapp-text-primary)', marginBottom: '8px', display: 'block' }}>Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  background: 'var(--whatsapp-dark-bg)',
                  border: '1px solid var(--whatsapp-border)',
                  color: 'var(--whatsapp-text-primary)',
                  padding: '12px'
                }}
              />
            </div>
            <div style={{ marginBottom: '30px' }}>
              <Label htmlFor="phone" style={{ color: 'var(--whatsapp-text-primary)', marginBottom: '8px', display: 'block' }}>Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                style={{
                  background: 'var(--whatsapp-dark-bg)',
                  border: '1px solid var(--whatsapp-border)',
                  color: 'var(--whatsapp-text-primary)',
                  padding: '12px'
                }}
              />
            </div>
            <Button
              type="submit"
              style={{
                width: '100%',
                background: 'var(--whatsapp-green)',
                color: 'white',
                padding: '12px',
                fontSize: '16px',
                fontWeight: '600',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.background = '#20bd5f'}
              onMouseOut={(e) => e.target.style.background = 'var(--whatsapp-green)'}
            >
              Send Code
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <div style={{ marginBottom: '30px' }}>
              <Label htmlFor="otp" style={{ color: 'var(--whatsapp-text-primary)', marginBottom: '8px', display: 'block' }}>Verification Code</Label>
              <Input
                id="otp"
                type="text"
                placeholder="123456"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                style={{
                  background: 'var(--whatsapp-dark-bg)',
                  border: '1px solid var(--whatsapp-border)',
                  color: 'var(--whatsapp-text-primary)',
                  padding: '12px',
                  fontSize: '24px',
                  letterSpacing: '8px',
                  textAlign: 'center'
                }}
              />
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '12px', marginTop: '8px' }}>
                Code sent to {phone}
              </p>
            </div>
            <Button
              type="submit"
              style={{
                width: '100%',
                background: 'var(--whatsapp-green)',
                color: 'white',
                padding: '12px',
                fontSize: '16px',
                fontWeight: '600',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background 0.2s',
                marginBottom: '12px'
              }}
              onMouseOver={(e) => e.target.style.background = '#20bd5f'}
              onMouseOut={(e) => e.target.style.background = 'var(--whatsapp-green)'}
            >
              Verify
            </Button>
            <Button
              type="button"
              onClick={() => setStep('phone')}
              style={{
                width: '100%',
                background: 'transparent',
                color: 'var(--whatsapp-green)',
                padding: '12px',
                fontSize: '14px',
                border: '1px solid var(--whatsapp-green)',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Change Number
            </Button>
          </form>
        )}

        <p style={{
          color: 'var(--whatsapp-text-secondary)',
          fontSize: '12px',
          textAlign: 'center',
          marginTop: '30px',
          lineHeight: '1.5'
        }}>
          By continuing, you agree to WhatsApp's Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;
