var YTA = E((X45, ITA) => {
    var {
        BalancedPoolMissingUpstreamError: YSQ,
        InvalidArgumentError: WSQ
    } = E5(), {
        PoolBase: JSQ,
        kClients: lW,
        kNeedDrain: B41,
        kAddClient: XSQ,
        kRemoveClient: VSQ,
        kGetDispatcher: KSQ
    } = i00(), CSQ = jn(), {
        kUrl: r00,
        kInterceptors: HSQ
    } = XZ(), {
        parseOrigin: ZTA
    } = e4(), DTA = Symbol("factory"), VU1 = Symbol("options"), GTA = Symbol("kGreatestCommonDivisor"), nh = Symbol("kCurrentWeight"), ah = Symbol("kIndex"), Lz = Symbol("kWeight"), KU1 = Symbol("kMaxWeightPerServer"), CU1 = Symbol("kErrorPenalty");

    function zSQ(A, B) {
        if (A === 0) return B;
        while (B !== 0) {
            let Q = B;
            B = A % B, A = Q
        }
        return A
    }

    function ESQ(A, B) {
        return new CSQ(A, B)
    }
    class FTA extends JSQ {
        constructor(A = [], {
            factory: B = ESQ,
            ...Q
        } = {}) {
            super();
            if (this[VU1] = Q, this[ah] = -1, this[nh] = 0, this[KU1] = this[VU1].maxWeightPerServer || 100, this[CU1] = this[VU1].errorPenalty || 15, !Array.isArray(A)) A = [A];
            if (typeof B !== "function") throw new WSQ("factory must be a function.");
            this[HSQ] = Q.interceptors?.BalancedPool && Array.isArray(Q.interceptors.BalancedPool) ? Q.interceptors.BalancedPool : [], this[DTA] = B;
            for (let Z of A) this.addUpstream(Z);
            this._updateBalancedPoolStats()
        }
        addUpstream(A) {
            let B = ZTA(A).origin;
            if (this[lW].find((Z) => Z[r00].origin === B && Z.closed !== !0 && Z.destroyed !== !0)) return this;
            let Q = this[DTA](B, Object.assign({}, this[VU1]));
            this[XSQ](Q), Q.on("connect", () => {
                Q[Lz] = Math.min(this[KU1], Q[Lz] + this[CU1])
            }), Q.on("connectionError", () => {
                Q[Lz] = Math.max(1, Q[Lz] - this[CU1]), this._updateBalancedPoolStats()
            }), Q.on("disconnect", (...Z) => {
                let D = Z[2];
                if (D && D.code === "UND_ERR_SOCKET") Q[Lz] = Math.max(1, Q[Lz] - this[CU1]), this._updateBalancedPoolStats()
            });
            for (let Z of this[lW]) Z[Lz] = this[KU1];
            return this._updateBalancedPoolStats(), this
        }
        _updateBalancedPoolStats() {
            let A = 0;
            for (let B = 0; B < this[lW].length; B++) A = zSQ(this[lW][B][Lz], A);
            this[GTA] = A
        }
        removeUpstream(A) {
            let B = ZTA(A).origin,
                Q = this[lW].find((Z) => Z[r00].origin === B && Z.closed !== !0 && Z.destroyed !== !0);
            if (Q) this[VSQ](Q);
            return this
        }
        get upstreams() {
            return this[lW].filter((A) => A.closed !== !0 && A.destroyed !== !0).map((A) => A[r00].origin)
        } [KSQ]() {
            if (this[lW].length === 0) throw new YSQ;
            if (!this[lW].find((D) => !D[B41] && D.closed !== !0 && D.destroyed !== !0)) return;
            if (this[lW].map((D) => D[B41]).reduce((D, G) => D && G, !0)) return;
            let Q = 0,
                Z = this[lW].findIndex((D) => !D[B41]);
            while (Q++ < this[lW].length) {
                this[ah] = (this[ah] + 1) % this[lW].length;
                let D = this[lW][this[ah]];
                if (D[Lz] > this[lW][Z][Lz] && !D[B41]) Z = this[ah];
                if (this[ah] === 0) {
                    if (this[nh] = this[nh] - this[GTA], this[nh] <= 0) this[nh] = this[KU1]
                }
                if (D[Lz] >= this[nh] && !D[B41]) return D
            }
            return this[nh] = this[lW][Z][Lz], this[ah] = Z, this[lW][Z]
        }
    }
    ITA.exports = FTA
});