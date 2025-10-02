import { Toaster } from 'react-hot-toast';

const CustomToaster = () => {
  return (
    <div>
      <Toaster
        position="top-right"
        toastOptions={{
          // Define default options
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          // Customize for specific types
          success: {
            duration: 3000,
            style: {
              background: '#10b981',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
    </div>
  )
}

export default CustomToaster;
