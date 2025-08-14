var Gh1 = E((Zj3, _bB) => {
    var fI = j4();
    j8();
    _bB.exports = fI.cipher = fI.cipher || {};
    fI.cipher.algorithms = fI.cipher.algorithms || {};
    fI.cipher.createCipher = function(A, B) {
        var Q = A;
        if (typeof Q === "string") {
            if (Q = fI.cipher.getAlgorithm(Q), Q) Q = Q()
        }
        if (!Q) throw new Error("Unsupported algorithm: " + A);
        return new fI.cipher.BlockCipher({
            algorithm: Q,
            key: B,
            decrypt: !1
        })
    };
    fI.cipher.createDecipher = function(A, B) {
        var Q = A;
        if (typeof Q === "string") {
            if (Q = fI.cipher.getAlgorithm(Q), Q) Q = Q()
        }
        if (!Q) throw new Error("Unsupported algorithm: " + A);
        return new fI.cipher.BlockCipher({
            algorithm: Q,
            key: B,
            decrypt: !0
        })
    };
    fI.cipher.registerAlgorithm = function(A, B) {
        A = A.toUpperCase(), fI.cipher.algorithms[A] = B
    };
    fI.cipher.getAlgorithm = function(A) {
        if (A = A.toUpperCase(), A in fI.cipher.algorithms) return fI.cipher.algorithms[A];
        return null
    };
    var UR0 = fI.cipher.BlockCipher = function(A) {
        this.algorithm = A.algorithm, this.mode = this.algorithm.mode, this.blockSize = this.mode.blockSize, this._finish = !1, this._input = null, this.output = null, this._op = A.decrypt ? this.mode.decrypt : this.mode.encrypt, this._decrypt = A.decrypt, this.algorithm.initialize(A)
    };
    UR0.prototype.start = function(A) {
        A = A || {};
        var B = {};
        for (var Q in A) B[Q] = A[Q];
        B.decrypt = this._decrypt, this._finish = !1, this._input = fI.util.createBuffer(), this.output = A.output || fI.util.createBuffer(), this.mode.start(B)
    };
    UR0.prototype.update = function(A) {
        if (A) this._input.putBuffer(A);
        while (!this._op.call(this.mode, this._input, this.output, this._finish) && !this._finish);
        this._input.compact()
    };
    UR0.prototype.finish = function(A) {
        if (A && (this.mode.name === "ECB" || this.mode.name === "CBC")) this.mode.pad = function(Q) {
            return A(this.blockSize, Q, !1)
        }, this.mode.unpad = function(Q) {
            return A(this.blockSize, Q, !0)
        };
        var B = {};
        if (B.decrypt = this._decrypt, B.overflow = this._input.length() % this.blockSize, !this._decrypt && this.mode.pad) {
            if (!this.mode.pad(this._input, B)) return !1
        }
        if (this._finish = !0, this.update(), this._decrypt && this.mode.unpad) {
            if (!this.mode.unpad(this.output, B)) return !1
        }
        if (this.mode.afterFinish) {
            if (!this.mode.afterFinish(this.output, B)) return !1
        }
        return !0
    }
});