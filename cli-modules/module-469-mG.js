var mG = E((f05, S3A) => {
    var {
        defineProperty: VH1,
        getOwnPropertyDescriptor: wAQ,
        getOwnPropertyNames: $AQ
    } = Object, qAQ = Object.prototype.hasOwnProperty, T3A = (A, B) => VH1(A, "name", {
        value: B,
        configurable: !0
    }), NAQ = (A, B) => {
        for (var Q in B) VH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LAQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $AQ(B))
                if (!qAQ.call(A, D) && D !== Q) VH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MAQ = (A) => LAQ(VH1({}, "__esModule", {
        value: !0
    }), A), P3A = {};
    NAQ(P3A, {
        Hash: () => TAQ
    });
    S3A.exports = MAQ(P3A);
    var hs1 = DZ(),
        RAQ = nB(),
        OAQ = W1("buffer"),
        O3A = W1("crypto"),
        TAQ = class {
            static {
                T3A(this, "Hash")
            }
            constructor(A, B) {
                this.algorithmIdentifier = A, this.secret = B, this.reset()
            }
            update(A, B) {
                this.hash.update(RAQ.toUint8Array(gs1(A, B)))
            }
            digest() {
                return Promise.resolve(this.hash.digest())
            }
            reset() {
                this.hash = this.secret ? O3A.createHmac(this.algorithmIdentifier, gs1(this.secret)) : O3A.createHash(this.algorithmIdentifier)
            }
        };

    function gs1(A, B) {
        if (OAQ.Buffer.isBuffer(A)) return A;
        if (typeof A === "string") return hs1.fromString(A, B);
        if (ArrayBuffer.isView(A)) return hs1.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength);
        return hs1.fromArrayBuffer(A)
    }
    T3A(gs1, "castSourceData")
});