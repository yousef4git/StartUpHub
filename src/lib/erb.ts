import { OfficeStatus, ContractStatus } from '@prisma/client';

interface ERBOffice {
  id: string;
  name: string;
  size_sqm: number;
  status: 'available' | 'rented' | 'maintenance';
  monthly_price_sar: number;
  floor?: number;
  amenities?: string[];
  photos?: string[];
}

interface ERBContract {
  id: string;
  office_id: string;
  tenant_name: string;
  start_date: string;
  end_date?: string;
  monthly_price_sar: number;
  status: 'active' | 'pending' | 'ended';
}

class ERBClient {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = process.env.ERB_API_BASE_URL || '';
    this.apiKey = process.env.ERB_API_KEY || '';
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    if (!this.baseUrl || !this.apiKey) {
      throw new Error('ERB API credentials not configured');
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey,
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`ERB API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getOffices(): Promise<ERBOffice[]> {
    try {
      return await this.request<ERBOffice[]>('/offices');
    } catch (error) {
      console.error('Failed to fetch offices from ERB:', error);
      return [];
    }
  }

  async getOfficeById(id: string): Promise<ERBOffice | null> {
    try {
      return await this.request<ERBOffice>(`/offices/${id}`);
    } catch (error) {
      console.error(`Failed to fetch office ${id} from ERB:`, error);
      return null;
    }
  }

  async getContracts(): Promise<ERBContract[]> {
    try {
      return await this.request<ERBContract[]>('/contracts');
    } catch (error) {
      console.error('Failed to fetch contracts from ERB:', error);
      return [];
    }
  }

  mapOfficeStatus(erbStatus: string): OfficeStatus {
    switch (erbStatus.toLowerCase()) {
      case 'available':
        return OfficeStatus.AVAILABLE;
      case 'rented':
        return OfficeStatus.RENTED;
      case 'maintenance':
        return OfficeStatus.MAINTENANCE;
      default:
        return OfficeStatus.AVAILABLE;
    }
  }

  mapContractStatus(erbStatus: string): ContractStatus {
    switch (erbStatus.toLowerCase()) {
      case 'active':
        return ContractStatus.ACTIVE;
      case 'pending':
        return ContractStatus.PENDING;
      case 'ended':
        return ContractStatus.ENDED;
      default:
        return ContractStatus.PENDING;
    }
  }
}

export const erbClient = new ERBClient();

export function verifyWebhookSignature(payload: string, signature: string): boolean {
  const secret = process.env.ERB_WEBHOOK_SECRET;
  if (!secret) return false;

  // Simple HMAC verification (implement proper HMAC-SHA256 in production)
  const crypto = require('crypto');
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

