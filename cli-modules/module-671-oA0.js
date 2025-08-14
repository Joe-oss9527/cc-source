var oA0 = E((A65, YyA) => {
    function WxQ(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q >= 0 && Q <= 8 || Q >= 10 && Q <= 31 || Q === 127) return !0
        }
        return !1
    }

    function DyA(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 60 || Q === 62 || Q === 64 || Q === 44 || Q === 59 || Q === 58 || Q === 92 || Q === 47 || Q === 91 || Q === 93 || Q === 63 || Q === 61 || Q === 123 || Q === 125) throw new Error("Invalid cookie name")
        }
    }

    function GyA(A) {
        let B = A.length,
            Q = 0;
        if (A[0] === '"') {
            if (B === 1 || A[B - 1] !== '"') throw new Error("Invalid cookie value");
            --B, ++Q
        }
        while (Q < B) {
            let Z = A.charCodeAt(Q++);
            if (Z < 33 || Z > 126 || Z === 34 || Z === 44 || Z === 59 || Z === 92) throw new Error("Invalid cookie value")
        }
    }

    function FyA(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 32 || Q === 127 || Q === 59) throw new Error("Invalid cookie path")
        }
    }

    function JxQ(A) {
        if (A.startsWith("-") || A.endsWith(".") || A.endsWith("-")) throw new Error("Invalid cookie domain")
    }
    var XxQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        VxQ = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        tU1 = Array(61).fill(0).map((A, B) => B.toString().padStart(2, "0"));

    function IyA(A) {
        if (typeof A === "number") A = new Date(A);
        return `${XxQ[A.getUTCDay()]}, ${tU1[A.getUTCDate()]} ${VxQ[A.getUTCMonth()]} ${A.getUTCFullYear()} ${tU1[A.getUTCHours()]}:${tU1[A.getUTCMinutes()]}:${tU1[A.getUTCSeconds()]} GMT`
    }

    function KxQ(A) {
        if (A < 0) throw new Error("Invalid cookie max-age")
    }

    function CxQ(A) {
        if (A.name.length === 0) return null;
        DyA(A.name), GyA(A.value);
        let B = [`${A.name}=${A.value}`];
        if (A.name.startsWith("__Secure-")) A.secure = !0;
        if (A.name.startsWith("__Host-")) A.secure = !0, A.domain = null, A.path = "/";
        if (A.secure) B.push("Secure");
        if (A.httpOnly) B.push("HttpOnly");
        if (typeof A.maxAge === "number") KxQ(A.maxAge), B.push(`Max-Age=${A.maxAge}`);
        if (A.domain) JxQ(A.domain), B.push(`Domain=${A.domain}`);
        if (A.path) FyA(A.path), B.push(`Path=${A.path}`);
        if (A.expires && A.expires.toString() !== "Invalid Date") B.push(`Expires=${IyA(A.expires)}`);
        if (A.sameSite) B.push(`SameSite=${A.sameSite}`);
        for (let Q of A.unparsed) {
            if (!Q.includes("=")) throw new Error("Invalid unparsed");
            let [Z, ...D] = Q.split("=");
            B.push(`${Z.trim()}=${D.join("=")}`)
        }
        return B.join("; ")
    }
    YyA.exports = {
        isCTLExcludingHtab: WxQ,
        validateCookieName: DyA,
        validateCookiePath: FyA,
        validateCookieValue: GyA,
        toIMFDate: IyA,
        stringify: CxQ
    }
});