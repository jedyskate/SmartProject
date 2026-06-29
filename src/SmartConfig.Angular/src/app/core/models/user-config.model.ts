export type UserConfigStatus = 'Inactive' | 'Active' | 'Deleted';

export interface UserPreferences {
  language: string;
  notificationType?: { email: boolean; sms: boolean };
  userNotifications?: { newsLetter: boolean; billings: boolean };
}

export interface UserSetting {
  key: string;
  value: string;
}

export interface UserConfig {
  id?: number;
  identifier: string;
  name: string;
  userPreferences?: UserPreferences | null;
  userSettings?: UserSetting[] | null;
  status: UserConfigStatus;
  createdUtc?: string;
  updatedUtc?: string;
}

export interface ResultSet<T> {
  results: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface SearchUserConfigsQuery {
  identifier?: string;
  name?: string;
  status?: UserConfigStatus;
  pagination?: {
    page: number;
    pageSize: number;
  };
}

export interface GetUserConfigQuery {
  identifier: string;
  options?: {
    returnPreferences?: boolean;
    returnSettings?: boolean;
  };
}

export interface CreateUserConfigCommand {
  identifier: string;
  name: string;
  userPreferences?: UserPreferences | null;
  userSettings?: UserSetting[] | null;
  status: UserConfigStatus;
  options?: {
    createPreferences?: boolean;
    createSettings?: boolean;
    returnPreferences?: boolean;
    returnSettings?: boolean;
  };
}

export interface UpsertUserConfigCommand {
  identifier: string;
  name: string;
  userPreferences?: UserPreferences | null;
  userSettings?: UserSetting[] | null;
  status: UserConfigStatus;
  options?: {
    upsertPreferences?: boolean;
    upsertSettings?: boolean;
    returnPreferences?: boolean;
    returnSettings?: boolean;
  };
}

export interface ApiResponse<T> {
  response: T;
}

export interface HelloWorldCommand {
  name: string;
}
