// components/booking/OrderSummary.tsx

import React from "react";

interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

const OrderSummary: React.FC<{ bookingDetails: BookingDetails }> = ({ bookingDetails }) => {
  const grandTotal = bookingDetails.price + bookingDetails.bookingFee;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Review Order Details</h2>

      {/* Property Info */}
      <div className="flex items-center">
        <img
          src="https://example.com/property.jpg"
          alt="Property"
          className="w-32 h-32 object-cover rounded-md"
        />
        <div className="ml-4">
          <h3 className="text-lg font-semibold">{bookingDetails.propertyName}</h3>
          <p className="text-sm text-gray-500">4.76 (345 reviews)</p>
          <p className="text-sm text-gray-500">
            {bookingDetails.startDate} • {bookingDetails.totalNights} Nights
          </p>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm">
          <span>Booking Fee</span>
          <span>${bookingDetails.bookingFee}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${bookingDetails.price}</span>
        </div>
        <div className="flex justify-between text-sm font-semibold">
          <span>Grand Total</span>
          <span>${grandTotal}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
