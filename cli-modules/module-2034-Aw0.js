var Aw0 = E((xUB, Ox1) => {
    (function(A) {
        var B, Q = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,
            Z = Math.ceil,
            D = Math.floor,
            G = "[BigNumber Error] ",
            F = G + "Number primitive has more than 15 significant digits: ",
            I = 100000000000000,
            Y = 14,
            W = 9007199254740991,
            J = [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 10000000000, 100000000000, 1000000000000, 10000000000000],
            X = 1e7,
            V = 1e9;

        function K(O) {
            var P, j, b, y = Z1.prototype = {
                    constructor: Z1,
                    toString: null,
                    valueOf: null
                },
                c = new Z1(1),
                h = 20,
                a = 4,
                n = -7,
                k = 21,
                e = -1e7,
                z1 = 1e7,
                K1 = !1,
                y1 = 1,
                J0 = 0,
                F0 = {
                    prefix: "",
                    groupSize: 3,
                    secondaryGroupSize: 0,
                    groupSeparator: ",",
                    decimalSeparator: ".",
                    fractionGroupSize: 0,
                    fractionGroupSeparator: " ",
                    suffix: ""
                },
                d1 = "0123456789abcdefghijklmnopqrstuvwxyz",
                H1 = !0;

            function Z1(t, B1) {
                var I1, E1, T1, Q1, v1, c1, n1, X0, K0 = this;
                if (!(K0 instanceof Z1)) return new Z1(t, B1);
                if (B1 == null) {
                    if (t && t._isBigNumber === !0) {
                        if (K0.s = t.s, !t.c || t.e > z1) K0.c = K0.e = null;
                        else if (t.e < e) K0.c = [K0.e = 0];
                        else K0.e = t.e, K0.c = t.c.slice();
                        return
                    }
                    if ((c1 = typeof t == "number") && t * 0 == 0) {
                        if (K0.s = 1 / t < 0 ? (t = -t, -1) : 1, t === ~~t) {
                            for (Q1 = 0, v1 = t; v1 >= 10; v1 /= 10, Q1++);
                            if (Q1 > z1) K0.c = K0.e = null;
                            else K0.e = Q1, K0.c = [t];
                            return
                        }
                        X0 = String(t)
                    } else {
                        if (!Q.test(X0 = String(t))) return b(K0, X0, c1);
                        K0.s = X0.charCodeAt(0) == 45 ? (X0 = X0.slice(1), -1) : 1
                    }
                    if ((Q1 = X0.indexOf(".")) > -1) X0 = X0.replace(".", "");
                    if ((v1 = X0.search(/e/i)) > 0) {
                        if (Q1 < 0) Q1 = v1;
                        Q1 += +X0.slice(v1 + 1), X0 = X0.substring(0, v1)
                    } else if (Q1 < 0) Q1 = X0.length
                } else {
                    if ($(B1, 2, d1.length, "Base"), B1 == 10 && H1) return K0 = new Z1(t), I0(K0, h + K0.e + 1, a);
                    if (X0 = String(t), c1 = typeof t == "number") {
                        if (t * 0 != 0) return b(K0, X0, c1, B1);
                        if (K0.s = 1 / t < 0 ? (X0 = X0.slice(1), -1) : 1, Z1.DEBUG && X0.replace(/^0\.0*|\./, "").length > 15) throw Error(F + t)
                    } else K0.s = X0.charCodeAt(0) === 45 ? (X0 = X0.slice(1), -1) : 1;
                    I1 = d1.slice(0, B1), Q1 = v1 = 0;
                    for (n1 = X0.length; v1 < n1; v1++)
                        if (I1.indexOf(E1 = X0.charAt(v1)) < 0) {
                            if (E1 == ".") {
                                if (v1 > Q1) {
                                    Q1 = n1;
                                    continue
                                }
                            } else if (!T1) {
                                if (X0 == X0.toUpperCase() && (X0 = X0.toLowerCase()) || X0 == X0.toLowerCase() && (X0 = X0.toUpperCase())) {
                                    T1 = !0, v1 = -1, Q1 = 0;
                                    continue
                                }
                            }
                            return b(K0, String(t), c1, B1)
                        } if (c1 = !1, X0 = j(X0, B1, 10, K0.s), (Q1 = X0.indexOf(".")) > -1) X0 = X0.replace(".", "");
                    else Q1 = X0.length
                }
                for (v1 = 0; X0.charCodeAt(v1) === 48; v1++);
                for (n1 = X0.length; X0.charCodeAt(--n1) === 48;);
                if (X0 = X0.slice(v1, ++n1)) {
                    if (n1 -= v1, c1 && Z1.DEBUG && n1 > 15 && (t > W || t !== D(t))) throw Error(F + K0.s * t);
                    if ((Q1 = Q1 - v1 - 1) > z1) K0.c = K0.e = null;
                    else if (Q1 < e) K0.c = [K0.e = 0];
                    else {
                        if (K0.e = Q1, K0.c = [], v1 = (Q1 + 1) % Y, Q1 < 0) v1 += Y;
                        if (v1 < n1) {
                            if (v1) K0.c.push(+X0.slice(0, v1));
                            for (n1 -= Y; v1 < n1;) K0.c.push(+X0.slice(v1, v1 += Y));
                            v1 = Y - (X0 = X0.slice(v1)).length
                        } else v1 -= n1;
                        for (; v1--; X0 += "0");
                        K0.c.push(+X0)
                    }
                } else K0.c = [K0.e = 0]
            }
            Z1.clone = K, Z1.ROUND_UP = 0, Z1.ROUND_DOWN = 1, Z1.ROUND_CEIL = 2, Z1.ROUND_FLOOR = 3, Z1.ROUND_HALF_UP = 4, Z1.ROUND_HALF_DOWN = 5, Z1.ROUND_HALF_EVEN = 6, Z1.ROUND_HALF_CEIL = 7, Z1.ROUND_HALF_FLOOR = 8, Z1.EUCLID = 9, Z1.config = Z1.set = function(t) {
                var B1, I1;
                if (t != null)
                    if (typeof t == "object") {
                        if (t.hasOwnProperty(B1 = "DECIMAL_PLACES")) I1 = t[B1], $(I1, 0, V, B1), h = I1;
                        if (t.hasOwnProperty(B1 = "ROUNDING_MODE")) I1 = t[B1], $(I1, 0, 8, B1), a = I1;
                        if (t.hasOwnProperty(B1 = "EXPONENTIAL_AT"))
                            if (I1 = t[B1], I1 && I1.pop) $(I1[0], -V, 0, B1), $(I1[1], 0, V, B1), n = I1[0], k = I1[1];
                            else $(I1, -V, V, B1), n = -(k = I1 < 0 ? -I1 : I1);
                        if (t.hasOwnProperty(B1 = "RANGE"))
                            if (I1 = t[B1], I1 && I1.pop) $(I1[0], -V, -1, B1), $(I1[1], 1, V, B1), e = I1[0], z1 = I1[1];
                            else if ($(I1, -V, V, B1), I1) e = -(z1 = I1 < 0 ? -I1 : I1);
                        else throw Error(G + B1 + " cannot be zero: " + I1);
                        if (t.hasOwnProperty(B1 = "CRYPTO"))
                            if (I1 = t[B1], I1 === !!I1)
                                if (I1)
                                    if (typeof crypto != "undefined" && crypto && (crypto.getRandomValues || crypto.randomBytes)) K1 = I1;
                                    else throw K1 = !I1, Error(G + "crypto unavailable");
                        else K1 = I1;
                        else throw Error(G + B1 + " not true or false: " + I1);
                        if (t.hasOwnProperty(B1 = "MODULO_MODE")) I1 = t[B1], $(I1, 0, 9, B1), y1 = I1;
                        if (t.hasOwnProperty(B1 = "POW_PRECISION")) I1 = t[B1], $(I1, 0, V, B1), J0 = I1;
                        if (t.hasOwnProperty(B1 = "FORMAT"))
                            if (I1 = t[B1], typeof I1 == "object") F0 = I1;
                            else throw Error(G + B1 + " not an object: " + I1);
                        if (t.hasOwnProperty(B1 = "ALPHABET"))
                            if (I1 = t[B1], typeof I1 == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(I1)) H1 = I1.slice(0, 10) == "0123456789", d1 = I1;
                            else throw Error(G + B1 + " invalid: " + I1)
                    } else throw Error(G + "Object expected: " + t);
                return {
                    DECIMAL_PLACES: h,
                    ROUNDING_MODE: a,
                    EXPONENTIAL_AT: [n, k],
                    RANGE: [e, z1],
                    CRYPTO: K1,
                    MODULO_MODE: y1,
                    POW_PRECISION: J0,
                    FORMAT: F0,
                    ALPHABET: d1
                }
            }, Z1.isBigNumber = function(t) {
                if (!t || t._isBigNumber !== !0) return !1;
                if (!Z1.DEBUG) return !0;
                var B1, I1, E1 = t.c,
                    T1 = t.e,
                    Q1 = t.s;
                A: if ({}.toString.call(E1) == "[object Array]") {
                    if ((Q1 === 1 || Q1 === -1) && T1 >= -V && T1 <= V && T1 === D(T1)) {
                        if (E1[0] === 0) {
                            if (T1 === 0 && E1.length === 1) return !0;
                            break A
                        }
                        if (B1 = (T1 + 1) % Y, B1 < 1) B1 += Y;
                        if (String(E1[0]).length == B1) {
                            for (B1 = 0; B1 < E1.length; B1++)
                                if (I1 = E1[B1], I1 < 0 || I1 >= I || I1 !== D(I1)) break A;
                            if (I1 !== 0) return !0
                        }
                    }
                } else if (E1 === null && T1 === null && (Q1 === null || Q1 === 1 || Q1 === -1)) return !0;
                throw Error(G + "Invalid BigNumber: " + t)
            }, Z1.maximum = Z1.max = function() {
                return O1(arguments, -1)
            }, Z1.minimum = Z1.min = function() {
                return O1(arguments, 1)
            }, Z1.random = function() {
                var t = 9007199254740992,
                    B1 = Math.random() * t & 2097151 ? function() {
                        return D(Math.random() * t)
                    } : function() {
                        return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0)
                    };
                return function(I1) {
                    var E1, T1, Q1, v1, c1, n1 = 0,
                        X0 = [],
                        K0 = new Z1(c);
                    if (I1 == null) I1 = h;
                    else $(I1, 0, V);
                    if (v1 = Z(I1 / Y), K1)
                        if (crypto.getRandomValues) {
                            E1 = crypto.getRandomValues(new Uint32Array(v1 *= 2));
                            for (; n1 < v1;)
                                if (c1 = E1[n1] * 131072 + (E1[n1 + 1] >>> 11), c1 >= 9000000000000000) T1 = crypto.getRandomValues(new Uint32Array(2)), E1[n1] = T1[0], E1[n1 + 1] = T1[1];
                                else X0.push(c1 % 100000000000000), n1 += 2;
                            n1 = v1 / 2
                        } else if (crypto.randomBytes) {
                        E1 = crypto.randomBytes(v1 *= 7);
                        for (; n1 < v1;)
                            if (c1 = (E1[n1] & 31) * 281474976710656 + E1[n1 + 1] * 1099511627776 + E1[n1 + 2] * 4294967296 + E1[n1 + 3] * 16777216 + (E1[n1 + 4] << 16) + (E1[n1 + 5] << 8) + E1[n1 + 6], c1 >= 9000000000000000) crypto.randomBytes(7).copy(E1, n1);
                            else X0.push(c1 % 100000000000000), n1 += 7;
                        n1 = v1 / 7
                    } else throw K1 = !1, Error(G + "crypto unavailable");
                    if (!K1) {
                        for (; n1 < v1;)
                            if (c1 = B1(), c1 < 9000000000000000) X0[n1++] = c1 % 100000000000000
                    }
                    if (v1 = X0[--n1], I1 %= Y, v1 && I1) c1 = J[Y - I1], X0[n1] = D(v1 / c1) * c1;
                    for (; X0[n1] === 0; X0.pop(), n1--);
                    if (n1 < 0) X0 = [Q1 = 0];
                    else {
                        for (Q1 = -1; X0[0] === 0; X0.splice(0, 1), Q1 -= Y);
                        for (n1 = 1, c1 = X0[0]; c1 >= 10; c1 /= 10, n1++);
                        if (n1 < Y) Q1 -= Y - n1
                    }
                    return K0.e = Q1, K0.c = X0, K0
                }
            }(), Z1.sum = function() {
                var t = 1,
                    B1 = arguments,
                    I1 = new Z1(B1[0]);
                for (; t < B1.length;) I1 = I1.plus(B1[t++]);
                return I1
            }, j = function() {
                var t = "0123456789";

                function B1(I1, E1, T1, Q1) {
                    var v1, c1 = [0],
                        n1, X0 = 0,
                        K0 = I1.length;
                    for (; X0 < K0;) {
                        for (n1 = c1.length; n1--; c1[n1] *= E1);
                        c1[0] += Q1.indexOf(I1.charAt(X0++));
                        for (v1 = 0; v1 < c1.length; v1++)
                            if (c1[v1] > T1 - 1) {
                                if (c1[v1 + 1] == null) c1[v1 + 1] = 0;
                                c1[v1 + 1] += c1[v1] / T1 | 0, c1[v1] %= T1
                            }
                    }
                    return c1.reverse()
                }
                return function(I1, E1, T1, Q1, v1) {
                    var c1, n1, X0, K0, M0, UA, y0, LA, S2 = I1.indexOf("."),
                        $2 = h,
                        QB = a;
                    if (S2 >= 0) K0 = J0, J0 = 0, I1 = I1.replace(".", ""), LA = new Z1(E1), UA = LA.pow(I1.length - S2), J0 = K0, LA.c = B1(R(H(UA.c), UA.e, "0"), 10, T1, t), LA.e = LA.c.length;
                    y0 = B1(I1, E1, T1, v1 ? (c1 = d1, t) : (c1 = t, d1)), X0 = K0 = y0.length;
                    for (; y0[--K0] == 0; y0.pop());
                    if (!y0[0]) return c1.charAt(0);
                    if (S2 < 0) --X0;
                    else UA.c = y0, UA.e = X0, UA.s = Q1, UA = P(UA, LA, $2, QB, T1), y0 = UA.c, M0 = UA.r, X0 = UA.e;
                    if (n1 = X0 + $2 + 1, S2 = y0[n1], K0 = T1 / 2, M0 = M0 || n1 < 0 || y0[n1 + 1] != null, M0 = QB < 4 ? (S2 != null || M0) && (QB == 0 || QB == (UA.s < 0 ? 3 : 2)) : S2 > K0 || S2 == K0 && (QB == 4 || M0 || QB == 6 && y0[n1 - 1] & 1 || QB == (UA.s < 0 ? 8 : 7)), n1 < 1 || !y0[0]) I1 = M0 ? R(c1.charAt(1), -$2, c1.charAt(0)) : c1.charAt(0);
                    else {
                        if (y0.length = n1, M0) {
                            for (--T1; ++y0[--n1] > T1;)
                                if (y0[n1] = 0, !n1) ++X0, y0 = [1].concat(y0)
                        }
                        for (K0 = y0.length; !y0[--K0];);
                        for (S2 = 0, I1 = ""; S2 <= K0; I1 += c1.charAt(y0[S2++]));
                        I1 = R(I1, X0, c1.charAt(0))
                    }
                    return I1
                }
            }(), P = function() {
                function t(E1, T1, Q1) {
                    var v1, c1, n1, X0, K0 = 0,
                        M0 = E1.length,
                        UA = T1 % X,
                        y0 = T1 / X | 0;
                    for (E1 = E1.slice(); M0--;) n1 = E1[M0] % X, X0 = E1[M0] / X | 0, v1 = y0 * n1 + X0 * UA, c1 = UA * n1 + v1 % X * X + K0, K0 = (c1 / Q1 | 0) + (v1 / X | 0) + y0 * X0, E1[M0] = c1 % Q1;
                    if (K0) E1 = [K0].concat(E1);
                    return E1
                }

                function B1(E1, T1, Q1, v1) {
                    var c1, n1;
                    if (Q1 != v1) n1 = Q1 > v1 ? 1 : -1;
                    else
                        for (c1 = n1 = 0; c1 < Q1; c1++)
                            if (E1[c1] != T1[c1]) {
                                n1 = E1[c1] > T1[c1] ? 1 : -1;
                                break
                            } return n1
                }

                function I1(E1, T1, Q1, v1) {
                    var c1 = 0;
                    for (; Q1--;) E1[Q1] -= c1, c1 = E1[Q1] < T1[Q1] ? 1 : 0, E1[Q1] = c1 * v1 + E1[Q1] - T1[Q1];
                    for (; !E1[0] && E1.length > 1; E1.splice(0, 1));
                }
                return function(E1, T1, Q1, v1, c1) {
                    var n1, X0, K0, M0, UA, y0, LA, S2, $2, QB, M2, rB, oQ, uA, I2, V2, rA, hA = E1.s == T1.s ? 1 : -1,
                        ZB = E1.c,
                        A9 = T1.c;
                    if (!ZB || !ZB[0] || !A9 || !A9[0]) return new Z1(!E1.s || !T1.s || (ZB ? A9 && ZB[0] == A9[0] : !A9) ? NaN : ZB && ZB[0] == 0 || !A9 ? hA * 0 : hA / 0);
                    if (S2 = new Z1(hA), $2 = S2.c = [], X0 = E1.e - T1.e, hA = Q1 + X0 + 1, !c1) c1 = I, X0 = C(E1.e / Y) - C(T1.e / Y), hA = hA / Y | 0;
                    for (K0 = 0; A9[K0] == (ZB[K0] || 0); K0++);
                    if (A9[K0] > (ZB[K0] || 0)) X0--;
                    if (hA < 0) $2.push(1), M0 = !0;
                    else {
                        if (uA = ZB.length, V2 = A9.length, K0 = 0, hA += 2, UA = D(c1 / (A9[0] + 1)), UA > 1) A9 = t(A9, UA, c1), ZB = t(ZB, UA, c1), V2 = A9.length, uA = ZB.length;
                        oQ = V2, QB = ZB.slice(0, V2), M2 = QB.length;
                        for (; M2 < V2; QB[M2++] = 0);
                        if (rA = A9.slice(), rA = [0].concat(rA), I2 = A9[0], A9[1] >= c1 / 2) I2++;
                        do {
                            if (UA = 0, n1 = B1(A9, QB, V2, M2), n1 < 0) {
                                if (rB = QB[0], V2 != M2) rB = rB * c1 + (QB[1] || 0);
                                if (UA = D(rB / I2), UA > 1) {
                                    if (UA >= c1) UA = c1 - 1;
                                    y0 = t(A9, UA, c1), LA = y0.length, M2 = QB.length;
                                    while (B1(y0, QB, LA, M2) == 1) UA--, I1(y0, V2 < LA ? rA : A9, LA, c1), LA = y0.length, n1 = 1
                                } else {
                                    if (UA == 0) n1 = UA = 1;
                                    y0 = A9.slice(), LA = y0.length
                                }
                                if (LA < M2) y0 = [0].concat(y0);
                                if (I1(QB, y0, M2, c1), M2 = QB.length, n1 == -1)
                                    while (B1(A9, QB, V2, M2) < 1) UA++, I1(QB, V2 < M2 ? rA : A9, M2, c1), M2 = QB.length
                            } else if (n1 === 0) UA++, QB = [0];
                            if ($2[K0++] = UA, QB[0]) QB[M2++] = ZB[oQ] || 0;
                            else QB = [ZB[oQ]], M2 = 1
                        } while ((oQ++ < uA || QB[0] != null) && hA--);
                        if (M0 = QB[0] != null, !$2[0]) $2.splice(0, 1)
                    }
                    if (c1 == I) {
                        for (K0 = 1, hA = $2[0]; hA >= 10; hA /= 10, K0++);
                        I0(S2, Q1 + (S2.e = K0 + X0 * Y - 1) + 1, v1, M0)
                    } else S2.e = X0, S2.r = +M0;
                    return S2
                }
            }();

            function q1(t, B1, I1, E1) {
                var T1, Q1, v1, c1, n1;
                if (I1 == null) I1 = a;
                else $(I1, 0, 8);
                if (!t.c) return t.toString();
                if (T1 = t.c[0], v1 = t.e, B1 == null) n1 = H(t.c), n1 = E1 == 1 || E1 == 2 && (v1 <= n || v1 >= k) ? N(n1, v1) : R(n1, v1, "0");
                else if (t = I0(new Z1(t), B1, I1), Q1 = t.e, n1 = H(t.c), c1 = n1.length, E1 == 1 || E1 == 2 && (B1 <= Q1 || Q1 <= n)) {
                    for (; c1 < B1; n1 += "0", c1++);
                    n1 = N(n1, Q1)
                } else if (B1 -= v1, n1 = R(n1, Q1, "0"), Q1 + 1 > c1) {
                    if (--B1 > 0)
                        for (n1 += "."; B1--; n1 += "0");
                } else if (B1 += Q1 - c1, B1 > 0) {
                    if (Q1 + 1 == c1) n1 += ".";
                    for (; B1--; n1 += "0");
                }
                return t.s < 0 && T1 ? "-" + n1 : n1
            }

            function O1(t, B1) {
                var I1, E1, T1 = 1,
                    Q1 = new Z1(t[0]);
                for (; T1 < t.length; T1++)
                    if (E1 = new Z1(t[T1]), !E1.s || (I1 = z(Q1, E1)) === B1 || I1 === 0 && Q1.s === B1) Q1 = E1;
                return Q1
            }

            function Q0(t, B1, I1) {
                var E1 = 1,
                    T1 = B1.length;
                for (; !B1[--T1]; B1.pop());
                for (T1 = B1[0]; T1 >= 10; T1 /= 10, E1++);
                if ((I1 = E1 + I1 * Y - 1) > z1) t.c = t.e = null;
                else if (I1 < e) t.c = [t.e = 0];
                else t.e = I1, t.c = B1;
                return t
            }
            b = function() {
                var t = /^(-?)0([xbo])(?=\w[\w.]*$)/i,
                    B1 = /^([^.]+)\.$/,
                    I1 = /^\.([^.]+)$/,
                    E1 = /^-?(Infinity|NaN)$/,
                    T1 = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
                return function(Q1, v1, c1, n1) {
                    var X0, K0 = c1 ? v1 : v1.replace(T1, "");
                    if (E1.test(K0)) Q1.s = isNaN(K0) ? null : K0 < 0 ? -1 : 1;
                    else {
                        if (!c1) {
                            if (K0 = K0.replace(t, function(M0, UA, y0) {
                                    return X0 = (y0 = y0.toLowerCase()) == "x" ? 16 : y0 == "b" ? 2 : 8, !n1 || n1 == X0 ? UA : M0
                                }), n1) X0 = n1, K0 = K0.replace(B1, "$1").replace(I1, "0.$1");
                            if (v1 != K0) return new Z1(K0, X0)
                        }
                        if (Z1.DEBUG) throw Error(G + "Not a" + (n1 ? " base " + n1 : "") + " number: " + v1);
                        Q1.s = null
                    }
                    Q1.c = Q1.e = null
                }
            }();

            function I0(t, B1, I1, E1) {
                var T1, Q1, v1, c1, n1, X0, K0, M0 = t.c,
                    UA = J;
                if (M0) {
                    A: {
                        for (T1 = 1, c1 = M0[0]; c1 >= 10; c1 /= 10, T1++);
                        if (Q1 = B1 - T1, Q1 < 0) Q1 += Y,
                        v1 = B1,
                        n1 = M0[X0 = 0],
                        K0 = D(n1 / UA[T1 - v1 - 1] % 10);
                        else if (X0 = Z((Q1 + 1) / Y), X0 >= M0.length)
                            if (E1) {
                                for (; M0.length <= X0; M0.push(0));
                                n1 = K0 = 0, T1 = 1, Q1 %= Y, v1 = Q1 - Y + 1
                            } else break A;
                        else {
                            n1 = c1 = M0[X0];
                            for (T1 = 1; c1 >= 10; c1 /= 10, T1++);
                            Q1 %= Y, v1 = Q1 - Y + T1, K0 = v1 < 0 ? 0 : D(n1 / UA[T1 - v1 - 1] % 10)
                        }
                        if (E1 = E1 || B1 < 0 || M0[X0 + 1] != null || (v1 < 0 ? n1 : n1 % UA[T1 - v1 - 1]), E1 = I1 < 4 ? (K0 || E1) && (I1 == 0 || I1 == (t.s < 0 ? 3 : 2)) : K0 > 5 || K0 == 5 && (I1 == 4 || E1 || I1 == 6 && (Q1 > 0 ? v1 > 0 ? n1 / UA[T1 - v1] : 0 : M0[X0 - 1]) % 10 & 1 || I1 == (t.s < 0 ? 8 : 7)), B1 < 1 || !M0[0]) {
                            if (M0.length = 0, E1) B1 -= t.e + 1, M0[0] = UA[(Y - B1 % Y) % Y], t.e = -B1 || 0;
                            else M0[0] = t.e = 0;
                            return t
                        }
                        if (Q1 == 0) M0.length = X0,
                        c1 = 1,
                        X0--;
                        else M0.length = X0 + 1,
                        c1 = UA[Y - Q1],
                        M0[X0] = v1 > 0 ? D(n1 / UA[T1 - v1] % UA[v1]) * c1 : 0;
                        if (E1)
                            for (;;)
                                if (X0 == 0) {
                                    for (Q1 = 1, v1 = M0[0]; v1 >= 10; v1 /= 10, Q1++);
                                    v1 = M0[0] += c1;
                                    for (c1 = 1; v1 >= 10; v1 /= 10, c1++);
                                    if (Q1 != c1) {
                                        if (t.e++, M0[0] == I) M0[0] = 1
                                    }
                                    break
                                } else {
                                    if (M0[X0] += c1, M0[X0] != I) break;
                                    M0[X0--] = 0, c1 = 1
                                } for (Q1 = M0.length; M0[--Q1] === 0; M0.pop());
                    }
                    if (t.e > z1) t.c = t.e = null;
                    else if (t.e < e) t.c = [t.e = 0]
                }
                return t
            }

            function B0(t) {
                var B1, I1 = t.e;
                if (I1 === null) return t.toString();
                return B1 = H(t.c), B1 = I1 <= n || I1 >= k ? N(B1, I1) : R(B1, I1, "0"), t.s < 0 ? "-" + B1 : B1
            }
            if (y.absoluteValue = y.abs = function() {
                    var t = new Z1(this);
                    if (t.s < 0) t.s = 1;
                    return t
                }, y.comparedTo = function(t, B1) {
                    return z(this, new Z1(t, B1))
                }, y.decimalPlaces = y.dp = function(t, B1) {
                    var I1, E1, T1, Q1 = this;
                    if (t != null) {
                        if ($(t, 0, V), B1 == null) B1 = a;
                        else $(B1, 0, 8);
                        return I0(new Z1(Q1), t + Q1.e + 1, B1)
                    }
                    if (!(I1 = Q1.c)) return null;
                    if (E1 = ((T1 = I1.length - 1) - C(this.e / Y)) * Y, T1 = I1[T1])
                        for (; T1 % 10 == 0; T1 /= 10, E1--);
                    if (E1 < 0) E1 = 0;
                    return E1
                }, y.dividedBy = y.div = function(t, B1) {
                    return P(this, new Z1(t, B1), h, a)
                }, y.dividedToIntegerBy = y.idiv = function(t, B1) {
                    return P(this, new Z1(t, B1), 0, 1)
                }, y.exponentiatedBy = y.pow = function(t, B1) {
                    var I1, E1, T1, Q1, v1, c1, n1, X0, K0, M0 = this;
                    if (t = new Z1(t), t.c && !t.isInteger()) throw Error(G + "Exponent not an integer: " + B0(t));
                    if (B1 != null) B1 = new Z1(B1);
                    if (c1 = t.e > 14, !M0.c || !M0.c[0] || M0.c[0] == 1 && !M0.e && M0.c.length == 1 || !t.c || !t.c[0]) return K0 = new Z1(Math.pow(+B0(M0), c1 ? t.s * (2 - L(t)) : +B0(t))), B1 ? K0.mod(B1) : K0;
                    if (n1 = t.s < 0, B1) {
                        if (B1.c ? !B1.c[0] : !B1.s) return new Z1(NaN);
                        if (E1 = !n1 && M0.isInteger() && B1.isInteger(), E1) M0 = M0.mod(B1)
                    } else if (t.e > 9 && (M0.e > 0 || M0.e < -1 || (M0.e == 0 ? M0.c[0] > 1 || c1 && M0.c[1] >= 240000000 : M0.c[0] < 80000000000000 || c1 && M0.c[0] <= 99999750000000))) {
                        if (Q1 = M0.s < 0 && L(t) ? -0 : 0, M0.e > -1) Q1 = 1 / Q1;
                        return new Z1(n1 ? 1 / Q1 : Q1)
                    } else if (J0) Q1 = Z(J0 / Y + 2);
                    if (c1) {
                        if (I1 = new Z1(0.5), n1) t.s = 1;
                        X0 = L(t)
                    } else T1 = Math.abs(+B0(t)), X0 = T1 % 2;
                    K0 = new Z1(c);
                    for (;;) {
                        if (X0) {
                            if (K0 = K0.times(M0), !K0.c) break;
                            if (Q1) {
                                if (K0.c.length > Q1) K0.c.length = Q1
                            } else if (E1) K0 = K0.mod(B1)
                        }
                        if (T1) {
                            if (T1 = D(T1 / 2), T1 === 0) break;
                            X0 = T1 % 2
                        } else if (t = t.times(I1), I0(t, t.e + 1, 1), t.e > 14) X0 = L(t);
                        else {
                            if (T1 = +B0(t), T1 === 0) break;
                            X0 = T1 % 2
                        }
                        if (M0 = M0.times(M0), Q1) {
                            if (M0.c && M0.c.length > Q1) M0.c.length = Q1
                        } else if (E1) M0 = M0.mod(B1)
                    }
                    if (E1) return K0;
                    if (n1) K0 = c.div(K0);
                    return B1 ? K0.mod(B1) : Q1 ? I0(K0, J0, a, v1) : K0
                }, y.integerValue = function(t) {
                    var B1 = new Z1(this);
                    if (t == null) t = a;
                    else $(t, 0, 8);
                    return I0(B1, B1.e + 1, t)
                }, y.isEqualTo = y.eq = function(t, B1) {
                    return z(this, new Z1(t, B1)) === 0
                }, y.isFinite = function() {
                    return !!this.c
                }, y.isGreaterThan = y.gt = function(t, B1) {
                    return z(this, new Z1(t, B1)) > 0
                }, y.isGreaterThanOrEqualTo = y.gte = function(t, B1) {
                    return (B1 = z(this, new Z1(t, B1))) === 1 || B1 === 0
                }, y.isInteger = function() {
                    return !!this.c && C(this.e / Y) > this.c.length - 2
                }, y.isLessThan = y.lt = function(t, B1) {
                    return z(this, new Z1(t, B1)) < 0
                }, y.isLessThanOrEqualTo = y.lte = function(t, B1) {
                    return (B1 = z(this, new Z1(t, B1))) === -1 || B1 === 0
                }, y.isNaN = function() {
                    return !this.s
                }, y.isNegative = function() {
                    return this.s < 0
                }, y.isPositive = function() {
                    return this.s > 0
                }, y.isZero = function() {
                    return !!this.c && this.c[0] == 0
                }, y.minus = function(t, B1) {
                    var I1, E1, T1, Q1, v1 = this,
                        c1 = v1.s;
                    if (t = new Z1(t, B1), B1 = t.s, !c1 || !B1) return new Z1(NaN);
                    if (c1 != B1) return t.s = -B1, v1.plus(t);
                    var n1 = v1.e / Y,
                        X0 = t.e / Y,
                        K0 = v1.c,
                        M0 = t.c;
                    if (!n1 || !X0) {
                        if (!K0 || !M0) return K0 ? (t.s = -B1, t) : new Z1(M0 ? v1 : NaN);
                        if (!K0[0] || !M0[0]) return M0[0] ? (t.s = -B1, t) : new Z1(K0[0] ? v1 : a == 3 ? -0 : 0)
                    }
                    if (n1 = C(n1), X0 = C(X0), K0 = K0.slice(), c1 = n1 - X0) {
                        if (Q1 = c1 < 0) c1 = -c1, T1 = K0;
                        else X0 = n1, T1 = M0;
                        T1.reverse();
                        for (B1 = c1; B1--; T1.push(0));
                        T1.reverse()
                    } else {
                        E1 = (Q1 = (c1 = K0.length) < (B1 = M0.length)) ? c1 : B1;
                        for (c1 = B1 = 0; B1 < E1; B1++)
                            if (K0[B1] != M0[B1]) {
                                Q1 = K0[B1] < M0[B1];
                                break
                            }
                    }
                    if (Q1) T1 = K0, K0 = M0, M0 = T1, t.s = -t.s;
                    if (B1 = (E1 = M0.length) - (I1 = K0.length), B1 > 0)
                        for (; B1--; K0[I1++] = 0);
                    B1 = I - 1;
                    for (; E1 > c1;) {
                        if (K0[--E1] < M0[E1]) {
                            for (I1 = E1; I1 && !K0[--I1]; K0[I1] = B1);
                            --K0[I1], K0[E1] += I
                        }
                        K0[E1] -= M0[E1]
                    }
                    for (; K0[0] == 0; K0.splice(0, 1), --X0);
                    if (!K0[0]) return t.s = a == 3 ? -1 : 1, t.c = [t.e = 0], t;
                    return Q0(t, K0, X0)
                }, y.modulo = y.mod = function(t, B1) {
                    var I1, E1, T1 = this;
                    if (t = new Z1(t, B1), !T1.c || !t.s || t.c && !t.c[0]) return new Z1(NaN);
                    else if (!t.c || T1.c && !T1.c[0]) return new Z1(T1);
                    if (y1 == 9) E1 = t.s, t.s = 1, I1 = P(T1, t, 0, 3), t.s = E1, I1.s *= E1;
                    else I1 = P(T1, t, 0, y1);
                    if (t = T1.minus(I1.times(t)), !t.c[0] && y1 == 1) t.s = T1.s;
                    return t
                }, y.multipliedBy = y.times = function(t, B1) {
                    var I1, E1, T1, Q1, v1, c1, n1, X0, K0, M0, UA, y0, LA, S2, $2, QB = this,
                        M2 = QB.c,
                        rB = (t = new Z1(t, B1)).c;
                    if (!M2 || !rB || !M2[0] || !rB[0]) {
                        if (!QB.s || !t.s || M2 && !M2[0] && !rB || rB && !rB[0] && !M2) t.c = t.e = t.s = null;
                        else if (t.s *= QB.s, !M2 || !rB) t.c = t.e = null;
                        else t.c = [0], t.e = 0;
                        return t
                    }
                    if (E1 = C(QB.e / Y) + C(t.e / Y), t.s *= QB.s, n1 = M2.length, M0 = rB.length, n1 < M0) LA = M2, M2 = rB, rB = LA, T1 = n1, n1 = M0, M0 = T1;
                    for (T1 = n1 + M0, LA = []; T1--; LA.push(0));
                    S2 = I, $2 = X;
                    for (T1 = M0; --T1 >= 0;) {
                        I1 = 0, UA = rB[T1] % $2, y0 = rB[T1] / $2 | 0;
                        for (v1 = n1, Q1 = T1 + v1; Q1 > T1;) X0 = M2[--v1] % $2, K0 = M2[v1] / $2 | 0, c1 = y0 * X0 + K0 * UA, X0 = UA * X0 + c1 % $2 * $2 + LA[Q1] + I1, I1 = (X0 / S2 | 0) + (c1 / $2 | 0) + y0 * K0, LA[Q1--] = X0 % S2;
                        LA[Q1] = I1
                    }
                    if (I1) ++E1;
                    else LA.splice(0, 1);
                    return Q0(t, LA, E1)
                }, y.negated = function() {
                    var t = new Z1(this);
                    return t.s = -t.s || null, t
                }, y.plus = function(t, B1) {
                    var I1, E1 = this,
                        T1 = E1.s;
                    if (t = new Z1(t, B1), B1 = t.s, !T1 || !B1) return new Z1(NaN);
                    if (T1 != B1) return t.s = -B1, E1.minus(t);
                    var Q1 = E1.e / Y,
                        v1 = t.e / Y,
                        c1 = E1.c,
                        n1 = t.c;
                    if (!Q1 || !v1) {
                        if (!c1 || !n1) return new Z1(T1 / 0);
                        if (!c1[0] || !n1[0]) return n1[0] ? t : new Z1(c1[0] ? E1 : T1 * 0)
                    }
                    if (Q1 = C(Q1), v1 = C(v1), c1 = c1.slice(), T1 = Q1 - v1) {
                        if (T1 > 0) v1 = Q1, I1 = n1;
                        else T1 = -T1, I1 = c1;
                        I1.reverse();
                        for (; T1--; I1.push(0));
                        I1.reverse()
                    }
                    if (T1 = c1.length, B1 = n1.length, T1 - B1 < 0) I1 = n1, n1 = c1, c1 = I1, B1 = T1;
                    for (T1 = 0; B1;) T1 = (c1[--B1] = c1[B1] + n1[B1] + T1) / I | 0, c1[B1] = I === c1[B1] ? 0 : c1[B1] % I;
                    if (T1) c1 = [T1].concat(c1), ++v1;
                    return Q0(t, c1, v1)
                }, y.precision = y.sd = function(t, B1) {
                    var I1, E1, T1, Q1 = this;
                    if (t != null && t !== !!t) {
                        if ($(t, 1, V), B1 == null) B1 = a;
                        else $(B1, 0, 8);
                        return I0(new Z1(Q1), t, B1)
                    }
                    if (!(I1 = Q1.c)) return null;
                    if (T1 = I1.length - 1, E1 = T1 * Y + 1, T1 = I1[T1]) {
                        for (; T1 % 10 == 0; T1 /= 10, E1--);
                        for (T1 = I1[0]; T1 >= 10; T1 /= 10, E1++);
                    }
                    if (t && Q1.e + 1 > E1) E1 = Q1.e + 1;
                    return E1
                }, y.shiftedBy = function(t) {
                    return $(t, -W, W), this.times("1e" + t)
                }, y.squareRoot = y.sqrt = function() {
                    var t, B1, I1, E1, T1, Q1 = this,
                        v1 = Q1.c,
                        c1 = Q1.s,
                        n1 = Q1.e,
                        X0 = h + 4,
                        K0 = new Z1("0.5");
                    if (c1 !== 1 || !v1 || !v1[0]) return new Z1(!c1 || c1 < 0 && (!v1 || v1[0]) ? NaN : v1 ? Q1 : 1 / 0);
                    if (c1 = Math.sqrt(+B0(Q1)), c1 == 0 || c1 == 1 / 0) {
                        if (B1 = H(v1), (B1.length + n1) % 2 == 0) B1 += "0";
                        if (c1 = Math.sqrt(+B1), n1 = C((n1 + 1) / 2) - (n1 < 0 || n1 % 2), c1 == 1 / 0) B1 = "5e" + n1;
                        else B1 = c1.toExponential(), B1 = B1.slice(0, B1.indexOf("e") + 1) + n1;
                        I1 = new Z1(B1)
                    } else I1 = new Z1(c1 + "");
                    if (I1.c[0]) {
                        if (n1 = I1.e, c1 = n1 + X0, c1 < 3) c1 = 0;
                        for (;;)
                            if (T1 = I1, I1 = K0.times(T1.plus(P(Q1, T1, X0, 1))), H(T1.c).slice(0, c1) === (B1 = H(I1.c)).slice(0, c1)) {
                                if (I1.e < n1) --c1;
                                if (B1 = B1.slice(c1 - 3, c1 + 1), B1 == "9999" || !E1 && B1 == "4999") {
                                    if (!E1) {
                                        if (I0(T1, T1.e + h + 2, 0), T1.times(T1).eq(Q1)) {
                                            I1 = T1;
                                            break
                                        }
                                    }
                                    X0 += 4, c1 += 4, E1 = 1
                                } else {
                                    if (!+B1 || !+B1.slice(1) && B1.charAt(0) == "5") I0(I1, I1.e + h + 2, 1), t = !I1.times(I1).eq(Q1);
                                    break
                                }
                            }
                    }
                    return I0(I1, I1.e + h + 1, a, t)
                }, y.toExponential = function(t, B1) {
                    if (t != null) $(t, 0, V), t++;
                    return q1(this, t, B1, 1)
                }, y.toFixed = function(t, B1) {
                    if (t != null) $(t, 0, V), t = t + this.e + 1;
                    return q1(this, t, B1)
                }, y.toFormat = function(t, B1, I1) {
                    var E1, T1 = this;
                    if (I1 == null)
                        if (t != null && B1 && typeof B1 == "object") I1 = B1, B1 = null;
                        else if (t && typeof t == "object") I1 = t, t = B1 = null;
                    else I1 = F0;
                    else if (typeof I1 != "object") throw Error(G + "Argument not an object: " + I1);
                    if (E1 = T1.toFixed(t, B1), T1.c) {
                        var Q1, v1 = E1.split("."),
                            c1 = +I1.groupSize,
                            n1 = +I1.secondaryGroupSize,
                            X0 = I1.groupSeparator || "",
                            K0 = v1[0],
                            M0 = v1[1],
                            UA = T1.s < 0,
                            y0 = UA ? K0.slice(1) : K0,
                            LA = y0.length;
                        if (n1) Q1 = c1, c1 = n1, n1 = Q1, LA -= Q1;
                        if (c1 > 0 && LA > 0) {
                            Q1 = LA % c1 || c1, K0 = y0.substr(0, Q1);
                            for (; Q1 < LA; Q1 += c1) K0 += X0 + y0.substr(Q1, c1);
                            if (n1 > 0) K0 += X0 + y0.slice(Q1);
                            if (UA) K0 = "-" + K0
                        }
                        E1 = M0 ? K0 + (I1.decimalSeparator || "") + ((n1 = +I1.fractionGroupSize) ? M0.replace(new RegExp("\\d{" + n1 + "}\\B", "g"), "$&" + (I1.fractionGroupSeparator || "")) : M0) : K0
                    }
                    return (I1.prefix || "") + E1 + (I1.suffix || "")
                }, y.toFraction = function(t) {
                    var B1, I1, E1, T1, Q1, v1, c1, n1, X0, K0, M0, UA, y0 = this,
                        LA = y0.c;
                    if (t != null) {
                        if (c1 = new Z1(t), !c1.isInteger() && (c1.c || c1.s !== 1) || c1.lt(c)) throw Error(G + "Argument " + (c1.isInteger() ? "out of range: " : "not an integer: ") + B0(c1))
                    }
                    if (!LA) return new Z1(y0);
                    B1 = new Z1(c), X0 = I1 = new Z1(c), E1 = n1 = new Z1(c), UA = H(LA), Q1 = B1.e = UA.length - y0.e - 1, B1.c[0] = J[(v1 = Q1 % Y) < 0 ? Y + v1 : v1], t = !t || c1.comparedTo(B1) > 0 ? Q1 > 0 ? B1 : X0 : c1, v1 = z1, z1 = 1 / 0, c1 = new Z1(UA), n1.c[0] = 0;
                    for (;;) {
                        if (K0 = P(c1, B1, 0, 1), T1 = I1.plus(K0.times(E1)), T1.comparedTo(t) == 1) break;
                        I1 = E1, E1 = T1, X0 = n1.plus(K0.times(T1 = X0)), n1 = T1, B1 = c1.minus(K0.times(T1 = B1)), c1 = T1
                    }
                    return T1 = P(t.minus(I1), E1, 0, 1), n1 = n1.plus(T1.times(X0)), I1 = I1.plus(T1.times(E1)), n1.s = X0.s = y0.s, Q1 = Q1 * 2, M0 = P(X0, E1, Q1, a).minus(y0).abs().comparedTo(P(n1, I1, Q1, a).minus(y0).abs()) < 1 ? [X0, E1] : [n1, I1], z1 = v1, M0
                }, y.toNumber = function() {
                    return +B0(this)
                }, y.toPrecision = function(t, B1) {
                    if (t != null) $(t, 1, V);
                    return q1(this, t, B1, 2)
                }, y.toString = function(t) {
                    var B1, I1 = this,
                        E1 = I1.s,
                        T1 = I1.e;
                    if (T1 === null)
                        if (E1) {
                            if (B1 = "Infinity", E1 < 0) B1 = "-" + B1
                        } else B1 = "NaN";
                    else {
                        if (t == null) B1 = T1 <= n || T1 >= k ? N(H(I1.c), T1) : R(H(I1.c), T1, "0");
                        else if (t === 10 && H1) I1 = I0(new Z1(I1), h + T1 + 1, a), B1 = R(H(I1.c), I1.e, "0");
                        else $(t, 2, d1.length, "Base"), B1 = j(R(H(I1.c), T1, "0"), 10, t, E1, !0);
                        if (E1 < 0 && I1.c[0]) B1 = "-" + B1
                    }
                    return B1
                }, y.valueOf = y.toJSON = function() {
                    return B0(this)
                }, y._isBigNumber = !0, O != null) Z1.set(O);
            return Z1
        }

        function C(O) {
            var P = O | 0;
            return O > 0 || O === P ? P : P - 1
        }

        function H(O) {
            var P, j, b = 1,
                y = O.length,
                c = O[0] + "";
            for (; b < y;) {
                P = O[b++] + "", j = Y - P.length;
                for (; j--; P = "0" + P);
                c += P
            }
            for (y = c.length; c.charCodeAt(--y) === 48;);
            return c.slice(0, y + 1 || 1)
        }

        function z(O, P) {
            var j, b, y = O.c,
                c = P.c,
                h = O.s,
                a = P.s,
                n = O.e,
                k = P.e;
            if (!h || !a) return null;
            if (j = y && !y[0], b = c && !c[0], j || b) return j ? b ? 0 : -a : h;
            if (h != a) return h;
            if (j = h < 0, b = n == k, !y || !c) return b ? 0 : !y ^ j ? 1 : -1;
            if (!b) return n > k ^ j ? 1 : -1;
            a = (n = y.length) < (k = c.length) ? n : k;
            for (h = 0; h < a; h++)
                if (y[h] != c[h]) return y[h] > c[h] ^ j ? 1 : -1;
            return n == k ? 0 : n > k ^ j ? 1 : -1
        }

        function $(O, P, j, b) {
            if (O < P || O > j || O !== D(O)) throw Error(G + (b || "Argument") + (typeof O == "number" ? O < P || O > j ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(O))
        }

        function L(O) {
            var P = O.c.length - 1;
            return C(O.e / Y) == P && O.c[P] % 2 != 0
        }

        function N(O, P) {
            return (O.length > 1 ? O.charAt(0) + "." + O.slice(1) : O) + (P < 0 ? "e" : "e+") + P
        }

        function R(O, P, j) {
            var b, y;
            if (P < 0) {
                for (y = j + "."; ++P; y += j);
                O = y + O
            } else if (b = O.length, ++P > b) {
                for (y = j, P -= b; --P; y += j);
                O += y
            } else if (P < b) O = O.slice(0, P) + "." + O.slice(P);
            return O
        }
        if (B = K(), B.default = B.BigNumber = B, typeof define == "function" && define.amd) define(function() {
            return B
        });
        else if (typeof Ox1 != "undefined" && Ox1.exports) Ox1.exports = B;
        else {
            if (!A) A = typeof self != "undefined" && self ? self : window;
            A.BigNumber = B
        }
    })(xUB)
});