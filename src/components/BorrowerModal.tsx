"use client";

import { useEffect, useState, useRef } from "react";
import { useBorrower } from "@/hooks/useBorrower";
import { Borrower, LoanStatus } from "@/types/borrower";
import { format } from "date-fns";
import { HiXMark } from "react-icons/hi2";
import { FaCircleXmark } from "react-icons/fa6";

interface BorrowerModalProps {
  borrowerId: string;
  onClose: () => void;
}

const statusSequence: LoanStatus[] = [
  "payment_in_progress",
  "payment_received",
  "paid",
];

const statusColors: Record<Borrower["status"], string> = {
  active: "badge-success",
  overdue: "badge-warning",
  paid: "badge-info",
  payment_in_progress: "badge-primary",
  payment_received: "badge-success",
  defaulted: "badge-error",
};

const statusLabels: Record<Borrower["status"], string> = {
  active: "Active",
  overdue: "Overdue",
  paid: "Paid",
  payment_in_progress: "Payment in Progress",
  payment_received: "Payment Received",
  defaulted: "Defaulted",
};

export function BorrowerModal({ borrowerId, onClose }: BorrowerModalProps) {
  const {
    data: borrower,
    isLoading,
    error,
    isFetching,
  } = useBorrower(borrowerId);
  const [simulatedStatus, setSimulatedStatus] = useState<LoanStatus | null>(
    null
  );
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Reset simulated status when borrowerId changes
  useEffect(() => {
    setSimulatedStatus(null);
  }, [borrowerId]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (!borrower) return;

    // Simulate real-time status updates ONLY for payment_in_progress status
    // Other statuses (overdue, active, paid, defaulted) should remain static
    if (borrower.status === "payment_in_progress") {
      setSimulatedStatus("payment_in_progress");

      // Start updating after initial render (delay to avoid showing indicator immediately)
      const timeout = setTimeout(() => {
        intervalRef.current = setInterval(() => {
          setSimulatedStatus((prev) => {
            if (!prev) return "payment_in_progress";
            const currentIdx = statusSequence.indexOf(prev);
            if (currentIdx === -1 || currentIdx === statusSequence.length - 1) {
              return "payment_in_progress"; // Reset to start
            }
            return statusSequence[currentIdx + 1];
          });
        }, 3000); // Update every 3 seconds
      }, 2000); // Wait 2 seconds before starting updates

      return () => {
        clearTimeout(timeout);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    } else {
      // Clear simulated status for all other statuses
      setSimulatedStatus(null);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [borrower, borrowerId]);

  const displayStatus = simulatedStatus || borrower?.status || "active";
  const displayBorrower: Borrower | null = borrower
    ? { ...borrower, status: displayStatus as LoanStatus }
    : null;

  // Only show loading when actually loading, not when fetching (refetching)
  if (isLoading) {
    return (
      <div className="modal modal-open">
        <div className="modal-box">
          <div className="flex flex-col justify-center items-center py-12 gap-4">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="text-base-content/70">Loading borrower details...</p>
          </div>
        </div>
        <div className="modal-backdrop" onClick={onClose}></div>
      </div>
    );
  }

  if (error || !displayBorrower) {
    return (
      <div className="modal modal-open">
        <div className="modal-box">
          <div className="alert alert-error">
            <FaCircleXmark className="h-6 w-6" />
            <span>Error loading borrower details</span>
          </div>
          <div className="modal-action">
            <button className="btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
        <div className="modal-backdrop" onClick={onClose}></div>
      </div>
    );
  }

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-base-content">
            Borrower Details
          </h3>
          <button
            className="btn btn-sm btn-circle btn-ghost"
            onClick={onClose}
            aria-label="Close modal"
          >
            <HiXMark className="w-5 h-5 text-base-content" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Status Badge with Real-time Indicator */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`badge badge-lg ${statusColors[displayStatus]}`}>
              {statusLabels[displayStatus]}
            </span>
            {simulatedStatus && 
             borrower?.status === "payment_in_progress" && 
             simulatedStatus !== borrower.status && (
              <div className="flex items-center gap-2 text-sm text-base-content">
                <span className="loading loading-spinner loading-xs text-primary"></span>
                <span className="font-medium">
                  Status updating in real-time...
                </span>
              </div>
            )}
          </div>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Customer Name
                </span>
              </label>
              <div className="text-base text-base-content">
                {displayBorrower.customerName}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Loan ID
                </span>
              </label>
              <div className="text-base font-mono text-base-content">
                {displayBorrower.loanId}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Email
                </span>
              </label>
              <div className="text-base text-base-content">
                {displayBorrower.email}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Phone
                </span>
              </label>
              <div className="text-base text-base-content">
                {displayBorrower.phone}
              </div>
            </div>
          </div>

          <div className="divider"></div>

          {/* Loan Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Principal Amount
                </span>
              </label>
              <div className="text-lg font-semibold text-base-content">
                ₹{displayBorrower.principalAmount.toLocaleString("en-IN")}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Interest Rate
                </span>
              </label>
              <div className="text-lg font-semibold text-base-content">
                {displayBorrower.interestRate}%
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Amount Due
                </span>
              </label>
              <div className="text-xl font-bold text-primary">
                ₹{displayBorrower.amountDue.toLocaleString("en-IN")}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Total Recovered
                </span>
              </label>
              <div className="text-lg font-semibold text-success">
                ₹{displayBorrower.totalRecovered.toLocaleString("en-IN")}
              </div>
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold text-base-content">
                  Due Date
                </span>
              </label>
              <div className="text-base text-base-content">
                {format(new Date(displayBorrower.dueDate), "MMMM dd, yyyy")}
              </div>
            </div>
            {displayBorrower.lastPaymentDate && (
              <div>
                <label className="label">
                  <span className="label-text font-semibold text-base-content">
                    Last Payment Date
                  </span>
                </label>
                <div className="text-base text-base-content">
                  {format(
                    new Date(displayBorrower.lastPaymentDate),
                    "MMMM dd, yyyy"
                  )}
                </div>
              </div>
            )}
            {displayBorrower.nextPaymentDate && (
              <div>
                <label className="label">
                  <span className="label-text font-semibold text-base-content">
                    Next Payment Date
                  </span>
                </label>
                <div className="text-base text-base-content">
                  {format(
                    new Date(displayBorrower.nextPaymentDate),
                    "MMMM dd, yyyy"
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-base-content">
                Recovery Progress
              </span>
            </label>
            <progress
              className="progress progress-primary w-full"
              value={
                (displayBorrower.totalRecovered / displayBorrower.amountDue) *
                100
              }
              max="100"
            ></progress>
            <div className="text-sm text-base-content/70 mt-1">
              {Math.round(
                (displayBorrower.totalRecovered / displayBorrower.amountDue) *
                  100
              )}
              % recovered
            </div>
          </div>
        </div>

        <div className="modal-action mt-6">
          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}
