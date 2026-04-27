import { useState, useEffect, useCallback } from 'react';
import api from '../api';
import useAppStore from '../stores/useAppStore';

export const useApi = () => {
  const [error, setError] = useState(null);
  const { setLoading, addNotification } = useAppStore();

  const request = useCallback(async (apiCall, options = {}) => {
    const { 
      showLoading = true, 
      successMessage, 
      errorMessage = 'An error occurred',
      silent = false 
    } = options;

    try {
      if (showLoading) {
        setLoading(true, options.loadingMessage || 'Loading...');
      }
      
      setError(null);
      const response = await apiCall();
      
      if (successMessage && !silent) {
        addNotification({
          type: 'success',
          title: 'Success',
          message: successMessage,
        });
      }
      
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || errorMessage;
      setError(errorMsg);
      
      if (!silent) {
        addNotification({
          type: 'error',
          title: 'Error',
          message: errorMsg,
        });
      }
      
      throw err;
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, [setLoading, addNotification]);

  return { request, error, setError };
};

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { request } = useApi();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await request(() => api.get(url), options);
      setData(result);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [url, request, options]);

  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [fetchData, url]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};

export const usePaginatedFetch = (url, options = {}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { request } = useApi();

  const fetchData = useCallback(async (pageNum = 1) => {
    try {
      setLoading(true);
      const result = await request(() => api.get(url, { 
        params: { ...options.params, page: pageNum } 
      }), options);
      
      setData(result.data || []);
      setTotalPages(result.totalPages || 1);
      setPage(pageNum);
    } catch (err) {
      console.error('Paginated fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [url, request, options]);

  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [fetchData, url]);

  const nextPage = useCallback(() => {
    if (page < totalPages) {
      fetchData(page + 1);
    }
  }, [page, totalPages, fetchData]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      fetchData(page - 1);
    }
  }, [page, fetchData]);

  const goToPage = useCallback((pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      fetchData(pageNum);
    }
  }, [totalPages, fetchData]);

  return {
    data,
    loading,
    page,
    totalPages,
    nextPage,
    prevPage,
    goToPage,
    refetch: () => fetchData(page),
  };
};

export default useApi;
