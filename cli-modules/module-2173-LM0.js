var LM0 = E((MM3, o_B) => {
    var vI = qf1();
    o_B.exports = fF1;

    function fF1() {}
    fF1.prototype = Object.create(Object.prototype, {
        _url: {
            get: function() {
                return new vI(this.href)
            }
        },
        protocol: {
            get: function() {
                var A = this._url;
                if (A && A.scheme) return A.scheme + ":";
                else return ":"
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute()) {
                    if (A = A.replace(/:+$/, ""), A = A.replace(/[^-+\.a-zA-Z0-9]/g, vI.percentEncode), A.length > 0) Q.scheme = A, B = Q.toString()
                }
                this.href = B
            }
        },
        host: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased()) return A.host + (A.port ? ":" + A.port : "");
                else return ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute() && Q.isAuthorityBased()) {
                    if (A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, vI.percentEncode), A.length > 0) Q.host = A, delete Q.port, B = Q.toString()
                }
                this.href = B
            }
        },
        hostname: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased()) return A.host;
                else return ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute() && Q.isAuthorityBased()) {
                    if (A = A.replace(/^\/+/, ""), A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, vI.percentEncode), A.length > 0) Q.host = A, B = Q.toString()
                }
                this.href = B
            }
        },
        port: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased() && A.port !== void 0) return A.port;
                else return ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute() && Q.isAuthorityBased()) {
                    if (A = "" + A, A = A.replace(/[^0-9].*$/, ""), A = A.replace(/^0+/, ""), A.length === 0) A = "0";
                    if (parseInt(A, 10) <= 65535) Q.port = A, B = Q.toString()
                }
                this.href = B
            }
        },
        pathname: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isHierarchical()) return A.path;
                else return ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute() && Q.isHierarchical()) {
                    if (A.charAt(0) !== "/") A = "/" + A;
                    A = A.replace(/[^-+\._~!$&'()*,;:=@\/a-zA-Z0-9]/g, vI.percentEncode), Q.path = A, B = Q.toString()
                }
                this.href = B
            }
        },
        search: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isHierarchical() && A.query !== void 0) return "?" + A.query;
                else return ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute() && Q.isHierarchical()) {
                    if (A.charAt(0) === "?") A = A.substring(1);
                    A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, vI.percentEncode), Q.query = A, B = Q.toString()
                }
                this.href = B
            }
        },
        hash: {
            get: function() {
                var A = this._url;
                if (A == null || A.fragment == null || A.fragment === "") return "";
                else return "#" + A.fragment
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (A.charAt(0) === "#") A = A.substring(1);
                A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, vI.percentEncode), Q.fragment = A, B = Q.toString(), this.href = B
            }
        },
        username: {
            get: function() {
                var A = this._url;
                return A.username || ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute()) A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\:]/g, vI.percentEncode), Q.username = A, B = Q.toString();
                this.href = B
            }
        },
        password: {
            get: function() {
                var A = this._url;
                return A.password || ""
            },
            set: function(A) {
                var B = this.href,
                    Q = new vI(B);
                if (Q.isAbsolute()) {
                    if (A === "") Q.password = null;
                    else A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\]/g, vI.percentEncode), Q.password = A;
                    B = Q.toString()
                }
                this.href = B
            }
        },
        origin: {
            get: function() {
                var A = this._url;
                if (A == null) return "";
                var B = function(Q) {
                    var Z = [A.scheme, A.host, +A.port || Q];
                    return Z[0] + "://" + Z[1] + (Z[2] === Q ? "" : ":" + Z[2])
                };
                switch (A.scheme) {
                    case "ftp":
                        return B(21);
                    case "gopher":
                        return B(70);
                    case "http":
                    case "ws":
                        return B(80);
                    case "https":
                    case "wss":
                        return B(443);
                    default:
                        return A.scheme + "://"
                }
            }
        }
    });
    fF1._inherit = function(A) {
        Object.getOwnPropertyNames(fF1.prototype).forEach(function(B) {
            if (B === "constructor" || B === "href") return;
            var Q = Object.getOwnPropertyDescriptor(fF1.prototype, B);
            Object.defineProperty(A, B, Q)
        })
    }
});