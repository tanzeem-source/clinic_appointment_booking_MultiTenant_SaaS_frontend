import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlaceholderPage } from "@/pages/PlaceholderPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { UiShowcasePage } from "@/pages/dev/UiShowcasePage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { VerifyOtpPage } from "@/pages/auth/VerifyOtpPage";

/*
 * Every route in the app, with a placeholder until its day arrives.
 * Replace each <PlaceholderPage /> with the real page component as you build it.
 * Route guards (ProtectedRoute / RoleRoute) are added on Day 3.
 */
export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      // Public
      {
        path: "/",
        element: (
          <PlaceholderPage
            title="Find a clinic near you"
            day={4}
            description="Landing page with city search."
          />
        ),
      },
      {
        path: "/search",
        element: <PlaceholderPage title="Search clinics and doctors" day={4} />,
      },
      {
        path: "/clinics/:id",
        element: <PlaceholderPage title="Clinic details" day={5} />,
      },
      {
        path: "/doctors/:id/book",
        element: <PlaceholderPage title="Choose a time slot" day={6} />,
      },

      // Auth
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/verify-otp", element: <VerifyOtpPage /> },
      {
        path: "/forgot-password",
        element: <PlaceholderPage title="Forgot password" day={3} />,
      },
      {
        path: "/reset-password",
        element: <PlaceholderPage title="Reset password" day={3} />,
      },

      // Patient
      {
        path: "/book/:bookingId",
        element: <PlaceholderPage title="Confirm and pay" day={7} />,
      },
      {
        path: "/bookings/:id/confirmed",
        element: <PlaceholderPage title="Booking confirmed" day={7} />,
      },
      {
        path: "/my/bookings",
        element: <PlaceholderPage title="My bookings" day={8} />,
      },
      {
        path: "/my/profile",
        element: <PlaceholderPage title="My profile" day={8} />,
      },
      {
        path: "/notifications",
        element: <PlaceholderPage title="Notifications" day={10} />,
      },

      // Clinic admin and staff
      {
        path: "/clinic",
        element: <PlaceholderPage title="Clinic dashboard" day={11} />,
      },
      {
        path: "/clinic/subscribe",
        element: <PlaceholderPage title="Clinic subscription" day={11} />,
      },
      {
        path: "/clinic/profile",
        element: <PlaceholderPage title="Clinic profile and photos" day={12} />,
      },
      {
        path: "/clinic/doctors",
        element: <PlaceholderPage title="Doctors and availability" day={13} />,
      },
      {
        path: "/clinic/bookings",
        element: <PlaceholderPage title="Appointments" day={14} />,
      },
      {
        path: "/clinic/reviews",
        element: <PlaceholderPage title="Reviews" day={16} />,
      },
      {
        path: "/clinic/payments",
        element: <PlaceholderPage title="Payments and receipts" day={16} />,
      },
      {
        path: "/clinic/staff",
        element: <PlaceholderPage title="Staff" day={16} />,
      },

      // Development only
      ...(import.meta.env.DEV
        ? [{ path: "/dev/ui", element: <UiShowcasePage /> }]
        : []),

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
