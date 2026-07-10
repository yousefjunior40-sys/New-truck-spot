import { useParams, Link } from 'react-router-dom';
import { Check, ChefHat, Truck, Package, MapPin, Phone, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useApp } from '@/contexts/AppContext';
import type { OrderStatus } from '@/types';

const STATUS_STEPS: { id: OrderStatus; label: string; emoji: string }[] = [
  { id: 'pending', label: 'Confirmed', emoji: '✅' },
  { id: 'accepted', label: 'Accepted', emoji: '👍' },
  { id: 'preparing', label: 'Preparing', emoji: '👨‍🍳' },
  { id: 'ready', label: 'Ready', emoji: '📦' },
  { id: 'out_for_delivery', label: 'On the Way', emoji: '🚚' },
  { id: 'delivered', label: 'Delivered', emoji: '🎉' },
];

const STATUS_INDEX: Record<OrderStatus, number> = {
  pending: 0,
  accepted: 1,
  preparing: 2,
  ready: 3,
  out_for_delivery: 4,
  delivered: 5,
  cancelled: -1,
};

const STATUS_MESSAGES: Record<OrderStatus, { title: string; subtitle: string }> = {
  pending: { title: 'Order received!', subtitle: 'Waiting for the vendor to accept.' },
  accepted: { title: 'Order accepted!', subtitle: 'The vendor is getting ready to cook.' },
  preparing: { title: 'Your food is being prepared', subtitle: `Estimated: 15-25 min` },
  ready: { title: 'Order is ready!', subtitle: 'Your food is packed and waiting for pickup.' },
  out_for_delivery: { title: 'On the way! 🚚', subtitle: 'Your order is heading to you.' },
  delivered: { title: 'Delivered! Enjoy! 🎉', subtitle: 'We hope you loved it. Leave a review!' },
  cancelled: { title: 'Order cancelled', subtitle: 'This order was cancelled.' },
};

const OrderTracking = () => {
  const { id } = useParams();
  const { getOrder, getTruck, getUserById } = useApp();

  const order = id ? getOrder(id) : undefined;
  const truck = order ? getTruck(order.truckId) : undefined;
  const driver = order?.assignedDriverId ? getUserById(order.assignedDriverId) : undefined;

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-4xl mb-4">📦</p>
          <h1 className="font-display text-2xl font-bold mb-2">Order not found</h1>
          <Link to="/orders" className="text-accent hover:underline">View all orders</Link>
        </div>
      </div>
    );
  }

  const currentIndex = STATUS_INDEX[order.status];
  const isCancelled = order.status === 'cancelled';
  const msg = STATUS_MESSAGES[order.status];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link to="/orders" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> My Orders
        </Link>
        <h1 className="font-display text-3xl font-bold mb-1">Order Tracking</h1>
        <p className="text-muted-foreground mb-8 text-sm">{order.id}</p>

        {/* Status Card */}
        <div className="bg-card rounded-xl shadow-card p-6 mb-6">
          {!isCancelled ? (
            <>
              {/* Stepper */}
              <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2">
                {STATUS_STEPS.map((step, i) => (
                  <div key={step.id} className="flex flex-col items-center flex-1 relative min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-2 transition-all duration-500 ${
                        i <= currentIndex
                          ? 'bg-accent text-accent-foreground shadow-md scale-110'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {step.emoji}
                    </div>
                    <span className={`text-[10px] font-medium text-center leading-tight ${i <= currentIndex ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {step.label}
                    </span>
                    {i < STATUS_STEPS.length - 1 && (
                      <div
                        className={`absolute top-5 left-[55%] w-[90%] h-0.5 transition-colors duration-500 ${
                          i < currentIndex ? 'bg-accent' : 'bg-muted'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Status message */}
              <div className="text-center p-5 bg-accent/5 rounded-xl">
                <p className="text-3xl mb-2">{STATUS_STEPS[currentIndex]?.emoji ?? '📦'}</p>
                <h3 className="font-display font-bold text-lg">{msg.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{msg.subtitle}</p>
                {order.estimatedTime && order.status === 'preparing' && (
                  <p className="text-xs text-muted-foreground mt-2">⏱ {order.estimatedTime}</p>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <p className="text-4xl mb-3">❌</p>
              <h3 className="font-display font-bold text-lg">Order Cancelled</h3>
              <p className="text-sm text-muted-foreground mt-1">This order was cancelled.</p>
            </div>
          )}
        </div>

        {/* Order Details */}
        <div className="bg-card rounded-xl shadow-soft p-5 mb-6">
          <h2 className="font-semibold mb-4">Order Details</h2>
          <div className="space-y-2 mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.quantity}× {item.name}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-3 space-y-1">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Delivery</span><span>${order.deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold pt-1 border-t border-border text-sm">
              <span>Total</span><span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Truck info */}
        {truck && (
          <div className="bg-card rounded-xl shadow-soft p-4 mb-4 flex items-center gap-4">
            <img src={truck.image} alt={truck.name} className="w-14 h-14 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-semibold text-sm">{truck.name}</p>
              <p className="text-xs text-muted-foreground">{truck.location}</p>
            </div>
            {truck.phone && (
              <a href={`tel:${truck.phone}`} className="p-2 rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition-colors">
                <Phone className="h-4 w-4" />
              </a>
            )}
          </div>
        )}

        {/* Delivery address */}
        <div className="bg-card rounded-xl shadow-soft p-4 flex items-start gap-3">
          <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">Delivery Address</p>
            <p className="text-xs text-muted-foreground mt-0.5">{order.deliveryAddress}</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderTracking;
