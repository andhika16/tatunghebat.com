import bcrypt from "bcryptjs";

// ================================================================
// Constants
// ================================================================

const SALT_ROUNDS = 10;
const TOKEN_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ================================================================
// Token Payload Types
// ================================================================

export interface TokenPayload {
    id: number;
    type: 'admin' | 'penduduk';
    exp: number;
}

// ================================================================
// Auth Service
// ================================================================

export const AuthService = {
    /**
     * Hash a password using bcrypt
     */
    async hashPassword(password: string): Promise<string> {
        return bcrypt.hash(password, SALT_ROUNDS);
    },

    /**
     * Compare a plain password with a hashed password
     */
    async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
        // Handle legacy plain text passwords (temporary migration support)
        if (!hashedPassword.startsWith('$2')) {
            return password === hashedPassword;
        }
        return bcrypt.compare(password, hashedPassword);
    },

    /**
     * Generate a session token
     * In production, replace with proper JWT implementation
     */
    generateToken(userId: number, type: 'admin' | 'penduduk'): string {
        const payload: TokenPayload = {
            id: userId,
            type,
            exp: Date.now() + TOKEN_EXPIRY_MS,
        };
        return Buffer.from(JSON.stringify(payload)).toString('base64');
    },

    /**
     * Verify and decode a session token
     */
    verifyToken(token: string): TokenPayload | null {
        try {
            const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));

            // Check expiration
            if (decoded.exp && decoded.exp < Date.now()) {
                return null;
            }

            return decoded as TokenPayload;
        } catch {
            return null;
        }
    },

    /**
     * Check if token is expired
     */
    isTokenExpired(token: string): boolean {
        const payload = this.verifyToken(token);
        return !payload || payload.exp < Date.now();
    },
};
