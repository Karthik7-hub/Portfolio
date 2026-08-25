import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockProfile } from '../data/profile';
import { mockProjects } from '../data/projects';
import { mockExperience } from '../data/experience';
import { mockSkillSpecimens } from '../data/skills';
import { mockExperiments } from '../data/experiments';
import { mockWriting } from '../data/writing';

const PortfolioContext = createContext({
  profile: mockProfile,
  projects: mockProjects,
  experience: mockExperience,
  skills: mockSkillSpecimens,
  lab: mockExperiments,
  writing: mockWriting,
  isLive: false,
  loading: true,
  error: null,
  retryFetch: () => {}
});

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState({
    profile: mockProfile,
    projects: mockProjects,
    experience: mockExperience,
    skills: mockSkillSpecimens,
    lab: mockExperiments,
    writing: mockWriting,
    isLive: false,
    loading: true,
    error: null
  });

  const fetchLivePortfolio = useCallback(async () => {
    setData((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const apiBase = (import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '');
      const res = await fetch(`${apiBase}/api/portfolio`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      
      if (json.success && json.data) {
        setData({
          profile: json.data.profile || mockProfile,
          projects: json.data.projects?.length ? json.data.projects : mockProjects,
          experience: json.data.experience?.roles?.length ? json.data.experience : mockExperience,
          skills: json.data.skills?.length ? json.data.skills : mockSkillSpecimens,
          lab: json.data.lab?.volumes?.length ? json.data.lab : mockExperiments,
          writing: json.data.writing?.articles?.length ? json.data.writing : mockWriting,
          isLive: true,
          loading: false,
          error: null
        });
        console.log('[PortfolioContext] Synchronized with live MongoDB Atlas API.');
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (err) {
      console.log('[PortfolioContext] Backend error or offline:', err.message);
      setData((prev) => ({
        ...prev,
        isLive: false,
        loading: false,
        error: err.message
      }));
    }
  }, []);

  useEffect(() => {
    fetchLivePortfolio();
  }, [fetchLivePortfolio]);

  const value = {
    ...data,
    retryFetch: fetchLivePortfolio
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
