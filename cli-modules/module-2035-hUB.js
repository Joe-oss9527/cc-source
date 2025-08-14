var hUB = E((P93, fUB) => {
    var vUB = Aw0(),
        bUB = P93;
    (function() {
        function A(W) {
            return W < 10 ? "0" + W : W
        }
        var B = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
            Q = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
            Z, D, G = {
                "\b": "\\b",
                "\t": "\\t",
                "\n": "\\n",
                "\f": "\\f",
                "\r": "\\r",
                '"': "\\\"",
                "\\": "\\\\"
            },
            F;

        function I(W) {
            return Q.lastIndex = 0, Q.test(W) ? '"' + W.replace(Q, function(J) {
                var X = G[J];
                return typeof X === "string" ? X : "\\u" + ("0000" + J.charCodeAt(0).toString(16)).slice(-4)
            }) + '"' : '"' + W + '"'
        }

        function Y(W, J) {
            var X, V, K, C, H = Z,
                z, $ = J[W],
                L = $ != null && ($ instanceof vUB || vUB.isBigNumber($));
            if ($ && typeof $ === "object" && typeof $.toJSON === "function") $ = $.toJSON(W);
            if (typeof F === "function") $ = F.call(J, W, $);
            switch (typeof $) {
                case "string":
                    if (L) return $;
                    else return I($);
                case "number":
                    return isFinite($) ? String($) : "null";
                case "boolean":
                case "null":
                case "bigint":
                    return String($);
                case "object":
                    if (!$) return "null";
                    if (Z += D, z = [], Object.prototype.toString.apply($) === "[object Array]") {
                        C = $.length;
                        for (X = 0; X < C; X += 1) z[X] = Y(X, $) || "null";
                        return K = z.length === 0 ? "[]" : Z ? `[
` + Z + z.join(`,
` + Z) + `
` + H + "]" : "[" + z.join(",") + "]", Z = H, K
                    }
                    if (F && typeof F === "object") {
                        C = F.length;
                        for (X = 0; X < C; X += 1)
                            if (typeof F[X] === "string") {
                                if (V = F[X], K = Y(V, $), K) z.push(I(V) + (Z ? ": " : ":") + K)
                            }
                    } else Object.keys($).forEach(function(N) {
                        var R = Y(N, $);
                        if (R) z.push(I(N) + (Z ? ": " : ":") + R)
                    });
                    return K = z.length === 0 ? "{}" : Z ? `{
` + Z + z.join(`,
` + Z) + `
` + H + "}" : "{" + z.join(",") + "}", Z = H, K
            }
        }
        if (typeof bUB.stringify !== "function") bUB.stringify = function(W, J, X) {
            var V;
            if (Z = "", D = "", typeof X === "number")
                for (V = 0; V < X; V += 1) D += " ";
            else if (typeof X === "string") D = X;
            if (F = J, J && typeof J !== "function" && (typeof J !== "object" || typeof J.length !== "number")) throw new Error("JSON.stringify");
            return Y("", {
                "": W
            })
        }
    })()
});