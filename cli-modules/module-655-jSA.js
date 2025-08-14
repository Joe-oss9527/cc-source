var jSA = E((h45, SSA) => {
    var {
        isIP: iyQ
    } = W1("node:net"), {
        lookup: nyQ
    } = W1("node:dns"), ayQ = SU1(), {
        InvalidArgumentError: gn,
        InformationalError: syQ
    } = E5(), OSA = Math.pow(2, 31) - 1;
    class TSA {
        #A = 0;
        #B = 0;
        #Q = new Map;
        dualStack = !0;
        affinity = null;
        lookup = null;
        pick = null;
        constructor(A) {
            this.#A = A.maxTTL, this.#B = A.maxItems, this.dualStack = A.dualStack, this.affinity = A.affinity, this.lookup = A.lookup ?? this.#Z, this.pick = A.pick ?? this.#D
        }
        get full() {
            return this.#Q.size === this.#B
        }
        runLookup(A, B, Q) {
            let Z = this.#Q.get(A.hostname);
            if (Z == null && this.full) {
                Q(null, A.origin);
                return
            }
            let D = {
                affinity: this.affinity,
                dualStack: this.dualStack,
                lookup: this.lookup,
                pick: this.pick,
                ...B.dns,
                maxTTL: this.#A,
                maxItems: this.#B
            };
            if (Z == null) this.lookup(A, D, (G, F) => {
                if (G || F == null || F.length === 0) {
                    Q(G ?? new syQ("No DNS entries found"));
                    return
                }
                this.setRecords(A, F);
                let I = this.#Q.get(A.hostname),
                    Y = this.pick(A, I, D.affinity),
                    W;
                if (typeof Y.port === "number") W = `:${Y.port}`;
                else if (A.port !== "") W = `:${A.port}`;
                else W = "";
                Q(null, `${A.protocol}//${Y.family===6?`[${Y.address}]`:Y.address}${W}`)
            });
            else {
                let G = this.pick(A, Z, D.affinity);
                if (G == null) {
                    this.#Q.delete(A.hostname), this.runLookup(A, B, Q);
                    return
                }
                let F;
                if (typeof G.port === "number") F = `:${G.port}`;
                else if (A.port !== "") F = `:${A.port}`;
                else F = "";
                Q(null, `${A.protocol}//${G.family===6?`[${G.address}]`:G.address}${F}`)
            }
        }
        #Z(A, B, Q) {
            nyQ(A.hostname, {
                all: !0,
                family: this.dualStack === !1 ? this.affinity : 0,
                order: "ipv4first"
            }, (Z, D) => {
                if (Z) return Q(Z);
                let G = new Map;
                for (let F of D) G.set(`${F.address}:${F.family}`, F);
                Q(null, G.values())
            })
        }
        #D(A, B, Q) {
            let Z = null,
                {
                    records: D,
                    offset: G
                } = B,
                F;
            if (this.dualStack) {
                if (Q == null)
                    if (G == null || G === OSA) B.offset = 0, Q = 4;
                    else B.offset++, Q = (B.offset & 1) === 1 ? 6 : 4;
                if (D[Q] != null && D[Q].ips.length > 0) F = D[Q];
                else F = D[Q === 4 ? 6 : 4]
            } else F = D[Q];
            if (F == null || F.ips.length === 0) return Z;
            if (F.offset == null || F.offset === OSA) F.offset = 0;
            else F.offset++;
            let I = F.offset % F.ips.length;
            if (Z = F.ips[I] ?? null, Z == null) return Z;
            if (Date.now() - Z.timestamp > Z.ttl) return F.ips.splice(I, 1), this.pick(A, B, Q);
            return Z
        }
        setRecords(A, B) {
            let Q = Date.now(),
                Z = {
                    records: {
                        4: null,
                        6: null
                    }
                };
            for (let D of B) {
                if (D.timestamp = Q, typeof D.ttl === "number") D.ttl = Math.min(D.ttl, this.#A);
                else D.ttl = this.#A;
                let G = Z.records[D.family] ?? {
                    ips: []
                };
                G.ips.push(D), Z.records[D.family] = G
            }
            this.#Q.set(A.hostname, Z)
        }
        getHandler(A, B) {
            return new PSA(this, A, B)
        }
    }
    class PSA extends ayQ {
        #A = null;
        #B = null;
        #Q = null;
        #Z = null;
        #D = null;
        constructor(A, {
            origin: B,
            handler: Q,
            dispatch: Z
        }, D) {
            super(Q);
            this.#D = B, this.#Z = Q, this.#B = {
                ...D
            }, this.#A = A, this.#Q = Z
        }
        onError(A) {
            switch (A.code) {
                case "ETIMEDOUT":
                case "ECONNREFUSED": {
                    if (this.#A.dualStack) {
                        this.#A.runLookup(this.#D, this.#B, (B, Q) => {
                            if (B) return this.#Z.onError(B);
                            let Z = {
                                ...this.#B,
                                origin: Q
                            };
                            this.#Q(Z, this)
                        });
                        return
                    }
                    this.#Z.onError(A);
                    return
                }
                case "ENOTFOUND":
                    this.#A.deleteRecord(this.#D);
                default:
                    this.#Z.onError(A);
                    break
            }
        }
    }
    SSA.exports = (A) => {
        if (A?.maxTTL != null && (typeof A?.maxTTL !== "number" || A?.maxTTL < 0)) throw new gn("Invalid maxTTL. Must be a positive number");
        if (A?.maxItems != null && (typeof A?.maxItems !== "number" || A?.maxItems < 1)) throw new gn("Invalid maxItems. Must be a positive number and greater than zero");
        if (A?.affinity != null && A?.affinity !== 4 && A?.affinity !== 6) throw new gn("Invalid affinity. Must be either 4 or 6");
        if (A?.dualStack != null && typeof A?.dualStack !== "boolean") throw new gn("Invalid dualStack. Must be a boolean");
        if (A?.lookup != null && typeof A?.lookup !== "function") throw new gn("Invalid lookup. Must be a function");
        if (A?.pick != null && typeof A?.pick !== "function") throw new gn("Invalid pick. Must be a function");
        let B = A?.dualStack ?? !0,
            Q;
        if (B) Q = A?.affinity ?? null;
        else Q = A?.affinity ?? 4;
        let Z = {
                maxTTL: A?.maxTTL ?? 1e4,
                lookup: A?.lookup ?? null,
                pick: A?.pick ?? null,
                dualStack: B,
                affinity: Q,
                maxItems: A?.maxItems ?? 1 / 0
            },
            D = new TSA(Z);
        return (G) => {
            return function F(I, Y) {
                let W = I.origin.constructor === URL ? I.origin : new URL(I.origin);
                if (iyQ(W.hostname) !== 0) return G(I, Y);
                return D.runLookup(W, I, (J, X) => {
                    if (J) return Y.onError(J);
                    let V = null;
                    V = {
                        ...I,
                        servername: W.hostname,
                        origin: X,
                        headers: {
                            host: W.hostname,
                            ...I.headers
                        }
                    }, G(V, D.getHandler({
                        origin: W,
                        dispatch: G,
                        handler: Y
                    }, I))
                }), !0
            }
        }
    }
});