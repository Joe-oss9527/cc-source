var fRB = E((IG3, bRB) => {
    var p88 = _v1(),
        i88 = Lq0(),
        n88 = sM();
    class vRB extends p88 {
        constructor(A, B) {
            super(A, B);
            this.posTracker = n88.install(A, i88), this.lastErrOffset = -1
        }
        _reportError(A) {
            if (this.lastErrOffset !== this.posTracker.offset) this.lastErrOffset = this.posTracker.offset, super._reportError(A)
        }
    }
    bRB.exports = vRB
});