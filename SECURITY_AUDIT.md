# Security Audit Report

## 🔴 CRITICAL Issues

### 1. **Insecure Token Generation (CRITICAL)**
**Location:** `src/lib/auth/auth.service.ts:47-53`

**Issue:** Tokens are generated using base64 encoding, which is NOT encryption. Anyone can decode the token and see the payload, modify it, and create fake tokens.

**Current Code:**
```typescript
generateToken(userId: number, type: 'admin' | 'penduduk'): string {
    const payload: TokenPayload = {
        id: userId,
        type,
        exp: Date.now() + TOKEN_EXPIRY_MS,
    };
    return Buffer.from(JSON.stringify(payload)).toString('base64');
}
```

**Risk:** 
- Tokens can be decoded and modified by anyone
- No signature verification - attackers can create fake tokens
- User impersonation is trivial

**Recommendation:** Use proper JWT with HMAC or RSA signature (e.g., `jsonwebtoken` library)

---

### 2. **No API Route Authentication (CRITICAL)**
**Location:** Multiple API routes (e.g., `src/app/api/layanan/route.ts`, `src/app/api/admin/route.ts`)

**Issue:** API routes have no authentication middleware. Anyone can access/modify data without being logged in.

**Risk:**
- Unauthorized access to sensitive data
- Data manipulation without authentication
- No protection against unauthorized operations

**Recommendation:** 
- Create authentication middleware
- Verify tokens on protected routes
- Implement role-based authorization

---

## 🟠 HIGH Priority Issues

### 3. **Legacy Plain Text Password Support (HIGH)**
**Location:** `src/lib/auth/auth.service.ts:35-40`

**Issue:** Code supports plain text passwords for "legacy" users, which is a major security risk.

**Current Code:**
```typescript
async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    // Handle legacy plain text passwords (temporary migration support)
    if (!hashedPassword.startsWith('$2')) {
        return password === hashedPassword;
    }
    return bcrypt.compare(password, hashedPassword);
}
```

**Risk:**
- Plain text passwords can be easily compromised
- Database breach would expose all plain text passwords
- No protection against rainbow table attacks

**Recommendation:** 
- Force password reset for all users with plain text passwords
- Remove legacy support after migration
- Add migration script to hash all plain text passwords

---

### 4. **Tokens Stored in localStorage (HIGH)**
**Location:** `src/stores/pendudukStore.ts`, `src/stores/adminStore.ts`

**Issue:** Authentication tokens are stored in localStorage, which is vulnerable to XSS attacks.

**Risk:**
- XSS attacks can steal tokens from localStorage
- Tokens persist even after browser close
- No protection against client-side script injection

**Recommendation:**
- Use httpOnly cookies for token storage (server-side)
- Or use sessionStorage (cleared on tab close)
- Implement CSRF protection if using cookies
- Add Content Security Policy (CSP) headers

---

### 5. **No Authorization Checks (HIGH)**
**Location:** All API routes

**Issue:** Even if authentication is added, there's no role-based authorization. Any authenticated user can access admin functions.

**Risk:**
- Regular users can access admin endpoints
- No separation between penduduk and admin permissions
- Privilege escalation attacks

**Recommendation:**
- Implement role-based access control (RBAC)
- Check user roles before allowing operations
- Create authorization middleware

---

## 🟡 MEDIUM Priority Issues

### 6. **File Upload Validation (MEDIUM)**
**Location:** `src/utils/upload.ts`

**Issue:** File validation only checks MIME type and size, but doesn't validate actual file content. MIME types can be spoofed.

**Risk:**
- Malicious files can be uploaded by spoofing MIME types
- No virus/malware scanning
- Potential for file-based attacks

**Recommendation:**
- Validate file content (magic bytes/file signatures)
- Scan files for malware
- Store uploaded files outside web root
- Use whitelist approach for file types

---

### 7. **XSS in Rich Text Editor (MEDIUM)**
**Location:** `src/components/admin/RichTextEditor.tsx`

**Issue:** HTML content from the rich text editor is stored and displayed without sanitization, which could allow XSS attacks.

**Risk:**
- Stored XSS if content is displayed without sanitization
- Admin users could inject malicious scripts
- Cross-site scripting attacks

**Recommendation:**
- Sanitize HTML content before storing (e.g., DOMPurify)
- Sanitize content before displaying
- Use Content Security Policy (CSP)

---

### 8. **No Rate Limiting (MEDIUM)**
**Location:** All API routes

**Issue:** No rate limiting on authentication endpoints or API routes, making them vulnerable to brute force attacks.

