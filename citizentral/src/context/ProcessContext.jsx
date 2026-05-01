/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';

export const ProcessContext = createContext();

const initialMockRequests = [
  {
    id: 'SR-1714000000001',
    service: 'Business Permit',
    status: 'Pending',
    priority: 'Medium',
    citizenName: 'Maria Santos',
    date: new Date(Date.now() - 3 * 3600000).toISOString(), // 3 hours ago
    data: {
      businessName: 'Santos Sari-Sari Store',
      address: '123 Rizal Ave',
    }
  },
  {
    id: 'SR-1714000000002',
    service: 'Passport Renewal',
    status: 'Pending',
    priority: 'Low',
    citizenName: 'Juan Dela Cruz',
    date: new Date(Date.now() - 2 * 3600000).toISOString(), // 2 hours ago
    data: {
      passportNumber: 'P1234567A',
    }
  },
  {
    id: 'SR-1714000000003',
    service: 'Unified ID (UMID)',
    status: 'Pending',
    priority: 'High Risk',
    citizenName: 'Ricardo Garcia',
    date: new Date(Date.now() - 5 * 3600000).toISOString(), // 5 hours ago
    data: {
      reason: 'Lost ID',
    }
  }
];

export function ProcessProvider({ children }) {
  const [activeRequest, setActiveRequest] = useState(() => {
    const stored = localStorage.getItem('citizentral_request');
    return stored ? JSON.parse(stored) : null;
  });

  const [inbox, setInbox] = useState(() => {
    const stored = localStorage.getItem('citizentral_inbox');
    return stored ? JSON.parse(stored) : [];
  });

  const [allRequests, setAllRequests] = useState(() => {
    const stored = localStorage.getItem('citizentral_all_requests');
    return stored ? JSON.parse(stored) : initialMockRequests;
  });

  useEffect(() => {
    localStorage.setItem('citizentral_request', JSON.stringify(activeRequest));
  }, [activeRequest]);

  useEffect(() => {
    localStorage.setItem('citizentral_inbox', JSON.stringify(inbox));
  }, [inbox]);

  useEffect(() => {
    localStorage.setItem('citizentral_all_requests', JSON.stringify(allRequests));
  }, [allRequests]);

  const startServiceRequest = (serviceData) => {
    setActiveRequest({
      id: `SR-${Date.now()}`,
      service: serviceData.name,
      step: 1, // 1: form, 2: upload, 3: payment, 4: complete
      status: 'In Progress',
      data: {}
    });
  };

  const updateRequestData = (newData) => {
    setActiveRequest(prev => ({
      ...prev,
      data: { ...prev.data, ...newData }
    }));
  };

  const advanceStep = () => {
    setActiveRequest(prev => ({
      ...prev,
      step: prev.step + 1
    }));
  };

  const completeRequest = () => {
    const currentUser = JSON.parse(localStorage.getItem('citizentral_user') || '{}');
    
    // Add to global requests for admin
    const newRequestEntry = {
      ...activeRequest,
      status: 'Pending', // Resets from 'In Progress' to 'Pending' for admin review
      priority: 'Medium', // default priority
      citizenName: currentUser.name || 'Anonymous User',
      date: new Date().toISOString()
    };
    setAllRequests(prev => [newRequestEntry, ...prev]);

    // Move to inbox as a receipt
    const message = {
      id: Date.now(),
      title: `${activeRequest.service} Completed`,
      body: `Your request ${activeRequest.id} has been submitted successfully and is now pending review.`,
      date: new Date().toISOString(),
      read: false
    };
    setInbox(prev => [message, ...prev]);
    setActiveRequest(null); // Clear active
  };

  const markMessageRead = (id) => {
    setInbox(prev => prev.map(msg => msg.id === id ? { ...msg, read: true } : msg));
  };

  const updateRequestStatus = (id, newStatus, feedback = '') => {
    setAllRequests(prev => 
      prev.map(req => req.id === id ? { ...req, status: newStatus } : req)
    );

    // If an action was taken, notify the user
    // In a real app we'd map this to the specific user's inbox
    const request = allRequests.find(req => req.id === id);
    if (request) {
      const message = {
        id: Date.now(),
        title: `Request ${newStatus}: ${request.service}`,
        body: `Your request ${request.id} has been ${newStatus.toLowerCase()}. ${feedback}`,
        date: new Date().toISOString(),
        read: false
      };
      setInbox(prev => [message, ...prev]);
    }
  };

  return (
    <ProcessContext.Provider value={{
      activeRequest,
      inbox,
      allRequests,
      startServiceRequest,
      updateRequestData,
      advanceStep,
      completeRequest,
      markMessageRead,
      updateRequestStatus
    }}>
      {children}
    </ProcessContext.Provider>
  );
}
