import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h2>
          <Link to="/login" className="btn-primary">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Welcome back, {user.name}!
                </h1>
                <p className="text-gray-600">
                  You are logged in as a <span className="font-semibold capitalize">{user.role}</span>
                  {user.location && ` in ${user.location}`}
                </p>
              </div>
              {user.profilePicture && (
                <img 
                  src={user.profilePicture} 
                  alt="Profile" 
                  className="w-16 h-16 rounded-full"
                />
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {user.role === 'client' ? (
              <>
                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">💼</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Post a Project</h3>
                  <p className="text-gray-600 mb-4">Find the perfect freelancer for your next project</p>
                  <Link to="/create-project" className="btn-primary inline-block w-full text-center">
                    Get Started
                  </Link>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">👥</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Find Talent</h3>
                  <p className="text-gray-600 mb-4">Browse through skilled professionals</p>
                  <Link to="/freelancers" className="btn-secondary inline-block w-full text-center">
                    Browse
                  </Link>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">My Projects</h3>
                  <p className="text-gray-600 mb-4">Manage your ongoing projects</p>
                  <Link to="/my-projects" className="btn-secondary inline-block w-full text-center">
                    View
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Find Work</h3>
                  <p className="text-gray-600 mb-4">Browse available projects that match your skills</p>
                  <Link to="/projects" className="btn-primary inline-block w-full text-center">
                    Browse Jobs
                  </Link>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">👤</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">My Profile</h3>
                  <p className="text-gray-600 mb-4">Update your skills and portfolio</p>
                  <Link to="/profile" className="btn-secondary inline-block w-full text-center">
                    Edit Profile
                  </Link>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">My Proposals</h3>
                  <p className="text-gray-600 mb-4">Track your job applications</p>
                  <Link to="/proposals" className="btn-secondary inline-block w-full text-center">
                    View
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No activity yet</h3>
              <p className="text-gray-600 mb-4">Get started by exploring the platform</p>
              {user.role === 'client' ? (
                <Link to="/create-project" className="btn-primary">
                  Post Your First Project
                </Link>
              ) : (
                <Link to="/projects" className="btn-primary">
                  Find Your First Job
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;