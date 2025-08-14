var d40 = E((VH5, m40) => {
    var nZ = W1("fs"),
        XF4 = k12(),
        VF4 = v12(),
        KF4 = f12(),
        bq1 = W1("util"),
        fY, hq1;
    if (typeof Symbol === "function" && typeof Symbol.for === "function") fY = Symbol.for("graceful-fs.queue"), hq1 = Symbol.for("graceful-fs.previous");
    else fY = "___graceful-fs.queue", hq1 = "___graceful-fs.previous";

    function CF4() {}

    function g12(A, B) {
        Object.defineProperty(A, fY, {
            get: function() {
                return B
            }
        })
    }
    var gg = CF4;
    if (bq1.debuglog) gg = bq1.debuglog("gfs4");
    else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) gg = function() {
        var A = bq1.format.apply(bq1, arguments);
        A = "GFS4: " + A.split(/\n/).join(`
GFS4: `), console.error(A)
    };
    if (!nZ[fY]) {
        if (h40 = global[fY] || [], g12(nZ, h40), nZ.close = function(A) {
                function B(Q, Z) {
                    return A.call(nZ, Q, function(D) {
                        if (!D) h12();
                        if (typeof Z === "function") Z.apply(this, arguments)
                    })
                }
                return Object.defineProperty(B, hq1, {
                    value: A
                }), B
            }(nZ.close), nZ.closeSync = function(A) {
                function B(Q) {
                    A.apply(nZ, arguments), h12()
                }
                return Object.defineProperty(B, hq1, {
                    value: A
                }), B
            }(nZ.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) process.on("exit", function() {
            gg(nZ[fY]), W1("assert").equal(nZ[fY].length, 0)
        })
    }
    var h40;
    if (!global[fY]) g12(global, nZ[fY]);
    m40.exports = g40(KF4(nZ));
    if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !nZ.__patched) m40.exports = g40(nZ), nZ.__patched = !0;

    function g40(A) {
        XF4(A), A.gracefulify = g40, A.createReadStream = O, A.createWriteStream = P;
        var B = A.readFile;
        A.readFile = Q;

        function Q(y, c, h) {
            if (typeof c === "function") h = c, c = null;
            return a(y, c, h);

            function a(n, k, e, z1) {
                return B(n, k, function(K1) {
                    if (K1 && (K1.code === "EMFILE" || K1.code === "ENFILE")) hs([a, [n, k, e], K1, z1 || Date.now(), Date.now()]);
                    else if (typeof e === "function") e.apply(this, arguments)
                })
            }
        }
        var Z = A.writeFile;
        A.writeFile = D;

        function D(y, c, h, a) {
            if (typeof h === "function") a = h, h = null;
            return n(y, c, h, a);

            function n(k, e, z1, K1, y1) {
                return Z(k, e, z1, function(J0) {
                    if (J0 && (J0.code === "EMFILE" || J0.code === "ENFILE")) hs([n, [k, e, z1, K1], J0, y1 || Date.now(), Date.now()]);
                    else if (typeof K1 === "function") K1.apply(this, arguments)
                })
            }
        }
        var G = A.appendFile;
        if (G) A.appendFile = F;

        function F(y, c, h, a) {
            if (typeof h === "function") a = h, h = null;
            return n(y, c, h, a);

            function n(k, e, z1, K1, y1) {
                return G(k, e, z1, function(J0) {
                    if (J0 && (J0.code === "EMFILE" || J0.code === "ENFILE")) hs([n, [k, e, z1, K1], J0, y1 || Date.now(), Date.now()]);
                    else if (typeof K1 === "function") K1.apply(this, arguments)
                })
            }
        }
        var I = A.copyFile;
        if (I) A.copyFile = Y;

        function Y(y, c, h, a) {
            if (typeof h === "function") a = h, h = 0;
            return n(y, c, h, a);

            function n(k, e, z1, K1, y1) {
                return I(k, e, z1, function(J0) {
                    if (J0 && (J0.code === "EMFILE" || J0.code === "ENFILE")) hs([n, [k, e, z1, K1], J0, y1 || Date.now(), Date.now()]);
                    else if (typeof K1 === "function") K1.apply(this, arguments)
                })
            }
        }
        var W = A.readdir;
        A.readdir = X;
        var J = /^v[0-5]\./;

        function X(y, c, h) {
            if (typeof c === "function") h = c, c = null;
            var a = J.test(process.version) ? function k(e, z1, K1, y1) {
                return W(e, n(e, z1, K1, y1))
            } : function k(e, z1, K1, y1) {
                return W(e, z1, n(e, z1, K1, y1))
            };
            return a(y, c, h);

            function n(k, e, z1, K1) {
                return function(y1, J0) {
                    if (y1 && (y1.code === "EMFILE" || y1.code === "ENFILE")) hs([a, [k, e, z1], y1, K1 || Date.now(), Date.now()]);
                    else {
                        if (J0 && J0.sort) J0.sort();
                        if (typeof z1 === "function") z1.call(this, y1, J0)
                    }
                }
            }
        }
        if (process.version.substr(0, 4) === "v0.8") {
            var V = VF4(A);
            $ = V.ReadStream, N = V.WriteStream
        }
        var K = A.ReadStream;
        if (K) $.prototype = Object.create(K.prototype), $.prototype.open = L;
        var C = A.WriteStream;
        if (C) N.prototype = Object.create(C.prototype), N.prototype.open = R;
        Object.defineProperty(A, "ReadStream", {
            get: function() {
                return $
            },
            set: function(y) {
                $ = y
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(A, "WriteStream", {
            get: function() {
                return N
            },
            set: function(y) {
                N = y
            },
            enumerable: !0,
            configurable: !0
        });
        var H = $;
        Object.defineProperty(A, "FileReadStream", {
            get: function() {
                return H
            },
            set: function(y) {
                H = y
            },
            enumerable: !0,
            configurable: !0
        });
        var z = N;
        Object.defineProperty(A, "FileWriteStream", {
            get: function() {
                return z
            },
            set: function(y) {
                z = y
            },
            enumerable: !0,
            configurable: !0
        });

        function $(y, c) {
            if (this instanceof $) return K.apply(this, arguments), this;
            else return $.apply(Object.create($.prototype), arguments)
        }

        function L() {
            var y = this;
            b(y.path, y.flags, y.mode, function(c, h) {
                if (c) {
                    if (y.autoClose) y.destroy();
                    y.emit("error", c)
                } else y.fd = h, y.emit("open", h), y.read()
            })
        }

        function N(y, c) {
            if (this instanceof N) return C.apply(this, arguments), this;
            else return N.apply(Object.create(N.prototype), arguments)
        }

        function R() {
            var y = this;
            b(y.path, y.flags, y.mode, function(c, h) {
                if (c) y.destroy(), y.emit("error", c);
                else y.fd = h, y.emit("open", h)
            })
        }

        function O(y, c) {
            return new A.ReadStream(y, c)
        }

        function P(y, c) {
            return new A.WriteStream(y, c)
        }
        var j = A.open;
        A.open = b;

        function b(y, c, h, a) {
            if (typeof h === "function") a = h, h = null;
            return n(y, c, h, a);

            function n(k, e, z1, K1, y1) {
                return j(k, e, z1, function(J0, F0) {
                    if (J0 && (J0.code === "EMFILE" || J0.code === "ENFILE")) hs([n, [k, e, z1, K1], J0, y1 || Date.now(), Date.now()]);
                    else if (typeof K1 === "function") K1.apply(this, arguments)
                })
            }
        }
        return A
    }

    function hs(A) {
        gg("ENQUEUE", A[0].name, A[1]), nZ[fY].push(A), u40()
    }
    var fq1;

    function h12() {
        var A = Date.now();
        for (var B = 0; B < nZ[fY].length; ++B)
            if (nZ[fY][B].length > 2) nZ[fY][B][3] = A, nZ[fY][B][4] = A;
        u40()
    }

    function u40() {
        if (clearTimeout(fq1), fq1 = void 0, nZ[fY].length === 0) return;
        var A = nZ[fY].shift(),
            B = A[0],
            Q = A[1],
            Z = A[2],
            D = A[3],
            G = A[4];
        if (D === void 0) gg("RETRY", B.name, Q), B.apply(null, Q);
        else if (Date.now() - D >= 60000) {
            gg("TIMEOUT", B.name, Q);
            var F = Q.pop();
            if (typeof F === "function") F.call(null, Z)
        } else {
            var I = Date.now() - G,
                Y = Math.max(G - D, 1),
                W = Math.min(Y * 1.2, 100);
            if (I >= W) gg("RETRY", B.name, Q), B.apply(null, Q.concat([D]));
            else nZ[fY].push(A)
        }
        if (fq1 === void 0) fq1 = setTimeout(u40, 0)
    }
});