var PRB = E((DG3, TRB) => {
    var u88 = sM();
    class ORB extends u88 {
        constructor(A, B) {
            super(A);
            this.onItemPop = B.onItemPop
        }
        _getOverriddenMethods(A, B) {
            return {
                pop() {
                    A.onItemPop(this.current), B.pop.call(this)
                },
                popAllUpToHtmlElement() {
                    for (let Q = this.stackTop; Q > 0; Q--) A.onItemPop(this.items[Q]);
                    B.popAllUpToHtmlElement.call(this)
                },
                remove(Q) {
                    A.onItemPop(this.current), B.remove.call(this, Q)
                }
            }
        }
    }
    TRB.exports = ORB
});