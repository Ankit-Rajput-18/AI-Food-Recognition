import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { getFoodImage } from '../utils/foodImages';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaSave, FaTimes, FaCamera } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const { user, login } = useContext(AuthContext);
  const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=FF6B35&color=fff`;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 987 654 3210',
    location: 'Mumbai, India',
    bio: 'Food lover and home chef passionate about exploring new recipes!',
    favoritesCuisine: 'North Indian'
  });

  const savedRecipes = [
    { name: 'Paneer Tikka' },
    { name: 'Dal Makhani' },
    { name: 'Masala Dosa' },
    { name: 'Chole Bhature' }
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = () => {
    login({ ...user, name: formData.name, email: formData.email });
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '+91 987 654 3210',
      location: 'Mumbai, India',
      bio: 'Food lover and home chef passionate about exploring new recipes!',
      favoritesCuisine: 'North Indian'
    });
    setIsEditing(false);
  };

  const handleAvatarChange = () => toast.info('Avatar upload feature coming soon!');

  return (
    <div className="profilex">
      <div className="container">

        {/* Cover */}
        <div className="px-cover" />

        {/* Header */}
        <div className="px-header">
          <div className="px-left">
            <div className="px-avatar-wrap">
              <img src={avatar} className="px-avatar" alt={formData.name || 'User'} />
              <button className="px-avatar-btn" onClick={handleAvatarChange}><FaCamera/></button>
            </div>
            <div>
              <h1>{formData.name || 'User'}</h1>
              <p>{formData.email}</p>
            </div>
          </div>
          <div className="px-right">
            {!isEditing ? (
              <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                <FaEdit/> Edit Profile
              </button>
            ) : (
              <div className="px-edit-actions">
                <button className="btn btn-outline btn-sm" onClick={handleCancel}><FaTimes/> Cancel</button>
                <button className="btn btn-primary btn-sm" onClick={handleSave}><FaSave/> Save</button>
              </div>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="px-grid">

          <div className="px-col">
            <div className="px-card">
              <div className="px-card-head"><h2>Profile Information</h2></div>
              <div className="px-form">
                <div className="px-field">
                  <label><FaUser/> Full Name</label>
                  {isEditing ? (
                    <input name="name" value={formData.name} onChange={handleChange} className="form-input" />
                  ) : (<p>{formData.name}</p>)}
                </div>
                <div className="px-field">
                  <label><FaEnvelope/> Email</label>
                  {isEditing ? (
                    <input name="email" value={formData.email} onChange={handleChange} className="form-input" />
                  ) : (<p>{formData.email}</p>)}
                </div>
                <div className="px-field">
                  <label><FaPhone/> Phone</label>
                  {isEditing ? (
                    <input name="phone" value={formData.phone} onChange={handleChange} className="form-input" />
                  ) : (<p>{formData.phone}</p>)}
                </div>
                <div className="px-field">
                  <label><FaMapMarkerAlt/> Location</label>
                  {isEditing ? (
                    <input name="location" value={formData.location} onChange={handleChange} className="form-input" />
                  ) : (<p>{formData.location}</p>)}
                </div>
                <div className="px-field">
                  <label>Bio</label>
                  {isEditing ? (
                    <textarea name="bio" rows="3" value={formData.bio} onChange={handleChange} className="form-input" />
                  ) : (<p>{formData.bio}</p>)}
                </div>
                <div className="px-field">
                  <label>Favorite Cuisine</label>
                  {isEditing ? (
                    <select name="favoritesCuisine" value={formData.favoritesCuisine} onChange={handleChange} className="form-input">
                      <option value="North Indian">North Indian</option>
                      <option value="South Indian">South Indian</option>
                      <option value="Chinese">Chinese</option>
                      <option value="Italian">Italian</option>
                      <option value="Mexican">Mexican</option>
                      <option value="Continental">Continental</option>
                    </select>
                  ) : (<p>{formData.favoritesCuisine}</p>)}
                </div>
              </div>
            </div>
          </div>

          <div className="px-col">
            <div className="px-card">
              <div className="px-card-head"><h2>Saved Recipes</h2></div>
              <div className="px-saved-grid">
                {savedRecipes.map((r, i) => (
                  <div key={i} className="px-saved">
                    <img src={getFoodImage(r.name)} alt={r.name} />
                    <p>{r.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
