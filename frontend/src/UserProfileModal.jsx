import React, { useState, useEffect } from 'react';
import { auth, db } from './firebaseConfig';
import { updateEmail, updateProfile } from 'firebase/auth';
import { doc, setDoc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';

export const UserProfileModal = ({ isOpen, onClose, userType = 'worker' }) => {
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    profileType: userType,
    bio: '',
    profileImage: '',
    wallet: '',
    verificationStatus: 'pending',
    createdAt: new Date(),
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editMode, setEditMode] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  // Fetch user profile on component mount
  useEffect(() => {
    if (auth.currentUser && isOpen) {
      fetchUserProfile();
    }
  }, [isOpen, auth.currentUser]);

  const fetchUserProfile = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      // First check if user profile exists in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        setProfileData(prev => ({
          ...prev,
          ...data,
          profileType: userType
        }));
      } else {
        // Initialize with Firebase user data
        setProfileData(prev => ({
          ...prev,
          fullName: user.displayName || '',
          email: user.email || '',
          profileType: userType,
        }));
      }

      setEmailVerified(user.emailVerified);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setMessage({ type: 'error', text: 'Failed to load profile' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user = auth.currentUser;
      if (!user) throw new Error('No user logged in');

      // Update Firebase Auth profile
      if (profileData.fullName !== user.displayName) {
        await updateProfile(user, {
          displayName: profileData.fullName,
          photoURL: profileData.profileImage || user.photoURL
        });
      }

      // Update email if changed
      if (profileData.email !== user.email) {
        await updateEmail(user, profileData.email);
        setMessage({ type: 'success', text: 'Email updated. Please verify your new email.' });
        setEmailVerified(false);
      }

      // Save to Firestore
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        ...profileData,
        uid: user.uid,
        updatedAt: new Date(),
        emailVerified: user.emailVerified,
      }, { merge: true });

      // Also update in profile-specific collection
      const profileCollectionRef = doc(db, `${userType}s`, user.uid);
      await setDoc(profileCollectionRef, {
        ...profileData,
        uid: user.uid,
        updatedAt: new Date(),
      }, { merge: true });

      setMessage({ 
        type: 'success', 
        text: `${userType.charAt(0).toUpperCase() + userType.slice(1)} profile updated successfully!` 
      });
      setEditMode(false);

      // Refresh profile data
      setTimeout(fetchUserProfile, 500);
    } catch (error) {
      console.error('Error saving profile:', error);
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to save profile' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVerificationEmail = async () => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('No user logged in');

      await user.sendEmailVerificationMessage?.() || 
        fetch('/api/send-verification-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: user.email })
        });

      setMessage({ type: 'success', text: 'Verification email sent!' });
    } catch (error) {
      console.error('Error sending verification email:', error);
      setMessage({ type: 'error', text: 'Failed to send verification email' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{userType.charAt(0).toUpperCase() + userType.slice(1)} Profile</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="modal-content">
          {!editMode ? (
            // View Mode
            <div className="profile-view">
              {profileData.profileImage && (
                <img src={profileData.profileImage} alt="Profile" className="profile-image" />
              )}
              <div className="profile-info">
                <div className="info-row">
                  <label>Name:</label>
                  <span>{profileData.fullName || 'Not set'}</span>
                </div>
                <div className="info-row">
                  <label>Email:</label>
                  <div className="email-info">
                    <span>{profileData.email || 'Not set'}</span>
                    {emailVerified ? (
                      <span className="verified-badge">✓ Verified</span>
                    ) : (
                      <button 
                        className="verify-btn" 
                        onClick={handleSendVerificationEmail}
                      >
                        Verify Email
                      </button>
                    )}
                  </div>
                </div>
                <div className="info-row">
                  <label>Phone:</label>
                  <span>{profileData.phone || 'Not set'}</span>
                </div>
                {userType === 'worker' && (
                  <>
                    <div className="info-row">
                      <label>Verification Status:</label>
                      <span className={`status ${profileData.verificationStatus}`}>
                        {profileData.verificationStatus}
                      </span>
                    </div>
                    <div className="info-row">
                      <label>Wallet Address:</label>
                      <span>{profileData.wallet || 'Not set'}</span>
                    </div>
                  </>
                )}
                {userType === 'investor' && (
                  <div className="info-row">
                    <label>Bio:</label>
                    <span>{profileData.bio || 'Not set'}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // Edit Mode
            <form onSubmit={handleSaveProfile}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={profileData.fullName}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label>Profile Image URL</label>
                <input
                  type="url"
                  name="profileImage"
                  value={profileData.profileImage}
                  onChange={handleInputChange}
                  placeholder="https://..."
                />
              </div>

              {userType === 'worker' && (
                <div className="form-group">
                  <label>Wallet Address</label>
                  <input
                    type="text"
                    name="wallet"
                    value={profileData.wallet}
                    onChange={handleInputChange}
                    placeholder="Enter your wallet address"
                  />
                </div>
              )}

              {userType === 'investor' && (
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    value={profileData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself"
                    rows="4"
                  />
                </div>
              )}

              <button
                type="submit"
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          )}
        </div>

        <div className="modal-footer">
          {!editMode && (
            <button 
              className="edit-btn"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          )}
          {editMode && (
            <button 
              className="cancel-btn"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
          from {
            transform: translateY(-50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid #eee;
        }

        .modal-header h2 {
          margin: 0;
          font-size: 24px;
          color: #333;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #666;
        }

        .close-btn:hover {
          color: #333;
        }

        .message {
          padding: 12px 16px;
          margin: 12px;
          border-radius: 6px;
          font-size: 14px;
        }

        .message.success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .message.error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        .modal-content {
          padding: 20px;
        }

        .profile-view {
          text-align: center;
        }

        .profile-image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 20px;
          border: 3px solid #007bff;
        }

        .profile-info {
          text-align: left;
        }

        .info-row {
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid #eee;
        }

        .info-row label {
          font-weight: 600;
          color: #333;
          display: block;
          margin-bottom: 4px;
        }

        .info-row span {
          color: #666;
        }

        .email-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .verified-badge {
          background: #28a745;
          color: white;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
        }

        .verify-btn {
          background: #007bff;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }

        .verify-btn:hover {
          background: #0056b3;
        }

        .status {
          padding: 4px 10px;
          border-radius: 4px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .status.verified {
          background: #d4edda;
          color: #155724;
        }

        .status.pending {
          background: #fff3cd;
          color: #856404;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          margin-bottom: 6px;
          font-weight: 600;
          color: #333;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 14px;
          font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #007bff;
          box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
        }

        .submit-btn {
          width: 100%;
          padding: 12px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 12px;
        }

        .submit-btn:hover:not(:disabled) {
          background: #0056b3;
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .modal-footer {
          padding: 16px 20px;
          border-top: 1px solid #eee;
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        }

        .edit-btn,
        .cancel-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
        }

        .edit-btn {
          background: #007bff;
          color: white;
        }

        .edit-btn:hover {
          background: #0056b3;
        }

        .cancel-btn {
          background: #6c757d;
          color: white;
        }

        .cancel-btn:hover {
          background: #545b62;
        }
      `}</style>
    </div>
  );
};

export default UserProfileModal;
