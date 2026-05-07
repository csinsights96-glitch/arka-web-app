// My Profile Page
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/api';
import { toast } from 'react-toastify';
import './Pages.css';

const MyProfile = () => {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    bio: '',
    department: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        bio: user.bio || '',
        department: user.department || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await userService.updateProfile(formData);
      toast.success('Profile updated successfully!');
      setEditMode(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="container mt-4"><p>Loading profile...</p></div>;

  return (
    <div className="my-profile-page">
      <div className="container">
        <h1>My Profile</h1>

        <div className="profile-container">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                {user.profileImage ? (
                  <img src={user.profileImage} alt={user.firstName} />
                ) : (
                  <div className="avatar-placeholder">{user.firstName?.charAt(0)}</div>
                )}
              </div>
              <div className="profile-title">
                <h2>{user.firstName} {user.lastName}</h2>
                <p>{user.email}</p>
                <p className="phone">{user.phoneNumber}</p>
              </div>
            </div>

            {!editMode && (
              <div className="profile-info">
                <div className="info-item">
                  <strong>Department:</strong>
                  <p>{user.department || 'Not specified'}</p>
                </div>
                <div className="info-item">
                  <strong>Bio:</strong>
                  <p>{user.bio || 'No bio added'}</p>
                </div>
                <div className="info-item">
                  <strong>Rating:</strong>
                  <p>⭐ {user.rating || 0} ({user.totalReviews || 0} reviews)</p>
                </div>
              </div>
            )}

            {editMode && (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Engineering, Sales, etc."
                  />
                </div>

                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell others about yourself..."
                    rows="4"
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {!editMode && (
              <button onClick={() => setEditMode(true)} className="btn btn-primary">
                Edit Profile
              </button>
            )}
          </div>

          {/* Statistics */}
          <div className="profile-stats">
            <div className="stat-card">
              <h3>{user.productsPosted || 0}</h3>
              <p>Products Posted</p>
            </div>
            <div className="stat-card">
              <h3>{user.productsSold || 0}</h3>
              <p>Sold</p>
            </div>
            <div className="stat-card">
              <h3>{user.productsBought || 0}</h3>
              <p>Bought</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
