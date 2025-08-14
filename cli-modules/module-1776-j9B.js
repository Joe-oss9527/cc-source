var j9B = E((P9B, S9B) => {
    (function() {
        var A;
        S9B.exports = A = function() {
            class B {
                constructor(Q) {
                    this.nodes = Q
                }
                clone() {
                    return this.nodes = null
                }
                item(Q) {
                    return this.nodes[Q] || null
                }
            }
            return Object.defineProperty(B.prototype, "length", {
                get: function() {
                    return this.nodes.length || 0
                }
            }), B
        }.call(this)
    }).call(P9B)
});