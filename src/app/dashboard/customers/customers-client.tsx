"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import { ArrowUpDown, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { CUSTOMERS_DATA, type CustomerRow } from "@/data/dashboard-mock";
import { isValidEmail } from "@/lib/authHelpers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/dashboard/data-table";

const CUSTOMER_STATUS_CLASSES: Record<CustomerRow["status"], string> = {
  Active:
    "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  Trial: "bg-sky-500/10 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  Churned:
    "bg-rose-500/10 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
};

const CUSTOMER_COLUMNS: ColumnDef<CustomerRow>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        className="-ml-3 h-8"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Customer
        <ArrowUpDown className="ml-1.5 size-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.name}</span>
        <span className="text-xs text-muted-foreground">
          {row.original.email}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "company",
    header: "Company",
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => (
      <Badge variant="outline">{row.getValue<string>("plan")}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<CustomerRow["status"]>("status");
      return (
        <Badge
          variant="secondary"
          className={CUSTOMER_STATUS_CLASSES[status]}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "joined",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        className="-ml-3 h-8"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Joined
        <ArrowUpDown className="ml-1.5 size-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {format(parseISO(row.getValue<string>("joined")), "MMM dd, yyyy")}
      </span>
    ),
  },
  {
    accessorKey: "lifetimeValue",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          size="sm"
          className="-mr-3 h-8"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          LTV
          <ArrowUpDown className="ml-1.5 size-3.5" />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right font-medium tabular-nums">
        ${row.getValue<number>("lifetimeValue").toLocaleString()}
      </div>
    ),
  },
];

interface FormErrors {
  name?: string;
  email?: string;
  amount?: string;
}

export default function CustomersClient() {
  const [customers, setCustomers] =
    React.useState<CustomerRow[]>(CUSTOMERS_DATA);
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [status, setStatus] = React.useState<CustomerRow["status"]>("Active");
  const [errors, setErrors] = React.useState<FormErrors>({});

  const resetForm = () => {
    setName("");
    setEmail("");
    setAmount("");
    setStatus("Active");
    setErrors({});
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Name is required.";
    }
    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    const parsedAmount = Number(amount);
    if (!amount.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = "Enter a valid positive amount.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newCustomer: CustomerRow = {
      id: `CUS-${String(customers.length + 1).padStart(3, "0")}`,
      name: name.trim(),
      email: email.trim(),
      company: "New Account",
      plan:
        parsedAmount >= 10000
          ? "Enterprise"
          : parsedAmount >= 2000
          ? "Pro"
          : "Starter",
      status,
      lifetimeValue: Math.round(parsedAmount),
      joined: format(new Date(), "yyyy-MM-dd"),
    };

    setCustomers((prev) => [newCustomer, ...prev]);
    setOpen(false);
    resetForm();
    toast.success("Customer added", {
      description: `${newCustomer.name} has been added to the directory.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Customers</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage workspace accounts, plans, and lifetime value.
          </p>
        </div>

        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button size="sm">
              <UserPlus className="mr-1.5 size-4" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Customer</DialogTitle>
              <DialogDescription>
                Create a new customer record and add it to the directory.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="customer-name">Name</Label>
                <Input
                  id="customer-name"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="customer-email">Email</Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="jane@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="customer-amount">Amount (USD)</Label>
                  <Input
                    id="customer-amount"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="2500"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setErrors((prev) => ({ ...prev, amount: undefined }));
                    }}
                    aria-invalid={Boolean(errors.amount)}
                  />
                  {errors.amount && (
                    <p className="text-xs font-medium text-destructive">
                      {errors.amount}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="customer-status">Status</Label>
                  <Select
                    value={status}
                    onValueChange={(value) =>
                      setStatus(value as CustomerRow["status"])
                    }
                  >
                    <SelectTrigger id="customer-status" className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Trial">Trial</SelectItem>
                      <SelectItem value="Churned">Churned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter className="pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Customer</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Directory</CardTitle>
          <CardDescription>
            Searchable and sortable list of active, trial, and churned accounts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={CUSTOMER_COLUMNS}
            data={customers}
            searchPlaceholder="Search name, email, or company..."
            pageSize={6}
          />
        </CardContent>
      </Card>
    </div>
  );
}
