export interface User {
  id: number;
  name: string;
  email: string;
  emailVerified: boolean;
  role: string;
  status: string;
  phone: string;
  phoneVerified: boolean;
  joinedDate: string;
}

export interface DocumentValidation {
  id: string;
  name: string;
  status: "passed" | "failed" | "pending";
  message: string;
  validatedAt: string | null;
}

export interface Document {
  id: string;
  name: string;
  date: string;
  type: string;
  status: string;
  fileSize: string;
  uploadedBy: string;
  description: string;
  validations: DocumentValidation[];
}

export interface Property {
  id: string;
  slug: string;
  address: string;
  documents: Document[];
}
