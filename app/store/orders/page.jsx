"use client";
import { useEffect, useState } from "react";
import Loading from "@/components/Loading";
import { useAuth } from "@clerk/nextjs";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function StoreOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { getToken } = useAuth();

  const fetchOrders = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/store/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(data.orders);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const token = await getToken();
      await axios.post(
        "/api/store/orders",
        { orderId, status },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order,
        ),
      );
      toast.success("Order status updated!");
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <Loading />;

  return (
    <>
      <h1 className="text-2xl text-slate-500 dark:text-muted-foreground mb-5">
        Store{" "}
        <span className="text-slate-800 dark:text-foreground font-medium">
          Orders
        </span>
      </h1>

      {orders.length === 0 ? (
        <p className="text-muted-foreground">No orders found</p>
      ) : (
        <div className="overflow-x-auto max-w-4xl rounded-md border border-slate-200 dark:border-border/60 bg-background">
          <table className="w-full text-sm text-left text-slate-600 dark:text-muted-foreground">
            <thead className="bg-slate-50 dark:bg-muted text-xs uppercase">
              <tr>
                {[
                  "Sr. No.",
                  "Customer",
                  "Total",
                  "Payment",
                  "Coupon",
                  "Status",
                  "Date",
                ].map((h, i) => (
                  <th key={i} className="px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-border/60">
              {orders.map((order, index) => (
                <tr
                  key={order.id}
                  onClick={() => {
                    setSelectedOrder(order);
                    setIsModalOpen(true);
                  }}
                  className="cursor-pointer hover:bg-slate-50 dark:hover:bg-muted/50"
                >
                  <td className="pl-6 text-brand-accent">{index + 1}</td>
                  <td className="px-4 py-3">{order.user?.name}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-foreground">
                    ${order.total}
                  </td>
                  <td className="px-4 py-3">{order.paymentMethod}</td>
                  <td className="px-4 py-3">
                    {order.isCouponUsed ? (
                      <span className="bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 text-xs px-2 py-1 rounded-full">
                        {order.coupon?.code}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td
                    className="px-4 py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value)
                      }
                      className="
                        rounded-md border border-slate-300 dark:border-border
                        bg-background text-sm
                        focus:ring-2 focus:ring-brand-accent/30
                      "
                    >
                      <option value="ORDER_PLACED">ORDER_PLACED</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Dialog */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4 text-sm text-muted-foreground">
              <Section title="Customer">
                <p>Name: {selectedOrder.user?.name}</p>
                <p>Email: {selectedOrder.user?.email}</p>
                <p>Phone: {selectedOrder.address?.phone}</p>
                <p>
                  Address:{" "}
                  {`${selectedOrder.address?.street}, ${selectedOrder.address?.city}, ${selectedOrder.address?.state}, ${selectedOrder.address?.zip}, ${selectedOrder.address?.country}`}
                </p>
              </Section>

              <Section title="Products">
                {selectedOrder.orderItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 border border-border/60 rounded p-2"
                  >
                    <img
                      src={
                        item.product.images?.[0].src || item.product.images?.[0]
                      }
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div>
                      <p className="text-foreground">{item.product?.name}</p>
                      <p>Qty: {item.quantity}</p>
                      <p>Price: ${item.price}</p>
                    </div>
                  </div>
                ))}
              </Section>

              <Section title="Payment">
                <p>Method: {selectedOrder.paymentMethod}</p>
                <p>Paid: {selectedOrder.isPaid ? "Yes" : "No"}</p>
                {selectedOrder.isCouponUsed && (
                  <p>
                    Coupon: {selectedOrder.coupon.code} (
                    {selectedOrder.coupon.discount}%)
                  </p>
                )}
                <p>Status: {selectedOrder.status}</p>
              </Section>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
