var J41 = E((T45, mPA) => {
    var {
        MockNotMatchedError: rh
    } = KA0(), {
        kDispatches: $U1,
        kMockAgent: pjQ,
        kOriginalDispatch: ijQ,
        kOrigin: njQ,
        kGetNetConnect: ajQ
    } = hn(), {
        buildURL: sjQ
    } = e4(), {
        STATUS_CODES: rjQ
    } = W1("node:http"), {
        types: {
            isPromise: ojQ
        }
    } = W1("node:util");

    function BT(A, B) {
        if (typeof A === "string") return A === B;
        if (A instanceof RegExp) return A.test(B);
        if (typeof A === "function") return A(B) === !0;
        return !1
    }

    function kPA(A) {
        return Object.fromEntries(Object.entries(A).map(([B, Q]) => {
            return [B.toLocaleLowerCase(), Q]
        }))
    }

    function _PA(A, B) {
        if (Array.isArray(A)) {
            for (let Q = 0; Q < A.length; Q += 2)
                if (A[Q].toLocaleLowerCase() === B.toLocaleLowerCase()) return A[Q + 1];
            return
        } else if (typeof A.get === "function") return A.get(B);
        else return kPA(A)[B.toLocaleLowerCase()]
    }

    function zA0(A) {
        let B = A.slice(),
            Q = [];
        for (let Z = 0; Z < B.length; Z += 2) Q.push([B[Z], B[Z + 1]]);
        return Object.fromEntries(Q)
    }

    function xPA(A, B) {
        if (typeof A.headers === "function") {
            if (Array.isArray(B)) B = zA0(B);
            return A.headers(B ? kPA(B) : {})
        }
        if (typeof A.headers === "undefined") return !0;
        if (typeof B !== "object" || typeof A.headers !== "object") return !1;
        for (let [Q, Z] of Object.entries(A.headers)) {
            let D = _PA(B, Q);
            if (!BT(Z, D)) return !1
        }
        return !0
    }

    function yPA(A) {
        if (typeof A !== "string") return A;
        let B = A.split("?");
        if (B.length !== 2) return A;
        let Q = new URLSearchParams(B.pop());
        return Q.sort(), [...B, Q.toString()].join("?")
    }

    function tjQ(A, {
        path: B,
        method: Q,
        body: Z,
        headers: D
    }) {
        let G = BT(A.path, B),
            F = BT(A.method, Q),
            I = typeof A.body !== "undefined" ? BT(A.body, Z) : !0,
            Y = xPA(A, D);
        return G && F && I && Y
    }

    function vPA(A) {
        if (Buffer.isBuffer(A)) return A;
        else if (A instanceof Uint8Array) return A;
        else if (A instanceof ArrayBuffer) return A;
        else if (typeof A === "object") return JSON.stringify(A);
        else return A.toString()
    }

    function bPA(A, B) {
        let Q = B.query ? sjQ(B.path, B.query) : B.path,
            Z = typeof Q === "string" ? yPA(Q) : Q,
            D = A.filter(({
                consumed: G
            }) => !G).filter(({
                path: G
            }) => BT(yPA(G), Z));
        if (D.length === 0) throw new rh(`Mock dispatch not matched for path '${Z}'`);
        if (D = D.filter(({
                method: G
            }) => BT(G, B.method)), D.length === 0) throw new rh(`Mock dispatch not matched for method '${B.method}' on path '${Z}'`);
        if (D = D.filter(({
                body: G
            }) => typeof G !== "undefined" ? BT(G, B.body) : !0), D.length === 0) throw new rh(`Mock dispatch not matched for body '${B.body}' on path '${Z}'`);
        if (D = D.filter((G) => xPA(G, B.headers)), D.length === 0) {
            let G = typeof B.headers === "object" ? JSON.stringify(B.headers) : B.headers;
            throw new rh(`Mock dispatch not matched for headers '${G}' on path '${Z}'`)
        }
        return D[0]
    }

    function ejQ(A, B, Q) {
        let Z = {
                timesInvoked: 0,
                times: 1,
                persist: !1,
                consumed: !1
            },
            D = typeof Q === "function" ? {
                callback: Q
            } : {
                ...Q
            },
            G = {
                ...Z,
                ...B,
                pending: !0,
                data: {
                    error: null,
                    ...D
                }
            };
        return A.push(G), G
    }

    function CA0(A, B) {
        let Q = A.findIndex((Z) => {
            if (!Z.consumed) return !1;
            return tjQ(Z, B)
        });
        if (Q !== -1) A.splice(Q, 1)
    }

    function fPA(A) {
        let {
            path: B,
            method: Q,
            body: Z,
            headers: D,
            query: G
        } = A;
        return {
            path: B,
            method: Q,
            body: Z,
            headers: D,
            query: G
        }
    }

    function HA0(A) {
        let B = Object.keys(A),
            Q = [];
        for (let Z = 0; Z < B.length; ++Z) {
            let D = B[Z],
                G = A[D],
                F = Buffer.from(`${D}`);
            if (Array.isArray(G))
                for (let I = 0; I < G.length; ++I) Q.push(F, Buffer.from(`${G[I]}`));
            else Q.push(F, Buffer.from(`${G}`))
        }
        return Q
    }

    function hPA(A) {
        return rjQ[A] || "unknown"
    }
    async function AyQ(A) {
        let B = [];
        for await (let Q of A) B.push(Q);
        return Buffer.concat(B).toString("utf8")
    }

    function gPA(A, B) {
        let Q = fPA(A),
            Z = bPA(this[$U1], Q);
        if (Z.timesInvoked++, Z.data.callback) Z.data = {
            ...Z.data,
            ...Z.data.callback(A)
        };
        let {
            data: {
                statusCode: D,
                data: G,
                headers: F,
                trailers: I,
                error: Y
            },
            delay: W,
            persist: J
        } = Z, {
            timesInvoked: X,
            times: V
        } = Z;
        if (Z.consumed = !J && X >= V, Z.pending = X < V, Y !== null) return CA0(this[$U1], Q), B.onError(Y), !0;
        if (typeof W === "number" && W > 0) setTimeout(() => {
            K(this[$U1])
        }, W);
        else K(this[$U1]);

        function K(H, z = G) {
            let $ = Array.isArray(A.headers) ? zA0(A.headers) : A.headers,
                L = typeof z === "function" ? z({
                    ...A,
                    headers: $
                }) : z;
            if (ojQ(L)) {
                L.then((P) => K(H, P));
                return
            }
            let N = vPA(L),
                R = HA0(F),
                O = HA0(I);
            B.onConnect?.((P) => B.onError(P), null), B.onHeaders?.(D, R, C, hPA(D)), B.onData?.(Buffer.from(N)), B.onComplete?.(O), CA0(H, Q)
        }

        function C() {}
        return !0
    }

    function ByQ() {
        let A = this[pjQ],
            B = this[njQ],
            Q = this[ijQ];
        return function Z(D, G) {
            if (A.isMockActive) try {
                gPA.call(this, D, G)
            } catch (F) {
                if (F instanceof rh) {
                    let I = A[ajQ]();
                    if (I === !1) throw new rh(`${F.message}: subsequent request to origin ${B} was not allowed (net.connect disabled)`);
                    if (uPA(I, B)) Q.call(this, D, G);
                    else throw new rh(`${F.message}: subsequent request to origin ${B} was not allowed (net.connect is not enabled for this origin)`)
                } else throw F
            } else Q.call(this, D, G)
        }
    }

    function uPA(A, B) {
        let Q = new URL(B);
        if (A === !0) return !0;
        else if (Array.isArray(A) && A.some((Z) => BT(Z, Q.host))) return !0;
        return !1
    }

    function QyQ(A) {
        if (A) {
            let {
                agent: B,
                ...Q
            } = A;
            return Q
        }
    }
    mPA.exports = {
        getResponseData: vPA,
        getMockDispatch: bPA,
        addMockDispatch: ejQ,
        deleteMockDispatch: CA0,
        buildKey: fPA,
        generateKeyValues: HA0,
        matchValue: BT,
        getResponse: AyQ,
        getStatusText: hPA,
        mockDispatch: gPA,
        buildMockDispatch: ByQ,
        checkNetConnect: uPA,
        buildMockOptions: QyQ,
        getHeaderByName: _PA,
        buildHeadersFromArray: zA0
    }
});