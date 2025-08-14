var Fp2 = E((vg5, Gp2) => {
    Gp2.exports = $I;
    var k31 = QM();

    function $I(A, B) {
        this.lo = A >>> 0, this.hi = B >>> 0
    }
    var Qm = $I.zero = new $I(0, 0);
    Qm.toNumber = function() {
        return 0
    };
    Qm.zzEncode = Qm.zzDecode = function() {
        return this
    };
    Qm.length = function() {
        return 1
    };
    var _I6 = $I.zeroHash = "\x00\x00\x00\x00\x00\x00\x00\x00";
    $I.fromNumber = function A(B) {
        if (B === 0) return Qm;
        var Q = B < 0;
        if (Q) B = -B;
        var Z = B >>> 0,
            D = (B - Z) / 4294967296 >>> 0;
        if (Q) {
            if (D = ~D >>> 0, Z = ~Z >>> 0, ++Z > 4294967295) {
                if (Z = 0, ++D > 4294967295) D = 0
            }
        }
        return new $I(Z, D)
    };
    $I.from = function A(B) {
        if (typeof B === "number") return $I.fromNumber(B);
        if (k31.isString(B))
            if (k31.Long) B = k31.Long.fromString(B);
            else return $I.fromNumber(parseInt(B, 10));
        return B.low || B.high ? new $I(B.low >>> 0, B.high >>> 0) : Qm
    };
    $I.prototype.toNumber = function A(B) {
        if (!B && this.hi >>> 31) {
            var Q = ~this.lo + 1 >>> 0,
                Z = ~this.hi >>> 0;
            if (!Q) Z = Z + 1 >>> 0;
            return -(Q + Z * 4294967296)
        }
        return this.lo + this.hi * 4294967296
    };
    $I.prototype.toLong = function A(B) {
        return k31.Long ? new k31.Long(this.lo | 0, this.hi | 0, Boolean(B)) : {
            low: this.lo | 0,
            high: this.hi | 0,
            unsigned: Boolean(B)
        }
    };
    var Qx = String.prototype.charCodeAt;
    $I.fromHash = function A(B) {
        if (B === _I6) return Qm;
        return new $I((Qx.call(B, 0) | Qx.call(B, 1) << 8 | Qx.call(B, 2) << 16 | Qx.call(B, 3) << 24) >>> 0, (Qx.call(B, 4) | Qx.call(B, 5) << 8 | Qx.call(B, 6) << 16 | Qx.call(B, 7) << 24) >>> 0)
    };
    $I.prototype.toHash = function A() {
        return String.fromCharCode(this.lo & 255, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, this.hi & 255, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24)
    };
    $I.prototype.zzEncode = function A() {
        var B = this.hi >> 31;
        return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ B) >>> 0, this.lo = (this.lo << 1 ^ B) >>> 0, this
    };
    $I.prototype.zzDecode = function A() {
        var B = -(this.lo & 1);
        return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ B) >>> 0, this.hi = (this.hi >>> 1 ^ B) >>> 0, this
    };
    $I.prototype.length = function A() {
        var B = this.lo,
            Q = (this.lo >>> 28 | this.hi << 4) >>> 0,
            Z = this.hi >>> 24;
        return Z === 0 ? Q === 0 ? B < 16384 ? B < 128 ? 1 : 2 : B < 2097152 ? 3 : 4 : Q < 16384 ? Q < 128 ? 5 : 6 : Q < 2097152 ? 7 : 8 : Z < 128 ? 9 : 10
    }
});