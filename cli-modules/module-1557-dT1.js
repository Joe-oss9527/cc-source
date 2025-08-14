var dT1 = E((fg5, Vp2) => {
    Vp2.exports = O8;
    var qE = QM(),
        CW0, mT1 = qE.LongBits,
        Wp2 = qE.base64,
        Jp2 = qE.utf8;

    function _31(A, B, Q) {
        this.fn = A, this.len = B, this.next = void 0, this.val = Q
    }

    function zW0() {}

    function xI6(A) {
        this.head = A.head, this.tail = A.tail, this.len = A.len, this.next = A.states
    }

    function O8() {
        this.len = 0, this.head = new _31(zW0, 0, 0), this.tail = this.head, this.states = null
    }
    var Xp2 = function A() {
        return qE.Buffer ? function B() {
            return (O8.create = function Q() {
                return new CW0
            })()
        } : function B() {
            return new O8
        }
    };
    O8.create = Xp2();
    O8.alloc = function A(B) {
        return new qE.Array(B)
    };
    if (qE.Array !== Array) O8.alloc = qE.pool(O8.alloc, qE.Array.prototype.subarray);
    O8.prototype._push = function A(B, Q, Z) {
        return this.tail = this.tail.next = new _31(B, Q, Z), this.len += Q, this
    };

    function EW0(A, B, Q) {
        B[Q] = A & 255
    }

    function vI6(A, B, Q) {
        while (A > 127) B[Q++] = A & 127 | 128, A >>>= 7;
        B[Q] = A
    }

    function UW0(A, B) {
        this.len = A, this.next = void 0, this.val = B
    }
    UW0.prototype = Object.create(_31.prototype);
    UW0.prototype.fn = vI6;
    O8.prototype.uint32 = function A(B) {
        return this.len += (this.tail = this.tail.next = new UW0((B = B >>> 0) < 128 ? 1 : B < 16384 ? 2 : B < 2097152 ? 3 : B < 268435456 ? 4 : 5, B)).len, this
    };
    O8.prototype.int32 = function A(B) {
        return B < 0 ? this._push(wW0, 10, mT1.fromNumber(B)) : this.uint32(B)
    };
    O8.prototype.sint32 = function A(B) {
        return this.uint32((B << 1 ^ B >> 31) >>> 0)
    };

    function wW0(A, B, Q) {
        while (A.hi) B[Q++] = A.lo & 127 | 128, A.lo = (A.lo >>> 7 | A.hi << 25) >>> 0, A.hi >>>= 7;
        while (A.lo > 127) B[Q++] = A.lo & 127 | 128, A.lo = A.lo >>> 7;
        B[Q++] = A.lo
    }
    O8.prototype.uint64 = function A(B) {
        var Q = mT1.from(B);
        return this._push(wW0, Q.length(), Q)
    };
    O8.prototype.int64 = O8.prototype.uint64;
    O8.prototype.sint64 = function A(B) {
        var Q = mT1.from(B).zzEncode();
        return this._push(wW0, Q.length(), Q)
    };
    O8.prototype.bool = function A(B) {
        return this._push(EW0, 1, B ? 1 : 0)
    };

    function HW0(A, B, Q) {
        B[Q] = A & 255, B[Q + 1] = A >>> 8 & 255, B[Q + 2] = A >>> 16 & 255, B[Q + 3] = A >>> 24
    }
    O8.prototype.fixed32 = function A(B) {
        return this._push(HW0, 4, B >>> 0)
    };
    O8.prototype.sfixed32 = O8.prototype.fixed32;
    O8.prototype.fixed64 = function A(B) {
        var Q = mT1.from(B);
        return this._push(HW0, 4, Q.lo)._push(HW0, 4, Q.hi)
    };
    O8.prototype.sfixed64 = O8.prototype.fixed64;
    O8.prototype.float = function A(B) {
        return this._push(qE.float.writeFloatLE, 4, B)
    };
    O8.prototype.double = function A(B) {
        return this._push(qE.float.writeDoubleLE, 8, B)
    };
    var bI6 = qE.Array.prototype.set ? function A(B, Q, Z) {
        Q.set(B, Z)
    } : function A(B, Q, Z) {
        for (var D = 0; D < B.length; ++D) Q[Z + D] = B[D]
    };
    O8.prototype.bytes = function A(B) {
        var Q = B.length >>> 0;
        if (!Q) return this._push(EW0, 1, 0);
        if (qE.isString(B)) {
            var Z = O8.alloc(Q = Wp2.length(B));
            Wp2.decode(B, Z, 0), B = Z
        }
        return this.uint32(Q)._push(bI6, Q, B)
    };
    O8.prototype.string = function A(B) {
        var Q = Jp2.length(B);
        return Q ? this.uint32(Q)._push(Jp2.write, Q, B) : this._push(EW0, 1, 0)
    };
    O8.prototype.fork = function A() {
        return this.states = new xI6(this), this.head = this.tail = new _31(zW0, 0, 0), this.len = 0, this
    };
    O8.prototype.reset = function A() {
        if (this.states) this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next;
        else this.head = this.tail = new _31(zW0, 0, 0), this.len = 0;
        return this
    };
    O8.prototype.ldelim = function A() {
        var B = this.head,
            Q = this.tail,
            Z = this.len;
        if (this.reset().uint32(Z), Z) this.tail.next = B.next, this.tail = Q, this.len += Z;
        return this
    };
    O8.prototype.finish = function A() {
        var B = this.head.next,
            Q = this.constructor.alloc(this.len),
            Z = 0;
        while (B) B.fn(B.val, Q, Z), Z += B.len, B = B.next;
        return Q
    };
    O8._configure = function(A) {
        CW0 = A, O8.create = Xp2(), CW0._configure()
    }
});