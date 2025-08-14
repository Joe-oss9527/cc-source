var Vn1 = E((I1A) => {
    Object.defineProperty(I1A, "__esModule", {
        value: !0
    });
    I1A.ChecksumStream = void 0;
    var Mf9 = xp(),
        Rf9 = W1("stream");
    class F1A extends Rf9.Duplex {
        constructor({
            expectedChecksum: A,
            checksum: B,
            source: Q,
            checksumSourceLocation: Z,
            base64Encoder: D
        }) {
            var G, F;
            super();
            if (typeof Q.pipe === "function") this.source = Q;
            else throw new Error(`@smithy/util-stream: unsupported source type ${(F=(G=Q===null||Q===void 0?void 0:Q.constructor)===null||G===void 0?void 0:G.name)!==null&&F!==void 0?F:Q} in ChecksumStream.`);
            this.base64Encoder = D !== null && D !== void 0 ? D : Mf9.toBase64, this.expectedChecksum = A, this.checksum = B, this.checksumSourceLocation = Z, this.source.pipe(this)
        }
        _read(A) {}
        _write(A, B, Q) {
            try {
                this.checksum.update(A), this.push(A)
            } catch (Z) {
                return Q(Z)
            }
            return Q()
        }
        async _final(A) {
            try {
                let B = await this.checksum.digest(),
                    Q = this.base64Encoder(B);
                if (this.expectedChecksum !== Q) return A(new Error(`Checksum mismatch: expected "${this.expectedChecksum}" but received "${Q}" in response header "${this.checksumSourceLocation}".`))
            } catch (B) {
                return A(B)
            }
            return this.push(null), A()
        }
    }
    I1A.ChecksumStream = F1A
});