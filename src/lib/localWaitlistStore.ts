type WaitlistEntry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  experience_level?: string;
  budget_range?: string;
  preferred_colour?: string;
  has_children?: string;
  message?: string;
};

const localWaitlist: WaitlistEntry[] = [];

export function addToLocalWaitlist(entry: Omit<WaitlistEntry, "id" | "createdAt">) {
  const record: WaitlistEntry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    createdAt: new Date().toISOString(),
    ...entry,
  };

  localWaitlist.push(record);
  return record;
}

export function getLocalWaitlistSnapshot() {
  return [...localWaitlist];
}

