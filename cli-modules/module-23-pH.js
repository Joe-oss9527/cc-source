var pH = E((v_0) => {
    Object.defineProperty(v_0, "__esModule", {
        value: !0
    });
    var $09 = Fd1(),
        q09 = rq(),
        Nl = lH(),
        N09 = tU(),
        S_0 = N21();

    function L09(A, B, Q) {
        if (!(B in A)) return;
        let Z = A[B],
            D = Q(Z);
        if (typeof D === "function") __0(D, Z);
        A[B] = D
    }

    function k_0(A, B, Q) {
        try {
            Object.defineProperty(A, B, {
                value: Q,
                writable: !0,
                configurable: !0
            })
        } catch (Z) {
            q09.DEBUG_BUILD && N09.logger.log(`Failed to add non-enumerable property "${B}" to object`, A)
        }
    }

    function __0(A, B) {
        try {
            let Q = B.prototype || {};
            A.prototype = B.prototype = Q, k_0(A, "__sentry_original__", B)
        } catch (Q) {}
    }

    function M09(A) {
        return A.__sentry_original__
    }

    function R09(A) {
        return Object.keys(A).map((B) => `${encodeURIComponent(B)}=${encodeURIComponent(A[B])}`).join("&")
    }

    function x_0(A) {
        if (Nl.isError(A)) return {
            message: A.message,
            name: A.name,
            stack: A.stack,
            ...y_0(A)
        };
        else if (Nl.isEvent(A)) {
            let B = {
                type: A.type,
                target: j_0(A.target),
                currentTarget: j_0(A.currentTarget),
                ...y_0(A)
            };
            if (typeof CustomEvent !== "undefined" && Nl.isInstanceOf(A, CustomEvent)) B.detail = A.detail;
            return B
        } else return A
    }

    function j_0(A) {
        try {
            return Nl.isElement(A) ? $09.htmlTreeAsString(A) : Object.prototype.toString.call(A)
        } catch (B) {
            return "<unknown>"
        }
    }

    function y_0(A) {
        if (typeof A === "object" && A !== null) {
            let B = {};
            for (let Q in A)
                if (Object.prototype.hasOwnProperty.call(A, Q)) B[Q] = A[Q];
            return B
        } else return {}
    }

    function O09(A, B = 40) {
        let Q = Object.keys(x_0(A));
        if (Q.sort(), !Q.length) return "[object has no keys]";
        if (Q[0].length >= B) return S_0.truncate(Q[0], B);
        for (let Z = Q.length; Z > 0; Z--) {
            let D = Q.slice(0, Z).join(", ");
            if (D.length > B) continue;
            if (Z === Q.length) return D;
            return S_0.truncate(D, B)
        }
        return ""
    }

    function T09(A) {
        return Vd1(A, new Map)
    }

    function Vd1(A, B) {
        if (P09(A)) {
            let Q = B.get(A);
            if (Q !== void 0) return Q;
            let Z = {};
            B.set(A, Z);
            for (let D of Object.keys(A))
                if (typeof A[D] !== "undefined") Z[D] = Vd1(A[D], B);
            return Z
        }
        if (Array.isArray(A)) {
            let Q = B.get(A);
            if (Q !== void 0) return Q;
            let Z = [];
            return B.set(A, Z), A.forEach((D) => {
                Z.push(Vd1(D, B))
            }), Z
        }
        return A
    }

    function P09(A) {
        if (!Nl.isPlainObject(A)) return !1;
        try {
            let B = Object.getPrototypeOf(A).constructor.name;
            return !B || B === "Object"
        } catch (B) {
            return !0
        }
    }

    function S09(A) {
        let B;
        switch (!0) {
            case (A === void 0 || A === null):
                B = new String(A);
                break;
            case (typeof A === "symbol" || typeof A === "bigint"):
                B = Object(A);
                break;
            case Nl.isPrimitive(A):
                B = new A.constructor(A);
                break;
            default:
                B = A;
                break
        }
        return B
    }
    v_0.addNonEnumerableProperty = k_0;
    v_0.convertToPlainObject = x_0;
    v_0.dropUndefinedKeys = T09;
    v_0.extractExceptionKeysForMessage = O09;
    v_0.fill = L09;
    v_0.getOriginalFunction = M09;
    v_0.markFunctionWrapped = __0;
    v_0.objectify = S09;
    v_0.urlEncode = R09
});