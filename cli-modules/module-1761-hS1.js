var hS1 = E((tBB, eBB) => {
    (function() {
        var A;
        eBB.exports = A = function() {
            class B {
                constructor(Q) {
                    this.nodes = Q
                }
                clone() {
                    return this.nodes = null
                }
                getNamedItem(Q) {
                    return this.nodes[Q]
                }
                setNamedItem(Q) {
                    var Z = this.nodes[Q.nodeName];
                    return this.nodes[Q.nodeName] = Q, Z || null
                }
                removeNamedItem(Q) {
                    var Z = this.nodes[Q];
                    return delete this.nodes[Q], Z || null
                }
                item(Q) {
                    return this.nodes[Object.keys(this.nodes)[Q]] || null
                }
                getNamedItemNS(Q, Z) {
                    throw new Error("This DOM method is not implemented.")
                }
                setNamedItemNS(Q) {
                    throw new Error("This DOM method is not implemented.")
                }
                removeNamedItemNS(Q, Z) {
                    throw new Error("This DOM method is not implemented.")
                }
            }
            return Object.defineProperty(B.prototype, "length", {
                get: function() {
                    return Object.keys(this.nodes).length || 0
                }
            }), B
        }.call(this)
    }).call(tBB)
});