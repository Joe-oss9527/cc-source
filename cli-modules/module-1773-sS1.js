var sS1 = E((N9B, L9B) => {
    (function() {
        var A, B, Q;
        A = EG(), B = h71(), L9B.exports = Q = function() {
            class Z extends B {
                constructor(D, G) {
                    super(D);
                    if (G == null) throw new Error("Missing element text. " + this.debugInfo());
                    this.name = "#text", this.type = A.Text, this.value = this.stringify.text(G)
                }
                clone() {
                    return Object.create(this)
                }
                toString(D) {
                    return this.options.writer.text(this, this.options.writer.filterOptions(D))
                }
                splitText(D) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
                replaceWholeText(D) {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }
            return Object.defineProperty(Z.prototype, "isElementContentWhitespace", {
                get: function() {
                    throw new Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(Z.prototype, "wholeText", {
                get: function() {
                    var D, G, F;
                    F = "", G = this.previousSibling;
                    while (G) F = G.data + F, G = G.previousSibling;
                    F += this.data, D = this.nextSibling;
                    while (D) F = F + D.data, D = D.nextSibling;
                    return F
                }
            }), Z
        }.call(this)
    }).call(N9B)
});