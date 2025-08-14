var Ma0 = E((RS9) => {
    var $S9 = W1("url").parse,
        qS9 = {
            ftp: 21,
            gopher: 70,
            http: 80,
            https: 443,
            ws: 80,
            wss: 443
        },
        NS9 = String.prototype.endsWith || function(A) {
            return A.length <= this.length && this.indexOf(A, this.length - A.length) !== -1
        };

    function LS9(A) {
        var B = typeof A === "string" ? $S9(A) : A || {},
            Q = B.protocol,
            Z = B.host,
            D = B.port;
        if (typeof Z !== "string" || !Z || typeof Q !== "string") return "";
        if (Q = Q.split(":", 1)[0], Z = Z.replace(/:\d*$/, ""), D = parseInt(D) || qS9[Q] || 0, !MS9(Z, D)) return "";
        var G = Wp("npm_config_" + Q + "_proxy") || Wp(Q + "_proxy") || Wp("npm_config_proxy") || Wp("all_proxy");
        if (G && G.indexOf("://") === -1) G = Q + "://" + G;
        return G
    }

    function MS9(A, B) {
        var Q = (Wp("npm_config_no_proxy") || Wp("no_proxy")).toLowerCase();
        if (!Q) return !0;
        if (Q === "*") return !1;
        return Q.split(/[,\s]/).every(function(Z) {
            if (!Z) return !0;
            var D = Z.match(/^(.+):(\d+)$/),
                G = D ? D[1] : Z,
                F = D ? parseInt(D[2]) : 0;
            if (F && F !== B) return !0;
            if (!/^[.*]/.test(G)) return A !== G;
            if (G.charAt(0) === "*") G = G.slice(1);
            return !NS9.call(A, G)
        })
    }

    function Wp(A) {
        return process.env[A.toLowerCase()] || process.env[A.toUpperCase()] || ""
    }
    RS9.getProxyForUrl = LS9
});