**Risk:**
- Brute force attacks on login endpoints
- DDoS attacks on API routes
- Resource exhaustion

**Recommendation:**
- Implement rate limiting (e.g., using `next-rate-limit` or Redis)
- Add CAPTCHA after failed login attempts
- Implement exponential backoff

---

### 9. **Information Disclosure in Error Messages (MEDIUM)**
**Location:** `src/utils/error-handler.ts`, login routes

**Issue:** Error messages may reveal whether a user exists or not, aiding enumeration attacks.

**Current Code:**
```typescript
if (!admin) {
    throw new Error("Nama user tidak ditemukan");
}
```

**Risk:**
- User enumeration attacks
- Information leakage about system structure
- Aids in targeted attacks

**Recommendation:**
- Use generic error messages for authentication failures
- Don't distinguish between "user not found" and "wrong password"
- Log detailed errors server-side only

---

## 🟢 LOW Priority Issues

### 10. **No CSRF Protection (LOW)**
**Location:** All API routes

**Issue:** No CSRF tokens or SameSite cookie protection.

**Risk:**
- Cross-site request forgery attacks
- Unauthorized actions on behalf of users

**Recommendation:**
- Implement CSRF tokens
- Use SameSite cookie attribute
- Verify Origin/Referer headers

---

### 11. **No Input Sanitization for Database (LOW)**
**Location:** Service layers

**Issue:** While Prisma protects against SQL injection, input should still be sanitized for other injection attacks.

**Note:** Prisma uses parameterized queries, so SQL injection risk is low, but other injection types (NoSQL, command injection) should be considered.

**Recommendation:**
- Validate and sanitize all user inputs
- Use Zod schemas (already implemented - good!)
- Escape special characters where needed

---

### 12. **Missing Security Headers (LOW)**
**Location:** `next.config.ts` or middleware

**Issue:** Missing security headers like CSP, X-Frame-Options, X-Content-Type-Options, etc.

**Recommendation:**
- Add security headers middleware
- Implement Content Security Policy
- Add HSTS for HTTPS
- Set X-Frame-Options to prevent clickjacking

---

## ✅ Good Security Practices Found

1. ✅ **Password Hashing:** Using bcrypt with salt rounds
2. ✅ **Input Validation:** Using Zod schemas for validation
3. ✅ **Password Sanitization:** Passwords are removed from responses
4. ✅ **Prisma ORM:** Protects against SQL injection
5. ✅ **File Size Validation:** File uploads have size limits
6. ✅ **File Type Validation:** Basic MIME type checking

---

## Priority Action Items

### Immediate (This Week):
1. **Replace base64 tokens with proper JWT** (CRITICAL)
2. **Add authentication middleware to all protected API routes** (CRITICAL)
3. **Remove legacy plain text password support** (HIGH)

### Short Term (This Month):
4. **Move tokens from localStorage to httpOnly cookies** (HIGH)
5. **Implement role-based authorization** (HIGH)
6. **Add rate limiting to authentication endpoints** (MEDIUM)
7. **Sanitize rich text editor content** (MEDIUM)

### Long Term (Next Quarter):
8. **Implement CSRF protection** (LOW)
9. **Add security headers** (LOW)
10. **Improve file upload validation** (MEDIUM)

---

## Implementation Examples

### 1. Proper JWT Implementation
```typescript
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;

generateToken(userId: number, type: 'admin' | 'penduduk'): string {
    return jwt.sign(
        { id: userId, type },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

verifyToken(token: string): TokenPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as TokenPayload;
    } catch {
        return null;
    }
}
```

### 2. Authentication Middleware
```typescript
// src/lib/auth/middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '../auth/auth.service';

export async function authenticateRequest(req: NextRequest): Promise<{ userId: number; type: 'admin' | 'penduduk' } | null> {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
        return null;
    }
    
    const token = authHeader.substring(7);
    const payload = AuthService.verifyToken(token);
    
    return payload ? { userId: payload.id, type: payload.type } : null;
}

export function requireAuth(handler: (req: NextRequest, context: { userId: number; type: string }) => Promise<NextResponse>) {
    return async (req: NextRequest, context: any) => {
        const auth = await authenticateRequest(req);
        if (!auth) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }
        return handler(req, { ...context, ...auth });
    };
}
```

### 3. Rate Limiting Example
```typescript
// Use next-rate-limit or similar
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 requests per window
    message: 'Too many login attempts, please try again later.'
});
```

---

**Report Generated:** $(date)
**Next Review:** In 30 days or after implementing critical fixes
