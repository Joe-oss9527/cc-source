var qw0 = E((o93, D$B) => {
    var fx1 = w11().Buffer,
        d28 = W1("stream"),
        c28 = W1("util");

    function hx1(A) {
        if (this.buffer = null, this.writable = !0, this.readable = !0, !A) return this.buffer = fx1.alloc(0), this;
        if (typeof A.pipe === "function") return this.buffer = fx1.alloc(0), A.pipe(this), this;
        if (A.length || typeof A === "object") return this.buffer = A, this.writable = !1, process.nextTick(function() {
            this.emit("end", A), this.readable = !1, this.emit("close")
        }.bind(this)), this;
        throw new TypeError("Unexpected data type (" + typeof A + ")")
    }
    c28.inherits(hx1, d28);
    hx1.prototype.write = function A(B) {
        this.buffer = fx1.concat([this.buffer, fx1.from(B)]), this.emit("data", B)
    };
    hx1.prototype.end = function A(B) {
        if (B) this.write(B);
        this.emit("end", B), this.emit("close"), this.writable = !1, this.readable = !1
    };
    D$B.exports = hx1
});