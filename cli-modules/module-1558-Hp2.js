var Hp2 = E((hg5, Cp2) => {
    Cp2.exports = ZM;
    var Kp2 = dT1();
    (ZM.prototype = Object.create(Kp2.prototype)).constructor = ZM;
    var Zx = QM();

    function ZM() {
        Kp2.call(this)
    }
    ZM._configure = function() {
        ZM.alloc = Zx._Buffer_allocUnsafe, ZM.writeBytesBuffer = Zx.Buffer && Zx.Buffer.prototype instanceof Uint8Array && Zx.Buffer.prototype.set.name === "set" ? function A(B, Q, Z) {
            Q.set(B, Z)
        } : function A(B, Q, Z) {
            if (B.copy) B.copy(Q, Z, 0, B.length);
            else
                for (var D = 0; D < B.length;) Q[Z++] = B[D++]
        }
    };
    ZM.prototype.bytes = function A(B) {
        if (Zx.isString(B)) B = Zx._Buffer_from(B, "base64");
        var Q = B.length >>> 0;
        if (this.uint32(Q), Q) this._push(ZM.writeBytesBuffer, Q, B);
        return this
    };

    function fI6(A, B, Q) {
        if (A.length < 40) Zx.utf8.write(A, B, Q);
        else if (B.utf8Write) B.utf8Write(A, Q);
        else B.write(A, Q)
    }
    ZM.prototype.string = function A(B) {
        var Q = Zx.Buffer.byteLength(B);
        if (this.uint32(Q), Q) this._push(fI6, Q, B);
        return this
    };
    ZM._configure()
});