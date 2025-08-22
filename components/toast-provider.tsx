"use client"

import type React from "react"
import { useToast } from "@/hooks/use-toast"
import { X } from "lucide-react"

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { toasts, dismiss } = useToast()

  return (
    <>
      {children}
      <div className="fixed bottom-0 right-0 p-4 space-y-4 z-50 max-w-md w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`bg-white border-l-4 p-4 shadow-lg rounded-lg transform transition-all duration-500 ease-in-out ${
              toast.visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            } ${
              toast.type === "success"
                ? "border-green-500"
                : toast.type === "error"
                  ? "border-red-500"
                  : toast.type === "warning"
                    ? "border-yellow-500"
                    : toast.type === "info"
                      ? "border-blue-500"
                      : "border-gray-500"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-900 font-medium">{toast.title}</h3>
                {toast.description && <p className="text-gray-600 mt-1 text-sm">{toast.description}</p>}
              </div>
              <button onClick={() => dismiss(toast.id)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
