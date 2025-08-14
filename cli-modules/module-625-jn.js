var jn = E((J45, QTA) => {
    var {
        PoolBase: ASQ,
        kClients: oOA,
        kNeedDrain: BSQ,
        kAddClient: QSQ,
        kGetDispatcher: ZSQ
    } = i00(), DSQ = tQ1(), {
        InvalidArgumentError: n00
    } = E5(), tOA = e4(), {
        kUrl: eOA,
        kInterceptors: GSQ
    } = XZ(), FSQ = _Q1(), a00 = Symbol("options"), s00 = Symbol("connections"), ATA = Symbol("factory");

    function ISQ(A, B) {
        return new DSQ(A, B)
    }
    class BTA extends ASQ {
        constructor(A, {
            connections: B,
            factory: Q = ISQ,
            connect: Z,
            connectTimeout: D,
            tls: G,
            maxCachedSessions: F,
            socketPath: I,
            autoSelectFamily: Y,
            autoSelectFamilyAttemptTimeout: W,
            allowH2: J,
            ...X
        } = {}) {
            super();
            if (B != null && (!Number.isFinite(B) || B < 0)) throw new n00("invalid connections");
            if (typeof Q !== "function") throw new n00("factory must be a function.");
            if (Z != null && typeof Z !== "function" && typeof Z !== "object") throw new n00("connect must be a function or an object");
            if (typeof Z !== "function") Z = FSQ({
                ...G,
                maxCachedSessions: F,
                allowH2: J,
                socketPath: I,
                timeout: D,
                ...Y ? {
                    autoSelectFamily: Y,
                    autoSelectFamilyAttemptTimeout: W
                } : void 0,
                ...Z
            });
            this[GSQ] = X.interceptors?.Pool && Array.isArray(X.interceptors.Pool) ? X.interceptors.Pool : [], this[s00] = B || null, this[eOA] = tOA.parseOrigin(A), this[a00] = {
                ...tOA.deepClone(X),
                connect: Z,
                allowH2: J
            }, this[a00].interceptors = X.interceptors ? {
                ...X.interceptors
            } : void 0, this[ATA] = Q
        } [ZSQ]() {
            for (let A of this[oOA])
                if (!A[BSQ]) return A;
            if (!this[s00] || this[oOA].length < this[s00]) {
                let A = this[ATA](this[eOA], this[a00]);
                return this[QSQ](A), A
            }
        }
    }
    QTA.exports = BTA
});