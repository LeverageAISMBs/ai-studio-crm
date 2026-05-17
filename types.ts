export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost' | 'Converted';
  source: string | null;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  leadScore: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CustomField {
  id: string;
  entityType: 'Lead' | 'Campaign'; 
  name: string;
  fieldType: 'TEXT' | 'NUMBER' | 'DATE' | 'BOOLEAN';
  createdAt: string;
}

export interface CustomFieldValue {
  id: string;
  entityId: string;
  fieldId: string;
  value: string;
}

export interface Campaign {
  id: string;
  name: string;
  description: string | null;
  status: 'Draft' | 'Active' | 'Completed';
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
}

export interface Communication {
  id: string;
  leadId: string;
  campaignId: string | null;
  type: 'Email' | 'Call' | 'LinkedIn';
  status: 'Pending' | 'Sent' | 'Failed';
  content: string;
  scheduledAt: string | null;
  createdAt: string;
}

export interface Script {
  id: string;
  name: string;
  content: string;
  dynamicFields: string; // JSON string array of template tags (e.g. ["firstName", "company"])
  createdAt: string;
}

// REST API Standard Response
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
