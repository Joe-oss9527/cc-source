var Mp2 = E((ug5, Lp2) => {
    Lp2.exports = Zm;
    var Np2 = lT1();
    (Zm.prototype = Object.create(Np2.prototype)).constructor = Zm;
    var qp2 = QM();

    function Zm(A) {
        Np2.call(this, A)
    }
    Zm._configure = function() {
        if (qp2.Buffer) Zm.prototype._slice = qp2.Buffer.prototype.slice
    };
    Zm.prototype.string = function A() {
        var B = this.uint32();
        return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + B, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + B, this.len))
    };
    Zm._configure()
});