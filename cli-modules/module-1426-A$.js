var A$ = E((wS2) => {
    Object.defineProperty(wS2, "__esModule", {
        value: !0
    });
    wS2.equalsCaseInsensitive = wS2.binarySearchUB = wS2.setEquals = wS2.FlatMap = wS2.isPromiseAllSettledRejectionResult = wS2.PromiseAllSettled = wS2.callWithTimeout = wS2.TimeoutError = wS2.instrumentationScopeId = wS2.hashAttributes = wS2.isNotNullish = void 0;

    function re4(A) {
        return A !== void 0 && A !== null
    }
    wS2.isNotNullish = re4;

    function oe4(A) {
        let B = Object.keys(A);
        if (B.length === 0) return "";
        return B = B.sort(), JSON.stringify(B.map((Q) => [Q, A[Q]]))
    }
    wS2.hashAttributes = oe4;

    function te4(A) {
        return `${A.name}:${A.version??""}:${A.schemaUrl??""}`
    }
    wS2.instrumentationScopeId = te4;
    class YT1 extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, YT1.prototype)
        }
    }
    wS2.TimeoutError = YT1;

    function ee4(A, B) {
        let Q, Z = new Promise(function D(G, F) {
            Q = setTimeout(function I() {
                F(new YT1("Operation timed out."))
            }, B)
        });
        return Promise.race([A, Z]).then((D) => {
            return clearTimeout(Q), D
        }, (D) => {
            throw clearTimeout(Q), D
        })
    }
    wS2.callWithTimeout = ee4;
    async function A16(A) {
        return Promise.all(A.map(async (B) => {
            try {
                return {
                    status: "fulfilled",
                    value: await B
                }
            } catch (Q) {
                return {
                    status: "rejected",
                    reason: Q
                }
            }
        }))
    }
    wS2.PromiseAllSettled = A16;

    function B16(A) {
        return A.status === "rejected"
    }
    wS2.isPromiseAllSettledRejectionResult = B16;

    function Q16(A, B) {
        let Q = [];
        return A.forEach((Z) => {
            Q.push(...B(Z))
        }), Q
    }
    wS2.FlatMap = Q16;

    function Z16(A, B) {
        if (A.size !== B.size) return !1;
        for (let Q of A)
            if (!B.has(Q)) return !1;
        return !0
    }
    wS2.setEquals = Z16;

    function D16(A, B) {
        let Q = 0,
            Z = A.length - 1,
            D = A.length;
        while (Z >= Q) {
            let G = Q + Math.trunc((Z - Q) / 2);
            if (A[G] < B) Q = G + 1;
            else D = G, Z = G - 1
        }
        return D
    }
    wS2.binarySearchUB = D16;

    function G16(A, B) {
        return A.toLowerCase() === B.toLowerCase()
    }
    wS2.equalsCaseInsensitive = G16
});