export interface Owner {
  name: string;
  email: string;
  passwordHash: string; // salted SHA-256 (demo only)
  salt: string;
  avatar?: string; // data URL
  createdAt: string;
}
