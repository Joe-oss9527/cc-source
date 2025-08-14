var nk0 = E((Xu8, ik0) => {
    var {
        PassThrough: OeB
    } = W1("stream");
    ik0.exports = function() {
        var A = [],
            B = new OeB({
                objectMode: !0
            });
        return B.setMaxListeners(0), B.add = Q, B.isEmpty = Z, B.on("unpipe", D), Array.prototype.slice.call(arguments).forEach(Q), B;

        function Q(G) {
            if (Array.isArray(G)) return G.forEach(Q), this;
            return A.push(G), G.once("end", D.bind(null, G)), G.once("error", B.emit.bind(B, "error")), G.pipe(B, {
                end: !1
            }), this
        }

        function Z() {
            return A.length == 0
        }

        function D(G) {
            if (A = A.filter(function(F) {
                    return F !== G
                }), !A.length && B.readable) B.end()
        }
    }
});