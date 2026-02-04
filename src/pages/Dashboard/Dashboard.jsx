// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { month: "Jan", users: 400, revenue: 2400 },
//   { month: "Feb", users: 600, revenue: 3200 },
//   { month: "Mar", users: 800, revenue: 4100 },
//   { month: "Apr", users: 700, revenue: 3800 },
//   { month: "May", users: 900, revenue: 4700 },
// ];

// export default function Dashboard() {
//     console.log("🔁 Dashboard component rendered");
//   return (
//     <div className="flex-1 p-6 bg-gray-100 min-h-screen">
//       {/* Header */}
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

//       {/* Widgets */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500 text-sm">Users</h3>
//           <p className="text-3xl font-bold">2,400</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500 text-sm">Revenue</h3>
//           <p className="text-3xl font-bold">₹1,20,000</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500 text-sm">Orders</h3>
//           <p className="text-3xl font-bold">1,320</p>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Line Chart */}
//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="font-semibold mb-4">User Growth</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={data}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Line
//                 type="monotone"
//                 dataKey="users"
//                 stroke="#3b82f6"
//                 strokeWidth={3}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Bar Chart */}
//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="font-semibold mb-4">Monthly Revenue</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={data}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="revenue" fill="#6366f1" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }
import { lazy, Suspense, useEffect, useState } from "react";
import PageLoader from "../../components/PageLoader";
import { getWidgets } from "../../apis/Dashboard";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
const DashboardCharts = lazy(() => import("./DashboardCharts"));
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { DragOverlay } from "@dnd-kit/core";

export default function Dashboard() {
  const [widgetData, setwidgetData] = useState(() => {
    const saved = localStorage.getItem("dashboard-widget-order");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("dashboard-widget-order") || "[]"
    );

    getWidgets()
      .then((res) => {
        const apiData = res.data.record;

        if (saved.length === 0) {
          setwidgetData(apiData);
        } else {
          // preserve saved order
          const ordered = saved
            .map((s) => apiData.find((a) => a.id === s.id))
            .filter(Boolean);

          const missing = apiData.filter(
            (a) => !ordered.some((o) => o.id === a.id)
          );

          setwidgetData([...ordered, ...missing]);
        }
      })
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (widgetData.length > 0) {
      localStorage.setItem(
        "dashboard-widget-order",
        JSON.stringify(widgetData)
      );
    }
  }, [widgetData]);

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setwidgetData((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);

      const newIndex = items.findIndex((item) => item.id === over.id);

      return arrayMove(items, oldIndex, newIndex);
    });
  }
  useEffect(() => {
    localStorage.setItem("dashboard-widget-order", JSON.stringify(widgetData));
  }, [widgetData]);

  if (loading) return <PageLoader />;
  console.log(widgetData, "WWWWWWWW");
  return (
    <div className="flex-1 p-6 bg-gray-100 min-h-screen">
      {/* ✅ LCP ELEMENT — renders instantly */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {/* Widgets (cheap, OK) */}
      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Stat title="Users" value="2,400" />
        <Stat title="Revenue" value="₹1,20,000" />
        <Stat title="Orders" value="1,320" />
      </div> */}
      {/* {widgetData && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {widgetData.map((widget, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-gray-500 text-sm">{widget.title}</h3>
              <p className="text-3xl font-bold">{widget.value}</p>
            </div>
          ))}
        </div>
      )} */}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(e) => setActiveId(e.active.id)}
        onDragEnd={(e) => {
          handleDragEnd(e);
          setActiveId(null);
        }}
        onDragCancel={() => setActiveId(null)}
      >
        <SortableContext
          items={widgetData.map((w) => w.id)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {widgetData.map((data) => (
              <SortableItem
                key={data.id}
                id={data.id}
                title={data.title}
                value={data.value}
              />
            ))}
          </div>
        </SortableContext>
        <DragOverlay>
          {activeId ? (
            <div className="bg-white p-6 rounded-xl shadow-2xl scale-105">
              {widgetData.find((w) => w.id === activeId)?.title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* ❌ Charts delayed */}
      <Suspense fallback={<PageLoader text="Loading charts..." />}>
        <DashboardCharts />
      </Suspense>
    </div>
  );
}

// function Stat({ title, value }) {
//   return (
//     <div className="bg-white p-6 rounded-xl shadow">
//       <h3 className="text-gray-500 text-sm">{title}</h3>
//       <p className="text-3xl font-bold">{value}</p>
//     </div>
//   );
// }
function SortableItem({ id, title, value }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    transition: {
      duration: 220,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-white rounded-xl p-6
        border border-gray-100
        cursor-grab active:cursor-grabbing
      transition-all duration-200 ease-out

        ${
          isDragging
            ? "scale-[1.05] shadow-2xl ring-2 ring-blue-400"
            : "shadow hover:shadow-md"
        }
      `}
    >
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
