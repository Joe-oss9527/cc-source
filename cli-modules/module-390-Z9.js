var Z9 = E((Le8, yBA) => {
    var {
        defineProperty: JC1,
        getOwnPropertyDescriptor: vc9,
        getOwnPropertyNames: bc9
    } = Object, fc9 = Object.prototype.hasOwnProperty, Uh = (A, B) => JC1(A, "name", {
        value: B,
        configurable: !0
    }), hc9 = (A, B) => {
        for (var Q in B) JC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of bc9(B))
                if (!fc9.call(A, D) && D !== Q) JC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = vc9(B, D)) || Z.enumerable
                })
        }
        return A
    }, uc9 = (A) => gc9(JC1({}, "__esModule", {
        value: !0
    }), A), jBA = {};
    hc9(jBA, {
        CredentialsProviderError: () => mc9,
        ProviderError: () => XC1,
        TokenProviderError: () => dc9,
        chain: () => cc9,
        fromStatic: () => lc9,
        memoize: () => pc9
    });
    yBA.exports = uc9(jBA);
    var XC1 = class A extends Error {
            constructor(B, Q = !0) {
                let Z, D = !0;
                if (typeof Q === "boolean") Z = void 0, D = Q;
                else if (Q != null && typeof Q === "object") Z = Q.logger, D = Q.tryNextLink ?? !0;
                super(B);
                this.name = "ProviderError", this.tryNextLink = D, Object.setPrototypeOf(this, A.prototype), Z?.debug?.(`@smithy/property-provider ${D?"->":"(!)"} ${B}`)
            }
            static {
                Uh(this, "ProviderError")
            }
            static from(B, Q = !0) {
                return Object.assign(new this(B.message, Q), B)
            }
        },
        mc9 = class A extends XC1 {
            constructor(B, Q = !0) {
                super(B, Q);
                this.name = "CredentialsProviderError", Object.setPrototypeOf(this, A.prototype)
            }
            static {
                Uh(this, "CredentialsProviderError")
            }
        },
        dc9 = class A extends XC1 {
            constructor(B, Q = !0) {
                super(B, Q);
                this.name = "TokenProviderError", Object.setPrototypeOf(this, A.prototype)
            }
            static {
                Uh(this, "TokenProviderError")
            }
        },
        cc9 = Uh((...A) => async () => {
            if (A.length === 0) throw new XC1("No providers in chain");
            let B;
            for (let Q of A) try {
                return await Q()
            } catch (Z) {
                if (B = Z, Z?.tryNextLink) continue;
                throw Z
            }
            throw B
        }, "chain"),
        lc9 = Uh((A) => () => Promise.resolve(A), "fromStatic"),
        pc9 = Uh((A, B, Q) => {
            let Z, D, G, F = !1,
                I = Uh(async () => {
                    if (!D) D = A();
                    try {
                        Z = await D, G = !0, F = !1
                    } finally {
                        D = void 0
                    }
                    return Z
                }, "coalesceProvider");
            if (B === void 0) return async (Y) => {
                if (!G || Y?.forceRefresh) Z = await I();
                return Z
            };
            return async (Y) => {
                if (!G || Y?.forceRefresh) Z = await I();
                if (F) return Z;
                if (Q && !Q(Z)) return F = !0, Z;
                if (B(Z)) return await I(), Z;
                return Z
            }
        }, "memoize")
});