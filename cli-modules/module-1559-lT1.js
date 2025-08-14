var lT1 = E((gg5, $p2) => {
    $p2.exports = KG;
    var Q$ = QM(),
        qW0, Up2 = Q$.LongBits,
        hI6 = Q$.utf8;

    function Z$(A, B) {
        return RangeError("index out of range: " + A.pos + " + " + (B || 1) + " > " + A.len)
    }

    function KG(A) {
        this.buf = A, this.pos = 0, this.len = A.length
    }
    var zp2 = typeof Uint8Array !== "undefined" ? function A(B) {
            if (B instanceof Uint8Array || Array.isArray(B)) return new KG(B);
            throw Error("illegal buffer")
        } : function A(B) {
            if (Array.isArray(B)) return new KG(B);
            throw Error("illegal buffer")
        },
        wp2 = function A() {
            return Q$.Buffer ? function B(Q) {
                return (KG.create = function Z(D) {
                    return Q$.Buffer.isBuffer(D) ? new qW0(D) : zp2(D)
                })(Q)
            } : zp2
        };
    KG.create = wp2();
    KG.prototype._slice = Q$.Array.prototype.subarray || Q$.Array.prototype.slice;
    KG.prototype.uint32 = function A() {
        var B = 4294967295;
        return function Q() {
            if (B = (this.buf[this.pos] & 127) >>> 0, this.buf[this.pos++] < 128) return B;
            if (B = (B | (this.buf[this.pos] & 127) << 7) >>> 0, this.buf[this.pos++] < 128) return B;
            if (B = (B | (this.buf[this.pos] & 127) << 14) >>> 0, this.buf[this.pos++] < 128) return B;
            if (B = (B | (this.buf[this.pos] & 127) << 21) >>> 0, this.buf[this.pos++] < 128) return B;
            if (B = (B | (this.buf[this.pos] & 15) << 28) >>> 0, this.buf[this.pos++] < 128) return B;
            if ((this.pos += 5) > this.len) throw this.pos = this.len, Z$(this, 10);
            return B
        }
    }();
    KG.prototype.int32 = function A() {
        return this.uint32() | 0
    };
    KG.prototype.sint32 = function A() {
        var B = this.uint32();
        return B >>> 1 ^ -(B & 1) | 0
    };

    function $W0() {
        var A = new Up2(0, 0),
            B = 0;
        if (this.len - this.pos > 4) {
            for (; B < 4; ++B)
                if (A.lo = (A.lo | (this.buf[this.pos] & 127) << B * 7) >>> 0, this.buf[this.pos++] < 128) return A;
            if (A.lo = (A.lo | (this.buf[this.pos] & 127) << 28) >>> 0, A.hi = (A.hi | (this.buf[this.pos] & 127) >> 4) >>> 0, this.buf[this.pos++] < 128) return A;
            B = 0
        } else {
            for (; B < 3; ++B) {
                if (this.pos >= this.len) throw Z$(this);
                if (A.lo = (A.lo | (this.buf[this.pos] & 127) << B * 7) >>> 0, this.buf[this.pos++] < 128) return A
            }
            return A.lo = (A.lo | (this.buf[this.pos++] & 127) << B * 7) >>> 0, A
        }
        if (this.len - this.pos > 4) {
            for (; B < 5; ++B)
                if (A.hi = (A.hi | (this.buf[this.pos] & 127) << B * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return A
        } else
            for (; B < 5; ++B) {
                if (this.pos >= this.len) throw Z$(this);
                if (A.hi = (A.hi | (this.buf[this.pos] & 127) << B * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return A
            }
        throw Error("invalid varint encoding")
    }
    KG.prototype.bool = function A() {
        return this.uint32() !== 0
    };

    function cT1(A, B) {
        return (A[B - 4] | A[B - 3] << 8 | A[B - 2] << 16 | A[B - 1] << 24) >>> 0
    }
    KG.prototype.fixed32 = function A() {
        if (this.pos + 4 > this.len) throw Z$(this, 4);
        return cT1(this.buf, this.pos += 4)
    };
    KG.prototype.sfixed32 = function A() {
        if (this.pos + 4 > this.len) throw Z$(this, 4);
        return cT1(this.buf, this.pos += 4) | 0
    };

    function Ep2() {
        if (this.pos + 8 > this.len) throw Z$(this, 8);
        return new Up2(cT1(this.buf, this.pos += 4), cT1(this.buf, this.pos += 4))
    }
    KG.prototype.float = function A() {
        if (this.pos + 4 > this.len) throw Z$(this, 4);
        var B = Q$.float.readFloatLE(this.buf, this.pos);
        return this.pos += 4, B
    };
    KG.prototype.double = function A() {
        if (this.pos + 8 > this.len) throw Z$(this, 4);
        var B = Q$.float.readDoubleLE(this.buf, this.pos);
        return this.pos += 8, B
    };
    KG.prototype.bytes = function A() {
        var B = this.uint32(),
            Q = this.pos,
            Z = this.pos + B;
        if (Z > this.len) throw Z$(this, B);
        if (this.pos += B, Array.isArray(this.buf)) return this.buf.slice(Q, Z);
        if (Q === Z) {
            var D = Q$.Buffer;
            return D ? D.alloc(0) : new this.buf.constructor(0)
        }
        return this._slice.call(this.buf, Q, Z)
    };
    KG.prototype.string = function A() {
        var B = this.bytes();
        return hI6.read(B, 0, B.length)
    };
    KG.prototype.skip = function A(B) {
        if (typeof B === "number") {
            if (this.pos + B > this.len) throw Z$(this, B);
            this.pos += B
        } else
            do
                if (this.pos >= this.len) throw Z$(this); while (this.buf[this.pos++] & 128);
        return this
    };
    KG.prototype.skipType = function(A) {
        switch (A) {
            case 0:
                this.skip();
                break;
            case 1:
                this.skip(8);
                break;
            case 2:
                this.skip(this.uint32());
                break;
            case 3:
                while ((A = this.uint32() & 7) !== 4) this.skipType(A);
                break;
            case 5:
                this.skip(4);
                break;
            default:
                throw Error("invalid wire type " + A + " at offset " + this.pos)
        }
        return this
    };
    KG._configure = function(A) {
        qW0 = A, KG.create = wp2(), qW0._configure();
        var B = Q$.Long ? "toLong" : "toNumber";
        Q$.merge(KG.prototype, {
            int64: function Q() {
                return $W0.call(this)[B](!1)
            },
            uint64: function Q() {
                return $W0.call(this)[B](!0)
            },
            sint64: function Q() {
                return $W0.call(this).zzDecode()[B](!1)
            },
            fixed64: function Q() {
                return Ep2.call(this)[B](!0)
            },
            sfixed64: function Q() {
                return Ep2.call(this)[B](!1)
            }
        })
    }
});