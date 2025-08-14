var k12 = E((WH5, y12) => {
    var B_ = W1("constants"),
        GF4 = process.cwd,
        xq1 = null,
        FF4 = process.env.GRACEFUL_FS_PLATFORM || process.platform;
    process.cwd = function() {
        if (!xq1) xq1 = GF4.call(process);
        return xq1
    };
    try {
        process.cwd()
    } catch (A) {}
    if (typeof process.chdir === "function") {
        if (vq1 = process.chdir, process.chdir = function(A) {
                xq1 = null, vq1.call(process, A)
            }, Object.setPrototypeOf) Object.setPrototypeOf(process.chdir, vq1)
    }
    var vq1;
    y12.exports = IF4;

    function IF4(A) {
        if (B_.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) B(A);
        if (!A.lutimes) Q(A);
        if (A.chown = G(A.chown), A.fchown = G(A.fchown), A.lchown = G(A.lchown), A.chmod = Z(A.chmod), A.fchmod = Z(A.fchmod), A.lchmod = Z(A.lchmod), A.chownSync = F(A.chownSync), A.fchownSync = F(A.fchownSync), A.lchownSync = F(A.lchownSync), A.chmodSync = D(A.chmodSync), A.fchmodSync = D(A.fchmodSync), A.lchmodSync = D(A.lchmodSync), A.stat = I(A.stat), A.fstat = I(A.fstat), A.lstat = I(A.lstat), A.statSync = Y(A.statSync), A.fstatSync = Y(A.fstatSync), A.lstatSync = Y(A.lstatSync), A.chmod && !A.lchmod) A.lchmod = function(J, X, V) {
            if (V) process.nextTick(V)
        }, A.lchmodSync = function() {};
        if (A.chown && !A.lchown) A.lchown = function(J, X, V, K) {
            if (K) process.nextTick(K)
        }, A.lchownSync = function() {};
        if (FF4 === "win32") A.rename = typeof A.rename !== "function" ? A.rename : function(J) {
            function X(V, K, C) {
                var H = Date.now(),
                    z = 0;
                J(V, K, function $(L) {
                    if (L && (L.code === "EACCES" || L.code === "EPERM" || L.code === "EBUSY") && Date.now() - H < 60000) {
                        if (setTimeout(function() {
                                A.stat(K, function(N, R) {
                                    if (N && N.code === "ENOENT") J(V, K, $);
                                    else C(L)
                                })
                            }, z), z < 100) z += 10;
                        return
                    }
                    if (C) C(L)
                })
            }
            if (Object.setPrototypeOf) Object.setPrototypeOf(X, J);
            return X
        }(A.rename);
        A.read = typeof A.read !== "function" ? A.read : function(J) {
            function X(V, K, C, H, z, $) {
                var L;
                if ($ && typeof $ === "function") {
                    var N = 0;
                    L = function(R, O, P) {
                        if (R && R.code === "EAGAIN" && N < 10) return N++, J.call(A, V, K, C, H, z, L);
                        $.apply(this, arguments)
                    }
                }
                return J.call(A, V, K, C, H, z, L)
            }
            if (Object.setPrototypeOf) Object.setPrototypeOf(X, J);
            return X
        }(A.read), A.readSync = typeof A.readSync !== "function" ? A.readSync : function(J) {
            return function(X, V, K, C, H) {
                var z = 0;
                while (!0) try {
                    return J.call(A, X, V, K, C, H)
                } catch ($) {
                    if ($.code === "EAGAIN" && z < 10) {
                        z++;
                        continue
                    }
                    throw $
                }
            }
        }(A.readSync);

        function B(J) {
            J.lchmod = function(X, V, K) {
                J.open(X, B_.O_WRONLY | B_.O_SYMLINK, V, function(C, H) {
                    if (C) {
                        if (K) K(C);
                        return
                    }
                    J.fchmod(H, V, function(z) {
                        J.close(H, function($) {
                            if (K) K(z || $)
                        })
                    })
                })
            }, J.lchmodSync = function(X, V) {
                var K = J.openSync(X, B_.O_WRONLY | B_.O_SYMLINK, V),
                    C = !0,
                    H;
                try {
                    H = J.fchmodSync(K, V), C = !1
                } finally {
                    if (C) try {
                        J.closeSync(K)
                    } catch (z) {} else J.closeSync(K)
                }
                return H
            }
        }

        function Q(J) {
            if (B_.hasOwnProperty("O_SYMLINK") && J.futimes) J.lutimes = function(X, V, K, C) {
                J.open(X, B_.O_SYMLINK, function(H, z) {
                    if (H) {
                        if (C) C(H);
                        return
                    }
                    J.futimes(z, V, K, function($) {
                        J.close(z, function(L) {
                            if (C) C($ || L)
                        })
                    })
                })
            }, J.lutimesSync = function(X, V, K) {
                var C = J.openSync(X, B_.O_SYMLINK),
                    H, z = !0;
                try {
                    H = J.futimesSync(C, V, K), z = !1
                } finally {
                    if (z) try {
                        J.closeSync(C)
                    } catch ($) {} else J.closeSync(C)
                }
                return H
            };
            else if (J.futimes) J.lutimes = function(X, V, K, C) {
                if (C) process.nextTick(C)
            }, J.lutimesSync = function() {}
        }

        function Z(J) {
            if (!J) return J;
            return function(X, V, K) {
                return J.call(A, X, V, function(C) {
                    if (W(C)) C = null;
                    if (K) K.apply(this, arguments)
                })
            }
        }

        function D(J) {
            if (!J) return J;
            return function(X, V) {
                try {
                    return J.call(A, X, V)
                } catch (K) {
                    if (!W(K)) throw K
                }
            }
        }

        function G(J) {
            if (!J) return J;
            return function(X, V, K, C) {
                return J.call(A, X, V, K, function(H) {
                    if (W(H)) H = null;
                    if (C) C.apply(this, arguments)
                })
            }
        }

        function F(J) {
            if (!J) return J;
            return function(X, V, K) {
                try {
                    return J.call(A, X, V, K)
                } catch (C) {
                    if (!W(C)) throw C
                }
            }
        }

        function I(J) {
            if (!J) return J;
            return function(X, V, K) {
                if (typeof V === "function") K = V, V = null;

                function C(H, z) {
                    if (z) {
                        if (z.uid < 0) z.uid += 4294967296;
                        if (z.gid < 0) z.gid += 4294967296
                    }
                    if (K) K.apply(this, arguments)
                }
                return V ? J.call(A, X, V, C) : J.call(A, X, C)
            }
        }

        function Y(J) {
            if (!J) return J;
            return function(X, V) {
                var K = V ? J.call(A, X, V) : J.call(A, X);
                if (K) {
                    if (K.uid < 0) K.uid += 4294967296;
                    if (K.gid < 0) K.gid += 4294967296
                }
                return K
            }
        }

        function W(J) {
            if (!J) return !0;
            if (J.code === "ENOSYS") return !0;
            var X = !process.getuid || process.getuid() !== 0;
            if (X) {
                if (J.code === "EINVAL" || J.code === "EPERM") return !0
            }
            return !1
        }
    }
});