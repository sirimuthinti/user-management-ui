import React from 'react';

const ProfileCard = ({ profile }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex items-center">
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
        👤
      </div>
      <div>
        <h2 className="text-xl font-bold">{profile.name}</h2>
        <p className="text-gray-600">{profile.email}</p>
        <p className="text-gray-600">{profile.phone}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
