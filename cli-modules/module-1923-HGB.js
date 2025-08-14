var HGB = E((KGB) => {
    Object.defineProperty(KGB, "__esModule", {
        value: !0
    });
    KGB.Sha256 = void 0;
    var VGB = Yz0(),
        Jk1 = Wz0(),
        Wk1 = dDB(),
        Xz0 = XGB(),
        ov6 = function() {
            function A(B) {
                this.secret = B, this.hash = new Wk1.RawSha256, this.reset()
            }
            return A.prototype.update = function(B) {
                if (Xz0.isEmptyData(B) || this.error) return;
                try {
                    this.hash.update(Xz0.convertToBuffer(B))
                } catch (Q) {
                    this.error = Q
                }
            }, A.prototype.digestSync = function() {
                if (this.error) throw this.error;
                if (this.outer) {
                    if (!this.outer.finished) this.outer.update(this.hash.digest());
                    return this.outer.digest()
                }
                return this.hash.digest()
            }, A.prototype.digest = function() {
                return VGB.__awaiter(this, void 0, void 0, function() {
                    return VGB.__generator(this, function(B) {
                        return [2, this.digestSync()]
                    })
                })
            }, A.prototype.reset = function() {
                if (this.hash = new Wk1.RawSha256, this.secret) {
                    this.outer = new Wk1.RawSha256;
                    var B = tv6(this.secret),
                        Q = new Uint8Array(Jk1.BLOCK_SIZE);
                    Q.set(B);
                    for (var Z = 0; Z < Jk1.BLOCK_SIZE; Z++) B[Z] ^= 54, Q[Z] ^= 92;
                    this.hash.update(B), this.outer.update(Q);
                    for (var Z = 0; Z < B.byteLength; Z++) B[Z] = 0
                }
            }, A
        }();
    KGB.Sha256 = ov6;

    function tv6(A) {
        var B = Xz0.convertToBuffer(A);
        if (B.byteLength > Jk1.BLOCK_SIZE) {
            var Q = new Wk1.RawSha256;
            Q.update(B), B = Q.digest()
        }
        var Z = new Uint8Array(Jk1.BLOCK_SIZE);
        return Z.set(B), Z
    }
});