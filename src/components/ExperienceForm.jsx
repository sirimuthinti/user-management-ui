import React, { useState } from 'react';

const ExperienceForm = ({ profile, saveProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [experiences, setExperiences] = useState(profile.experience?.experiences || [
    { domain: 'Technology', subDomain: 'MERN Stack', experience: 'Select an option' },
    { domain: '', subDomain: '', experience: '' }
  ]);
  const [linkedIn, setLinkedIn] = useState(profile.experience?.linkedIn || 'linkedin.com/in/mrbean');
  const [resume, setResume] = useState(profile.experience?.resume || 'myresume.pdf');

  const handleSave = () => {
    saveProfile({ ...profile, experience: { experiences, linkedIn, resume } });
    setIsEditing(false);
  };

  const updateExperience = (index, field, value) => {
    const newExperiences = [...experiences];
    newExperiences[index][field] = value;
    setExperiences(newExperiences);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4">Work Experience</h2>
      {experiences.map((exp, index) => (
        <div key={index} className="mb-6 p-4 border rounded">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Domain</label>
              <input
                type="text"
                value={exp.domain}
                onChange={(e) => updateExperience(index, 'domain', e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded"
                placeholder="e.g. Technology"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Sub-domain</label>
              <input
                type="text"
                value={exp.subDomain}
                onChange={(e) => updateExperience(index, 'subDomain', e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded"
                placeholder="e.g. MERN Stack"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Experience</label>
              <select
                value={exp.experience}
                onChange={(e) => updateExperience(index, 'experience', e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded"
              >
                <option>Select an option</option>
                <option>1-2 years</option>
                <option>3-5 years</option>
                <option>5+ years</option>
              </select>
            </div>
          </div>
        </div>
      ))}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">LinkedIn</label>
          <input
            type="text"
            value={linkedIn}
            onChange={(e) => setLinkedIn(e.target.value)}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="Profile URL"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Resume</label>
          <div className="flex items-center">
            <span className="flex-1 p-2 border rounded-l">{resume}</span>
            <button className="p-2 bg-gray-200 border border-l-0 rounded-r">View</button>
          </div>
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <button onClick={() => setIsEditing(!isEditing)} className="text-purple-600 mr-4">✏️</button>
        {isEditing && (
          <button onClick={handleSave} className="bg-purple-600 text-white px-4 py-2 rounded">Save</button>
        )}
      </div>
    </div>
  );
};

export default ExperienceForm;
