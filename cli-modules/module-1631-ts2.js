var ts2 = E((zm5, os2) => {
    os2.exports = MJ0;

    function MJ0(A, B) {
        if (typeof A === "string") B = A, A = void 0;
        var Q = [];

        function Z(G) {
            if (typeof G !== "string") {
                var F = D();
                if (MJ0.verbose) console.log("codegen: " + F);
                if (F = "return " + F, G) {
                    var I = Object.keys(G),
                        Y = new Array(I.length + 1),
                        W = new Array(I.length),
                        J = 0;
                    while (J < I.length) Y[J] = I[J], W[J] = G[I[J++]];
                    return Y[J] = F, Function.apply(null, Y).apply(null, W)
                }
                return Function(F)()
            }
            var X = new Array(arguments.length - 1),
                V = 0;
            while (V < X.length) X[V] = arguments[++V];
            if (V = 0, G = G.replace(/%([%dfijs])/g, function K(C, H) {
                    var z = X[V++];
                    switch (H) {
                        case "d":
                        case "f":
                            return String(Number(z));
                        case "i":
                            return String(Math.floor(z));
                        case "j":
                            return JSON.stringify(z);
                        case "s":
                            return String(z)
                    }
                    return "%"
                }), V !== X.length) throw Error("parameter count mismatch");
            return Q.push(G), Z
        }

        function D(G) {
            return "function " + (G || B || "") + "(" + (A && A.join(",") || "") + `){
  ` + Q.join(`
  `) + `
}`
        }
        return Z.toString = D, Z
    }
    MJ0.verbose = !1
});