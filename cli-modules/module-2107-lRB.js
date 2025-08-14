var lRB = E((WG3, cRB) => {
    var o88 = _v1(),
        t88 = uRB(),
        e88 = Rq0(),
        mRB = sM();
    class dRB extends o88 {
        constructor(A, B) {
            super(A, B);
            this.opts = B, this.ctLoc = null, this.locBeforeToken = !1
        }
        _setErrorLocation(A) {
            if (this.ctLoc) A.startLine = this.ctLoc.startLine, A.startCol = this.ctLoc.startCol, A.startOffset = this.ctLoc.startOffset, A.endLine = this.locBeforeToken ? this.ctLoc.startLine : this.ctLoc.endLine, A.endCol = this.locBeforeToken ? this.ctLoc.startCol : this.ctLoc.endCol, A.endOffset = this.locBeforeToken ? this.ctLoc.startOffset : this.ctLoc.endOffset
        }
        _getOverriddenMethods(A, B) {
            return {
                _bootstrap(Q, Z) {
                    B._bootstrap.call(this, Q, Z), mRB.install(this.tokenizer, t88, A.opts), mRB.install(this.tokenizer, e88)
                },
                _processInputToken(Q) {
                    A.ctLoc = Q.location, B._processInputToken.call(this, Q)
                },
                _err(Q, Z) {
                    A.locBeforeToken = Z && Z.beforeToken, A._reportError(Q)
                }
            }
        }
    }
    cRB.exports = dRB
});