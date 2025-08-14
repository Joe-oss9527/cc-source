var h71 = E((Q9B, Z9B) => {
    (function() {
        var A, B;
        B = hC(), Z9B.exports = A = function() {
            class Q extends B {
                constructor(Z) {
                    super(Z);
                    this.value = ""
                }
                clone() {
                    return Object.create(this)
                }
                substringData(Z, D) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                appendData(Z) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                insertData(Z, D) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                deleteData(Z, D) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                replaceData(Z, D, G) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(Z) {
                    if (!super.isEqualNode(Z)) return !1;
                    if (Z.data !== this.data) return !1;
                    return !0
                }
            }
            return Object.defineProperty(Q.prototype, "data", {
                get: function() {
                    return this.value
                },
                set: function(Z) {
                    return this.value = Z || ""
                }
            }), Object.defineProperty(Q.prototype, "length", {
                get: function() {
                    return this.value.length
                }
            }), Object.defineProperty(Q.prototype, "textContent", {
                get: function() {
                    return this.value
                },
                set: function(Z) {
                    return this.value = Z || ""
                }
            }), Q
        }.call(this)
    }).call(Q9B)
});