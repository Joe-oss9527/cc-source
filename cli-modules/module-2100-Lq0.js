var Lq0 = E((QG3, NRB) => {
    var h88 = sM();
    class qRB extends h88 {
        constructor(A) {
            super(A);
            this.preprocessor = A, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.offset = 0, this.col = 0, this.line = 1
        }
        _getOverriddenMethods(A, B) {
            return {
                advance() {
                    let Q = this.pos + 1,
                        Z = this.html[Q];
                    if (A.isEol) A.isEol = !1, A.line++, A.lineStartPos = Q;
                    if (Z === `
` || Z === "\r" && this.html[Q + 1] !== `
`) A.isEol = !0;
                    return A.col = Q - A.lineStartPos + 1, A.offset = A.droppedBufferSize + Q, B.advance.call(this)
                },
                retreat() {
                    B.retreat.call(this), A.isEol = !1, A.col = this.pos - A.lineStartPos + 1
                },
                dropParsedChunk() {
                    let Q = this.pos;
                    B.dropParsedChunk.call(this);
                    let Z = Q - this.pos;
                    A.lineStartPos -= Z, A.droppedBufferSize += Z, A.offset = A.droppedBufferSize + this.pos
                }
            }
        }
    }
    NRB.exports = qRB
});