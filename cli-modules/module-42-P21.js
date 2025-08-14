var P21 = E((Px0) => {
    Object.defineProperty(Px0, "__esModule", {
        value: !0
    });
    var ud1 = lH(),
        DB9 = gd1(),
        GB9 = pH(),
        FB9 = tW1();

    function Ox0(A, B = 100, Q = 1 / 0) {
        try {
            return VJ1("", A, B, Q)
        } catch (Z) {
            return {
                ERROR: `**non-serializable** (${Z})`
            }
        }
    }

    function Tx0(A, B = 3, Q = 102400) {
        let Z = Ox0(A, B);
        if (JB9(Z) > Q) return Tx0(A, B - 1, Q);
        return Z
    }

    function VJ1(A, B, Q = 1 / 0, Z = 1 / 0, D = DB9.memoBuilder()) {
        let [G, F] = D;
        if (B == null || ["number", "boolean", "string"].includes(typeof B) && !ud1.isNaN(B)) return B;
        let I = IB9(A, B);
        if (!I.startsWith("[object ")) return I;
        if (B.__sentry_skip_normalization__) return B;
        let Y = typeof B.__sentry_override_normalization_depth__ === "number" ? B.__sentry_override_normalization_depth__ : Q;
        if (Y === 0) return I.replace("object ", "");
        if (G(B)) return "[Circular ~]";
        let W = B;
        if (W && typeof W.toJSON === "function") try {
            let K = W.toJSON();
            return VJ1("", K, Y - 1, Z, D)
        } catch (K) {}
        let J = Array.isArray(B) ? [] : {},
            X = 0,
            V = GB9.convertToPlainObject(B);
        for (let K in V) {
            if (!Object.prototype.hasOwnProperty.call(V, K)) continue;
            if (X >= Z) {
                J[K] = "[MaxProperties ~]";
                break
            }
            let C = V[K];
            J[K] = VJ1(K, C, Y - 1, Z, D), X++
        }
        return F(B), J
    }

    function IB9(A, B) {
        try {
            if (A === "domain" && B && typeof B === "object" && B._events) return "[Domain]";
            if (A === "domainEmitter") return "[DomainEmitter]";
            if (typeof global !== "undefined" && B === global) return "[Global]";
            if (typeof window !== "undefined" && B === window) return "[Window]";
            if (typeof document !== "undefined" && B === document) return "[Document]";
            if (ud1.isVueViewModel(B)) return "[VueViewModel]";
            if (ud1.isSyntheticEvent(B)) return "[SyntheticEvent]";
            if (typeof B === "number" && B !== B) return "[NaN]";
            if (typeof B === "function") return `[Function: ${FB9.getFunctionName(B)}]`;
            if (typeof B === "symbol") return `[${String(B)}]`;
            if (typeof B === "bigint") return `[BigInt: ${String(B)}]`;
            let Q = YB9(B);
            if (/^HTML(\w*)Element$/.test(Q)) return `[HTMLElement: ${Q}]`;
            return `[object ${Q}]`
        } catch (Q) {
            return `**non-serializable** (${Q})`
        }
    }

    function YB9(A) {
        let B = Object.getPrototypeOf(A);
        return B ? B.constructor.name : "null prototype"
    }

    function WB9(A) {
        return ~-encodeURI(A).split(/%..|./).length
    }

    function JB9(A) {
        return WB9(JSON.stringify(A))
    }

    function XB9(A, B) {
        let Q = B.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&"),
            Z = A;
        try {
            Z = decodeURI(A)
        } catch (D) {}
        return Z.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${Q}/*`, "ig"), "app:///")
    }
    Px0.normalize = Ox0;
    Px0.normalizeToSize = Tx0;
    Px0.normalizeUrlToBase = XB9;
    Px0.walk = VJ1
});