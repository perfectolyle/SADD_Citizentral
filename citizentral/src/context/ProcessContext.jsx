import { createContext, useState, useEffect } from 'react';
import api from '../lib/api';

// eslint-disable-next-line react-refresh/only-export-components
export const ProcessContext = createContext();

export function ProcessProvider({ children }) {
  const [activeRequest, setActiveRequest] = useState(() => {
    const stored = localStorage.getItem('citizentral_request');
    return stored ? JSON.parse(stored) : null;
  });

  const [inbox, setInbox] = useState([]);
  const [allRequests, setAllRequests] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    localStorage.setItem('citizentral_request', JSON.stringify(activeRequest));
  }, [activeRequest]);

  // Fetch initial data
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        console.error('Failed to fetch services', err);
      }
    };
    fetchServices();
  }, []);

  const refreshRequests = async (role) => {
    try {
      if (role === 'citizen') {
        const res = await api.get('/my-requests');
        setAllRequests(res.data);
      } else {
        const res = await api.get('/admin/requests');
        setAllRequests(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch requests', err);
    }
  };

  const startServiceRequest = async (serviceData) => {
    try {
      const res = await api.post('/requests', {
        service_type_id: serviceData.id,
        data: {}
      });
      
      if (res.data.success) {
        setActiveRequest({
          ...res.data.request,
          service: serviceData.name,
          fee: serviceData.fee,
          step: 1, // 1: form, 2: upload, 3: payment, 4: complete
        });
        await refreshRequests('citizen');
      }
    } catch (err) {
      console.error('Failed to start request', err);
    }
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

  /**
   * ERD: Payment_Records
   * Creates a payment record in the database for the active request.
   */
  const createPayment = async (paymentMethod, amountPaid) => {
    if (!activeRequest?.id) return { success: false };

    try {
      const res = await api.post(`/requests/${activeRequest.id}/payment`, {
        amount_paid: amountPaid,
        payment_method: paymentMethod,
      });
      return res.data;
    } catch (err) {
      console.error('Failed to create payment', err);
      return { success: false, message: err.response?.data?.message || 'Payment failed.' };
    }
  };

  const completeRequest = async () => {
    try {
      const message = {
        id: Date.now(),
        title: `${activeRequest?.service || 'Request'} Completed`,
        body: `Your request ${activeRequest?.id} has been submitted successfully and is now pending review.`,
        date: new Date().toISOString(),
        read: false
      };
      setInbox(prev => [message, ...prev]);
      setActiveRequest(null);
      await refreshRequests('citizen');
    } catch (err) {
      console.error('Failed to complete request', err);
    }
  };

  const uploadDocument = async (requestId, file, label) => {
    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('label', label);

      const res = await api.post(`/requests/${requestId}/documents`, formData);
      return res.data;
    } catch (err) {
      console.error('Failed to upload document', err);
      return { success: false };
    }
  };

  const markMessageRead = (id) => {
    setInbox(prev => prev.map(msg => msg.id === id ? { ...msg, read: true } : msg));
  };

  const updateRequestStatus = async (id, newStatus, feedback = '') => {
    try {
      await api.put(`/admin/requests/${id}/status`, { status: newStatus, feedback });
      await refreshRequests('admin');
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  /** USE CASE: Cancel Request (Citizen) */
  const cancelRequest = async (id) => {
    try {
      const res = await api.put(`/requests/${id}/cancel`);
      await refreshRequests('citizen');
      return res.data;
    } catch (err) {
      console.error('Failed to cancel request', err);
      return { success: false, message: err.response?.data?.message || 'Cancel failed.' };
    }
  };

  /** USE CASE: Verify Documents (Staff) */
  const verifyDocument = async (docId, isVerified, isRejected = false, rejectionReason = null) => {
    try {
      const payload = {
        is_verified: isVerified,
        is_rejected: isRejected,
        rejection_reason: rejectionReason
      };
        
      const res = await api.put(`/admin/documents/${docId}/verify`, payload);
      await refreshRequests('admin');
      return res.data;
    } catch (err) {
      console.error('Failed to verify document', err);
      return { success: false };
    }
  };

  /** USE CASE: Generate Fee Assessment (Staff) */
  const fetchFeeAssessment = async (requestId) => {
    try {
      const res = await api.get(`/admin/requests/${requestId}/fee-assessment`);
      return res.data;
    } catch (err) {
      console.error('Failed to fetch fee assessment', err);
      return null;
    }
  };

  /** USE CASE: Monitor System (Admin) */
  const fetchSystemStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      return res.data;
    } catch (err) {
      console.error('Failed to fetch system stats', err);
      return null;
    }
  };

  /** USE CASE: Maintain Database / Manage Roles (Admin) */
  const fetchAllUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      return res.data;
    } catch (err) {
      console.error('Failed to fetch users', err);
      return [];
    }
  };

  const updateUserRole = async (userId, role, deptId = null) => {
    try {
      const res = await api.put(`/admin/users/${userId}/role`, { role, dept_id: deptId });
      return res.data;
    } catch (err) {
      console.error('Failed to update user role', err);
      return { success: false };
    }
  };

  return (
    <ProcessContext.Provider value={{
      activeRequest,
      inbox,
      allRequests,
      services,
      startServiceRequest,
      updateRequestData,
      advanceStep,
      completeRequest,
      createPayment,
      cancelRequest,
      verifyDocument,
      fetchFeeAssessment,
      fetchSystemStats,
      fetchAllUsers,
      updateUserRole,
      markMessageRead,
      updateRequestStatus,
      refreshRequests,
      uploadDocument
    }}>
      {children}
    </ProcessContext.Provider>
  );
}


