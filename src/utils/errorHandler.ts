// src/utils/errorHandler.ts
import { AxiosError } from 'axios';
import { toast } from 'react-hot-toast'; // or your toast library

export const handleApiError = (error: unknown, defaultMessage: string = 'An error occurred') => {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.message || error.message || defaultMessage;
    toast.error(message);
    return message;
  }
  
  toast.error(defaultMessage);
  return defaultMessage;
};
