import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

const BookingPage = () => {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center">Booking Page</h1>
      <div className="max-w-4xl mx-auto space-y-6">
        <BookingForm />
        <OrderSummary />
        <CancellationPolicy />
      </div>
    </div>
  );
};

export default BookingPage;
