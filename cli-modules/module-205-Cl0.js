var Cl0 = E((Kl0, nl1) => {
    /*!
        localForage -- Offline Storage, Improved
        Version 1.10.0
        https://localforage.github.io/localForage
        (c) 2013-2017 Mozilla, Apache License 2.0
    */
    (function(A) {
        if (typeof Kl0 === "object" && typeof nl1 !== "undefined") nl1.exports = A();
        else if (typeof define === "function" && define.amd) define([], A);
        else {
            var B;
            if (typeof window !== "undefined") B = window;
            else if (typeof global !== "undefined") B = global;
            else if (typeof self !== "undefined") B = self;
            else B = this;
            B.localforage = A()
        }
    })(function() {
        var A, B, Q;
        return function Z(D, G, F) {
            function I(J, X) {
                if (!G[J]) {
                    if (!D[J]) {
                        var V = W1;
                        if (!X && V) return V(J, !0);
                        if (Y) return Y(J, !0);
                        var K = new Error("Cannot find module '" + J + "'");
                        throw K.code = "MODULE_NOT_FOUND", K
                    }
                    var C = G[J] = {
                        exports: {}
                    };
                    D[J][0].call(C.exports, function(H) {
                        var z = D[J][1][H];
                        return I(z ? z : H)
                    }, C, C.exports, Z, D, G, F)
                }
                return G[J].exports
            }
            var Y = W1;
            for (var W = 0; W < F.length; W++) I(F[W]);
            return I
        }({
            1: [function(Z, D, G) {
                (function(F) {
                    var I = F.MutationObserver || F.WebKitMutationObserver,
                        Y;
                    if (I) {
                        var W = 0,
                            J = new I(H),
                            X = F.document.createTextNode("");
                        J.observe(X, {
                            characterData: !0
                        }), Y = function() {
                            X.data = W = ++W % 2
                        }
                    } else if (!F.setImmediate && typeof F.MessageChannel !== "undefined") {
                        var V = new F.MessageChannel;
                        V.port1.onmessage = H, Y = function() {
                            V.port2.postMessage(0)
                        }
                    } else if ("document" in F && "onreadystatechange" in F.document.createElement("script")) Y = function() {
                        var $ = F.document.createElement("script");
                        $.onreadystatechange = function() {
                            H(), $.onreadystatechange = null, $.parentNode.removeChild($), $ = null
                        }, F.document.documentElement.appendChild($)
                    };
                    else Y = function() {
                        setTimeout(H, 0)
                    };
                    var K, C = [];

                    function H() {
                        K = !0;
                        var $, L, N = C.length;
                        while (N) {
                            L = C, C = [], $ = -1;
                            while (++$ < N) L[$]();
                            N = C.length
                        }
                        K = !1
                    }
                    D.exports = z;

                    function z($) {
                        if (C.push($) === 1 && !K) Y()
                    }
                }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
            }, {}],
            2: [function(Z, D, G) {
                var F = Z(1);

                function I() {}
                var Y = {},
                    W = ["REJECTED"],
                    J = ["FULFILLED"],
                    X = ["PENDING"];
                D.exports = V;

                function V(P) {
                    if (typeof P !== "function") throw new TypeError("resolver must be a function");
                    if (this.state = X, this.queue = [], this.outcome = void 0, P !== I) z(this, P)
                }
                V.prototype.catch = function(P) {
                    return this.then(null, P)
                }, V.prototype.then = function(P, j) {
                    if (typeof P !== "function" && this.state === J || typeof j !== "function" && this.state === W) return this;
                    var b = new this.constructor(I);
                    if (this.state !== X) {
                        var y = this.state === J ? P : j;
                        C(b, y, this.outcome)
                    } else this.queue.push(new K(b, P, j));
                    return b
                };

                function K(P, j, b) {
                    if (this.promise = P, typeof j === "function") this.onFulfilled = j, this.callFulfilled = this.otherCallFulfilled;
                    if (typeof b === "function") this.onRejected = b, this.callRejected = this.otherCallRejected
                }
                K.prototype.callFulfilled = function(P) {
                    Y.resolve(this.promise, P)
                }, K.prototype.otherCallFulfilled = function(P) {
                    C(this.promise, this.onFulfilled, P)
                }, K.prototype.callRejected = function(P) {
                    Y.reject(this.promise, P)
                }, K.prototype.otherCallRejected = function(P) {
                    C(this.promise, this.onRejected, P)
                };

                function C(P, j, b) {
                    F(function() {
                        var y;
                        try {
                            y = j(b)
                        } catch (c) {
                            return Y.reject(P, c)
                        }
                        if (y === P) Y.reject(P, new TypeError("Cannot resolve promise with itself"));
                        else Y.resolve(P, y)
                    })
                }
                Y.resolve = function(P, j) {
                    var b = $(H, j);
                    if (b.status === "error") return Y.reject(P, b.value);
                    var y = b.value;
                    if (y) z(P, y);
                    else {
                        P.state = J, P.outcome = j;
                        var c = -1,
                            h = P.queue.length;
                        while (++c < h) P.queue[c].callFulfilled(j)
                    }
                    return P
                }, Y.reject = function(P, j) {
                    P.state = W, P.outcome = j;
                    var b = -1,
                        y = P.queue.length;
                    while (++b < y) P.queue[b].callRejected(j);
                    return P
                };

                function H(P) {
                    var j = P && P.then;
                    if (P && (typeof P === "object" || typeof P === "function") && typeof j === "function") return function b() {
                        j.apply(P, arguments)
                    }
                }

                function z(P, j) {
                    var b = !1;

                    function y(n) {
                        if (b) return;
                        b = !0, Y.reject(P, n)
                    }

                    function c(n) {
                        if (b) return;
                        b = !0, Y.resolve(P, n)
                    }

                    function h() {
                        j(c, y)
                    }
                    var a = $(h);
                    if (a.status === "error") y(a.value)
                }

                function $(P, j) {
                    var b = {};
                    try {
                        b.value = P(j), b.status = "success"
                    } catch (y) {
                        b.status = "error", b.value = y
                    }
                    return b
                }
                V.resolve = L;

                function L(P) {
                    if (P instanceof this) return P;
                    return Y.resolve(new this(I), P)
                }
                V.reject = N;

                function N(P) {
                    var j = new this(I);
                    return Y.reject(j, P)
                }
                V.all = R;

                function R(P) {
                    var j = this;
                    if (Object.prototype.toString.call(P) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                    var b = P.length,
                        y = !1;
                    if (!b) return this.resolve([]);
                    var c = new Array(b),
                        h = 0,
                        a = -1,
                        n = new this(I);
                    while (++a < b) k(P[a], a);
                    return n;

                    function k(e, z1) {
                        j.resolve(e).then(K1, function(y1) {
                            if (!y) y = !0, Y.reject(n, y1)
                        });

                        function K1(y1) {
                            if (c[z1] = y1, ++h === b && !y) y = !0, Y.resolve(n, c)
                        }
                    }
                }
                V.race = O;

                function O(P) {
                    var j = this;
                    if (Object.prototype.toString.call(P) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                    var b = P.length,
                        y = !1;
                    if (!b) return this.resolve([]);
                    var c = -1,
                        h = new this(I);
                    while (++c < b) a(P[c]);
                    return h;

                    function a(n) {
                        j.resolve(n).then(function(k) {
                            if (!y) y = !0, Y.resolve(h, k)
                        }, function(k) {
                            if (!y) y = !0, Y.reject(h, k)
                        })
                    }
                }
            }, {
                "1": 1
            }],
            3: [function(Z, D, G) {
                (function(F) {
                    if (typeof F.Promise !== "function") F.Promise = Z(2)
                }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
            }, {
                "2": 2
            }],
            4: [function(Z, D, G) {
                var F = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(w1) {
                    return typeof w1
                } : function(w1) {
                    return w1 && typeof Symbol === "function" && w1.constructor === Symbol && w1 !== Symbol.prototype ? "symbol" : typeof w1
                };

                function I(w1, t1) {
                    if (!(w1 instanceof t1)) throw new TypeError("Cannot call a class as a function")
                }

                function Y() {
                    try {
                        if (typeof indexedDB !== "undefined") return indexedDB;
                        if (typeof webkitIndexedDB !== "undefined") return webkitIndexedDB;
                        if (typeof mozIndexedDB !== "undefined") return mozIndexedDB;
                        if (typeof OIndexedDB !== "undefined") return OIndexedDB;
                        if (typeof msIndexedDB !== "undefined") return msIndexedDB
                    } catch (w1) {
                        return
                    }
                }
                var W = Y();

                function J() {
                    try {
                        if (!W || !W.open) return !1;
                        var w1 = typeof openDatabase !== "undefined" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform),
                            t1 = typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
                        return (!w1 || t1) && typeof indexedDB !== "undefined" && typeof IDBKeyRange !== "undefined"
                    } catch (m1) {
                        return !1
                    }
                }

                function X(w1, t1) {
                    w1 = w1 || [], t1 = t1 || {};
                    try {
                        return new Blob(w1, t1)
                    } catch ($0) {
                        if ($0.name !== "TypeError") throw $0;
                        var m1 = typeof BlobBuilder !== "undefined" ? BlobBuilder : typeof MSBlobBuilder !== "undefined" ? MSBlobBuilder : typeof MozBlobBuilder !== "undefined" ? MozBlobBuilder : WebKitBlobBuilder,
                            E0 = new m1;
                        for (var R0 = 0; R0 < w1.length; R0 += 1) E0.append(w1[R0]);
                        return E0.getBlob(t1.type)
                    }
                }
                if (typeof Promise === "undefined") Z(3);
                var V = Promise;

                function K(w1, t1) {
                    if (t1) w1.then(function(m1) {
                        t1(null, m1)
                    }, function(m1) {
                        t1(m1)
                    })
                }

                function C(w1, t1, m1) {
                    if (typeof t1 === "function") w1.then(t1);
                    if (typeof m1 === "function") w1.catch(m1)
                }

                function H(w1) {
                    if (typeof w1 !== "string") console.warn(w1 + " used as a key, but it is not a string."), w1 = String(w1);
                    return w1
                }

                function z() {
                    if (arguments.length && typeof arguments[arguments.length - 1] === "function") return arguments[arguments.length - 1]
                }
                var $ = "local-forage-detect-blob-support",
                    L = void 0,
                    N = {},
                    R = Object.prototype.toString,
                    O = "readonly",
                    P = "readwrite";

                function j(w1) {
                    var t1 = w1.length,
                        m1 = new ArrayBuffer(t1),
                        E0 = new Uint8Array(m1);
                    for (var R0 = 0; R0 < t1; R0++) E0[R0] = w1.charCodeAt(R0);
                    return m1
                }

                function b(w1) {
                    return new V(function(t1) {
                        var m1 = w1.transaction($, P),
                            E0 = X([""]);
                        m1.objectStore($).put(E0, "key"), m1.onabort = function(R0) {
                            R0.preventDefault(), R0.stopPropagation(), t1(!1)
                        }, m1.oncomplete = function() {
                            var R0 = navigator.userAgent.match(/Chrome\/(\d+)/),
                                $0 = navigator.userAgent.match(/Edge\//);
                            t1($0 || !R0 || parseInt(R0[1], 10) >= 43)
                        }
                    }).catch(function() {
                        return !1
                    })
                }

                function y(w1) {
                    if (typeof L === "boolean") return V.resolve(L);
                    return b(w1).then(function(t1) {
                        return L = t1, L
                    })
                }

                function c(w1) {
                    var t1 = N[w1.name],
                        m1 = {};
                    if (m1.promise = new V(function(E0, R0) {
                            m1.resolve = E0, m1.reject = R0
                        }), t1.deferredOperations.push(m1), !t1.dbReady) t1.dbReady = m1.promise;
                    else t1.dbReady = t1.dbReady.then(function() {
                        return m1.promise
                    })
                }

                function h(w1) {
                    var t1 = N[w1.name],
                        m1 = t1.deferredOperations.pop();
                    if (m1) return m1.resolve(), m1.promise
                }

                function a(w1, t1) {
                    var m1 = N[w1.name],
                        E0 = m1.deferredOperations.pop();
                    if (E0) return E0.reject(t1), E0.promise
                }

                function n(w1, t1) {
                    return new V(function(m1, E0) {
                        if (N[w1.name] = N[w1.name] || Z1(), w1.db)
                            if (t1) c(w1), w1.db.close();
                            else return m1(w1.db);
                        var R0 = [w1.name];
                        if (t1) R0.push(w1.version);
                        var $0 = W.open.apply(W, R0);
                        if (t1) $0.onupgradeneeded = function(AA) {
                            var zA = $0.result;
                            try {
                                if (zA.createObjectStore(w1.storeName), AA.oldVersion <= 1) zA.createObjectStore($)
                            } catch (XA) {
                                if (XA.name === "ConstraintError") console.warn('The database "' + w1.name + '" has been upgraded from version ' + AA.oldVersion + " to version " + AA.newVersion + ', but the storage "' + w1.storeName + '" already exists.');
                                else throw XA
                            }
                        };
                        $0.onerror = function(AA) {
                            AA.preventDefault(), E0($0.error)
                        }, $0.onsuccess = function() {
                            var AA = $0.result;
                            AA.onversionchange = function(zA) {
                                zA.target.close()
                            }, m1(AA), h(w1)
                        }
                    })
                }

                function k(w1) {
                    return n(w1, !1)
                }

                function e(w1) {
                    return n(w1, !0)
                }

                function z1(w1, t1) {
                    if (!w1.db) return !0;
                    var m1 = !w1.db.objectStoreNames.contains(w1.storeName),
                        E0 = w1.version < w1.db.version,
                        R0 = w1.version > w1.db.version;
                    if (E0) {
                        if (w1.version !== t1) console.warn('The database "' + w1.name + `" can't be downgraded from version ` + w1.db.version + " to version " + w1.version + ".");
                        w1.version = w1.db.version
                    }
                    if (R0 || m1) {
                        if (m1) {
                            var $0 = w1.db.version + 1;
                            if ($0 > w1.version) w1.version = $0
                        }
                        return !0
                    }
                    return !1
                }

                function K1(w1) {
                    return new V(function(t1, m1) {
                        var E0 = new FileReader;
                        E0.onerror = m1, E0.onloadend = function(R0) {
                            var $0 = btoa(R0.target.result || "");
                            t1({
                                __local_forage_encoded_blob: !0,
                                data: $0,
                                type: w1.type
                            })
                        }, E0.readAsBinaryString(w1)
                    })
                }

                function y1(w1) {
                    var t1 = j(atob(w1.data));
                    return X([t1], {
                        type: w1.type
                    })
                }

                function J0(w1) {
                    return w1 && w1.__local_forage_encoded_blob
                }

                function F0(w1) {
                    var t1 = this,
                        m1 = t1._initReady().then(function() {
                            var E0 = N[t1._dbInfo.name];
                            if (E0 && E0.dbReady) return E0.dbReady
                        });
                    return C(m1, w1, w1), m1
                }

                function d1(w1) {
                    c(w1);
                    var t1 = N[w1.name],
                        m1 = t1.forages;
                    for (var E0 = 0; E0 < m1.length; E0++) {
                        var R0 = m1[E0];
                        if (R0._dbInfo.db) R0._dbInfo.db.close(), R0._dbInfo.db = null
                    }
                    return w1.db = null, k(w1).then(function($0) {
                        if (w1.db = $0, z1(w1)) return e(w1);
                        return $0
                    }).then(function($0) {
                        w1.db = t1.db = $0;
                        for (var AA = 0; AA < m1.length; AA++) m1[AA]._dbInfo.db = $0
                    }).catch(function($0) {
                        throw a(w1, $0), $0
                    })
                }

                function H1(w1, t1, m1, E0) {
                    if (E0 === void 0) E0 = 1;
                    try {
                        var R0 = w1.db.transaction(w1.storeName, t1);
                        m1(null, R0)
                    } catch ($0) {
                        if (E0 > 0 && (!w1.db || $0.name === "InvalidStateError" || $0.name === "NotFoundError")) return V.resolve().then(function() {
                            if (!w1.db || $0.name === "NotFoundError" && !w1.db.objectStoreNames.contains(w1.storeName) && w1.version <= w1.db.version) {
                                if (w1.db) w1.version = w1.db.version + 1;
                                return e(w1)
                            }
                        }).then(function() {
                            return d1(w1).then(function() {
                                H1(w1, t1, m1, E0 - 1)
                            })
                        }).catch(m1);
                        m1($0)
                    }
                }

                function Z1() {
                    return {
                        forages: [],
                        db: null,
                        dbReady: null,
                        deferredOperations: []
                    }
                }

                function q1(w1) {
                    var t1 = this,
                        m1 = {
                            db: null
                        };
                    if (w1)
                        for (var E0 in w1) m1[E0] = w1[E0];
                    var R0 = N[m1.name];
                    if (!R0) R0 = Z1(), N[m1.name] = R0;
                    if (R0.forages.push(t1), !t1._initReady) t1._initReady = t1.ready, t1.ready = F0;
                    var $0 = [];

                    function AA() {
                        return V.resolve()
                    }
                    for (var zA = 0; zA < R0.forages.length; zA++) {
                        var XA = R0.forages[zA];
                        if (XA !== t1) $0.push(XA._initReady().catch(AA))
                    }
                    var TA = R0.forages.slice(0);
                    return V.all($0).then(function() {
                        return m1.db = R0.db, k(m1)
                    }).then(function(mA) {
                        if (m1.db = mA, z1(m1, t1._defaultConfig.version)) return e(m1);
                        return mA
                    }).then(function(mA) {
                        m1.db = R0.db = mA, t1._dbInfo = m1;
                        for (var W2 = 0; W2 < TA.length; W2++) {
                            var q9 = TA[W2];
                            if (q9 !== t1) q9._dbInfo.db = m1.db, q9._dbInfo.version = m1.version
                        }
                    })
                }

                function O1(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            H1(m1._dbInfo, O, function(AA, zA) {
                                if (AA) return $0(AA);
                                try {
                                    var XA = zA.objectStore(m1._dbInfo.storeName),
                                        TA = XA.get(w1);
                                    TA.onsuccess = function() {
                                        var mA = TA.result;
                                        if (mA === void 0) mA = null;
                                        if (J0(mA)) mA = y1(mA);
                                        R0(mA)
                                    }, TA.onerror = function() {
                                        $0(TA.error)
                                    }
                                } catch (mA) {
                                    $0(mA)
                                }
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function Q0(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                H1(m1._dbInfo, O, function(AA, zA) {
                                    if (AA) return $0(AA);
                                    try {
                                        var XA = zA.objectStore(m1._dbInfo.storeName),
                                            TA = XA.openCursor(),
                                            mA = 1;
                                        TA.onsuccess = function() {
                                            var W2 = TA.result;
                                            if (W2) {
                                                var q9 = W2.value;
                                                if (J0(q9)) q9 = y1(q9);
                                                var RA = w1(q9, W2.key, mA++);
                                                if (RA !== void 0) R0(RA);
                                                else W2.continue()
                                            } else R0()
                                        }, TA.onerror = function() {
                                            $0(TA.error)
                                        }
                                    } catch (W2) {
                                        $0(W2)
                                    }
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function I0(w1, t1, m1) {
                    var E0 = this;
                    w1 = H(w1);
                    var R0 = new V(function($0, AA) {
                        var zA;
                        E0.ready().then(function() {
                            if (zA = E0._dbInfo, R.call(t1) === "[object Blob]") return y(zA.db).then(function(XA) {
                                if (XA) return t1;
                                return K1(t1)
                            });
                            return t1
                        }).then(function(XA) {
                            H1(E0._dbInfo, P, function(TA, mA) {
                                if (TA) return AA(TA);
                                try {
                                    var W2 = mA.objectStore(E0._dbInfo.storeName);
                                    if (XA === null) XA = void 0;
                                    var q9 = W2.put(XA, w1);
                                    mA.oncomplete = function() {
                                        if (XA === void 0) XA = null;
                                        $0(XA)
                                    }, mA.onabort = mA.onerror = function() {
                                        var RA = q9.error ? q9.error : q9.transaction.error;
                                        AA(RA)
                                    }
                                } catch (RA) {
                                    AA(RA)
                                }
                            })
                        }).catch(AA)
                    });
                    return K(R0, m1), R0
                }

                function B0(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            H1(m1._dbInfo, P, function(AA, zA) {
                                if (AA) return $0(AA);
                                try {
                                    var XA = zA.objectStore(m1._dbInfo.storeName),
                                        TA = XA.delete(w1);
                                    zA.oncomplete = function() {
                                        R0()
                                    }, zA.onerror = function() {
                                        $0(TA.error)
                                    }, zA.onabort = function() {
                                        var mA = TA.error ? TA.error : TA.transaction.error;
                                        $0(mA)
                                    }
                                } catch (mA) {
                                    $0(mA)
                                }
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function t(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, P, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.clear();
                                        AA.oncomplete = function() {
                                            E0()
                                        }, AA.onabort = AA.onerror = function() {
                                            var TA = XA.error ? XA.error : XA.transaction.error;
                                            R0(TA)
                                        }
                                    } catch (TA) {
                                        R0(TA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function B1(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, O, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.count();
                                        XA.onsuccess = function() {
                                            E0(XA.result)
                                        }, XA.onerror = function() {
                                            R0(XA.error)
                                        }
                                    } catch (TA) {
                                        R0(TA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function I1(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            if (w1 < 0) {
                                R0(null);
                                return
                            }
                            m1.ready().then(function() {
                                H1(m1._dbInfo, O, function(AA, zA) {
                                    if (AA) return $0(AA);
                                    try {
                                        var XA = zA.objectStore(m1._dbInfo.storeName),
                                            TA = !1,
                                            mA = XA.openKeyCursor();
                                        mA.onsuccess = function() {
                                            var W2 = mA.result;
                                            if (!W2) {
                                                R0(null);
                                                return
                                            }
                                            if (w1 === 0) R0(W2.key);
                                            else if (!TA) TA = !0, W2.advance(w1);
                                            else R0(W2.key)
                                        }, mA.onerror = function() {
                                            $0(mA.error)
                                        }
                                    } catch (W2) {
                                        $0(W2)
                                    }
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function E1(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, O, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.openKeyCursor(),
                                            TA = [];
                                        XA.onsuccess = function() {
                                            var mA = XA.result;
                                            if (!mA) {
                                                E0(TA);
                                                return
                                            }
                                            TA.push(mA.key), mA.continue()
                                        }, XA.onerror = function() {
                                            R0(XA.error)
                                        }
                                    } catch (mA) {
                                        R0(mA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function T1(w1, t1) {
                    t1 = z.apply(this, arguments);
                    var m1 = this.config();
                    if (w1 = typeof w1 !== "function" && w1 || {}, !w1.name) w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName;
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else {
                        var $0 = w1.name === m1.name && E0._dbInfo.db,
                            AA = $0 ? V.resolve(E0._dbInfo.db) : k(w1).then(function(zA) {
                                var XA = N[w1.name],
                                    TA = XA.forages;
                                XA.db = zA;
                                for (var mA = 0; mA < TA.length; mA++) TA[mA]._dbInfo.db = zA;
                                return zA
                            });
                        if (!w1.storeName) R0 = AA.then(function(zA) {
                            c(w1);
                            var XA = N[w1.name],
                                TA = XA.forages;
                            zA.close();
                            for (var mA = 0; mA < TA.length; mA++) {
                                var W2 = TA[mA];
                                W2._dbInfo.db = null
                            }
                            var q9 = new V(function(RA, o2) {
                                var lB = W.deleteDatabase(w1.name);
                                lB.onerror = function() {
                                    var d2 = lB.result;
                                    if (d2) d2.close();
                                    o2(lB.error)
                                }, lB.onblocked = function() {
                                    console.warn('dropInstance blocked for database "' + w1.name + '" until all open connections are closed')
                                }, lB.onsuccess = function() {
                                    var d2 = lB.result;
                                    if (d2) d2.close();
                                    RA(d2)
                                }
                            });
                            return q9.then(function(RA) {
                                XA.db = RA;
                                for (var o2 = 0; o2 < TA.length; o2++) {
                                    var lB = TA[o2];
                                    h(lB._dbInfo)
                                }
                            }).catch(function(RA) {
                                throw (a(w1, RA) || V.resolve()).catch(function() {}), RA
                            })
                        });
                        else R0 = AA.then(function(zA) {
                            if (!zA.objectStoreNames.contains(w1.storeName)) return;
                            var XA = zA.version + 1;
                            c(w1);
                            var TA = N[w1.name],
                                mA = TA.forages;
                            zA.close();
                            for (var W2 = 0; W2 < mA.length; W2++) {
                                var q9 = mA[W2];
                                q9._dbInfo.db = null, q9._dbInfo.version = XA
                            }
                            var RA = new V(function(o2, lB) {
                                var d2 = W.open(w1.name, XA);
                                d2.onerror = function(uQ) {
                                    var pQ = d2.result;
                                    pQ.close(), lB(uQ)
                                }, d2.onupgradeneeded = function() {
                                    var uQ = d2.result;
                                    uQ.deleteObjectStore(w1.storeName)
                                }, d2.onsuccess = function() {
                                    var uQ = d2.result;
                                    uQ.close(), o2(uQ)
                                }
                            });
                            return RA.then(function(o2) {
                                TA.db = o2;
                                for (var lB = 0; lB < mA.length; lB++) {
                                    var d2 = mA[lB];
                                    d2._dbInfo.db = o2, h(d2._dbInfo)
                                }
                            }).catch(function(o2) {
                                throw (a(w1, o2) || V.resolve()).catch(function() {}), o2
                            })
                        })
                    }
                    return K(R0, t1), R0
                }
                var Q1 = {
                    _driver: "asyncStorage",
                    _initStorage: q1,
                    _support: J(),
                    iterate: Q0,
                    getItem: O1,
                    setItem: I0,
                    removeItem: B0,
                    clear: t,
                    length: B1,
                    key: I1,
                    keys: E1,
                    dropInstance: T1
                };

                function v1() {
                    return typeof openDatabase === "function"
                }
                var c1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
                    n1 = "~~local_forage_type~",
                    X0 = /^~~local_forage_type~([^~]+)~/,
                    K0 = "__lfsc__:",
                    M0 = K0.length,
                    UA = "arbf",
                    y0 = "blob",
                    LA = "si08",
                    S2 = "ui08",
                    $2 = "uic8",
                    QB = "si16",
                    M2 = "si32",
                    rB = "ur16",
                    oQ = "ui32",
                    uA = "fl32",
                    I2 = "fl64",
                    V2 = M0 + UA.length,
                    rA = Object.prototype.toString;

                function hA(w1) {
                    var t1 = w1.length * 0.75,
                        m1 = w1.length,
                        E0, R0 = 0,
                        $0, AA, zA, XA;
                    if (w1[w1.length - 1] === "=") {
                        if (t1--, w1[w1.length - 2] === "=") t1--
                    }
                    var TA = new ArrayBuffer(t1),
                        mA = new Uint8Array(TA);
                    for (E0 = 0; E0 < m1; E0 += 4) $0 = c1.indexOf(w1[E0]), AA = c1.indexOf(w1[E0 + 1]), zA = c1.indexOf(w1[E0 + 2]), XA = c1.indexOf(w1[E0 + 3]), mA[R0++] = $0 << 2 | AA >> 4, mA[R0++] = (AA & 15) << 4 | zA >> 2, mA[R0++] = (zA & 3) << 6 | XA & 63;
                    return TA
                }

                function ZB(w1) {
                    var t1 = new Uint8Array(w1),
                        m1 = "",
                        E0;
                    for (E0 = 0; E0 < t1.length; E0 += 3) m1 += c1[t1[E0] >> 2], m1 += c1[(t1[E0] & 3) << 4 | t1[E0 + 1] >> 4], m1 += c1[(t1[E0 + 1] & 15) << 2 | t1[E0 + 2] >> 6], m1 += c1[t1[E0 + 2] & 63];
                    if (t1.length % 3 === 2) m1 = m1.substring(0, m1.length - 1) + "=";
                    else if (t1.length % 3 === 1) m1 = m1.substring(0, m1.length - 2) + "==";
                    return m1
                }

                function A9(w1, t1) {
                    var m1 = "";
                    if (w1) m1 = rA.call(w1);
                    if (w1 && (m1 === "[object ArrayBuffer]" || w1.buffer && rA.call(w1.buffer) === "[object ArrayBuffer]")) {
                        var E0, R0 = K0;
                        if (w1 instanceof ArrayBuffer) E0 = w1, R0 += UA;
                        else if (E0 = w1.buffer, m1 === "[object Int8Array]") R0 += LA;
                        else if (m1 === "[object Uint8Array]") R0 += S2;
                        else if (m1 === "[object Uint8ClampedArray]") R0 += $2;
                        else if (m1 === "[object Int16Array]") R0 += QB;
                        else if (m1 === "[object Uint16Array]") R0 += rB;
                        else if (m1 === "[object Int32Array]") R0 += M2;
                        else if (m1 === "[object Uint32Array]") R0 += oQ;
                        else if (m1 === "[object Float32Array]") R0 += uA;
                        else if (m1 === "[object Float64Array]") R0 += I2;
                        else t1(new Error("Failed to get type for BinaryArray"));
                        t1(R0 + ZB(E0))
                    } else if (m1 === "[object Blob]") {
                        var $0 = new FileReader;
                        $0.onload = function() {
                            var AA = n1 + w1.type + "~" + ZB(this.result);
                            t1(K0 + y0 + AA)
                        }, $0.readAsArrayBuffer(w1)
                    } else try {
                        t1(JSON.stringify(w1))
                    } catch (AA) {
                        console.error("Couldn't convert value into a JSON string: ", w1), t1(null, AA)
                    }
                }

                function F6(w1) {
                    if (w1.substring(0, M0) !== K0) return JSON.parse(w1);
                    var t1 = w1.substring(V2),
                        m1 = w1.substring(M0, V2),
                        E0;
                    if (m1 === y0 && X0.test(t1)) {
                        var R0 = t1.match(X0);
                        E0 = R0[1], t1 = t1.substring(R0[0].length)
                    }
                    var $0 = hA(t1);
                    switch (m1) {
                        case UA:
                            return $0;
                        case y0:
                            return X([$0], {
                                type: E0
                            });
                        case LA:
                            return new Int8Array($0);
                        case S2:
                            return new Uint8Array($0);
                        case $2:
                            return new Uint8ClampedArray($0);
                        case QB:
                            return new Int16Array($0);
                        case rB:
                            return new Uint16Array($0);
                        case M2:
                            return new Int32Array($0);
                        case oQ:
                            return new Uint32Array($0);
                        case uA:
                            return new Float32Array($0);
                        case I2:
                            return new Float64Array($0);
                        default:
                            throw new Error("Unkown type: " + m1)
                    }
                }
                var L3 = {
                    serialize: A9,
                    deserialize: F6,
                    stringToBuffer: hA,
                    bufferToString: ZB
                };

                function p4(w1, t1, m1, E0) {
                    w1.executeSql("CREATE TABLE IF NOT EXISTS " + t1.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], m1, E0)
                }

                function EB(w1) {
                    var t1 = this,
                        m1 = {
                            db: null
                        };
                    if (w1)
                        for (var E0 in w1) m1[E0] = typeof w1[E0] !== "string" ? w1[E0].toString() : w1[E0];
                    var R0 = new V(function($0, AA) {
                        try {
                            m1.db = openDatabase(m1.name, String(m1.version), m1.description, m1.size)
                        } catch (zA) {
                            return AA(zA)
                        }
                        m1.db.transaction(function(zA) {
                            p4(zA, m1, function() {
                                t1._dbInfo = m1, $0()
                            }, function(XA, TA) {
                                AA(TA)
                            })
                        }, AA)
                    });
                    return m1.serializer = L3, R0
                }

                function m6(w1, t1, m1, E0, R0, $0) {
                    w1.executeSql(m1, E0, R0, function(AA, zA) {
                        if (zA.code === zA.SYNTAX_ERR) AA.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [t1.storeName], function(XA, TA) {
                            if (!TA.rows.length) p4(XA, t1, function() {
                                XA.executeSql(m1, E0, R0, $0)
                            }, $0);
                            else $0(XA, zA)
                        }, $0);
                        else $0(AA, zA)
                    }, $0)
                }

                function E7(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            var AA = m1._dbInfo;
                            AA.db.transaction(function(zA) {
                                m6(zA, AA, "SELECT * FROM " + AA.storeName + " WHERE key = ? LIMIT 1", [w1], function(XA, TA) {
                                    var mA = TA.rows.length ? TA.rows.item(0).value : null;
                                    if (mA) mA = AA.serializer.deserialize(mA);
                                    R0(mA)
                                }, function(XA, TA) {
                                    $0(TA)
                                })
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function I6(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                var AA = m1._dbInfo;
                                AA.db.transaction(function(zA) {
                                    m6(zA, AA, "SELECT * FROM " + AA.storeName, [], function(XA, TA) {
                                        var mA = TA.rows,
                                            W2 = mA.length;
                                        for (var q9 = 0; q9 < W2; q9++) {
                                            var RA = mA.item(q9),
                                                o2 = RA.value;
                                            if (o2) o2 = AA.serializer.deserialize(o2);
                                            if (o2 = w1(o2, RA.key, q9 + 1), o2 !== void 0) {
                                                R0(o2);
                                                return
                                            }
                                        }
                                        R0()
                                    }, function(XA, TA) {
                                        $0(TA)
                                    })
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function H8(w1, t1, m1, E0) {
                    var R0 = this;
                    w1 = H(w1);
                    var $0 = new V(function(AA, zA) {
                        R0.ready().then(function() {
                            if (t1 === void 0) t1 = null;
                            var XA = t1,
                                TA = R0._dbInfo;
                            TA.serializer.serialize(t1, function(mA, W2) {
                                if (W2) zA(W2);
                                else TA.db.transaction(function(q9) {
                                    m6(q9, TA, "INSERT OR REPLACE INTO " + TA.storeName + " (key, value) VALUES (?, ?)", [w1, mA], function() {
                                        AA(XA)
                                    }, function(RA, o2) {
                                        zA(o2)
                                    })
                                }, function(q9) {
                                    if (q9.code === q9.QUOTA_ERR) {
                                        if (E0 > 0) {
                                            AA(H8.apply(R0, [w1, XA, m1, E0 - 1]));
                                            return
                                        }
                                        zA(q9)
                                    }
                                })
                            })
                        }).catch(zA)
                    });
                    return K($0, m1), $0
                }

                function S5(w1, t1, m1) {
                    return H8.apply(this, [w1, t1, m1, 1])
                }

                function U7(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            var AA = m1._dbInfo;
                            AA.db.transaction(function(zA) {
                                m6(zA, AA, "DELETE FROM " + AA.storeName + " WHERE key = ?", [w1], function() {
                                    R0()
                                }, function(XA, TA) {
                                    $0(TA)
                                })
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function w7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "DELETE FROM " + $0.storeName, [], function() {
                                        E0()
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function $7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "SELECT COUNT(key) as c FROM " + $0.storeName, [], function(zA, XA) {
                                        var TA = XA.rows.item(0).c;
                                        E0(TA)
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function k4(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                var AA = m1._dbInfo;
                                AA.db.transaction(function(zA) {
                                    m6(zA, AA, "SELECT key FROM " + AA.storeName + " WHERE id = ? LIMIT 1", [w1 + 1], function(XA, TA) {
                                        var mA = TA.rows.length ? TA.rows.item(0).key : null;
                                        R0(mA)
                                    }, function(XA, TA) {
                                        $0(TA)
                                    })
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function q7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "SELECT key FROM " + $0.storeName, [], function(zA, XA) {
                                        var TA = [];
                                        for (var mA = 0; mA < XA.rows.length; mA++) TA.push(XA.rows.item(mA).key);
                                        E0(TA)
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function QD(w1) {
                    return new V(function(t1, m1) {
                        w1.transaction(function(E0) {
                            E0.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(R0, $0) {
                                var AA = [];
                                for (var zA = 0; zA < $0.rows.length; zA++) AA.push($0.rows.item(zA).name);
                                t1({
                                    db: w1,
                                    storeNames: AA
                                })
                            }, function(R0, $0) {
                                m1($0)
                            })
                        }, function(E0) {
                            m1(E0)
                        })
                    })
                }

                function U2(w1, t1) {
                    t1 = z.apply(this, arguments);
                    var m1 = this.config();
                    if (w1 = typeof w1 !== "function" && w1 || {}, !w1.name) w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName;
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else R0 = new V(function($0) {
                        var AA;
                        if (w1.name === m1.name) AA = E0._dbInfo.db;
                        else AA = openDatabase(w1.name, "", "", 0);
                        if (!w1.storeName) $0(QD(AA));
                        else $0({
                            db: AA,
                            storeNames: [w1.storeName]
                        })
                    }).then(function($0) {
                        return new V(function(AA, zA) {
                            $0.db.transaction(function(XA) {
                                function TA(RA) {
                                    return new V(function(o2, lB) {
                                        XA.executeSql("DROP TABLE IF EXISTS " + RA, [], function() {
                                            o2()
                                        }, function(d2, uQ) {
                                            lB(uQ)
                                        })
                                    })
                                }
                                var mA = [];
                                for (var W2 = 0, q9 = $0.storeNames.length; W2 < q9; W2++) mA.push(TA($0.storeNames[W2]));
                                V.all(mA).then(function() {
                                    AA()
                                }).catch(function(RA) {
                                    zA(RA)
                                })
                            }, function(XA) {
                                zA(XA)
                            })
                        })
                    });
                    return K(R0, t1), R0
                }
                var i1 = {
                    _driver: "webSQLStorage",
                    _initStorage: EB,
                    _support: v1(),
                    iterate: I6,
                    getItem: E7,
                    setItem: S5,
                    removeItem: U7,
                    clear: w7,
                    length: $7,
                    key: k4,
                    keys: q7,
                    dropInstance: U2
                };

                function N1() {
                    try {
                        return typeof localStorage !== "undefined" && "setItem" in localStorage && !!localStorage.setItem
                    } catch (w1) {
                        return !1
                    }
                }

                function Z0(w1, t1) {
                    var m1 = w1.name + "/";
                    if (w1.storeName !== t1.storeName) m1 += w1.storeName + "/";
                    return m1
                }

                function g0() {
                    var w1 = "_localforage_support_test";
                    try {
                        return localStorage.setItem(w1, !0), localStorage.removeItem(w1), !1
                    } catch (t1) {
                        return !0
                    }
                }

                function i0() {
                    return !g0() || localStorage.length > 0
                }

                function nA(w1) {
                    var t1 = this,
                        m1 = {};
                    if (w1)
                        for (var E0 in w1) m1[E0] = w1[E0];
                    if (m1.keyPrefix = Z0(w1, t1._defaultConfig), !i0()) return V.reject();
                    return t1._dbInfo = m1, m1.serializer = L3, V.resolve()
                }

                function MB(w1) {
                    var t1 = this,
                        m1 = t1.ready().then(function() {
                            var E0 = t1._dbInfo.keyPrefix;
                            for (var R0 = localStorage.length - 1; R0 >= 0; R0--) {
                                var $0 = localStorage.key(R0);
                                if ($0.indexOf(E0) === 0) localStorage.removeItem($0)
                            }
                        });
                    return K(m1, w1), m1
                }

                function h9(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = m1.ready().then(function() {
                        var R0 = m1._dbInfo,
                            $0 = localStorage.getItem(R0.keyPrefix + w1);
                        if ($0) $0 = R0.serializer.deserialize($0);
                        return $0
                    });
                    return K(E0, t1), E0
                }

                function AQ(w1, t1) {
                    var m1 = this,
                        E0 = m1.ready().then(function() {
                            var R0 = m1._dbInfo,
                                $0 = R0.keyPrefix,
                                AA = $0.length,
                                zA = localStorage.length,
                                XA = 1;
                            for (var TA = 0; TA < zA; TA++) {
                                var mA = localStorage.key(TA);
                                if (mA.indexOf($0) !== 0) continue;
                                var W2 = localStorage.getItem(mA);
                                if (W2) W2 = R0.serializer.deserialize(W2);
                                if (W2 = w1(W2, mA.substring(AA), XA++), W2 !== void 0) return W2
                            }
                        });
                    return K(E0, t1), E0
                }

                function M4(w1, t1) {
                    var m1 = this,
                        E0 = m1.ready().then(function() {
                            var R0 = m1._dbInfo,
                                $0;
                            try {
                                $0 = localStorage.key(w1)
                            } catch (AA) {
                                $0 = null
                            }
                            if ($0) $0 = $0.substring(R0.keyPrefix.length);
                            return $0
                        });
                    return K(E0, t1), E0
                }

                function k9(w1) {
                    var t1 = this,
                        m1 = t1.ready().then(function() {
                            var E0 = t1._dbInfo,
                                R0 = localStorage.length,
                                $0 = [];
                            for (var AA = 0; AA < R0; AA++) {
                                var zA = localStorage.key(AA);
                                if (zA.indexOf(E0.keyPrefix) === 0) $0.push(zA.substring(E0.keyPrefix.length))
                            }
                            return $0
                        });
                    return K(m1, w1), m1
                }

                function xQ(w1) {
                    var t1 = this,
                        m1 = t1.keys().then(function(E0) {
                            return E0.length
                        });
                    return K(m1, w1), m1
                }

                function i4(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = m1.ready().then(function() {
                        var R0 = m1._dbInfo;
                        localStorage.removeItem(R0.keyPrefix + w1)
                    });
                    return K(E0, t1), E0
                }

                function tQ(w1, t1, m1) {
                    var E0 = this;
                    w1 = H(w1);
                    var R0 = E0.ready().then(function() {
                        if (t1 === void 0) t1 = null;
                        var $0 = t1;
                        return new V(function(AA, zA) {
                            var XA = E0._dbInfo;
                            XA.serializer.serialize(t1, function(TA, mA) {
                                if (mA) zA(mA);
                                else try {
                                    localStorage.setItem(XA.keyPrefix + w1, TA), AA($0)
                                } catch (W2) {
                                    if (W2.name === "QuotaExceededError" || W2.name === "NS_ERROR_DOM_QUOTA_REACHED") zA(W2);
                                    zA(W2)
                                }
                            })
                        })
                    });
                    return K(R0, m1), R0
                }

                function r2(w1, t1) {
                    if (t1 = z.apply(this, arguments), w1 = typeof w1 !== "function" && w1 || {}, !w1.name) {
                        var m1 = this.config();
                        w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName
                    }
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else R0 = new V(function($0) {
                        if (!w1.storeName) $0(w1.name + "/");
                        else $0(Z0(w1, E0._defaultConfig))
                    }).then(function($0) {
                        for (var AA = localStorage.length - 1; AA >= 0; AA--) {
                            var zA = localStorage.key(AA);
                            if (zA.indexOf($0) === 0) localStorage.removeItem(zA)
                        }
                    });
                    return K(R0, t1), R0
                }
                var BQ = {
                        _driver: "localStorageWrapper",
                        _initStorage: nA,
                        _support: N1(),
                        iterate: AQ,
                        getItem: h9,
                        setItem: tQ,
                        removeItem: i4,
                        clear: MB,
                        length: xQ,
                        key: M4,
                        keys: k9,
                        dropInstance: r2
                    },
                    _1 = function w1(t1, m1) {
                        return t1 === m1 || typeof t1 === "number" && typeof m1 === "number" && isNaN(t1) && isNaN(m1)
                    },
                    g1 = function w1(t1, m1) {
                        var E0 = t1.length,
                            R0 = 0;
                        while (R0 < E0) {
                            if (_1(t1[R0], m1)) return !0;
                            R0++
                        }
                        return !1
                    },
                    N0 = Array.isArray || function(w1) {
                        return Object.prototype.toString.call(w1) === "[object Array]"
                    },
                    v0 = {},
                    w0 = {},
                    b0 = {
                        INDEXEDDB: Q1,
                        WEBSQL: i1,
                        LOCALSTORAGE: BQ
                    },
                    CA = [b0.INDEXEDDB._driver, b0.WEBSQL._driver, b0.LOCALSTORAGE._driver],
                    QA = ["dropInstance"],
                    YA = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(QA),
                    e0 = {
                        description: "",
                        driver: CA.slice(),
                        name: "localforage",
                        size: 4980736,
                        storeName: "keyvaluepairs",
                        version: 1
                    };

                function JA(w1, t1) {
                    w1[t1] = function() {
                        var m1 = arguments;
                        return w1.ready().then(function() {
                            return w1[t1].apply(w1, m1)
                        })
                    }
                }

                function dB() {
                    for (var w1 = 1; w1 < arguments.length; w1++) {
                        var t1 = arguments[w1];
                        if (t1) {
                            for (var m1 in t1)
                                if (t1.hasOwnProperty(m1))
                                    if (N0(t1[m1])) arguments[0][m1] = t1[m1].slice();
                                    else arguments[0][m1] = t1[m1]
                        }
                    }
                    return arguments[0]
                }
                var h2 = function() {
                        function w1(t1) {
                            I(this, w1);
                            for (var m1 in b0)
                                if (b0.hasOwnProperty(m1)) {
                                    var E0 = b0[m1],
                                        R0 = E0._driver;
                                    if (this[m1] = R0, !v0[R0]) this.defineDriver(E0)
                                } this._defaultConfig = dB({}, e0), this._config = dB({}, this._defaultConfig, t1), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {})
                        }
                        return w1.prototype.config = function t1(m1) {
                            if ((typeof m1 === "undefined" ? "undefined" : F(m1)) === "object") {
                                if (this._ready) return new Error("Can't call config() after localforage has been used.");
                                for (var E0 in m1) {
                                    if (E0 === "storeName") m1[E0] = m1[E0].replace(/\W/g, "_");
                                    if (E0 === "version" && typeof m1[E0] !== "number") return new Error("Database version must be a number.");
                                    this._config[E0] = m1[E0]
                                }
                                if ("driver" in m1 && m1.driver) return this.setDriver(this._config.driver);
                                return !0
                            } else if (typeof m1 === "string") return this._config[m1];
                            else return this._config
                        }, w1.prototype.defineDriver = function t1(m1, E0, R0) {
                            var $0 = new V(function(AA, zA) {
                                try {
                                    var XA = m1._driver,
                                        TA = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
                                    if (!m1._driver) {
                                        zA(TA);
                                        return
                                    }
                                    var mA = YA.concat("_initStorage");
                                    for (var W2 = 0, q9 = mA.length; W2 < q9; W2++) {
                                        var RA = mA[W2],
                                            o2 = !g1(QA, RA);
                                        if ((o2 || m1[RA]) && typeof m1[RA] !== "function") {
                                            zA(TA);
                                            return
                                        }
                                    }
                                    var lB = function uQ() {
                                        var pQ = function bZ(fZ) {
                                            return function() {
                                                var QQ = new Error("Method " + fZ + " is not implemented by the current driver"),
                                                    F5 = V.reject(QQ);
                                                return K(F5, arguments[arguments.length - 1]), F5
                                            }
                                        };
                                        for (var R4 = 0, B3 = QA.length; R4 < B3; R4++) {
                                            var G5 = QA[R4];
                                            if (!m1[G5]) m1[G5] = pQ(G5)
                                        }
                                    };
                                    lB();
                                    var d2 = function uQ(pQ) {
                                        if (v0[XA]) console.info("Redefining LocalForage driver: " + XA);
                                        v0[XA] = m1, w0[XA] = pQ, AA()
                                    };
                                    if ("_support" in m1)
                                        if (m1._support && typeof m1._support === "function") m1._support().then(d2, zA);
                                        else d2(!!m1._support);
                                    else d2(!0)
                                } catch (uQ) {
                                    zA(uQ)
                                }
                            });
                            return C($0, E0, R0), $0
                        }, w1.prototype.driver = function t1() {
                            return this._driver || null
                        }, w1.prototype.getDriver = function t1(m1, E0, R0) {
                            var $0 = v0[m1] ? V.resolve(v0[m1]) : V.reject(new Error("Driver not found."));
                            return C($0, E0, R0), $0
                        }, w1.prototype.getSerializer = function t1(m1) {
                            var E0 = V.resolve(L3);
                            return C(E0, m1), E0
                        }, w1.prototype.ready = function t1(m1) {
                            var E0 = this,
                                R0 = E0._driverSet.then(function() {
                                    if (E0._ready === null) E0._ready = E0._initDriver();
                                    return E0._ready
                                });
                            return C(R0, m1, m1), R0
                        }, w1.prototype.setDriver = function t1(m1, E0, R0) {
                            var $0 = this;
                            if (!N0(m1)) m1 = [m1];
                            var AA = this._getSupportedDrivers(m1);

                            function zA() {
                                $0._config.driver = $0.driver()
                            }

                            function XA(W2) {
                                return $0._extend(W2), zA(), $0._ready = $0._initStorage($0._config), $0._ready
                            }

                            function TA(W2) {
                                return function() {
                                    var q9 = 0;

                                    function RA() {
                                        while (q9 < W2.length) {
                                            var o2 = W2[q9];
                                            return q9++, $0._dbInfo = null, $0._ready = null, $0.getDriver(o2).then(XA).catch(RA)
                                        }
                                        zA();
                                        var lB = new Error("No available storage method found.");
                                        return $0._driverSet = V.reject(lB), $0._driverSet
                                    }
                                    return RA()
                                }
                            }
                            var mA = this._driverSet !== null ? this._driverSet.catch(function() {
                                return V.resolve()
                            }) : V.resolve();
                            return this._driverSet = mA.then(function() {
                                var W2 = AA[0];
                                return $0._dbInfo = null, $0._ready = null, $0.getDriver(W2).then(function(q9) {
                                    $0._driver = q9._driver, zA(), $0._wrapLibraryMethodsWithReady(), $0._initDriver = TA(AA)
                                })
                            }).catch(function() {
                                zA();
                                var W2 = new Error("No available storage method found.");
                                return $0._driverSet = V.reject(W2), $0._driverSet
                            }), C(this._driverSet, E0, R0), this._driverSet
                        }, w1.prototype.supports = function t1(m1) {
                            return !!w0[m1]
                        }, w1.prototype._extend = function t1(m1) {
                            dB(this, m1)
                        }, w1.prototype._getSupportedDrivers = function t1(m1) {
                            var E0 = [];
                            for (var R0 = 0, $0 = m1.length; R0 < $0; R0++) {
                                var AA = m1[R0];
                                if (this.supports(AA)) E0.push(AA)
                            }
                            return E0
                        }, w1.prototype._wrapLibraryMethodsWithReady = function t1() {
                            for (var m1 = 0, E0 = YA.length; m1 < E0; m1++) JA(this, YA[m1])
                        }, w1.prototype.createInstance = function t1(m1) {
                            return new w1(m1)
                        }, w1
                    }(),
                    cB = new h2;
                D.exports = cB
            }, {
                "3": 3
            }]
        }, {}, [4])(4)
    })
});