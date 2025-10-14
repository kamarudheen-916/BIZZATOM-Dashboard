import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { UpiManagementModal } from '@/modals/vendorModals/UpiManagementModal';

interface PaymentMethodsTabProps {
  vendorId: string;
}

export const PaymentMethodsTab: React.FC<PaymentMethodsTabProps> = ({ vendorId }) => {
  const [showUpiModal, setShowUpiModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
      </div>

      {/* UPI Section */}
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-orange-100 rounded-lg">
            <CreditCard className="text-orange-600" size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">UPI Payment Methods</h4>
            <p className="text-sm text-gray-600 mb-4">
              Manage UPI IDs for receiving payments from customers
            </p>
            <button
              onClick={() => setShowUpiModal(true)}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Manage UPI IDs
            </button>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Payment Information</h4>
        <ul className="space-y-1 text-sm text-blue-800">
          <li>• Vendors can add multiple UPI IDs for payment flexibility</li>
          <li>• All UPI IDs are securely stored and encrypted</li>
          <li>• You can set a primary UPI ID for default transactions</li>
          <li>• Update or remove UPI IDs anytime from the management interface</li>
        </ul>
      </div>

      {/* Future Payment Methods Placeholder */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <p className="text-gray-500">Additional payment methods coming soon</p>
        <p className="text-sm text-gray-400 mt-1">Bank accounts, cards, and more</p>
      </div>

      {/* UPI Management Modal */}
      <UpiManagementModal
        isOpen={showUpiModal}
        vendorId={vendorId}
        onClose={() => setShowUpiModal(false)}
      />
    </div>
  );
};
