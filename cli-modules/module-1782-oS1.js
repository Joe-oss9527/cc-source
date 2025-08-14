var oS1 = E((d9B, c9B) => {
    (function() {
        var A, B;
        B = EK0(), c9B.exports = A = class Q extends B {
            constructor(Z) {
                super(Z)
            }
            document(Z, D) {
                var G, F, I, Y, W;
                D = this.filterOptions(D), Y = "", W = Z.children;
                for (F = 0, I = W.length; F < I; F++) G = W[F], Y += this.writeChildNode(G, D, 0);
                if (D.pretty && Y.slice(-D.newline.length) === D.newline) Y = Y.slice(0, -D.newline.length);
                return Y
            }
        }
    }).call(d9B)
});