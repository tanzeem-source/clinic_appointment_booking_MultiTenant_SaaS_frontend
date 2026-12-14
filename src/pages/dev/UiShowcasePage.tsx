import { useState } from "react";
import { api } from "@/api/client";
import { getErrorMessage } from "@/lib/errors";
import { formatRupees } from "@/lib/format";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  Badge,
  BottomSheet,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Modal,
  Select,
  Skeleton,
  Spinner,
  Textarea,
  useToast,
} from "@/components/ui";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl">{title}</h2>
      {children}
    </section>
  );
}

/** Development-only page that shows every UI primitive and tests the backend connection. */
export function UiShowcasePage() {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [conn, setConn] = useState<string>("Not tested yet");
  const isTablet = useMediaQuery("(min-width: 768px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const screen = isDesktop
    ? "Desktop (lg and up)"
    : isTablet
      ? "Tablet (md)"
      : "Phone (below md)";

  const testConnection = async () => {
    setConn("Testing...");
    try {
      // Any public endpoint works; this one is the clinic search from Day 5 of the backend.
      const res = await api.get("/clinics/search", {
        params: { city: "test" },
        silent: true,
      });
      setConn(`Connected. Backend answered with status ${res.status}.`);
    } catch (e) {
      setConn(`Request failed: ${getErrorMessage(e)}`);
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl">UI showcase</h1>
        <p className="text-muted">
          Current layout: <strong className="text-ink">{screen}</strong>. Resize
          the window to watch it change.
        </p>
      </div>

      <Section title="Backend connection">
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite">{conn}</p>
          <Button onClick={testConnection}>Test connection</Button>
        </Card>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
          <Button
            loading={loadingBtn}
            onClick={() => {
              setLoadingBtn(true);
              setTimeout(() => setLoadingBtn(false), 1500);
            }}
          >
            Loading demo
          </Button>
        </div>
        <Button fullWidth className="sm:w-auto">
          Full width on phones
        </Button>
      </Section>

      <Section title="Form fields">
        <Card className="grid gap-4 md:grid-cols-2">
          <Input
            label="Full name"
            placeholder="Asha Sharma"
            autoComplete="name"
          />
          <Input
            label="Email"
            type="email"
            inputMode="email"
            placeholder="you@example.com"
            hint="We will send a code to this address."
          />
          <Input
            label="Phone"
            type="tel"
            inputMode="tel"
            error="Enter a 10-digit mobile number."
            defaultValue="98"
          />
          <Select label="Specialization" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option>General physician</option>
            <option>Dermatologist</option>
            <option>Pediatrician</option>
          </Select>
          <div className="md:col-span-2">
            <Textarea
              label="Comment"
              placeholder="Tell us how your visit went"
            />
          </div>
        </Card>
      </Section>

      <Section title="Badges and money">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="brand">Confirmed</Badge>
          <Badge tone="success">Completed</Badge>
          <Badge tone="warn">Pending payment</Badge>
          <Badge tone="danger">Cancelled</Badge>
          <span className="text-muted">Fee from backend (paise 50000):</span>
          <strong>{formatRupees(50000)}</strong>
        </div>
      </Section>

      <Section title="Loading, empty and error states">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="space-y-3">
            <Spinner />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-24" />
          </Card>
          <EmptyState
            title="No bookings yet"
            description="Find a clinic and book your first appointment."
          />
          <ErrorState
            message="The server did not respond."
            onRetry={() => toast.info("Retrying...")}
          />
        </div>
      </Section>

      <Section title="Dialogs and toasts">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Button variant="secondary" onClick={() => setSheetOpen(true)}>
            Open bottom sheet
          </Button>
          <Button
            variant="ghost"
            onClick={() => toast.success("Saved successfully")}
          >
            Success toast
          </Button>
          <Button
            variant="ghost"
            onClick={() => toast.error("That slot was just taken")}
          >
            Error toast
          </Button>
          <Button
            variant="ghost"
            onClick={() => toast.info("Reminder: your hold ends in 4 minutes")}
          >
            Info toast
          </Button>
        </div>
      </Section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Cancel this booking?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Keep booking
            </Button>
            <Button variant="danger" onClick={() => setModalOpen(false)}>
              Cancel booking
            </Button>
          </>
        }
      >
        <p>The patient will be refunded in full. This cannot be undone.</p>
      </Modal>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Filters"
        footer={
          <Button onClick={() => setSheetOpen(false)}>Show results</Button>
        }
      >
        <div className="space-y-4">
          <Select label="Sort by" defaultValue="rating">
            <option value="rating">Highest rated</option>
            <option value="fee">Lowest fee</option>
          </Select>
          <Input label="Maximum fee (Rs.)" type="number" inputMode="numeric" />
        </div>
      </BottomSheet>
    </div>
  );
}
