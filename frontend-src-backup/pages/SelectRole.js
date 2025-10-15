import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const SelectRole = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleRoleSelect = async (e) => {
    e.preventDefault();
    if (!selectedRole || !location) {
      setError('Please select a role and enter your location');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = searchParams.get('token');
      const user = JSON.parse(searchParams.get('user'));

      // Update user with selected role and location
      const response = await axios.put(
        'http://localhost:5000/api/auth/update-profile',
        {
          role: selectedRole,
          location: location,
          skills: selectedRole === 'freelancer' ? skills.split(',').map(skill => skill.trim()) : []
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Update user in localStorage
      const updatedUser = {
        ...user,
        role: selectedRole,
        location: location,
        skills: selectedRole === 'freelancer' ? skills.split(',').map(skill => skill.trim()) : [],
        isProfileComplete: true
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      localStorage.setItem('token', token);

      // Redirect to dashboard
      navigate('/dashboard');

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
          </div>
          <h1 className="mt-6 text-3xl font-bold text-gray-900">Complete Your Profile</h1>
          <p className="mt-2 text-gray-600">Tell us how you'd like to use GigConnect</p>
        </div>

        {error && (
          <div className="alert-error mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleRoleSelect} className="space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              I want to:
            </label>
            <div className="space-y-3">
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedRole === 'client' 
                    ? 'border-black bg-black text-white' 
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
                onClick={() => setSelectedRole('client')}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedRole === 'client' ? 'border-white' : 'border-gray-300'
                  }`}>
                    {selectedRole === 'client' && <div className="w-3 h-3 bg-white rounded-full"></div>}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Hire Talent</div>
                    <div className="text-sm opacity-80">Find and hire skilled professionals</div>
                  </div>
                </div>
              </div>

              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedRole === 'freelancer' 
                    ? 'border-black bg-black text-white' 
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
                onClick={() => setSelectedRole('freelancer')}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedRole === 'freelancer' ? 'border-white' : 'border-gray-300'
                  }`}>
                    {selectedRole === 'freelancer' && <div className="w-3 h-3 bg-white rounded-full"></div>}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Offer Services</div>
                    <div className="text-sm opacity-80">Showcase your skills and find work</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location Input */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Your Location *
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="form-input"
              placeholder="Enter your city and country"
              required
            />
          </div>

          {/* Skills Input (only for freelancers) */}
          {selectedRole === 'freelancer' && (
            <div>
              <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
                Your Skills
              </label>
              <input
                id="skills"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="form-input"
                placeholder="e.g., Web Development, Graphic Design, Writing"
              />
              <p className="mt-1 text-xs text-gray-500">Separate skills with commas</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !selectedRole || !location}
            className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Completing Profile...' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SelectRole;