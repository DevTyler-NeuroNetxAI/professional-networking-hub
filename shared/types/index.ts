// Shared types for Professional Networking Hub

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Feature-specific types
export interface Socialnetworking {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSocialnetworkingRequest {
  name: string;
  description: string;
}

export interface UpdateSocialnetworkingRequest {
  name?: string;
  description?: string;
}

export interface Datavalidation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDatavalidationRequest {
  name: string;
  description: string;
}

export interface UpdateDatavalidationRequest {
  name?: string;
  description?: string;
}

export interface Eventmanagement {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEventmanagementRequest {
  name: string;
  description: string;
}

export interface UpdateEventmanagementRequest {
  name?: string;
  description?: string;
}

export interface Contentsharing {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateContentsharingRequest {
  name: string;
  description: string;
}

export interface UpdateContentsharingRequest {
  name?: string;
  description?: string;
}

export interface Communitymoderation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCommunitymoderationRequest {
  name: string;
  description: string;
}

export interface UpdateCommunitymoderationRequest {
  name?: string;
  description?: string;
}

export interface Errorhandling {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateErrorhandlingRequest {
  name: string;
  description: string;
}

export interface UpdateErrorhandlingRequest {
  name?: string;
  description?: string;
}
