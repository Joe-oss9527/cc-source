var qf1 = E((wM3, f_B) => {
    f_B.exports = JW;

    function JW(A) {
        if (!A) return Object.create(JW.prototype);
        this.url = A.replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g, "");
        var B = JW.pattern.exec(this.url);
        if (B) {
            if (B[2]) this.scheme = B[2];
            if (B[4]) {
                var Q = B[4].match(JW.userinfoPattern);
                if (Q) this.username = Q[1], this.password = Q[3], B[4] = B[4].substring(Q[0].length);
                if (B[4].match(JW.portPattern)) {
                    var Z = B[4].lastIndexOf(":");
                    this.host = B[4].substring(0, Z), this.port = B[4].substring(Z + 1)
                } else this.host = B[4]
            }
            if (B[5]) this.path = B[5];
            if (B[6]) this.query = B[7];
            if (B[8]) this.fragment = B[9]
        }
    }
    JW.pattern = /^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/;
    JW.userinfoPattern = /^([^@:]*)(:([^@]*))?@/;
    JW.portPattern = /:\d+$/;
    JW.authorityPattern = /^[^:\/?#]+:\/\//;
    JW.hierarchyPattern = /^[^:\/?#]+:\//;
    JW.percentEncode = function A(B) {
        var Q = B.charCodeAt(0);
        if (Q < 256) return "%" + Q.toString(16);
        else throw Error("can't percent-encode codepoints > 255 yet")
    };
    JW.prototype = {
        constructor: JW,
        isAbsolute: function() {
            return !!this.scheme
        },
        isAuthorityBased: function() {
            return JW.authorityPattern.test(this.url)
        },
        isHierarchical: function() {
            return JW.hierarchyPattern.test(this.url)
        },
        toString: function() {
            var A = "";
            if (this.scheme !== void 0) A += this.scheme + ":";
            if (this.isAbsolute()) {
                if (A += "//", this.username || this.password) {
                    if (A += this.username || "", this.password) A += ":" + this.password;
                    A += "@"
                }
                if (this.host) A += this.host
            }
            if (this.port !== void 0) A += ":" + this.port;
            if (this.path !== void 0) A += this.path;
            if (this.query !== void 0) A += "?" + this.query;
            if (this.fragment !== void 0) A += "#" + this.fragment;
            return A
        },
        resolve: function(A) {
            var B = this,
                Q = new JW(A),
                Z = new JW;
            if (Q.scheme !== void 0) Z.scheme = Q.scheme, Z.username = Q.username, Z.password = Q.password, Z.host = Q.host, Z.port = Q.port, Z.path = G(Q.path), Z.query = Q.query;
            else if (Z.scheme = B.scheme, Q.host !== void 0) Z.username = Q.username, Z.password = Q.password, Z.host = Q.host, Z.port = Q.port, Z.path = G(Q.path), Z.query = Q.query;
            else if (Z.username = B.username, Z.password = B.password, Z.host = B.host, Z.port = B.port, !Q.path)
                if (Z.path = B.path, Q.query !== void 0) Z.query = Q.query;
                else Z.query = B.query;
            else {
                if (Q.path.charAt(0) === "/") Z.path = G(Q.path);
                else Z.path = D(B.path, Q.path), Z.path = G(Z.path);
                Z.query = Q.query
            }
            return Z.fragment = Q.fragment, Z.toString();

            function D(F, I) {
                if (B.host !== void 0 && !B.path) return "/" + I;
                var Y = F.lastIndexOf("/");
                if (Y === -1) return I;
                else return F.substring(0, Y + 1) + I
            }

            function G(F) {
                if (!F) return F;
                var I = "";
                while (F.length > 0) {
                    if (F === "." || F === "..") {
                        F = "";
                        break
                    }
                    var Y = F.substring(0, 2),
                        W = F.substring(0, 3),
                        J = F.substring(0, 4);
                    if (W === "../") F = F.substring(3);
                    else if (Y === "./") F = F.substring(2);
                    else if (W === "/./") F = "/" + F.substring(3);
                    else if (Y === "/." && F.length === 2) F = "/";
                    else if (J === "/../" || W === "/.." && F.length === 3) F = "/" + F.substring(4), I = I.replace(/\/?[^\/]*$/, "");
                    else {
                        var X = F.match(/(\/?([^\/]*))/)[0];
                        I += X, F = F.substring(X.length)
                    }
                }
                return I
            }
        }
    }
});