var xU0 = E(($18, VX) => {
    var ae6 = AEB(),
        tY = OU0(),
        {
            utf8DecodeWithoutBOM: se6
        } = Kx1(),
        {
            percentDecodeString: re6,
            utf8PercentEncodeCodePoint: zx1,
            utf8PercentEncodeString: Ex1,
            isC0ControlPercentEncode: HEB,
            isFragmentPercentEncode: oe6,
            isQueryPercentEncode: te6,
            isSpecialQueryPercentEncode: ee6,
            isPathPercentEncode: A18,
            isUserinfoPercentEncode: yU0
        } = Cx1();

    function eA(A) {
        return A.codePointAt(0)
    }
    var zEB = {
            ftp: 21,
            file: null,
            http: 80,
            https: 443,
            ws: 80,
            wss: 443
        },
        B4 = Symbol("failure");

    function XEB(A) {
        return [...A].length
    }

    function VEB(A, B) {
        let Q = A[B];
        return isNaN(Q) ? void 0 : String.fromCodePoint(Q)
    }

    function KEB(A) {
        return A === "." || A.toLowerCase() === "%2e"
    }

    function B18(A) {
        return A = A.toLowerCase(), A === ".." || A === "%2e." || A === ".%2e" || A === "%2e%2e"
    }

    function Q18(A, B) {
        return tY.isASCIIAlpha(A) && (B === eA(":") || B === eA("|"))
    }

    function EEB(A) {
        return A.length === 2 && tY.isASCIIAlpha(A.codePointAt(0)) && (A[1] === ":" || A[1] === "|")
    }

    function Z18(A) {
        return A.length === 2 && tY.isASCIIAlpha(A.codePointAt(0)) && A[1] === ":"
    }

    function UEB(A) {
        return A.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|<|>|\?|@|\[|\\|\]|\^|\|/u) !== -1
    }

    function D18(A) {
        return UEB(A) || A.search(/[\u0000-\u001F]|%|\u007F/u) !== -1
    }

    function Hx1(A) {
        return zEB[A] !== void 0
    }

    function oY(A) {
        return Hx1(A.scheme)
    }

    function SU0(A) {
        return !Hx1(A.scheme)
    }

    function wEB(A) {
        return zEB[A]
    }

    function $EB(A) {
        if (A === "") return B4;
        let B = 10;
        if (A.length >= 2 && A.charAt(0) === "0" && A.charAt(1).toLowerCase() === "x") A = A.substring(2), B = 16;
        else if (A.length >= 2 && A.charAt(0) === "0") A = A.substring(1), B = 8;
        if (A === "") return 0;
        let Q = /[^0-7]/u;
        if (B === 10) Q = /[^0-9]/u;
        if (B === 16) Q = /[^0-9A-Fa-f]/u;
        if (Q.test(A)) return B4;
        return parseInt(A, B)
    }

    function G18(A) {
        let B = A.split(".");
        if (B[B.length - 1] === "") {
            if (B.length > 1) B.pop()
        }
        if (B.length > 4) return B4;
        let Q = [];
        for (let G of B) {
            let F = $EB(G);
            if (F === B4) return B4;
            Q.push(F)
        }
        for (let G = 0; G < Q.length - 1; ++G)
            if (Q[G] > 255) return B4;
        if (Q[Q.length - 1] >= 256 ** (5 - Q.length)) return B4;
        let Z = Q.pop(),
            D = 0;
        for (let G of Q) Z += G * 256 ** (3 - D), ++D;
        return Z
    }

    function F18(A) {
        let B = "",
            Q = A;
        for (let Z = 1; Z <= 4; ++Z) {
            if (B = String(Q % 256) + B, Z !== 4) B = `.${B}`;
            Q = Math.floor(Q / 256)
        }
        return B
    }

    function I18(A) {
        let B = [0, 0, 0, 0, 0, 0, 0, 0],
            Q = 0,
            Z = null,
            D = 0;
        if (A = Array.from(A, (G) => G.codePointAt(0)), A[D] === eA(":")) {
            if (A[D + 1] !== eA(":")) return B4;
            D += 2, ++Q, Z = Q
        }
        while (D < A.length) {
            if (Q === 8) return B4;
            if (A[D] === eA(":")) {
                if (Z !== null) return B4;
                ++D, ++Q, Z = Q;
                continue
            }
            let G = 0,
                F = 0;
            while (F < 4 && tY.isASCIIHex(A[D])) G = G * 16 + parseInt(VEB(A, D), 16), ++D, ++F;
            if (A[D] === eA(".")) {
                if (F === 0) return B4;
                if (D -= F, Q > 6) return B4;
                let I = 0;
                while (A[D] !== void 0) {
                    let Y = null;
                    if (I > 0)
                        if (A[D] === eA(".") && I < 4) ++D;
                        else return B4;
                    if (!tY.isASCIIDigit(A[D])) return B4;
                    while (tY.isASCIIDigit(A[D])) {
                        let W = parseInt(VEB(A, D));
                        if (Y === null) Y = W;
                        else if (Y === 0) return B4;
                        else Y = Y * 10 + W;
                        if (Y > 255) return B4;
                        ++D
                    }
                    if (B[Q] = B[Q] * 256 + Y, ++I, I === 2 || I === 4) ++Q
                }
                if (I !== 4) return B4;
                break
            } else if (A[D] === eA(":")) {
                if (++D, A[D] === void 0) return B4
            } else if (A[D] !== void 0) return B4;
            B[Q] = G, ++Q
        }
        if (Z !== null) {
            let G = Q - Z;
            Q = 7;
            while (Q !== 0 && G > 0) {
                let F = B[Z + G - 1];
                B[Z + G - 1] = B[Q], B[Q] = F, --Q, --G
            }
        } else if (Z === null && Q !== 8) return B4;
        return B
    }

    function Y18(A) {
        let B = "",
            Q = X18(A),
            Z = !1;
        for (let D = 0; D <= 7; ++D) {
            if (Z && A[D] === 0) continue;
            else if (Z) Z = !1;
            if (Q === D) {
                B += D === 0 ? "::" : ":", Z = !0;
                continue
            }
            if (B += A[D].toString(16), D !== 7) B += ":"
        }
        return B
    }

    function jU0(A, B = !1) {
        if (A[0] === "[") {
            if (A[A.length - 1] !== "]") return B4;
            return I18(A.substring(1, A.length - 1))
        }
        if (B) return J18(A);
        let Q = se6(re6(A)),
            Z = V18(Q);
        if (Z === B4) return B4;
        if (W18(Z)) return G18(Z);
        return Z
    }

    function W18(A) {
        let B = A.split(".");
        if (B[B.length - 1] === "") {
            if (B.length === 1) return !1;
            B.pop()
        }
        let Q = B[B.length - 1];
        if ($EB(Q) !== B4) return !0;
        if (/^[0-9]+$/u.test(Q)) return !0;
        return !1
    }

    function J18(A) {
        if (UEB(A)) return B4;
        return Ex1(A, HEB)
    }

    function X18(A) {
        let B = null,
            Q = 1,
            Z = null,
            D = 0;
        for (let G = 0; G < A.length; ++G)
            if (A[G] !== 0) {
                if (D > Q) B = Z, Q = D;
                Z = null, D = 0
            } else {
                if (Z === null) Z = G;
                ++D
            } if (D > Q) return Z;
        return B
    }

    function kU0(A) {
        if (typeof A === "number") return F18(A);
        if (A instanceof Array) return `[${Y18(A)}]`;
        return A
    }

    function V18(A, B = !1) {
        let Q = ae6.toASCII(A, {
            checkHyphens: B,
            checkBidi: !0,
            checkJoiners: !0,
            useSTD3ASCIIRules: B,
            transitionalProcessing: !1,
            verifyDNSLength: B,
            ignoreInvalidPunycode: !1
        });
        if (Q === null) return B4;
        if (!B) {
            if (Q === "") return B4;
            if (D18(Q)) return B4
        }
        return Q
    }

    function K18(A) {
        let B = 0,
            Q = A.length;
        for (; B < Q; ++B)
            if (A.charCodeAt(B) > 32) break;
        for (; Q > B; --Q)
            if (A.charCodeAt(Q - 1) > 32) break;
        return A.substring(B, Q)
    }

    function C18(A) {
        return A.replace(/\u0009|\u000A|\u000D/ug, "")
    }

    function qEB(A) {
        let {
            path: B
        } = A;
        if (B.length === 0) return;
        if (A.scheme === "file" && B.length === 1 && z18(B[0])) return;
        B.pop()
    }

    function NEB(A) {
        return A.username !== "" || A.password !== ""
    }

    function H18(A) {
        return A.host === null || A.host === "" || A.scheme === "file"
    }

    function SD1(A) {
        return typeof A.path === "string"
    }

    function z18(A) {
        return /^[A-Za-z]:$/u.test(A)
    }

    function $D(A, B, Q, Z, D) {
        if (this.pointer = 0, this.input = A, this.base = B || null, this.encodingOverride = Q || "utf-8", this.stateOverride = D, this.url = Z, this.failure = !1, this.parseError = !1, !this.url) {
            this.url = {
                scheme: "",
                username: "",
                password: "",
                host: null,
                port: null,
                path: [],
                query: null,
                fragment: null
            };
            let F = K18(this.input);
            if (F !== this.input) this.parseError = !0;
            this.input = F
        }
        let G = C18(this.input);
        if (G !== this.input) this.parseError = !0;
        this.input = G, this.state = D || "scheme start", this.buffer = "", this.atFlag = !1, this.arrFlag = !1, this.passwordTokenSeenFlag = !1, this.input = Array.from(this.input, (F) => F.codePointAt(0));
        for (; this.pointer <= this.input.length; ++this.pointer) {
            let F = this.input[this.pointer],
                I = isNaN(F) ? void 0 : String.fromCodePoint(F),
                Y = this[`parse ${this.state}`](F, I);
            if (!Y) break;
            else if (Y === B4) {
                this.failure = !0;
                break
            }
        }
    }
    $D.prototype["parse scheme start"] = function A(B, Q) {
        if (tY.isASCIIAlpha(B)) this.buffer += Q.toLowerCase(), this.state = "scheme";
        else if (!this.stateOverride) this.state = "no scheme", --this.pointer;
        else return this.parseError = !0, B4;
        return !0
    };
    $D.prototype["parse scheme"] = function A(B, Q) {
        if (tY.isASCIIAlphanumeric(B) || B === eA("+") || B === eA("-") || B === eA(".")) this.buffer += Q.toLowerCase();
        else if (B === eA(":")) {
            if (this.stateOverride) {
                if (oY(this.url) && !Hx1(this.buffer)) return !1;
                if (!oY(this.url) && Hx1(this.buffer)) return !1;
                if ((NEB(this.url) || this.url.port !== null) && this.buffer === "file") return !1;
                if (this.url.scheme === "file" && this.url.host === "") return !1
            }
            if (this.url.scheme = this.buffer, this.stateOverride) {
                if (this.url.port === wEB(this.url.scheme)) this.url.port = null;
                return !1
            }
            if (this.buffer = "", this.url.scheme === "file") {
                if (this.input[this.pointer + 1] !== eA("/") || this.input[this.pointer + 2] !== eA("/")) this.parseError = !0;
                this.state = "file"
            } else if (oY(this.url) && this.base !== null && this.base.scheme === this.url.scheme) this.state = "special relative or authority";
            else if (oY(this.url)) this.state = "special authority slashes";
            else if (this.input[this.pointer + 1] === eA("/")) this.state = "path or authority", ++this.pointer;
            else this.url.path = "", this.state = "opaque path"
        } else if (!this.stateOverride) this.buffer = "", this.state = "no scheme", this.pointer = -1;
        else return this.parseError = !0, B4;
        return !0
    };
    $D.prototype["parse no scheme"] = function A(B) {
        if (this.base === null || SD1(this.base) && B !== eA("#")) return B4;
        else if (SD1(this.base) && B === eA("#")) this.url.scheme = this.base.scheme, this.url.path = this.base.path, this.url.query = this.base.query, this.url.fragment = "", this.state = "fragment";
        else if (this.base.scheme === "file") this.state = "file", --this.pointer;
        else this.state = "relative", --this.pointer;
        return !0
    };
    $D.prototype["parse special relative or authority"] = function A(B) {
        if (B === eA("/") && this.input[this.pointer + 1] === eA("/")) this.state = "special authority ignore slashes", ++this.pointer;
        else this.parseError = !0, this.state = "relative", --this.pointer;
        return !0
    };
    $D.prototype["parse path or authority"] = function A(B) {
        if (B === eA("/")) this.state = "authority";
        else this.state = "path", --this.pointer;
        return !0
    };
    $D.prototype["parse relative"] = function A(B) {
        if (this.url.scheme = this.base.scheme, B === eA("/")) this.state = "relative slash";
        else if (oY(this.url) && B === eA("\\")) this.parseError = !0, this.state = "relative slash";
        else if (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(), this.url.query = this.base.query, B === eA("?")) this.url.query = "", this.state = "query";
        else if (B === eA("#")) this.url.fragment = "", this.state = "fragment";
        else if (!isNaN(B)) this.url.query = null, this.url.path.pop(), this.state = "path", --this.pointer;
        return !0
    };
    $D.prototype["parse relative slash"] = function A(B) {
        if (oY(this.url) && (B === eA("/") || B === eA("\\"))) {
            if (B === eA("\\")) this.parseError = !0;
            this.state = "special authority ignore slashes"
        } else if (B === eA("/")) this.state = "authority";
        else this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.state = "path", --this.pointer;
        return !0
    };
    $D.prototype["parse special authority slashes"] = function A(B) {
        if (B === eA("/") && this.input[this.pointer + 1] === eA("/")) this.state = "special authority ignore slashes", ++this.pointer;
        else this.parseError = !0, this.state = "special authority ignore slashes", --this.pointer;
        return !0
    };
    $D.prototype["parse special authority ignore slashes"] = function A(B) {
        if (B !== eA("/") && B !== eA("\\")) this.state = "authority", --this.pointer;
        else this.parseError = !0;
        return !0
    };
    $D.prototype["parse authority"] = function A(B, Q) {
        if (B === eA("@")) {
            if (this.parseError = !0, this.atFlag) this.buffer = `%40${this.buffer}`;
            this.atFlag = !0;
            let Z = XEB(this.buffer);
            for (let D = 0; D < Z; ++D) {
                let G = this.buffer.codePointAt(D);
                if (G === eA(":") && !this.passwordTokenSeenFlag) {
                    this.passwordTokenSeenFlag = !0;
                    continue
                }
                let F = zx1(G, yU0);
                if (this.passwordTokenSeenFlag) this.url.password += F;
                else this.url.username += F
            }
            this.buffer = ""
        } else if (isNaN(B) || B === eA("/") || B === eA("?") || B === eA("#") || oY(this.url) && B === eA("\\")) {
            if (this.atFlag && this.buffer === "") return this.parseError = !0, B4;
            this.pointer -= XEB(this.buffer) + 1, this.buffer = "", this.state = "host"
        } else this.buffer += Q;
        return !0
    };
    $D.prototype["parse hostname"] = $D.prototype["parse host"] = function A(B, Q) {
        if (this.stateOverride && this.url.scheme === "file") --this.pointer, this.state = "file host";
        else if (B === eA(":") && !this.arrFlag) {
            if (this.buffer === "") return this.parseError = !0, B4;
            if (this.stateOverride === "hostname") return !1;
            let Z = jU0(this.buffer, SU0(this.url));
            if (Z === B4) return B4;
            this.url.host = Z, this.buffer = "", this.state = "port"
        } else if (isNaN(B) || B === eA("/") || B === eA("?") || B === eA("#") || oY(this.url) && B === eA("\\")) {
            if (--this.pointer, oY(this.url) && this.buffer === "") return this.parseError = !0, B4;
            else if (this.stateOverride && this.buffer === "" && (NEB(this.url) || this.url.port !== null)) return this.parseError = !0, !1;
            let Z = jU0(this.buffer, SU0(this.url));
            if (Z === B4) return B4;
            if (this.url.host = Z, this.buffer = "", this.state = "path start", this.stateOverride) return !1
        } else {
            if (B === eA("[")) this.arrFlag = !0;
            else if (B === eA("]")) this.arrFlag = !1;
            this.buffer += Q
        }
        return !0
    };
    $D.prototype["parse port"] = function A(B, Q) {
        if (tY.isASCIIDigit(B)) this.buffer += Q;
        else if (isNaN(B) || B === eA("/") || B === eA("?") || B === eA("#") || oY(this.url) && B === eA("\\") || this.stateOverride) {
            if (this.buffer !== "") {
                let Z = parseInt(this.buffer);
                if (Z > 65535) return this.parseError = !0, B4;
                this.url.port = Z === wEB(this.url.scheme) ? null : Z, this.buffer = ""
            }
            if (this.stateOverride) return !1;
            this.state = "path start", --this.pointer
        } else return this.parseError = !0, B4;
        return !0
    };
    var E18 = new Set([eA("/"), eA("\\"), eA("?"), eA("#")]);

    function LEB(A, B) {
        let Q = A.length - B;
        return Q >= 2 && Q18(A[B], A[B + 1]) && (Q === 2 || E18.has(A[B + 2]))
    }
    $D.prototype["parse file"] = function A(B) {
        if (this.url.scheme = "file", this.url.host = "", B === eA("/") || B === eA("\\")) {
            if (B === eA("\\")) this.parseError = !0;
            this.state = "file slash"
        } else if (this.base !== null && this.base.scheme === "file") {
            if (this.url.host = this.base.host, this.url.path = this.base.path.slice(), this.url.query = this.base.query, B === eA("?")) this.url.query = "", this.state = "query";
            else if (B === eA("#")) this.url.fragment = "", this.state = "fragment";
            else if (!isNaN(B)) {
                if (this.url.query = null, !LEB(this.input, this.pointer)) qEB(this.url);
                else this.parseError = !0, this.url.path = [];
                this.state = "path", --this.pointer
            }
        } else this.state = "path", --this.pointer;
        return !0
    };
    $D.prototype["parse file slash"] = function A(B) {
        if (B === eA("/") || B === eA("\\")) {
            if (B === eA("\\")) this.parseError = !0;
            this.state = "file host"
        } else {
            if (this.base !== null && this.base.scheme === "file") {
                if (!LEB(this.input, this.pointer) && Z18(this.base.path[0])) this.url.path.push(this.base.path[0]);
                this.url.host = this.base.host
            }
            this.state = "path", --this.pointer
        }
        return !0
    };
    $D.prototype["parse file host"] = function A(B, Q) {
        if (isNaN(B) || B === eA("/") || B === eA("\\") || B === eA("?") || B === eA("#"))
            if (--this.pointer, !this.stateOverride && EEB(this.buffer)) this.parseError = !0, this.state = "path";
            else if (this.buffer === "") {
            if (this.url.host = "", this.stateOverride) return !1;
            this.state = "path start"
        } else {
            let Z = jU0(this.buffer, SU0(this.url));
            if (Z === B4) return B4;
            if (Z === "localhost") Z = "";
            if (this.url.host = Z, this.stateOverride) return !1;
            this.buffer = "", this.state = "path start"
        } else this.buffer += Q;
        return !0
    };
    $D.prototype["parse path start"] = function A(B) {
        if (oY(this.url)) {
            if (B === eA("\\")) this.parseError = !0;
            if (this.state = "path", B !== eA("/") && B !== eA("\\")) --this.pointer
        } else if (!this.stateOverride && B === eA("?")) this.url.query = "", this.state = "query";
        else if (!this.stateOverride && B === eA("#")) this.url.fragment = "", this.state = "fragment";
        else if (B !== void 0) {
            if (this.state = "path", B !== eA("/")) --this.pointer
        } else if (this.stateOverride && this.url.host === null) this.url.path.push("");
        return !0
    };
    $D.prototype["parse path"] = function A(B) {
        if (isNaN(B) || B === eA("/") || oY(this.url) && B === eA("\\") || !this.stateOverride && (B === eA("?") || B === eA("#"))) {
            if (oY(this.url) && B === eA("\\")) this.parseError = !0;
            if (B18(this.buffer)) {
                if (qEB(this.url), B !== eA("/") && !(oY(this.url) && B === eA("\\"))) this.url.path.push("")
            } else if (KEB(this.buffer) && B !== eA("/") && !(oY(this.url) && B === eA("\\"))) this.url.path.push("");
            else if (!KEB(this.buffer)) {
                if (this.url.scheme === "file" && this.url.path.length === 0 && EEB(this.buffer)) this.buffer = `${this.buffer[0]}:`;
                this.url.path.push(this.buffer)
            }
            if (this.buffer = "", B === eA("?")) this.url.query = "", this.state = "query";
            if (B === eA("#")) this.url.fragment = "", this.state = "fragment"
        } else {
            if (B === eA("%") && (!tY.isASCIIHex(this.input[this.pointer + 1]) || !tY.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.buffer += zx1(B, A18)
        }
        return !0
    };
    $D.prototype["parse opaque path"] = function A(B) {
        if (B === eA("?")) this.url.query = "", this.state = "query";
        else if (B === eA("#")) this.url.fragment = "", this.state = "fragment";
        else if (B === eA(" ")) {
            let Q = this.input[this.pointer + 1];
            if (Q === eA("?") || Q === eA("#")) this.url.path += "%20";
            else this.url.path += " "
        } else {
            if (!isNaN(B) && B !== eA("%")) this.parseError = !0;
            if (B === eA("%") && (!tY.isASCIIHex(this.input[this.pointer + 1]) || !tY.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            if (!isNaN(B)) this.url.path += zx1(B, HEB)
        }
        return !0
    };
    $D.prototype["parse query"] = function A(B, Q) {
        if (!oY(this.url) || this.url.scheme === "ws" || this.url.scheme === "wss") this.encodingOverride = "utf-8";
        if (!this.stateOverride && B === eA("#") || isNaN(B)) {
            let Z = oY(this.url) ? ee6 : te6;
            if (this.url.query += Ex1(this.buffer, Z), this.buffer = "", B === eA("#")) this.url.fragment = "", this.state = "fragment"
        } else if (!isNaN(B)) {
            if (B === eA("%") && (!tY.isASCIIHex(this.input[this.pointer + 1]) || !tY.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.buffer += Q
        }
        return !0
    };
    $D.prototype["parse fragment"] = function A(B) {
        if (!isNaN(B)) {
            if (B === eA("%") && (!tY.isASCIIHex(this.input[this.pointer + 1]) || !tY.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.url.fragment += zx1(B, oe6)
        }
        return !0
    };

    function U18(A, B) {
        let Q = `${A.scheme}:`;
        if (A.host !== null) {
            if (Q += "//", A.username !== "" || A.password !== "") {
                if (Q += A.username, A.password !== "") Q += `:${A.password}`;
                Q += "@"
            }
            if (Q += kU0(A.host), A.port !== null) Q += `:${A.port}`
        }
        if (A.host === null && !SD1(A) && A.path.length > 1 && A.path[0] === "") Q += "/.";
        if (Q += _U0(A), A.query !== null) Q += `?${A.query}`;
        if (!B && A.fragment !== null) Q += `#${A.fragment}`;
        return Q
    }

    function w18(A) {
        let B = `${A.scheme}://`;
        if (B += kU0(A.host), A.port !== null) B += `:${A.port}`;
        return B
    }

    function _U0(A) {
        if (SD1(A)) return A.path;
        let B = "";
        for (let Q of A.path) B += `/${Q}`;
        return B
    }
    $18.serializeURL = U18;
    $18.serializePath = _U0;
    $18.serializeURLOrigin = function(A) {
        switch (A.scheme) {
            case "blob": {
                let B = $18.parseURL(_U0(A));
                if (B === null) return "null";
                if (B.scheme !== "http" && B.scheme !== "https") return "null";
                return $18.serializeURLOrigin(B)
            }
            case "ftp":
            case "http":
            case "https":
            case "ws":
            case "wss":
                return w18({
                    scheme: A.scheme,
                    host: A.host,
                    port: A.port
                });
            case "file":
                return "null";
            default:
                return "null"
        }
    };
    $18.basicURLParse = function(A, B) {
        if (B === void 0) B = {};
        let Q = new $D(A, B.baseURL, B.encodingOverride, B.url, B.stateOverride);
        if (Q.failure) return null;
        return Q.url
    };
    $18.setTheUsername = function(A, B) {
        A.username = Ex1(B, yU0)
    };
    $18.setThePassword = function(A, B) {
        A.password = Ex1(B, yU0)
    };
    $18.serializeHost = kU0;
    $18.cannotHaveAUsernamePasswordPort = H18;
    $18.hasAnOpaquePath = SD1;
    $18.serializeInteger = function(A) {
        return String(A)
    };
    $18.parseURL = function(A, B) {
        if (B === void 0) B = {};
        return $18.basicURLParse(A, {
            baseURL: B.baseURL,
            encodingOverride: B.encodingOverride
        })
    }
});