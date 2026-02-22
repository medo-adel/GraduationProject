import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: 0,
      margin: 0
    }}>
      <div style={{
        backgroundColor: 'white',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#667eea',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              G
            </div>
            <h1 style={{
              margin: 0,
              fontSize: '1.8rem',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Dashboard
            </h1>
          </div>
          
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#c82333';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(220, 53, 69, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#dc3545';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </div>
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          padding: '40px',
          marginBottom: '30px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: 'linear-gradient(90deg, #667eea, #764ba2)'
          }} />
          
          <div style={{
            width: '100px',
            height: '100px',
            backgroundColor: '#667eea',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 25px',
            color: 'white',
            fontSize: '3rem',
            fontWeight: 'bold'
          }}>
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            margin: '0 0 15px 0',
            color: '#333'
          }}>
            Welcome, {user?.name}! 👋
          </h2>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#666',
            margin: '0 0 30px 0',
            maxWidth: '600px',
            marginInline: 'auto'
          }}>
            You have successfully logged into your account. Enjoy your personalized dashboard experience.
          </p>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            flexWrap: 'wrap',
            marginTop: '30px'
          }}>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '15px',
              minWidth: '200px',
              border: '1px solid #e1e5e9'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📧</div>
              <div style={{ fontWeight: '600', color: '#444' }}>Email</div>
              <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                {user?.email}
              </div>
            </div>
            
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '15px',
              minWidth: '200px',
              border: '1px solid #e1e5e9'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🆔</div>
              <div style={{ fontWeight: '600', color: '#444' }}>User ID</div>
              <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                {user?.id?.substring(0, 8)}...
              </div>
            </div>
          </div>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          padding: '40px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: 'linear-gradient(90deg, #28a745, #20c997)'
          }} />
          
          <h3 style={{
            textAlign: 'center',
            fontSize: '2rem',
            fontWeight: '700',
            margin: '0 0 30px 0',
            color: '#333'
          }}>
            Features & Benefits
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '25px',
            marginTop: '20px'
          }}>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '15px',
              border: '1px solid #e1e5e9',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                🔐
              </div>
              <h4 style={{
                textAlign: 'center',
                margin: '0 0 12px 0',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Secure Authentication
              </h4>
              <p style={{
                textAlign: 'center',
                margin: 0,
                color: '#666',
                fontSize: '0.95rem',
                lineHeight: '1.5'
              }}>
                Your login is protected with JWT tokens and Firebase security for maximum safety.
              </p>
            </div>
            
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '15px',
              border: '1px solid #e1e5e9',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                🗄️
              </div>
              <h4 style={{
                textAlign: 'center',
                margin: '0 0 12px 0',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Firebase Database
              </h4>
              <p style={{
                textAlign: 'center',
                margin: 0,
                color: '#666',
                fontSize: '0.95rem',
                lineHeight: '1.5'
              }}>
                Your data is securely stored in Firebase Realtime Database with real-time synchronization.
              </p>
            </div>
            
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '15px',
              border: '1px solid #e1e5e9',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                ⚡
              </div>
              <h4 style={{
                textAlign: 'center',
                margin: '0 0 12px 0',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Fast Performance
              </h4>
              <p style={{
                textAlign: 'center',
                margin: 0,
                color: '#666',
                fontSize: '0.95rem',
                lineHeight: '1.5'
              }}>
                Built with React and Node.js for optimal performance and smooth user experience.
              </p>
            </div>
            
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '15px',
              border: '1px solid #e1e5e9',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                🎨
              </div>
              <h4 style={{
                textAlign: 'center',
                margin: '0 0 12px 0',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Modern UI Design
              </h4>
              <p style={{
                textAlign: 'center',
                margin: 0,
                color: '#666',
                fontSize: '0.95rem',
                lineHeight: '1.5'
              }}>
                Clean and responsive design with intuitive navigation and beautiful aesthetics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
