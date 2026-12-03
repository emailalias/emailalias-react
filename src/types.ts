export interface Alias {
  id: string;
  alias_code: string;
  alias_email: string;
  destination_email: string;
  active: boolean;
  label: string | null;
  display_name: string | null;
  display_name_pending: string | null;
  display_name_pending_since: string | null;
  created_at: string;
}

export interface Destination {
  id: string | null;
  email: string;
  verified: boolean;
  is_primary: boolean;
  created_at: string | null;
}

export interface AvailableDomain {
  domain: string;
  type: "system" | "custom";
  is_default: boolean;
}

export interface CreateAliasOptions {
  alias_type?: "random" | "custom" | "tagged";
  label?: string;
  domain?: string;
  destination_email?: string;
  custom_code?: string;
  tag?: string;
  /** Premium-only. Sender label on outbound mail ("Name <addr>"). Set on
   * creation activates immediately; subsequent edits go through the
   * dedicated /display-name endpoint with a 24h cooldown. */
  display_name?: string;
}

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface DeletedAlias {
  id: string;
  alias_email: string;
  label: string | null;
  deleted_at: string;
  expires_at: string;
}

export interface AliasContact {
  email: string;
  last_received_at: string | null;
}

export interface SenderFilter {
  id: string;
  pattern: string;
  list_type: "allow" | "block";
  alias_id: string | null;
  alias_email: string | null;
  created_at: string;
}

export interface SenderFilterList {
  allow: SenderFilter[];
  block: SenderFilter[];
}

export interface RuleCondition {
  field: "sender" | "subject" | "alias";
  op: "contains" | "equals" | "starts_with" | "ends_with";
  value: string;
}

export interface RuleAction {
  type: "block" | "forward_to" | "subject_prefix" | "webhook";
  value?: string;
}

export interface RuleInput {
  name: string;
  active?: boolean;
  match_mode?: "all" | "any";
  conditions: RuleCondition[];
  actions: RuleAction[];
}

export interface Rule {
  id: string;
  name: string;
  active: boolean;
  position: number;
  match_mode: "all" | "any";
  conditions: RuleCondition[];
  actions: RuleAction[];
  webhook_secret: string;
  applied_count: number;
  last_applied_at: string | null;
  last_webhook_status: string | null;
  last_webhook_at: string | null;
}

