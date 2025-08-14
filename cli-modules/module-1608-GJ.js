var GJ = E((on2) => {
    Object.defineProperty(on2, "__esModule", {
        value: !0
    });
    on2.Metadata = void 0;
    var gJ6 = G7(),
        uJ6 = b6(),
        mJ6 = tT1(),
        dJ6 = /^[0-9a-z_.-]+$/,
        cJ6 = /^[ -~]*$/;

    function lJ6(A) {
        return dJ6.test(A)
    }

    function pJ6(A) {
        return cJ6.test(A)
    }

    function rn2(A) {
        return A.endsWith("-bin")
    }

    function iJ6(A) {
        return !A.startsWith("grpc-")
    }

    function eT1(A) {
        return A.toLowerCase()
    }

    function sn2(A, B) {
        if (!lJ6(A)) throw new Error('Metadata key "' + A + '" contains illegal characters');
        if (B !== null && B !== void 0)
            if (rn2(A)) {
                if (!Buffer.isBuffer(B)) throw new Error("keys that end with '-bin' must have Buffer values")
            } else {
                if (Buffer.isBuffer(B)) throw new Error("keys that don't end with '-bin' must have String values");
                if (!pJ6(B)) throw new Error('Metadata string value "' + B + '" contains illegal characters')
            }
    }
    class AP1 {
        constructor(A = {}) {
            this.internalRepr = new Map, this.options = A
        }
        set(A, B) {
            A = eT1(A), sn2(A, B), this.internalRepr.set(A, [B])
        }
        add(A, B) {
            A = eT1(A), sn2(A, B);
            let Q = this.internalRepr.get(A);
            if (Q === void 0) this.internalRepr.set(A, [B]);
            else Q.push(B)
        }
        remove(A) {
            A = eT1(A), this.internalRepr.delete(A)
        }
        get(A) {
            return A = eT1(A), this.internalRepr.get(A) || []
        }
        getMap() {
            let A = {};
            for (let [B, Q] of this.internalRepr)
                if (Q.length > 0) {
                    let Z = Q[0];
                    A[B] = Buffer.isBuffer(Z) ? Buffer.from(Z) : Z
                } return A
        }
        clone() {
            let A = new AP1(this.options),
                B = A.internalRepr;
            for (let [Q, Z] of this.internalRepr) {
                let D = Z.map((G) => {
                    if (Buffer.isBuffer(G)) return Buffer.from(G);
                    else return G
                });
                B.set(Q, D)
            }
            return A
        }
        merge(A) {
            for (let [B, Q] of A.internalRepr) {
                let Z = (this.internalRepr.get(B) || []).concat(Q);
                this.internalRepr.set(B, Z)
            }
        }
        setOptions(A) {
            this.options = A
        }
        getOptions() {
            return this.options
        }
        toHttp2Headers() {
            let A = {};
            for (let [B, Q] of this.internalRepr) A[B] = Q.map(nJ6);
            return A
        }
        toJSON() {
            let A = {};
            for (let [B, Q] of this.internalRepr) A[B] = Q;
            return A
        }
        static fromHttp2Headers(A) {
            let B = new AP1;
            for (let Q of Object.keys(A)) {
                if (Q.charAt(0) === ":") continue;
                let Z = A[Q];
                try {
                    if (rn2(Q)) {
                        if (Array.isArray(Z)) Z.forEach((D) => {
                            B.add(Q, Buffer.from(D, "base64"))
                        });
                        else if (Z !== void 0)
                            if (iJ6(Q)) Z.split(",").forEach((D) => {
                                B.add(Q, Buffer.from(D.trim(), "base64"))
                            });
                            else B.add(Q, Buffer.from(Z, "base64"))
                    } else if (Array.isArray(Z)) Z.forEach((D) => {
                        B.add(Q, D)
                    });
                    else if (Z !== void 0) B.add(Q, Z)
                } catch (D) {
                    let G = `Failed to add metadata entry ${Q}: ${Z}. ${mJ6.getErrorMessage(D)}. For more information see https://github.com/grpc/grpc-node/issues/1173`;
                    gJ6.log(uJ6.LogVerbosity.ERROR, G)
                }
            }
            return B
        }
    }
    on2.Metadata = AP1;
    var nJ6 = (A) => {
        return Buffer.isBuffer(A) ? A.toString("base64") : A
    }
});