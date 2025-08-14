var j5B = E((Ry1, S5B) => {
    (function(A, B) {
        typeof Ry1 === "object" && typeof S5B !== "undefined" ? B(Ry1) : typeof define === "function" && define.amd ? define(["exports"], B) : B(A.URI = A.URI || {})
    })(Ry1, function(A) {
        function B() {
            for (var i1 = arguments.length, N1 = Array(i1), Z0 = 0; Z0 < i1; Z0++) N1[Z0] = arguments[Z0];
            if (N1.length > 1) {
                N1[0] = N1[0].slice(0, -1);
                var g0 = N1.length - 1;
                for (var i0 = 1; i0 < g0; ++i0) N1[i0] = N1[i0].slice(1, -1);
                return N1[g0] = N1[g0].slice(1), N1.join("")
            } else return N1[0]
        }

        function Q(i1) {
            return "(?:" + i1 + ")"
        }

        function Z(i1) {
            return i1 === void 0 ? "undefined" : i1 === null ? "null" : Object.prototype.toString.call(i1).split(" ").pop().split("]").shift().toLowerCase()
        }

        function D(i1) {
            return i1.toUpperCase()
        }

        function G(i1) {
            return i1 !== void 0 && i1 !== null ? i1 instanceof Array ? i1 : typeof i1.length !== "number" || i1.split || i1.setInterval || i1.call ? [i1] : Array.prototype.slice.call(i1) : []
        }

        function F(i1, N1) {
            var Z0 = i1;
            if (N1)
                for (var g0 in N1) Z0[g0] = N1[g0];
            return Z0
        }

        function I(i1) {
            var N1 = "[A-Za-z]",
                Z0 = "[\\x0D]",
                g0 = "[0-9]",
                i0 = "[\\x22]",
                nA = B(g0, "[A-Fa-f]"),
                MB = "[\\x0A]",
                h9 = "[\\x20]",
                AQ = Q(Q("%[EFef]" + nA + "%" + nA + nA + "%" + nA + nA) + "|" + Q("%[89A-Fa-f]" + nA + "%" + nA + nA) + "|" + Q("%" + nA + nA)),
                M4 = "[\\:\\/\\?\\#\\[\\]\\@]",
                k9 = "[\\!\\$\\&\\'\\(\\)\\*\\+\\,\\;\\=]",
                xQ = B(M4, k9),
                i4 = i1 ? "[\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]" : "[]",
                tQ = i1 ? "[\\uE000-\\uF8FF]" : "[]",
                r2 = B(N1, g0, "[\\-\\.\\_\\~]", i4),
                BQ = Q(N1 + B(N1, g0, "[\\+\\-\\.]") + "*"),
                _1 = Q(Q(AQ + "|" + B(r2, k9, "[\\:]")) + "*"),
                g1 = Q(Q("25[0-5]") + "|" + Q("2[0-4]" + g0) + "|" + Q("1" + g0 + g0) + "|" + Q("[1-9]" + g0) + "|" + g0),
                N0 = Q(Q("25[0-5]") + "|" + Q("2[0-4]" + g0) + "|" + Q("1" + g0 + g0) + "|" + Q("0?[1-9]" + g0) + "|0?0?" + g0),
                v0 = Q(N0 + "\\." + N0 + "\\." + N0 + "\\." + N0),
                w0 = Q(nA + "{1,4}"),
                b0 = Q(Q(w0 + "\\:" + w0) + "|" + v0),
                CA = Q(Q(w0 + "\\:") + "{6}" + b0),
                QA = Q("\\:\\:" + Q(w0 + "\\:") + "{5}" + b0),
                YA = Q(Q(w0) + "?\\:\\:" + Q(w0 + "\\:") + "{4}" + b0),
                e0 = Q(Q(Q(w0 + "\\:") + "{0,1}" + w0) + "?\\:\\:" + Q(w0 + "\\:") + "{3}" + b0),
                JA = Q(Q(Q(w0 + "\\:") + "{0,2}" + w0) + "?\\:\\:" + Q(w0 + "\\:") + "{2}" + b0),
                dB = Q(Q(Q(w0 + "\\:") + "{0,3}" + w0) + "?\\:\\:" + w0 + "\\:" + b0),
                h2 = Q(Q(Q(w0 + "\\:") + "{0,4}" + w0) + "?\\:\\:" + b0),
                cB = Q(Q(Q(w0 + "\\:") + "{0,5}" + w0) + "?\\:\\:" + w0),
                w1 = Q(Q(Q(w0 + "\\:") + "{0,6}" + w0) + "?\\:\\:"),
                t1 = Q([CA, QA, YA, e0, JA, dB, h2, cB, w1].join("|")),
                m1 = Q(Q(r2 + "|" + AQ) + "+"),
                E0 = Q(t1 + "\\%25" + m1),
                R0 = Q(t1 + Q("\\%25|\\%(?!" + nA + "{2})") + m1),
                $0 = Q("[vV]" + nA + "+\\." + B(r2, k9, "[\\:]") + "+"),
                AA = Q("\\[" + Q(R0 + "|" + t1 + "|" + $0) + "\\]"),
                zA = Q(Q(AQ + "|" + B(r2, k9)) + "*"),
                XA = Q(AA + "|" + v0 + "(?!" + zA + ")|" + zA),
                TA = Q(g0 + "*"),
                mA = Q(Q(_1 + "@") + "?" + XA + Q("\\:" + TA) + "?"),
                W2 = Q(AQ + "|" + B(r2, k9, "[\\:\\@]")),
                q9 = Q(W2 + "*"),
                RA = Q(W2 + "+"),
                o2 = Q(Q(AQ + "|" + B(r2, k9, "[\\@]")) + "+"),
                lB = Q(Q("\\/" + q9) + "*"),
                d2 = Q("\\/" + Q(RA + lB) + "?"),
                uQ = Q(o2 + lB),
                pQ = Q(RA + lB),
                R4 = "(?!" + W2 + ")",
                B3 = Q(lB + "|" + d2 + "|" + uQ + "|" + pQ + "|" + R4),
                G5 = Q(Q(W2 + "|" + B("[\\/\\?]", tQ)) + "*"),
                bZ = Q(Q(W2 + "|[\\/\\?]") + "*"),
                fZ = Q(Q("\\/\\/" + mA + lB) + "|" + d2 + "|" + pQ + "|" + R4),
                QQ = Q(BQ + "\\:" + fZ + Q("\\?" + G5) + "?" + Q("\\#" + bZ) + "?"),
                F5 = Q(Q("\\/\\/" + mA + lB) + "|" + d2 + "|" + uQ + "|" + R4),
                mQ = Q(F5 + Q("\\?" + G5) + "?" + Q("\\#" + bZ) + "?"),
                c7 = Q(QQ + "|" + mQ),
                vX = Q(BQ + "\\:" + fZ + Q("\\?" + G5) + "?"),
                bX = "^(" + BQ + ")\\:" + Q(Q("\\/\\/(" + Q("(" + _1 + ")@") + "?(" + XA + ")" + Q("\\:(" + TA + ")") + "?)") + "?(" + lB + "|" + d2 + "|" + pQ + "|" + R4 + ")") + Q("\\?(" + G5 + ")") + "?" + Q("\\#(" + bZ + ")") + "?$",
                Q3 = "^(){0}" + Q(Q("\\/\\/(" + Q("(" + _1 + ")@") + "?(" + XA + ")" + Q("\\:(" + TA + ")") + "?)") + "?(" + lB + "|" + d2 + "|" + uQ + "|" + R4 + ")") + Q("\\?(" + G5 + ")") + "?" + Q("\\#(" + bZ + ")") + "?$",
                wK = "^(" + BQ + ")\\:" + Q(Q("\\/\\/(" + Q("(" + _1 + ")@") + "?(" + XA + ")" + Q("\\:(" + TA + ")") + "?)") + "?(" + lB + "|" + d2 + "|" + pQ + "|" + R4 + ")") + Q("\\?(" + G5 + ")") + "?$",
                Fq = "^" + Q("\\#(" + bZ + ")") + "?$",
                CH = "^" + Q("(" + _1 + ")@") + "?(" + XA + ")" + Q("\\:(" + TA + ")") + "?$";
            return {
                NOT_SCHEME: new RegExp(B("[^]", N1, g0, "[\\+\\-\\.]"), "g"),
                NOT_USERINFO: new RegExp(B("[^\\%\\:]", r2, k9), "g"),
                NOT_HOST: new RegExp(B("[^\\%\\[\\]\\:]", r2, k9), "g"),
                NOT_PATH: new RegExp(B("[^\\%\\/\\:\\@]", r2, k9), "g"),
                NOT_PATH_NOSCHEME: new RegExp(B("[^\\%\\/\\@]", r2, k9), "g"),
                NOT_QUERY: new RegExp(B("[^\\%]", r2, k9, "[\\:\\@\\/\\?]", tQ), "g"),
                NOT_FRAGMENT: new RegExp(B("[^\\%]", r2, k9, "[\\:\\@\\/\\?]"), "g"),
                ESCAPE: new RegExp(B("[^]", r2, k9), "g"),
                UNRESERVED: new RegExp(r2, "g"),
                OTHER_CHARS: new RegExp(B("[^\\%]", r2, xQ), "g"),
                PCT_ENCODED: new RegExp(AQ, "g"),
                IPV4ADDRESS: new RegExp("^(" + v0 + ")$"),
                IPV6ADDRESS: new RegExp("^\\[?(" + t1 + ")" + Q(Q("\\%25|\\%(?!" + nA + "{2})") + "(" + m1 + ")") + "?\\]?$")
            }
        }
        var Y = I(!1),
            W = I(!0),
            J = function() {
                function i1(N1, Z0) {
                    var g0 = [],
                        i0 = !0,
                        nA = !1,
                        MB = void 0;
                    try {
                        for (var h9 = N1[Symbol.iterator](), AQ; !(i0 = (AQ = h9.next()).done); i0 = !0)
                            if (g0.push(AQ.value), Z0 && g0.length === Z0) break
                    } catch (M4) {
                        nA = !0, MB = M4
                    } finally {
                        try {
                            if (!i0 && h9.return) h9.return()
                        } finally {
                            if (nA) throw MB
                        }
                    }
                    return g0
                }
                return function(N1, Z0) {
                    if (Array.isArray(N1)) return N1;
                    else if (Symbol.iterator in Object(N1)) return i1(N1, Z0);
                    else throw new TypeError("Invalid attempt to destructure non-iterable instance")
                }
            }(),
            X = function(i1) {
                if (Array.isArray(i1)) {
                    for (var N1 = 0, Z0 = Array(i1.length); N1 < i1.length; N1++) Z0[N1] = i1[N1];
                    return Z0
                } else return Array.from(i1)
            },
            V = 2147483647,
            K = 36,
            C = 1,
            H = 26,
            z = 38,
            $ = 700,
            L = 72,
            N = 128,
            R = "-",
            O = /^xn--/,
            P = /[^\0-\x7E]/,
            j = /[\x2E\u3002\uFF0E\uFF61]/g,
            b = {
                overflow: "Overflow: input needs wider integers to process",
                "not-basic": "Illegal input >= 0x80 (not a basic code point)",
                "invalid-input": "Invalid input"
            },
            y = K - C,
            c = Math.floor,
            h = String.fromCharCode;

        function a(i1) {
            throw new RangeError(b[i1])
        }

        function n(i1, N1) {
            var Z0 = [],
                g0 = i1.length;
            while (g0--) Z0[g0] = N1(i1[g0]);
            return Z0
        }

        function k(i1, N1) {
            var Z0 = i1.split("@"),
                g0 = "";
            if (Z0.length > 1) g0 = Z0[0] + "@", i1 = Z0[1];
            i1 = i1.replace(j, ".");
            var i0 = i1.split("."),
                nA = n(i0, N1).join(".");
            return g0 + nA
        }

        function e(i1) {
            var N1 = [],
                Z0 = 0,
                g0 = i1.length;
            while (Z0 < g0) {
                var i0 = i1.charCodeAt(Z0++);
                if (i0 >= 55296 && i0 <= 56319 && Z0 < g0) {
                    var nA = i1.charCodeAt(Z0++);
                    if ((nA & 64512) == 56320) N1.push(((i0 & 1023) << 10) + (nA & 1023) + 65536);
                    else N1.push(i0), Z0--
                } else N1.push(i0)
            }
            return N1
        }
        var z1 = function i1(N1) {
                return String.fromCodePoint.apply(String, X(N1))
            },
            K1 = function i1(N1) {
                if (N1 - 48 < 10) return N1 - 22;
                if (N1 - 65 < 26) return N1 - 65;
                if (N1 - 97 < 26) return N1 - 97;
                return K
            },
            y1 = function i1(N1, Z0) {
                return N1 + 22 + 75 * (N1 < 26) - ((Z0 != 0) << 5)
            },
            J0 = function i1(N1, Z0, g0) {
                var i0 = 0;
                N1 = g0 ? c(N1 / $) : N1 >> 1, N1 += c(N1 / Z0);
                for (; N1 > y * H >> 1; i0 += K) N1 = c(N1 / y);
                return c(i0 + (y + 1) * N1 / (N1 + z))
            },
            F0 = function i1(N1) {
                var Z0 = [],
                    g0 = N1.length,
                    i0 = 0,
                    nA = N,
                    MB = L,
                    h9 = N1.lastIndexOf(R);
                if (h9 < 0) h9 = 0;
                for (var AQ = 0; AQ < h9; ++AQ) {
                    if (N1.charCodeAt(AQ) >= 128) a("not-basic");
                    Z0.push(N1.charCodeAt(AQ))
                }
                for (var M4 = h9 > 0 ? h9 + 1 : 0; M4 < g0;) {
                    var k9 = i0;
                    for (var xQ = 1, i4 = K;; i4 += K) {
                        if (M4 >= g0) a("invalid-input");
                        var tQ = K1(N1.charCodeAt(M4++));
                        if (tQ >= K || tQ > c((V - i0) / xQ)) a("overflow");
                        i0 += tQ * xQ;
                        var r2 = i4 <= MB ? C : i4 >= MB + H ? H : i4 - MB;
                        if (tQ < r2) break;
                        var BQ = K - r2;
                        if (xQ > c(V / BQ)) a("overflow");
                        xQ *= BQ
                    }
                    var _1 = Z0.length + 1;
                    if (MB = J0(i0 - k9, _1, k9 == 0), c(i0 / _1) > V - nA) a("overflow");
                    nA += c(i0 / _1), i0 %= _1, Z0.splice(i0++, 0, nA)
                }
                return String.fromCodePoint.apply(String, Z0)
            },
            d1 = function i1(N1) {
                var Z0 = [];
                N1 = e(N1);
                var g0 = N1.length,
                    i0 = N,
                    nA = 0,
                    MB = L,
                    h9 = !0,
                    AQ = !1,
                    M4 = void 0;
                try {
                    for (var k9 = N1[Symbol.iterator](), xQ; !(h9 = (xQ = k9.next()).done); h9 = !0) {
                        var i4 = xQ.value;
                        if (i4 < 128) Z0.push(h(i4))
                    }
                } catch (R0) {
                    AQ = !0, M4 = R0
                } finally {
                    try {
                        if (!h9 && k9.return) k9.return()
                    } finally {
                        if (AQ) throw M4
                    }
                }
                var tQ = Z0.length,
                    r2 = tQ;
                if (tQ) Z0.push(R);
                while (r2 < g0) {
                    var BQ = V,
                        _1 = !0,
                        g1 = !1,
                        N0 = void 0;
                    try {
                        for (var v0 = N1[Symbol.iterator](), w0; !(_1 = (w0 = v0.next()).done); _1 = !0) {
                            var b0 = w0.value;
                            if (b0 >= i0 && b0 < BQ) BQ = b0
                        }
                    } catch (R0) {
                        g1 = !0, N0 = R0
                    } finally {
                        try {
                            if (!_1 && v0.return) v0.return()
                        } finally {
                            if (g1) throw N0
                        }
                    }
                    var CA = r2 + 1;
                    if (BQ - i0 > c((V - nA) / CA)) a("overflow");
                    nA += (BQ - i0) * CA, i0 = BQ;
                    var QA = !0,
                        YA = !1,
                        e0 = void 0;
                    try {
                        for (var JA = N1[Symbol.iterator](), dB; !(QA = (dB = JA.next()).done); QA = !0) {
                            var h2 = dB.value;
                            if (h2 < i0 && ++nA > V) a("overflow");
                            if (h2 == i0) {
                                var cB = nA;
                                for (var w1 = K;; w1 += K) {
                                    var t1 = w1 <= MB ? C : w1 >= MB + H ? H : w1 - MB;
                                    if (cB < t1) break;
                                    var m1 = cB - t1,
                                        E0 = K - t1;
                                    Z0.push(h(y1(t1 + m1 % E0, 0))), cB = c(m1 / E0)
                                }
                                Z0.push(h(y1(cB, 0))), MB = J0(nA, CA, r2 == tQ), nA = 0, ++r2
                            }
                        }
                    } catch (R0) {
                        YA = !0, e0 = R0
                    } finally {
                        try {
                            if (!QA && JA.return) JA.return()
                        } finally {
                            if (YA) throw e0
                        }
                    }++nA, ++i0
                }
                return Z0.join("")
            },
            H1 = function i1(N1) {
                return k(N1, function(Z0) {
                    return O.test(Z0) ? F0(Z0.slice(4).toLowerCase()) : Z0
                })
            },
            Z1 = function i1(N1) {
                return k(N1, function(Z0) {
                    return P.test(Z0) ? "xn--" + d1(Z0) : Z0
                })
            },
            q1 = {
                version: "2.1.0",
                ucs2: {
                    decode: e,
                    encode: z1
                },
                decode: F0,
                encode: d1,
                toASCII: Z1,
                toUnicode: H1
            },
            O1 = {};

        function Q0(i1) {
            var N1 = i1.charCodeAt(0),
                Z0 = void 0;
            if (N1 < 16) Z0 = "%0" + N1.toString(16).toUpperCase();
            else if (N1 < 128) Z0 = "%" + N1.toString(16).toUpperCase();
            else if (N1 < 2048) Z0 = "%" + (N1 >> 6 | 192).toString(16).toUpperCase() + "%" + (N1 & 63 | 128).toString(16).toUpperCase();
            else Z0 = "%" + (N1 >> 12 | 224).toString(16).toUpperCase() + "%" + (N1 >> 6 & 63 | 128).toString(16).toUpperCase() + "%" + (N1 & 63 | 128).toString(16).toUpperCase();
            return Z0
        }

        function I0(i1) {
            var N1 = "",
                Z0 = 0,
                g0 = i1.length;
            while (Z0 < g0) {
                var i0 = parseInt(i1.substr(Z0 + 1, 2), 16);
                if (i0 < 128) N1 += String.fromCharCode(i0), Z0 += 3;
                else if (i0 >= 194 && i0 < 224) {
                    if (g0 - Z0 >= 6) {
                        var nA = parseInt(i1.substr(Z0 + 4, 2), 16);
                        N1 += String.fromCharCode((i0 & 31) << 6 | nA & 63)
                    } else N1 += i1.substr(Z0, 6);
                    Z0 += 6
                } else if (i0 >= 224) {
                    if (g0 - Z0 >= 9) {
                        var MB = parseInt(i1.substr(Z0 + 4, 2), 16),
                            h9 = parseInt(i1.substr(Z0 + 7, 2), 16);
                        N1 += String.fromCharCode((i0 & 15) << 12 | (MB & 63) << 6 | h9 & 63)
                    } else N1 += i1.substr(Z0, 9);
                    Z0 += 9
                } else N1 += i1.substr(Z0, 3), Z0 += 3
            }
            return N1
        }

        function B0(i1, N1) {
            function Z0(g0) {
                var i0 = I0(g0);
                return !i0.match(N1.UNRESERVED) ? g0 : i0
            }
            if (i1.scheme) i1.scheme = String(i1.scheme).replace(N1.PCT_ENCODED, Z0).toLowerCase().replace(N1.NOT_SCHEME, "");
            if (i1.userinfo !== void 0) i1.userinfo = String(i1.userinfo).replace(N1.PCT_ENCODED, Z0).replace(N1.NOT_USERINFO, Q0).replace(N1.PCT_ENCODED, D);
            if (i1.host !== void 0) i1.host = String(i1.host).replace(N1.PCT_ENCODED, Z0).toLowerCase().replace(N1.NOT_HOST, Q0).replace(N1.PCT_ENCODED, D);
            if (i1.path !== void 0) i1.path = String(i1.path).replace(N1.PCT_ENCODED, Z0).replace(i1.scheme ? N1.NOT_PATH : N1.NOT_PATH_NOSCHEME, Q0).replace(N1.PCT_ENCODED, D);
            if (i1.query !== void 0) i1.query = String(i1.query).replace(N1.PCT_ENCODED, Z0).replace(N1.NOT_QUERY, Q0).replace(N1.PCT_ENCODED, D);
            if (i1.fragment !== void 0) i1.fragment = String(i1.fragment).replace(N1.PCT_ENCODED, Z0).replace(N1.NOT_FRAGMENT, Q0).replace(N1.PCT_ENCODED, D);
            return i1
        }

        function t(i1) {
            return i1.replace(/^0*(.*)/, "$1") || "0"
        }

        function B1(i1, N1) {
            var Z0 = i1.match(N1.IPV4ADDRESS) || [],
                g0 = J(Z0, 2),
                i0 = g0[1];
            if (i0) return i0.split(".").map(t).join(".");
            else return i1
        }

        function I1(i1, N1) {
            var Z0 = i1.match(N1.IPV6ADDRESS) || [],
                g0 = J(Z0, 3),
                i0 = g0[1],
                nA = g0[2];
            if (i0) {
                var MB = i0.toLowerCase().split("::").reverse(),
                    h9 = J(MB, 2),
                    AQ = h9[0],
                    M4 = h9[1],
                    k9 = M4 ? M4.split(":").map(t) : [],
                    xQ = AQ.split(":").map(t),
                    i4 = N1.IPV4ADDRESS.test(xQ[xQ.length - 1]),
                    tQ = i4 ? 7 : 8,
                    r2 = xQ.length - tQ,
                    BQ = Array(tQ);
                for (var _1 = 0; _1 < tQ; ++_1) BQ[_1] = k9[_1] || xQ[r2 + _1] || "";
                if (i4) BQ[tQ - 1] = B1(BQ[tQ - 1], N1);
                var g1 = BQ.reduce(function(CA, QA, YA) {
                        if (!QA || QA === "0") {
                            var e0 = CA[CA.length - 1];
                            if (e0 && e0.index + e0.length === YA) e0.length++;
                            else CA.push({
                                index: YA,
                                length: 1
                            })
                        }
                        return CA
                    }, []),
                    N0 = g1.sort(function(CA, QA) {
                        return QA.length - CA.length
                    })[0],
                    v0 = void 0;
                if (N0 && N0.length > 1) {
                    var w0 = BQ.slice(0, N0.index),
                        b0 = BQ.slice(N0.index + N0.length);
                    v0 = w0.join(":") + "::" + b0.join(":")
                } else v0 = BQ.join(":");
                if (nA) v0 += "%" + nA;
                return v0
            } else return i1
        }
        var E1 = /^(?:([^:\/?#]+):)?(?:\/\/((?:([^\/?#@]*)@)?(\[[^\/?#\]]+\]|[^\/?#:]*)(?:\:(\d*))?))?([^?#]*)(?:\?([^#]*))?(?:#((?:.|\n|\r)*))?/i,
            T1 = "".match(/(){0}/)[1] === void 0;

        function Q1(i1) {
            var N1 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                Z0 = {},
                g0 = N1.iri !== !1 ? W : Y;
            if (N1.reference === "suffix") i1 = (N1.scheme ? N1.scheme + ":" : "") + "//" + i1;
            var i0 = i1.match(E1);
            if (i0) {
                if (T1) {
                    if (Z0.scheme = i0[1], Z0.userinfo = i0[3], Z0.host = i0[4], Z0.port = parseInt(i0[5], 10), Z0.path = i0[6] || "", Z0.query = i0[7], Z0.fragment = i0[8], isNaN(Z0.port)) Z0.port = i0[5]
                } else if (Z0.scheme = i0[1] || void 0, Z0.userinfo = i1.indexOf("@") !== -1 ? i0[3] : void 0, Z0.host = i1.indexOf("//") !== -1 ? i0[4] : void 0, Z0.port = parseInt(i0[5], 10), Z0.path = i0[6] || "", Z0.query = i1.indexOf("?") !== -1 ? i0[7] : void 0, Z0.fragment = i1.indexOf("#") !== -1 ? i0[8] : void 0, isNaN(Z0.port)) Z0.port = i1.match(/\/\/(?:.|\n)*\:(?:\/|\?|\#|$)/) ? i0[4] : void 0;
                if (Z0.host) Z0.host = I1(B1(Z0.host, g0), g0);
                if (Z0.scheme === void 0 && Z0.userinfo === void 0 && Z0.host === void 0 && Z0.port === void 0 && !Z0.path && Z0.query === void 0) Z0.reference = "same-document";
                else if (Z0.scheme === void 0) Z0.reference = "relative";
                else if (Z0.fragment === void 0) Z0.reference = "absolute";
                else Z0.reference = "uri";
                if (N1.reference && N1.reference !== "suffix" && N1.reference !== Z0.reference) Z0.error = Z0.error || "URI is not a " + N1.reference + " reference.";
                var nA = O1[(N1.scheme || Z0.scheme || "").toLowerCase()];
                if (!N1.unicodeSupport && (!nA || !nA.unicodeSupport)) {
                    if (Z0.host && (N1.domainHost || nA && nA.domainHost)) try {
                        Z0.host = q1.toASCII(Z0.host.replace(g0.PCT_ENCODED, I0).toLowerCase())
                    } catch (MB) {
                        Z0.error = Z0.error || "Host's domain name can not be converted to ASCII via punycode: " + MB
                    }
                    B0(Z0, Y)
                } else B0(Z0, g0);
                if (nA && nA.parse) nA.parse(Z0, N1)
            } else Z0.error = Z0.error || "URI can not be parsed.";
            return Z0
        }

        function v1(i1, N1) {
            var Z0 = N1.iri !== !1 ? W : Y,
                g0 = [];
            if (i1.userinfo !== void 0) g0.push(i1.userinfo), g0.push("@");
            if (i1.host !== void 0) g0.push(I1(B1(String(i1.host), Z0), Z0).replace(Z0.IPV6ADDRESS, function(i0, nA, MB) {
                return "[" + nA + (MB ? "%25" + MB : "") + "]"
            }));
            if (typeof i1.port === "number" || typeof i1.port === "string") g0.push(":"), g0.push(String(i1.port));
            return g0.length ? g0.join("") : void 0
        }
        var c1 = /^\.\.?\//,
            n1 = /^\/\.(\/|$)/,
            X0 = /^\/\.\.(\/|$)/,
            K0 = /^\/?(?:.|\n)*?(?=\/|$)/;

        function M0(i1) {
            var N1 = [];
            while (i1.length)
                if (i1.match(c1)) i1 = i1.replace(c1, "");
                else if (i1.match(n1)) i1 = i1.replace(n1, "/");
            else if (i1.match(X0)) i1 = i1.replace(X0, "/"), N1.pop();
            else if (i1 === "." || i1 === "..") i1 = "";
            else {
                var Z0 = i1.match(K0);
                if (Z0) {
                    var g0 = Z0[0];
                    i1 = i1.slice(g0.length), N1.push(g0)
                } else throw new Error("Unexpected dot segment condition")
            }
            return N1.join("")
        }

        function UA(i1) {
            var N1 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                Z0 = N1.iri ? W : Y,
                g0 = [],
                i0 = O1[(N1.scheme || i1.scheme || "").toLowerCase()];
            if (i0 && i0.serialize) i0.serialize(i1, N1);
            if (i1.host) {
                if (Z0.IPV6ADDRESS.test(i1.host));
                else if (N1.domainHost || i0 && i0.domainHost) try {
                    i1.host = !N1.iri ? q1.toASCII(i1.host.replace(Z0.PCT_ENCODED, I0).toLowerCase()) : q1.toUnicode(i1.host)
                } catch (h9) {
                    i1.error = i1.error || "Host's domain name can not be converted to " + (!N1.iri ? "ASCII" : "Unicode") + " via punycode: " + h9
                }
            }
            if (B0(i1, Z0), N1.reference !== "suffix" && i1.scheme) g0.push(i1.scheme), g0.push(":");
            var nA = v1(i1, N1);
            if (nA !== void 0) {
                if (N1.reference !== "suffix") g0.push("//");
                if (g0.push(nA), i1.path && i1.path.charAt(0) !== "/") g0.push("/")
            }
            if (i1.path !== void 0) {
                var MB = i1.path;
                if (!N1.absolutePath && (!i0 || !i0.absolutePath)) MB = M0(MB);
                if (nA === void 0) MB = MB.replace(/^\/\//, "/%2F");
                g0.push(MB)
            }
            if (i1.query !== void 0) g0.push("?"), g0.push(i1.query);
            if (i1.fragment !== void 0) g0.push("#"), g0.push(i1.fragment);
            return g0.join("")
        }

        function y0(i1, N1) {
            var Z0 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
                g0 = arguments[3],
                i0 = {};
            if (!g0) i1 = Q1(UA(i1, Z0), Z0), N1 = Q1(UA(N1, Z0), Z0);
            if (Z0 = Z0 || {}, !Z0.tolerant && N1.scheme) i0.scheme = N1.scheme, i0.userinfo = N1.userinfo, i0.host = N1.host, i0.port = N1.port, i0.path = M0(N1.path || ""), i0.query = N1.query;
            else {
                if (N1.userinfo !== void 0 || N1.host !== void 0 || N1.port !== void 0) i0.userinfo = N1.userinfo, i0.host = N1.host, i0.port = N1.port, i0.path = M0(N1.path || ""), i0.query = N1.query;
                else {
                    if (!N1.path)
                        if (i0.path = i1.path, N1.query !== void 0) i0.query = N1.query;
                        else i0.query = i1.query;
                    else {
                        if (N1.path.charAt(0) === "/") i0.path = M0(N1.path);
                        else {
                            if ((i1.userinfo !== void 0 || i1.host !== void 0 || i1.port !== void 0) && !i1.path) i0.path = "/" + N1.path;
                            else if (!i1.path) i0.path = N1.path;
                            else i0.path = i1.path.slice(0, i1.path.lastIndexOf("/") + 1) + N1.path;
                            i0.path = M0(i0.path)
                        }
                        i0.query = N1.query
                    }
                    i0.userinfo = i1.userinfo, i0.host = i1.host, i0.port = i1.port
                }
                i0.scheme = i1.scheme
            }
            return i0.fragment = N1.fragment, i0
        }

        function LA(i1, N1, Z0) {
            var g0 = F({
                scheme: "null"
            }, Z0);
            return UA(y0(Q1(i1, g0), Q1(N1, g0), g0, !0), g0)
        }

        function S2(i1, N1) {
            if (typeof i1 === "string") i1 = UA(Q1(i1, N1), N1);
            else if (Z(i1) === "object") i1 = Q1(UA(i1, N1), N1);
            return i1
        }

        function $2(i1, N1, Z0) {
            if (typeof i1 === "string") i1 = UA(Q1(i1, Z0), Z0);
            else if (Z(i1) === "object") i1 = UA(i1, Z0);
            if (typeof N1 === "string") N1 = UA(Q1(N1, Z0), Z0);
            else if (Z(N1) === "object") N1 = UA(N1, Z0);
            return i1 === N1
        }

        function QB(i1, N1) {
            return i1 && i1.toString().replace(!N1 || !N1.iri ? Y.ESCAPE : W.ESCAPE, Q0)
        }

        function M2(i1, N1) {
            return i1 && i1.toString().replace(!N1 || !N1.iri ? Y.PCT_ENCODED : W.PCT_ENCODED, I0)
        }
        var rB = {
                scheme: "http",
                domainHost: !0,
                parse: function i1(N1, Z0) {
                    if (!N1.host) N1.error = N1.error || "HTTP URIs must have a host.";
                    return N1
                },
                serialize: function i1(N1, Z0) {
                    var g0 = String(N1.scheme).toLowerCase() === "https";
                    if (N1.port === (g0 ? 443 : 80) || N1.port === "") N1.port = void 0;
                    if (!N1.path) N1.path = "/";
                    return N1
                }
            },
            oQ = {
                scheme: "https",
                domainHost: rB.domainHost,
                parse: rB.parse,
                serialize: rB.serialize
            };

        function uA(i1) {
            return typeof i1.secure === "boolean" ? i1.secure : String(i1.scheme).toLowerCase() === "wss"
        }
        var I2 = {
                scheme: "ws",
                domainHost: !0,
                parse: function i1(N1, Z0) {
                    var g0 = N1;
                    return g0.secure = uA(g0), g0.resourceName = (g0.path || "/") + (g0.query ? "?" + g0.query : ""), g0.path = void 0, g0.query = void 0, g0
                },
                serialize: function i1(N1, Z0) {
                    if (N1.port === (uA(N1) ? 443 : 80) || N1.port === "") N1.port = void 0;
                    if (typeof N1.secure === "boolean") N1.scheme = N1.secure ? "wss" : "ws", N1.secure = void 0;
                    if (N1.resourceName) {
                        var g0 = N1.resourceName.split("?"),
                            i0 = J(g0, 2),
                            nA = i0[0],
                            MB = i0[1];
                        N1.path = nA && nA !== "/" ? nA : void 0, N1.query = MB, N1.resourceName = void 0
                    }
                    return N1.fragment = void 0, N1
                }
            },
            V2 = {
                scheme: "wss",
                domainHost: I2.domainHost,
                parse: I2.parse,
                serialize: I2.serialize
            },
            rA = {},
            hA = !0,
            ZB = "[A-Za-z0-9\\-\\.\\_\\~" + (hA ? "\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF" : "") + "]",
            A9 = "[0-9A-Fa-f]",
            F6 = Q(Q("%[EFef]" + A9 + "%" + A9 + A9 + "%" + A9 + A9) + "|" + Q("%[89A-Fa-f]" + A9 + "%" + A9 + A9) + "|" + Q("%" + A9 + A9)),
            L3 = "[A-Za-z0-9\\!\\$\\%\\'\\*\\+\\-\\^\\_\\`\\{\\|\\}\\~]",
            p4 = "[\\!\\$\\%\\'\\(\\)\\*\\+\\,\\-\\.0-9\\<\\>A-Z\\x5E-\\x7E]",
            EB = B(p4, "[\\\"\\\\]"),
            m6 = "[\\!\\$\\'\\(\\)\\*\\+\\,\\;\\:\\@]",
            E7 = new RegExp(ZB, "g"),
            I6 = new RegExp(F6, "g"),
            H8 = new RegExp(B("[^]", L3, "[\\.]", "[\\\"]", EB), "g"),
            S5 = new RegExp(B("[^]", ZB, m6), "g"),
            U7 = S5;

        function w7(i1) {
            var N1 = I0(i1);
            return !N1.match(E7) ? i1 : N1
        }
        var $7 = {
                scheme: "mailto",
                parse: function i1(N1, Z0) {
                    var g0 = N1,
                        i0 = g0.to = g0.path ? g0.path.split(",") : [];
                    if (g0.path = void 0, g0.query) {
                        var nA = !1,
                            MB = {},
                            h9 = g0.query.split("&");
                        for (var AQ = 0, M4 = h9.length; AQ < M4; ++AQ) {
                            var k9 = h9[AQ].split("=");
                            switch (k9[0]) {
                                case "to":
                                    var xQ = k9[1].split(",");
                                    for (var i4 = 0, tQ = xQ.length; i4 < tQ; ++i4) i0.push(xQ[i4]);
                                    break;
                                case "subject":
                                    g0.subject = M2(k9[1], Z0);
                                    break;
                                case "body":
                                    g0.body = M2(k9[1], Z0);
                                    break;
                                default:
                                    nA = !0, MB[M2(k9[0], Z0)] = M2(k9[1], Z0);
                                    break
                            }
                        }
                        if (nA) g0.headers = MB
                    }
                    g0.query = void 0;
                    for (var r2 = 0, BQ = i0.length; r2 < BQ; ++r2) {
                        var _1 = i0[r2].split("@");
                        if (_1[0] = M2(_1[0]), !Z0.unicodeSupport) try {
                            _1[1] = q1.toASCII(M2(_1[1], Z0).toLowerCase())
                        } catch (g1) {
                            g0.error = g0.error || "Email address's domain name can not be converted to ASCII via punycode: " + g1
                        } else _1[1] = M2(_1[1], Z0).toLowerCase();
                        i0[r2] = _1.join("@")
                    }
                    return g0
                },
                serialize: function i1(N1, Z0) {
                    var g0 = N1,
                        i0 = G(N1.to);
                    if (i0) {
                        for (var nA = 0, MB = i0.length; nA < MB; ++nA) {
                            var h9 = String(i0[nA]),
                                AQ = h9.lastIndexOf("@"),
                                M4 = h9.slice(0, AQ).replace(I6, w7).replace(I6, D).replace(H8, Q0),
                                k9 = h9.slice(AQ + 1);
                            try {
                                k9 = !Z0.iri ? q1.toASCII(M2(k9, Z0).toLowerCase()) : q1.toUnicode(k9)
                            } catch (r2) {
                                g0.error = g0.error || "Email address's domain name can not be converted to " + (!Z0.iri ? "ASCII" : "Unicode") + " via punycode: " + r2
                            }
                            i0[nA] = M4 + "@" + k9
                        }
                        g0.path = i0.join(",")
                    }
                    var xQ = N1.headers = N1.headers || {};
                    if (N1.subject) xQ.subject = N1.subject;
                    if (N1.body) xQ.body = N1.body;
                    var i4 = [];
                    for (var tQ in xQ)
                        if (xQ[tQ] !== rA[tQ]) i4.push(tQ.replace(I6, w7).replace(I6, D).replace(S5, Q0) + "=" + xQ[tQ].replace(I6, w7).replace(I6, D).replace(U7, Q0));
                    if (i4.length) g0.query = i4.join("&");
                    return g0
                }
            },
            k4 = /^([^\:]+)\:(.*)/,
            q7 = {
                scheme: "urn",
                parse: function i1(N1, Z0) {
                    var g0 = N1.path && N1.path.match(k4),
                        i0 = N1;
                    if (g0) {
                        var nA = Z0.scheme || i0.scheme || "urn",
                            MB = g0[1].toLowerCase(),
                            h9 = g0[2],
                            AQ = nA + ":" + (Z0.nid || MB),
                            M4 = O1[AQ];
                        if (i0.nid = MB, i0.nss = h9, i0.path = void 0, M4) i0 = M4.parse(i0, Z0)
                    } else i0.error = i0.error || "URN can not be parsed.";
                    return i0
                },
                serialize: function i1(N1, Z0) {
                    var g0 = Z0.scheme || N1.scheme || "urn",
                        i0 = N1.nid,
                        nA = g0 + ":" + (Z0.nid || i0),
                        MB = O1[nA];
                    if (MB) N1 = MB.serialize(N1, Z0);
                    var h9 = N1,
                        AQ = N1.nss;
                    return h9.path = (i0 || Z0.nid) + ":" + AQ, h9
                }
            },
            QD = /^[0-9A-Fa-f]{8}(?:\-[0-9A-Fa-f]{4}){3}\-[0-9A-Fa-f]{12}$/,
            U2 = {
                scheme: "urn:uuid",
                parse: function i1(N1, Z0) {
                    var g0 = N1;
                    if (g0.uuid = g0.nss, g0.nss = void 0, !Z0.tolerant && (!g0.uuid || !g0.uuid.match(QD))) g0.error = g0.error || "UUID is not valid.";
                    return g0
                },
                serialize: function i1(N1, Z0) {
                    var g0 = N1;
                    return g0.nss = (N1.uuid || "").toLowerCase(), g0
                }
            };
        O1[rB.scheme] = rB, O1[oQ.scheme] = oQ, O1[I2.scheme] = I2, O1[V2.scheme] = V2, O1[$7.scheme] = $7, O1[q7.scheme] = q7, O1[U2.scheme] = U2, A.SCHEMES = O1, A.pctEncChar = Q0, A.pctDecChars = I0, A.parse = Q1, A.removeDotSegments = M0, A.serialize = UA, A.resolveComponents = y0, A.resolve = LA, A.normalize = S2, A.equal = $2, A.escapeComponent = QB, A.unescapeComponent = M2, Object.defineProperty(A, "__esModule", {
            value: !0
        })
    })
});