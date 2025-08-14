var jN = E((r25, $JA) => {
    var {
        defineProperty: pH1,
        getOwnPropertyDescriptor: LGQ,
        getOwnPropertyNames: MGQ
    } = Object, RGQ = Object.prototype.hasOwnProperty, co1 = (A, B) => pH1(A, "name", {
        value: B,
        configurable: !0
    }), OGQ = (A, B) => {
        for (var Q in B) pH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MGQ(B))
                if (!RGQ.call(A, D) && D !== Q) pH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PGQ = (A) => TGQ(pH1({}, "__esModule", {
        value: !0
    }), A), EJA = {};
    OGQ(EJA, {
        emitWarningIfUnsupportedVersion: () => SGQ,
        setCredentialFeature: () => UJA,
        setFeature: () => wJA,
        state: () => do1
    });
    $JA.exports = PGQ(EJA);
    var do1 = {
            warningEmitted: !1
        },
        SGQ = co1((A) => {
            if (A && !do1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) do1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function UJA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    co1(UJA, "setCredentialFeature");

    function wJA(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    co1(wJA, "setFeature")
});
var lo1 = E((o25, PJA) => {
    var {
        defineProperty: iH1,
        getOwnPropertyDescriptor: jGQ,
        getOwnPropertyNames: yGQ
    } = Object, kGQ = Object.prototype.hasOwnProperty, _GQ = (A, B) => iH1(A, "name", {
        value: B,
        configurable: !0
    }), xGQ = (A, B) => {
        for (var Q in B) iH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yGQ(B))
                if (!kGQ.call(A, D) && D !== Q) iH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, bGQ = (A) => vGQ(iH1({}, "__esModule", {
        value: !0
    }), A), qJA = {};
    xGQ(qJA, {
        ENV_ACCOUNT_ID: () => TJA,
        ENV_CREDENTIAL_SCOPE: () => OJA,
        ENV_EXPIRATION: () => RJA,
        ENV_KEY: () => NJA,
        ENV_SECRET: () => LJA,
        ENV_SESSION: () => MJA,
        fromEnv: () => gGQ
    });
    PJA.exports = bGQ(qJA);
    var fGQ = jN(),
        hGQ = Z9(),
        NJA = "AWS_ACCESS_KEY_ID",
        LJA = "AWS_SECRET_ACCESS_KEY",
        MJA = "AWS_SESSION_TOKEN",
        RJA = "AWS_CREDENTIAL_EXPIRATION",
        OJA = "AWS_CREDENTIAL_SCOPE",
        TJA = "AWS_ACCOUNT_ID",
        gGQ = _GQ((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[NJA],
                Q = process.env[LJA],
                Z = process.env[MJA],
                D = process.env[RJA],
                G = process.env[OJA],
                F = process.env[TJA];
            if (B && Q) {
                let I = {
                    accessKeyId: B,
                    secretAccessKey: Q,
                    ...Z && {
                        sessionToken: Z
                    },
                    ...D && {
                        expiration: new Date(D)
                    },
                    ...G && {
                        credentialScope: G
                    },
                    ...F && {
                        accountId: F
                    }
                };
                return fGQ.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new hGQ.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});
var ZXA = E((t25, sH1) => {
    var SJA, jJA, yJA, kJA, _JA, xJA, vJA, bJA, fJA, hJA, gJA, uJA, mJA, nH1, po1, dJA, cJA, lJA, $i, pJA, iJA, nJA, aJA, sJA, rJA, oJA, tJA, eJA, aH1, AXA, BXA, QXA;
    (function(A) {
        var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(Z) {
            A(Q(B, Q(Z)))
        });
        else if (typeof sH1 === "object" && typeof t25 === "object") A(Q(B, Q(t25)));
        else A(Q(B));

        function Q(Z, D) {
            if (Z !== B)
                if (typeof Object.create === "function") Object.defineProperty(Z, "__esModule", {
                    value: !0
                });
                else Z.__esModule = !0;
            return function(G, F) {
                return Z[G] = D ? D(G, F) : F
            }
        }
    })(function(A) {
        var B = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(G, F) {
            G.__proto__ = F
        } || function(G, F) {
            for (var I in F)
                if (Object.prototype.hasOwnProperty.call(F, I)) G[I] = F[I]
        };
        SJA = function(G, F) {
            if (typeof F !== "function" && F !== null) throw new TypeError("Class extends value " + String(F) + " is not a constructor or null");
            B(G, F);

            function I() {
                this.constructor = G
            }
            G.prototype = F === null ? Object.create(F) : (I.prototype = F.prototype, new I)
        }, jJA = Object.assign || function(G) {
            for (var F, I = 1, Y = arguments.length; I < Y; I++) {
                F = arguments[I];
                for (var W in F)
                    if (Object.prototype.hasOwnProperty.call(F, W)) G[W] = F[W]
            }
            return G
        }, yJA = function(G, F) {
            var I = {};
            for (var Y in G)
                if (Object.prototype.hasOwnProperty.call(G, Y) && F.indexOf(Y) < 0) I[Y] = G[Y];
            if (G != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var W = 0, Y = Object.getOwnPropertySymbols(G); W < Y.length; W++)
                    if (F.indexOf(Y[W]) < 0 && Object.prototype.propertyIsEnumerable.call(G, Y[W])) I[Y[W]] = G[Y[W]]
            }
            return I
        }, kJA = function(G, F, I, Y) {
            var W = arguments.length,
                J = W < 3 ? F : Y === null ? Y = Object.getOwnPropertyDescriptor(F, I) : Y,
                X;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") J = Reflect.decorate(G, F, I, Y);
            else
                for (var V = G.length - 1; V >= 0; V--)
                    if (X = G[V]) J = (W < 3 ? X(J) : W > 3 ? X(F, I, J) : X(F, I)) || J;
            return W > 3 && J && Object.defineProperty(F, I, J), J
        }, _JA = function(G, F) {
            return function(I, Y) {
                F(I, Y, G)
            }
        }, xJA = function(G, F, I, Y, W, J) {
            function X(P) {
                if (P !== void 0 && typeof P !== "function") throw new TypeError("Function expected");
                return P
            }
            var V = Y.kind,
                K = V === "getter" ? "get" : V === "setter" ? "set" : "value",
                C = !F && G ? Y.static ? G : G.prototype : null,
                H = F || (C ? Object.getOwnPropertyDescriptor(C, Y.name) : {}),
                z, $ = !1;
            for (var L = I.length - 1; L >= 0; L--) {
                var N = {};
                for (var R in Y) N[R] = R === "access" ? {} : Y[R];
                for (var R in Y.access) N.access[R] = Y.access[R];
                N.addInitializer = function(P) {
                    if ($) throw new TypeError("Cannot add initializers after decoration has completed");
                    J.push(X(P || null))
                };
                var O = I[L](V === "accessor" ? {
                    get: H.get,
                    set: H.set
                } : H[K], N);
                if (V === "accessor") {
                    if (O === void 0) continue;
                    if (O === null || typeof O !== "object") throw new TypeError("Object expected");
                    if (z = X(O.get)) H.get = z;
                    if (z = X(O.set)) H.set = z;
                    if (z = X(O.init)) W.unshift(z)
                } else if (z = X(O))
                    if (V === "field") W.unshift(z);
                    else H[K] = z
            }
            if (C) Object.defineProperty(C, Y.name, H);
            $ = !0
        }, vJA = function(G, F, I) {
            var Y = arguments.length > 2;
            for (var W = 0; W < F.length; W++) I = Y ? F[W].call(G, I) : F[W].call(G);
            return Y ? I : void 0
        }, bJA = function(G) {
            return typeof G === "symbol" ? G : "".concat(G)
        }, fJA = function(G, F, I) {
            if (typeof F === "symbol") F = F.description ? "[".concat(F.description, "]") : "";
            return Object.defineProperty(G, "name", {
                configurable: !0,
                value: I ? "".concat(I, " ", F) : F
            })
        }, hJA = function(G, F) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(G, F)
        }, gJA = function(G, F, I, Y) {
            function W(J) {
                return J instanceof I ? J : new I(function(X) {
                    X(J)
                })
            }
            return new(I || (I = Promise))(function(J, X) {
                function V(H) {
                    try {
                        C(Y.next(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function K(H) {
                    try {
                        C(Y.throw(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function C(H) {
                    H.done ? J(H.value) : W(H.value).then(V, K)
                }
                C((Y = Y.apply(G, F || [])).next())
            })
        }, uJA = function(G, F) {
            var I = {
                    label: 0,
                    sent: function() {
                        if (J[0] & 1) throw J[1];
                        return J[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, W, J, X = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
            return X.next = V(0), X.throw = V(1), X.return = V(2), typeof Symbol === "function" && (X[Symbol.iterator] = function() {
                return this
            }), X;

            function V(C) {
                return function(H) {
                    return K([C, H])
                }
            }

            function K(C) {
                if (Y) throw new TypeError("Generator is already executing.");
                while (X && (X = 0, C[0] && (I = 0)), I) try {
                    if (Y = 1, W && (J = C[0] & 2 ? W.return : C[0] ? W.throw || ((J = W.return) && J.call(W), 0) : W.next) && !(J = J.call(W, C[1])).done) return J;
                    if (W = 0, J) C = [C[0] & 2, J.value];
                    switch (C[0]) {
                        case 0:
                        case 1:
                            J = C;
                            break;
                        case 4:
                            return I.label++, {
                                value: C[1],
                                done: !1
                            };
                        case 5:
                            I.label++, W = C[1], C = [0];
                            continue;
                        case 7:
                            C = I.ops.pop(), I.trys.pop();
                            continue;
                        default:
                            if ((J = I.trys, !(J = J.length > 0 && J[J.length - 1])) && (C[0] === 6 || C[0] === 2)) {
                                I = 0;
                                continue
                            }
                            if (C[0] === 3 && (!J || C[1] > J[0] && C[1] < J[3])) {
                                I.label = C[1];
                                break
                            }
                            if (C[0] === 6 && I.label < J[1]) {
                                I.label = J[1], J = C;
                                break
                            }
                            if (J && I.label < J[2]) {
                                I.label = J[2], I.ops.push(C);
                                break
                            }
                            if (J[2]) I.ops.pop();
                            I.trys.pop();
                            continue
                    }
                    C = F.call(G, I)
                } catch (H) {
                    C = [6, H], W = 0
                } finally {
                    Y = J = 0
                }
                if (C[0] & 5) throw C[1];
                return {
                    value: C[0] ? C[1] : void 0,
                    done: !0
                }
            }
        }, mJA = function(G, F) {
            for (var I in G)
                if (I !== "default" && !Object.prototype.hasOwnProperty.call(F, I)) aH1(F, G, I)
        }, aH1 = Object.create ? function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            var W = Object.getOwnPropertyDescriptor(F, I);
            if (!W || ("get" in W ? !F.__esModule : W.writable || W.configurable)) W = {
                enumerable: !0,
                get: function() {
                    return F[I]
                }
            };
            Object.defineProperty(G, Y, W)
        } : function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            G[Y] = F[I]
        }, nH1 = function(G) {
            var F = typeof Symbol === "function" && Symbol.iterator,
                I = F && G[F],
                Y = 0;
            if (I) return I.call(G);
            if (G && typeof G.length === "number") return {
                next: function() {
                    if (G && Y >= G.length) G = void 0;
                    return {
                        value: G && G[Y++],
                        done: !G
                    }
                }
            };
            throw new TypeError(F ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, po1 = function(G, F) {
            var I = typeof Symbol === "function" && G[Symbol.iterator];
            if (!I) return G;
            var Y = I.call(G),
                W, J = [],
                X;
            try {
                while ((F === void 0 || F-- > 0) && !(W = Y.next()).done) J.push(W.value)
            } catch (V) {
                X = {
                    error: V
                }
            } finally {
                try {
                    if (W && !W.done && (I = Y.return)) I.call(Y)
                } finally {
                    if (X) throw X.error
                }
            }
            return J
        }, dJA = function() {
            for (var G = [], F = 0; F < arguments.length; F++) G = G.concat(po1(arguments[F]));
            return G
        }, cJA = function() {
            for (var G = 0, F = 0, I = arguments.length; F < I; F++) G += arguments[F].length;
            for (var Y = Array(G), W = 0, F = 0; F < I; F++)
                for (var J = arguments[F], X = 0, V = J.length; X < V; X++, W++) Y[W] = J[X];
            return Y
        }, lJA = function(G, F, I) {
            if (I || arguments.length === 2) {
                for (var Y = 0, W = F.length, J; Y < W; Y++)
                    if (J || !(Y in F)) {
                        if (!J) J = Array.prototype.slice.call(F, 0, Y);
                        J[Y] = F[Y]
                    }
            }
            return G.concat(J || Array.prototype.slice.call(F))
        }, $i = function(G) {
            return this instanceof $i ? (this.v = G, this) : new $i(G)
        }, pJA = function(G, F, I) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Y = I.apply(G, F || []),
                W, J = [];
            return W = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), V("next"), V("throw"), V("return", X), W[Symbol.asyncIterator] = function() {
                return this
            }, W;

            function X(L) {
                return function(N) {
                    return Promise.resolve(N).then(L, z)
                }
            }

            function V(L, N) {
                if (Y[L]) {
                    if (W[L] = function(R) {
                            return new Promise(function(O, P) {
                                J.push([L, R, O, P]) > 1 || K(L, R)
                            })
                        }, N) W[L] = N(W[L])
                }
            }

            function K(L, N) {
                try {
                    C(Y[L](N))
                } catch (R) {
                    $(J[0][3], R)
                }
            }

            function C(L) {
                L.value instanceof $i ? Promise.resolve(L.value.v).then(H, z) : $(J[0][2], L)
            }

            function H(L) {
                K("next", L)
            }

            function z(L) {
                K("throw", L)
            }

            function $(L, N) {
                if (L(N), J.shift(), J.length) K(J[0][0], J[0][1])
            }
        }, iJA = function(G) {
            var F, I;
            return F = {}, Y("next"), Y("throw", function(W) {
                throw W
            }), Y("return"), F[Symbol.iterator] = function() {
                return this
            }, F;

            function Y(W, J) {
                F[W] = G[W] ? function(X) {
                    return (I = !I) ? {
                        value: $i(G[W](X)),
                        done: !1
                    } : J ? J(X) : X
                } : J
            }
        }, nJA = function(G) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var F = G[Symbol.asyncIterator],
                I;
            return F ? F.call(G) : (G = typeof nH1 === "function" ? nH1(G) : G[Symbol.iterator](), I = {}, Y("next"), Y("throw"), Y("return"), I[Symbol.asyncIterator] = function() {
                return this
            }, I);

            function Y(J) {
                I[J] = G[J] && function(X) {
                    return new Promise(function(V, K) {
                        X = G[J](X), W(V, K, X.done, X.value)
                    })
                }
            }

            function W(J, X, V, K) {
                Promise.resolve(K).then(function(C) {
                    J({
                        value: C,
                        done: V
                    })
                }, X)
            }
        }, aJA = function(G, F) {
            if (Object.defineProperty) Object.defineProperty(G, "raw", {
                value: F
            });
            else G.raw = F;
            return G
        };
        var Q = Object.create ? function(G, F) {
                Object.defineProperty(G, "default", {
                    enumerable: !0,
                    value: F
                })
            } : function(G, F) {
                G.default = F
            },
            Z = function(G) {
                return Z = Object.getOwnPropertyNames || function(F) {
                    var I = [];
                    for (var Y in F)
                        if (Object.prototype.hasOwnProperty.call(F, Y)) I[I.length] = Y;
                    return I
                }, Z(G)
            };
        sJA = function(G) {
            if (G && G.__esModule) return G;
            var F = {};
            if (G != null) {
                for (var I = Z(G), Y = 0; Y < I.length; Y++)
                    if (I[Y] !== "default") aH1(F, G, I[Y])
            }
            return Q(F, G), F
        }, rJA = function(G) {
            return G && G.__esModule ? G : {
                default: G
            }
        }, oJA = function(G, F, I, Y) {
            if (I === "a" && !Y) throw new TypeError("Private accessor was defined without a getter");
            if (typeof F === "function" ? G !== F || !Y : !F.has(G)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return I === "m" ? Y : I === "a" ? Y.call(G) : Y ? Y.value : F.get(G)
        }, tJA = function(G, F, I, Y, W) {
            if (Y === "m") throw new TypeError("Private method is not writable");
            if (Y === "a" && !W) throw new TypeError("Private accessor was defined without a setter");
            if (typeof F === "function" ? G !== F || !W : !F.has(G)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Y === "a" ? W.call(G, I) : W ? W.value = I : F.set(G, I), I
        }, eJA = function(G, F) {
            if (F === null || typeof F !== "object" && typeof F !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
            return typeof G === "function" ? F === G : G.has(F)
        }, AXA = function(G, F, I) {
            if (F !== null && F !== void 0) {
                if (typeof F !== "object" && typeof F !== "function") throw new TypeError("Object expected.");
                var Y, W;
                if (I) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    Y = F[Symbol.asyncDispose]
                }
                if (Y === void 0) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    if (Y = F[Symbol.dispose], I) W = Y
                }
                if (typeof Y !== "function") throw new TypeError("Object not disposable.");
                if (W) Y = function() {
                    try {
                        W.call(this)
                    } catch (J) {
                        return Promise.reject(J)
                    }
                };
                G.stack.push({
                    value: F,
                    dispose: Y,
                    async: I
                })
            } else if (I) G.stack.push({
                async: !0
            });
            return F
        };
        var D = typeof SuppressedError === "function" ? SuppressedError : function(G, F, I) {
            var Y = new Error(I);
            return Y.name = "SuppressedError", Y.error = G, Y.suppressed = F, Y
        };
        BXA = function(G) {
            function F(J) {
                G.error = G.hasError ? new D(J, G.error, "An error was suppressed during disposal.") : J, G.hasError = !0
            }
            var I, Y = 0;

            function W() {
                while (I = G.stack.pop()) try {
                    if (!I.async && Y === 1) return Y = 0, G.stack.push(I), Promise.resolve().then(W);
                    if (I.dispose) {
                        var J = I.dispose.call(I.value);
                        if (I.async) return Y |= 2, Promise.resolve(J).then(W, function(X) {
                            return F(X), W()
                        })
                    } else Y |= 1
                } catch (X) {
                    F(X)
                }
                if (Y === 1) return G.hasError ? Promise.reject(G.error) : Promise.resolve();
                if (G.hasError) throw G.error
            }
            return W()
        }, QXA = function(G, F) {
            if (typeof G === "string" && /^\.\.?\//.test(G)) return G.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(I, Y, W, J, X) {
                return Y ? F ? ".jsx" : ".js" : W && (!J || !X) ? I : W + J + "." + X.toLowerCase() + "js"
            });
            return G
        }, A("__extends", SJA), A("__assign", jJA), A("__rest", yJA), A("__decorate", kJA), A("__param", _JA), A("__esDecorate", xJA), A("__runInitializers", vJA), A("__propKey", bJA), A("__setFunctionName", fJA), A("__metadata", hJA), A("__awaiter", gJA), A("__generator", uJA), A("__exportStar", mJA), A("__createBinding", aH1), A("__values", nH1), A("__read", po1), A("__spread", dJA), A("__spreadArrays", cJA), A("__spreadArray", lJA), A("__await", $i), A("__asyncGenerator", pJA), A("__asyncDelegator", iJA), A("__asyncValues", nJA), A("__makeTemplateObject", aJA), A("__importStar", sJA), A("__importDefault", rJA), A("__classPrivateFieldGet", oJA), A("__classPrivateFieldSet", tJA), A("__classPrivateFieldIn", eJA), A("__addDisposableResource", AXA), A("__disposeResources", BXA), A("__rewriteRelativeImportExtension", QXA)
    })
});
var FXA = E((DXA) => {
    Object.defineProperty(DXA, "__esModule", {
        value: !0
    });
    DXA.checkUrl = void 0;
    var uGQ = Z9(),
        mGQ = "169.254.170.2",
        dGQ = "169.254.170.23",
        cGQ = "[fd00:ec2::23]",
        lGQ = (A, B) => {
            if (A.protocol === "https:") return;
            if (A.hostname === mGQ || A.hostname === dGQ || A.hostname === cGQ) return;
            if (A.hostname.includes("[")) {
                if (A.hostname === "[::1]" || A.hostname === "[0000:0000:0000:0000:0000:0000:0000:0001]") return
            } else {
                if (A.hostname === "localhost") return;
                let Q = A.hostname.split("."),
                    Z = (D) => {
                        let G = parseInt(D, 10);
                        return 0 <= G && G <= 255
                    };
                if (Q[0] === "127" && Z(Q[1]) && Z(Q[2]) && Z(Q[3]) && Q.length === 4) return
            }
            throw new uGQ.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
                logger: B
            })
        };
    DXA.checkUrl = lGQ
});
var io1 = E((AB5, HXA) => {
    var {
        defineProperty: rH1,
        getOwnPropertyDescriptor: pGQ,
        getOwnPropertyNames: iGQ
    } = Object, nGQ = Object.prototype.hasOwnProperty, oH1 = (A, B) => rH1(A, "name", {
        value: B,
        configurable: !0
    }), aGQ = (A, B) => {
        for (var Q in B) rH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iGQ(B))
                if (!nGQ.call(A, D) && D !== Q) rH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rGQ = (A) => sGQ(rH1({}, "__esModule", {
        value: !0
    }), A), IXA = {};
    aGQ(IXA, {
        AlgorithmId: () => XXA,
        EndpointURLScheme: () => JXA,
        FieldPosition: () => VXA,
        HttpApiKeyAuthLocation: () => WXA,
        HttpAuthLocation: () => YXA,
        IniSectionType: () => KXA,
        RequestHandlerProtocol: () => CXA,
        SMITHY_CONTEXT_KEY: () => BFQ,
        getDefaultClientConfiguration: () => eGQ,
        resolveDefaultRuntimeConfig: () => AFQ
    });
    HXA.exports = rGQ(IXA);
    var YXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(YXA || {}),
        WXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(WXA || {}),
        JXA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(JXA || {}),
        XXA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(XXA || {}),
        oGQ = oH1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        tGQ = oH1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        eGQ = oH1((A) => {
            return oGQ(A)
        }, "getDefaultClientConfiguration"),
        AFQ = oH1((A) => {
            return tGQ(A)
        }, "resolveDefaultRuntimeConfig"),
        VXA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(VXA || {}),
        BFQ = "__smithy_context",
        KXA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(KXA || {}),
        CXA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(CXA || {})
});
var qXA = E((BB5, $XA) => {
    var {
        defineProperty: tH1,
        getOwnPropertyDescriptor: QFQ,
        getOwnPropertyNames: ZFQ
    } = Object, DFQ = Object.prototype.hasOwnProperty, xy = (A, B) => tH1(A, "name", {
        value: B,
        configurable: !0
    }), GFQ = (A, B) => {
        for (var Q in B) tH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, FFQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ZFQ(B))
                if (!DFQ.call(A, D) && D !== Q) tH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = QFQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, IFQ = (A) => FFQ(tH1({}, "__esModule", {
        value: !0
    }), A), zXA = {};
    GFQ(zXA, {
        Field: () => JFQ,
        Fields: () => XFQ,
        HttpRequest: () => VFQ,
        HttpResponse: () => KFQ,
        IHttpRequest: () => EXA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => YFQ,
        isValidHostname: () => wXA,
        resolveHttpHandlerRuntimeConfig: () => WFQ
    });
    $XA.exports = IFQ(zXA);
    var YFQ = xy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        WFQ = xy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        EXA = io1(),
        JFQ = class {
            static {
                xy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = EXA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        XFQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                xy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        VFQ = class A {
            static {
                xy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = UXA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function UXA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    xy(UXA, "cloneQuery");
    var KFQ = class {
        static {
            xy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function wXA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    xy(wXA, "isValidHostname")
});
var uXA = E((GB5, gXA) => {
    var {
        defineProperty: Bz1,
        getOwnPropertyDescriptor: CFQ,
        getOwnPropertyNames: HFQ
    } = Object, zFQ = Object.prototype.hasOwnProperty, j2 = (A, B) => Bz1(A, "name", {
        value: B,
        configurable: !0
    }), EFQ = (A, B) => {
        for (var Q in B) Bz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, UFQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of HFQ(B))
                if (!zFQ.call(A, D) && D !== Q) Bz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = CFQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, wFQ = (A) => UFQ(Bz1({}, "__esModule", {
        value: !0
    }), A), LXA = {};
    EFQ(LXA, {
        Client: () => $FQ,
        Command: () => RXA,
        LazyJsonString: () => kh,
        NoOpLogger: () => zIQ,
        SENSITIVE_STRING: () => NFQ,
        ServiceException: () => ZIQ,
        _json: () => eo1,
        collectBody: () => no1.collectBody,
        convertMap: () => EIQ,
        createAggregatedClient: () => LFQ,
        dateToUtcString: () => yXA,
        decorateServiceException: () => kXA,
        emitWarningIfUnsupportedVersion: () => IIQ,
        expectBoolean: () => RFQ,
        expectByte: () => to1,
        expectFloat32: () => eH1,
        expectInt: () => TFQ,
        expectInt32: () => ro1,
        expectLong: () => a91,
        expectNonNull: () => SFQ,
        expectNumber: () => n91,
        expectObject: () => OXA,
        expectShort: () => oo1,
        expectString: () => jFQ,
        expectUnion: () => yFQ,
        extendedEncodeURIComponent: () => no1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => CIQ,
        getDefaultClientConfiguration: () => VIQ,
        getDefaultExtensionConfiguration: () => xXA,
        getValueFromTextNode: () => vXA,
        handleFloat: () => xFQ,
        isSerializableHeaderValue: () => HIQ,
        limitedParseDouble: () => Qt1,
        limitedParseFloat: () => vFQ,
        limitedParseFloat32: () => bFQ,
        loadConfigsForDefaultMode: () => FIQ,
        logger: () => s91,
        map: () => Dt1,
        parseBoolean: () => MFQ,
        parseEpochTimestamp: () => aFQ,
        parseRfc3339DateTime: () => mFQ,
        parseRfc3339DateTimeWithOffset: () => cFQ,
        parseRfc7231DateTime: () => nFQ,
        quoteHeader: () => fXA,
        resolveDefaultRuntimeConfig: () => KIQ,
        resolvedPath: () => no1.resolvedPath,
        serializeDateTime: () => LIQ,
        serializeFloat: () => NIQ,
        splitEvery: () => hXA,
        splitHeader: () => MIQ,
        strictParseByte: () => jXA,
        strictParseDouble: () => Bt1,
        strictParseFloat: () => kFQ,
        strictParseFloat32: () => TXA,
        strictParseInt: () => fFQ,
        strictParseInt32: () => hFQ,
        strictParseLong: () => SXA,
        strictParseShort: () => qi,
        take: () => UIQ,
        throwDefaultError: () => _XA,
        withBaseException: () => DIQ
    });
    gXA.exports = wFQ(LXA);
    var MXA = Jw(),
        $FQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = MXA.constructStack()
            }
            static {
                j2(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        no1 = T6(),
        so1 = io1(),
        RXA = class {
            constructor() {
                this.middlewareStack = MXA.constructStack()
            }
            static {
                j2(this, "Command")
            }
            static classBuilder() {
                return new qFQ
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [so1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        qFQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                j2(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends RXA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        j2(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        NFQ = "***SensitiveInformation***",
        LFQ = j2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = j2(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        MFQ = j2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        RFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) s91.warn(Az1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") s91.warn(Az1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        n91 = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) s91.warn(Az1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        OFQ = Math.ceil(340282346638528860000000000000000000000),
        eH1 = j2((A) => {
            let B = n91(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > OFQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        a91 = j2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        TFQ = a91,
        ro1 = j2((A) => At1(A, 32), "expectInt32"),
        oo1 = j2((A) => At1(A, 16), "expectShort"),
        to1 = j2((A) => At1(A, 8), "expectByte"),
        At1 = j2((A, B) => {
            let Q = a91(A);
            if (Q !== void 0 && PFQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        PFQ = j2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        SFQ = j2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        OXA = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        jFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return s91.warn(Az1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        yFQ = j2((A) => {
            if (A === null || A === void 0) return;
            let B = OXA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        Bt1 = j2((A) => {
            if (typeof A == "string") return n91(Li(A));
            return n91(A)
        }, "strictParseDouble"),
        kFQ = Bt1,
        TXA = j2((A) => {
            if (typeof A == "string") return eH1(Li(A));
            return eH1(A)
        }, "strictParseFloat32"),
        _FQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        Li = j2((A) => {
            let B = A.match(_FQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        Qt1 = j2((A) => {
            if (typeof A == "string") return PXA(A);
            return n91(A)
        }, "limitedParseDouble"),
        xFQ = Qt1,
        vFQ = Qt1,
        bFQ = j2((A) => {
            if (typeof A == "string") return PXA(A);
            return eH1(A)
        }, "limitedParseFloat32"),
        PXA = j2((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw new Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        SXA = j2((A) => {
            if (typeof A === "string") return a91(Li(A));
            return a91(A)
        }, "strictParseLong"),
        fFQ = SXA,
        hFQ = j2((A) => {
            if (typeof A === "string") return ro1(Li(A));
            return ro1(A)
        }, "strictParseInt32"),
        qi = j2((A) => {
            if (typeof A === "string") return oo1(Li(A));
            return oo1(A)
        }, "strictParseShort"),
        jXA = j2((A) => {
            if (typeof A === "string") return to1(Li(A));
            return to1(A)
        }, "strictParseByte"),
        Az1 = j2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        s91 = {
            warn: console.warn
        },
        gFQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        Zt1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function yXA(A) {
        let B = A.getUTCFullYear(),
            Q = A.getUTCMonth(),
            Z = A.getUTCDay(),
            D = A.getUTCDate(),
            G = A.getUTCHours(),
            F = A.getUTCMinutes(),
            I = A.getUTCSeconds(),
            Y = D < 10 ? `0${D}` : `${D}`,
            W = G < 10 ? `0${G}` : `${G}`,
            J = F < 10 ? `0${F}` : `${F}`,
            X = I < 10 ? `0${I}` : `${I}`;
        return `${gFQ[Z]}, ${Y} ${Zt1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    j2(yXA, "dateToUtcString");
    var uFQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        mFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = uFQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = qi(Ni(Z)), X = yN(D, "month", 1, 12), V = yN(G, "day", 1, 31);
            return i91(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        dFQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        cFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = dFQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = qi(Ni(Z)), V = yN(D, "month", 1, 12), K = yN(G, "day", 1, 31), C = i91(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - QIQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        lFQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        pFQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        iFQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        nFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = lFQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return i91(qi(Ni(G)), ao1(D), yN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = pFQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return oFQ(i91(sFQ(G), ao1(D), yN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = iFQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return i91(qi(Ni(W)), ao1(Z), yN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        aFQ = j2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = Bt1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        i91 = j2((A, B, Q, Z) => {
            let D = B - 1;
            return eFQ(A, D, Q), new Date(Date.UTC(A, D, Q, yN(Z.hours, "hour", 0, 23), yN(Z.minutes, "minute", 0, 59), yN(Z.seconds, "seconds", 0, 60), BIQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        sFQ = j2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + qi(Ni(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        rFQ = 1576800000000,
        oFQ = j2((A) => {
            if (A.getTime() - new Date().getTime() > rFQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        ao1 = j2((A) => {
            let B = Zt1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        tFQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        eFQ = j2((A, B, Q) => {
            let Z = tFQ[B];
            if (B === 1 && AIQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${Zt1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        AIQ = j2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        yN = j2((A, B, Q, Z) => {
            let D = jXA(Ni(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        BIQ = j2((A) => {
            if (A === null || A === void 0) return 0;
            return TXA("0." + A) * 1000
        }, "parseMilliseconds"),
        QIQ = j2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        Ni = j2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        ZIQ = class A extends Error {
            static {
                j2(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        kXA = j2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        _XA = j2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = GIQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw kXA(F, B)
        }, "throwDefaultError"),
        DIQ = j2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                _XA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        GIQ = j2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        FIQ = j2((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        NXA = !1,
        IIQ = j2((A) => {
            if (A && !NXA && parseInt(A.substring(1, A.indexOf("."))) < 16) NXA = !0
        }, "emitWarningIfUnsupportedVersion"),
        YIQ = j2((A) => {
            let B = [];
            for (let Q in so1.AlgorithmId) {
                let Z = so1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        WIQ = j2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        JIQ = j2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        XIQ = j2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        xXA = j2((A) => {
            return Object.assign(YIQ(A), JIQ(A))
        }, "getDefaultExtensionConfiguration"),
        VIQ = xXA,
        KIQ = j2((A) => {
            return Object.assign(WIQ(A), XIQ(A))
        }, "resolveDefaultRuntimeConfig"),
        CIQ = j2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        vXA = j2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = vXA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        HIQ = j2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        kh = j2(function A(B) {
            return Object.assign(new String(B), {
                deserializeJSON() {
                    return JSON.parse(String(B))
                },
                toString() {
                    return String(B)
                },
                toJSON() {
                    return String(B)
                }
            })
        }, "LazyJsonString");
    kh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof kh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return kh(String(A));
        return kh(JSON.stringify(A))
    };
    kh.fromObject = kh.from;
    var zIQ = class {
        static {
            j2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Dt1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, wIQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            bXA(Z, null, G, F)
        }
        return Z
    }
    j2(Dt1, "map");
    var EIQ = j2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        UIQ = j2((A, B) => {
            let Q = {};
            for (let Z in B) bXA(Q, A, B, Z);
            return Q
        }, "take"),
        wIQ = j2((A, B, Q) => {
            return Dt1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        bXA = j2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = $IQ, Y = qIQ, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        $IQ = j2((A) => A != null, "nonNullish"),
        qIQ = j2((A) => A, "pass");

    function fXA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    j2(fXA, "quoteHeader");
    var NIQ = j2((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        LIQ = j2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        eo1 = j2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(eo1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = eo1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function hXA(A, B, Q) {
        if (Q <= 0 || !Number.isInteger(Q)) throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
        let Z = A.split(B);
        if (Q === 1) return Z;
        let D = [],
            G = "";
        for (let F = 0; F < Z.length; F++) {
            if (G === "") G = Z[F];
            else G += B + Z[F];
            if ((F + 1) % Q === 0) D.push(G), G = ""
        }
        if (G !== "") D.push(G);
        return D
    }
    j2(hXA, "splitEvery");
    var MIQ = j2((A) => {
        let B = A.length,
            Q = [],
            Z = !1,
            D = void 0,
            G = 0;
        for (let F = 0; F < B; ++F) {
            let I = A[F];
            switch (I) {
                case '"':
                    if (D !== "\\") Z = !Z;
                    break;
                case ",":
                    if (!Z) Q.push(A.slice(G, F)), G = F + 1;
                    break;
                default:
            }
            D = I
        }
        return Q.push(A.slice(G)), Q.map((F) => {
            F = F.trim();
            let I = F.length;
            if (I < 2) return F;
            if (F[0] === '"' && F[I - 1] === '"') F = F.slice(1, I - 1);
            return F.replace(/\\"/g, '"')
        })
    }, "splitHeader")
});
var cXA = E((mXA) => {
    Object.defineProperty(mXA, "__esModule", {
        value: !0
    });
    mXA.getCredentials = mXA.createGetRequest = void 0;
    var Gt1 = Z9(),
        RIQ = qXA(),
        OIQ = uXA(),
        TIQ = wy();

    function PIQ(A) {
        return new RIQ.HttpRequest({
            protocol: A.protocol,
            hostname: A.hostname,
            port: Number(A.port),
            path: A.pathname,
            query: Array.from(A.searchParams.entries()).reduce((B, [Q, Z]) => {
                return B[Q] = Z, B
            }, {}),
            fragment: A.hash
        })
    }
    mXA.createGetRequest = PIQ;
    async function SIQ(A, B) {
        let Z = await TIQ.sdkStreamMixin(A.body).transformToString();
        if (A.statusCode === 200) {
            let D = JSON.parse(Z);
            if (typeof D.AccessKeyId !== "string" || typeof D.SecretAccessKey !== "string" || typeof D.Token !== "string" || typeof D.Expiration !== "string") throw new Gt1.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
                logger: B
            });
            return {
                accessKeyId: D.AccessKeyId,
                secretAccessKey: D.SecretAccessKey,
                sessionToken: D.Token,
                expiration: OIQ.parseRfc3339DateTime(D.Expiration)
            }
        }
        if (A.statusCode >= 400 && A.statusCode < 500) {
            let D = {};
            try {
                D = JSON.parse(Z)
            } catch (G) {}
            throw Object.assign(new Gt1.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
                logger: B
            }), {
                Code: D.Code,
                Message: D.Message
            })
        }
        throw new Gt1.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
            logger: B
        })
    }
    mXA.getCredentials = SIQ
});
var iXA = E((lXA) => {
    Object.defineProperty(lXA, "__esModule", {
        value: !0
    });
    lXA.retryWrapper = void 0;
    var yIQ = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    lXA.retryWrapper = yIQ
});
var oXA = E((sXA) => {
    Object.defineProperty(sXA, "__esModule", {
        value: !0
    });
    sXA.fromHttp = void 0;
    var kIQ = ZXA(),
        _IQ = jN(),
        xIQ = _3(),
        nXA = Z9(),
        vIQ = kIQ.__importDefault(W1("fs/promises")),
        bIQ = FXA(),
        aXA = cXA(),
        fIQ = iXA(),
        hIQ = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        gIQ = "http://169.254.170.2",
        uIQ = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        mIQ = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        dIQ = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        cIQ = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[hIQ],
                Z = A.awsContainerCredentialsFullUri ?? process.env[uIQ],
                D = A.awsContainerAuthorizationToken ?? process.env[dIQ],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[mIQ],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${gIQ}${Q}`;
            else throw new nXA.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            bIQ.checkUrl(I, A.logger);
            let Y = new xIQ.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return fIQ.retryWrapper(async () => {
                let W = aXA.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await vIQ.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return aXA.getCredentials(J.response).then((X) => _IQ.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new nXA.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    sXA.fromHttp = cIQ
});
var It1 = E((Ft1) => {
    Object.defineProperty(Ft1, "__esModule", {
        value: !0
    });
    Ft1.fromHttp = void 0;
    var lIQ = oXA();
    Object.defineProperty(Ft1, "fromHttp", {
        enumerable: !0,
        get: function() {
            return lIQ.fromHttp
        }
    })
});
var IVA = E((HB5, FVA) => {
    var {
        defineProperty: Qz1,
        getOwnPropertyDescriptor: iIQ,
        getOwnPropertyNames: nIQ
    } = Object, aIQ = Object.prototype.hasOwnProperty, Zz1 = (A, B) => Qz1(A, "name", {
        value: B,
        configurable: !0
    }), sIQ = (A, B) => {
        for (var Q in B) Qz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rIQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nIQ(B))
                if (!aIQ.call(A, D) && D !== Q) Qz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iIQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, oIQ = (A) => rIQ(Qz1({}, "__esModule", {
        value: !0
    }), A), tXA = {};
    sIQ(tXA, {
        AlgorithmId: () => QVA,
        EndpointURLScheme: () => BVA,
        FieldPosition: () => ZVA,
        HttpApiKeyAuthLocation: () => AVA,
        HttpAuthLocation: () => eXA,
        IniSectionType: () => DVA,
        RequestHandlerProtocol: () => GVA,
        SMITHY_CONTEXT_KEY: () => QYQ,
        getDefaultClientConfiguration: () => AYQ,
        resolveDefaultRuntimeConfig: () => BYQ
    });
    FVA.exports = oIQ(tXA);
    var eXA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(eXA || {}),
        AVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(AVA || {}),
        BVA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(BVA || {}),
        QVA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(QVA || {}),
        tIQ = Zz1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        eIQ = Zz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        AYQ = Zz1((A) => {
            return tIQ(A)
        }, "getDefaultClientConfiguration"),
        BYQ = Zz1((A) => {
            return eIQ(A)
        }, "resolveDefaultRuntimeConfig"),
        ZVA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(ZVA || {}),
        QYQ = "__smithy_context",
        DVA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(DVA || {}),
        GVA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(GVA || {})
});
var KVA = E((zB5, VVA) => {
    var {
        defineProperty: Dz1,
        getOwnPropertyDescriptor: ZYQ,
        getOwnPropertyNames: DYQ
    } = Object, GYQ = Object.prototype.hasOwnProperty, vy = (A, B) => Dz1(A, "name", {
        value: B,
        configurable: !0
    }), FYQ = (A, B) => {
        for (var Q in B) Dz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, IYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of DYQ(B))
                if (!GYQ.call(A, D) && D !== Q) Dz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ZYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, YYQ = (A) => IYQ(Dz1({}, "__esModule", {
        value: !0
    }), A), YVA = {};
    FYQ(YVA, {
        Field: () => XYQ,
        Fields: () => VYQ,
        HttpRequest: () => KYQ,
        HttpResponse: () => CYQ,
        IHttpRequest: () => WVA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => WYQ,
        isValidHostname: () => XVA,
        resolveHttpHandlerRuntimeConfig: () => JYQ
    });
    VVA.exports = YYQ(YVA);
    var WYQ = vy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        JYQ = vy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        WVA = IVA(),
        XYQ = class {
            static {
                vy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = WVA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        VYQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                vy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        KYQ = class A {
            static {
                vy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = JVA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function JVA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    vy(JVA, "cloneQuery");
    var CYQ = class {
        static {
            vy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function XVA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    vy(XVA, "isValidHostname")
});
var r91 = E(($B5, UVA) => {
    var {
        defineProperty: Fz1,
        getOwnPropertyDescriptor: HYQ,
        getOwnPropertyNames: zYQ
    } = Object, EYQ = Object.prototype.hasOwnProperty, Gz1 = (A, B) => Fz1(A, "name", {
        value: B,
        configurable: !0
    }), UYQ = (A, B) => {
        for (var Q in B) Fz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zYQ(B))
                if (!EYQ.call(A, D) && D !== Q) Fz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = HYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, $YQ = (A) => wYQ(Fz1({}, "__esModule", {
        value: !0
    }), A), CVA = {};
    UYQ(CVA, {
        getHostHeaderPlugin: () => NYQ,
        hostHeaderMiddleware: () => zVA,
        hostHeaderMiddlewareOptions: () => EVA,
        resolveHostHeaderConfig: () => HVA
    });
    UVA.exports = $YQ(CVA);
    var qYQ = KVA();

    function HVA(A) {
        return A
    }
    Gz1(HVA, "resolveHostHeaderConfig");
    var zVA = Gz1((A) => (B) => async (Q) => {
            if (!qYQ.HttpRequest.isInstance(Q.request)) return B(Q);
            let {
                request: Z
            } = Q, {
                handlerProtocol: D = ""
            } = A.requestHandler.metadata || {};
            if (D.indexOf("h2") >= 0 && !Z.headers[":authority"]) delete Z.headers.host, Z.headers[":authority"] = Z.hostname + (Z.port ? ":" + Z.port : "");
            else if (!Z.headers.host) {
                let G = Z.hostname;
                if (Z.port != null) G += `:${Z.port}`;
                Z.headers.host = G
            }
            return B(Q)
        }, "hostHeaderMiddleware"),
        EVA = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        NYQ = Gz1((A) => ({
            applyToStack: Gz1((B) => {
                B.add(zVA(A), EVA)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});
var o91 = E((qB5, NVA) => {
    var {
        defineProperty: Iz1,
        getOwnPropertyDescriptor: LYQ,
        getOwnPropertyNames: MYQ
    } = Object, RYQ = Object.prototype.hasOwnProperty, Yt1 = (A, B) => Iz1(A, "name", {
        value: B,
        configurable: !0
    }), OYQ = (A, B) => {
        for (var Q in B) Iz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MYQ(B))
                if (!RYQ.call(A, D) && D !== Q) Iz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PYQ = (A) => TYQ(Iz1({}, "__esModule", {
        value: !0
    }), A), wVA = {};
    OYQ(wVA, {
        getLoggerPlugin: () => SYQ,
        loggerMiddleware: () => $VA,
        loggerMiddlewareOptions: () => qVA
    });
    NVA.exports = PYQ(wVA);
    var $VA = Yt1(() => (A, B) => async (Q) => {
            try {
                let Z = await A(Q),
                    {
                        clientName: D,
                        commandName: G,
                        logger: F,
                        dynamoDbDocumentClientOptions: I = {}
                    } = B,
                    {
                        overrideInputFilterSensitiveLog: Y,
                        overrideOutputFilterSensitiveLog: W
                    } = I,
                    J = Y ?? B.inputFilterSensitiveLog,
                    X = W ?? B.outputFilterSensitiveLog,
                    {
                        $metadata: V,
                        ...K
                    } = Z.output;
                return F?.info?.({
                    clientName: D,
                    commandName: G,
                    input: J(Q.input),
                    output: X(K),
                    metadata: V
                }), Z
            } catch (Z) {
                let {
                    clientName: D,
                    commandName: G,
                    logger: F,
                    dynamoDbDocumentClientOptions: I = {}
                } = B, {
                    overrideInputFilterSensitiveLog: Y
                } = I, W = Y ?? B.inputFilterSensitiveLog;
                throw F?.error?.({
                    clientName: D,
                    commandName: G,
                    input: W(Q.input),
                    error: Z,
                    metadata: Z.$metadata
                }), Z
            }
        }, "loggerMiddleware"),
        qVA = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        SYQ = Yt1((A) => ({
            applyToStack: Yt1((B) => {
                B.add($VA(), qVA)
            }, "applyToStack")
        }), "getLoggerPlugin")
});
var kVA = E((NB5, yVA) => {
    var {
        defineProperty: Yz1,
        getOwnPropertyDescriptor: jYQ,
        getOwnPropertyNames: yYQ
    } = Object, kYQ = Object.prototype.hasOwnProperty, Wz1 = (A, B) => Yz1(A, "name", {
        value: B,
        configurable: !0
    }), _YQ = (A, B) => {
        for (var Q in B) Yz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yYQ(B))
                if (!kYQ.call(A, D) && D !== Q) Yz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, vYQ = (A) => xYQ(Yz1({}, "__esModule", {
        value: !0
    }), A), LVA = {};
    _YQ(LVA, {
        AlgorithmId: () => TVA,
        EndpointURLScheme: () => OVA,
        FieldPosition: () => PVA,
        HttpApiKeyAuthLocation: () => RVA,
        HttpAuthLocation: () => MVA,
        IniSectionType: () => SVA,
        RequestHandlerProtocol: () => jVA,
        SMITHY_CONTEXT_KEY: () => uYQ,
        getDefaultClientConfiguration: () => hYQ,
        resolveDefaultRuntimeConfig: () => gYQ
    });
    yVA.exports = vYQ(LVA);
    var MVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(MVA || {}),
        RVA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(RVA || {}),
        OVA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(OVA || {}),
        TVA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(TVA || {}),
        bYQ = Wz1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        fYQ = Wz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        hYQ = Wz1((A) => {
            return bYQ(A)
        }, "getDefaultClientConfiguration"),
        gYQ = Wz1((A) => {
            return fYQ(A)
        }, "resolveDefaultRuntimeConfig"),
        PVA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(PVA || {}),
        uYQ = "__smithy_context",
        SVA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(SVA || {}),
        jVA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(jVA || {})
});
var hVA = E((LB5, fVA) => {
    var {
        defineProperty: Jz1,
        getOwnPropertyDescriptor: mYQ,
        getOwnPropertyNames: dYQ
    } = Object, cYQ = Object.prototype.hasOwnProperty, by = (A, B) => Jz1(A, "name", {
        value: B,
        configurable: !0
    }), lYQ = (A, B) => {
        for (var Q in B) Jz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dYQ(B))
                if (!cYQ.call(A, D) && D !== Q) Jz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, iYQ = (A) => pYQ(Jz1({}, "__esModule", {
        value: !0
    }), A), _VA = {};
    lYQ(_VA, {
        Field: () => sYQ,
        Fields: () => rYQ,
        HttpRequest: () => oYQ,
        HttpResponse: () => tYQ,
        IHttpRequest: () => xVA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => nYQ,
        isValidHostname: () => bVA,
        resolveHttpHandlerRuntimeConfig: () => aYQ
    });
    fVA.exports = iYQ(_VA);
    var nYQ = by((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        aYQ = by((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        xVA = kVA(),
        sYQ = class {
            static {
                by(this, "Field")
            }
            constructor({
                name: A,
                kind: B = xVA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        rYQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                by(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        oYQ = class A {
            static {
                by(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = vVA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function vVA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    by(vVA, "cloneQuery");
    var tYQ = class {
        static {
            by(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function bVA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    by(bVA, "isValidHostname")
});
var t91 = E((TB5, dVA) => {
    var {
        defineProperty: Vz1,
        getOwnPropertyDescriptor: eYQ,
        getOwnPropertyNames: AWQ
    } = Object, BWQ = Object.prototype.hasOwnProperty, Xz1 = (A, B) => Vz1(A, "name", {
        value: B,
        configurable: !0
    }), QWQ = (A, B) => {
        for (var Q in B) Vz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ZWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of AWQ(B))
                if (!BWQ.call(A, D) && D !== Q) Vz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = eYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, DWQ = (A) => ZWQ(Vz1({}, "__esModule", {
        value: !0
    }), A), gVA = {};
    QWQ(gVA, {
        addRecursionDetectionMiddlewareOptions: () => mVA,
        getRecursionDetectionPlugin: () => YWQ,
        recursionDetectionMiddleware: () => uVA
    });
    dVA.exports = DWQ(gVA);
    var GWQ = hVA(),
        Wt1 = "X-Amzn-Trace-Id",
        FWQ = "AWS_LAMBDA_FUNCTION_NAME",
        IWQ = "_X_AMZN_TRACE_ID",
        uVA = Xz1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!GWQ.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === Wt1.toLowerCase()) ?? Wt1;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[FWQ],
                F = process.env[IWQ],
                I = Xz1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[Wt1] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        mVA = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        YWQ = Xz1((A) => ({
            applyToStack: Xz1((B) => {
                B.add(uVA(A), mVA)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});
var Ri = E((PB5, tVA) => {
    var {
        defineProperty: Kz1,
        getOwnPropertyDescriptor: WWQ,
        getOwnPropertyNames: JWQ
    } = Object, XWQ = Object.prototype.hasOwnProperty, Mi = (A, B) => Kz1(A, "name", {
        value: B,
        configurable: !0
    }), VWQ = (A, B) => {
        for (var Q in B) Kz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, KWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of JWQ(B))
                if (!XWQ.call(A, D) && D !== Q) Kz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = WWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, CWQ = (A) => KWQ(Kz1({}, "__esModule", {
        value: !0
    }), A), lVA = {};
    VWQ(lVA, {
        ConditionObject: () => e3.ConditionObject,
        DeprecatedObject: () => e3.DeprecatedObject,
        EndpointError: () => e3.EndpointError,
        EndpointObject: () => e3.EndpointObject,
        EndpointObjectHeaders: () => e3.EndpointObjectHeaders,
        EndpointObjectProperties: () => e3.EndpointObjectProperties,
        EndpointParams: () => e3.EndpointParams,
        EndpointResolverOptions: () => e3.EndpointResolverOptions,
        EndpointRuleObject: () => e3.EndpointRuleObject,
        ErrorRuleObject: () => e3.ErrorRuleObject,
        EvaluateOptions: () => e3.EvaluateOptions,
        Expression: () => e3.Expression,
        FunctionArgv: () => e3.FunctionArgv,
        FunctionObject: () => e3.FunctionObject,
        FunctionReturn: () => e3.FunctionReturn,
        ParameterObject: () => e3.ParameterObject,
        ReferenceObject: () => e3.ReferenceObject,
        ReferenceRecord: () => e3.ReferenceRecord,
        RuleSetObject: () => e3.RuleSetObject,
        RuleSetRules: () => e3.RuleSetRules,
        TreeRuleObject: () => e3.TreeRuleObject,
        awsEndpointFunctions: () => oVA,
        getUserAgentPrefix: () => UWQ,
        isIpAddress: () => e3.isIpAddress,
        partition: () => sVA,
        resolveEndpoint: () => e3.resolveEndpoint,
        setPartitionInfo: () => rVA,
        useDefaultPartitionInfo: () => EWQ
    });
    tVA.exports = CWQ(lVA);
    var e3 = O7(),
        pVA = Mi((A, B = !1) => {
            if (B) {
                for (let Q of A.split("."))
                    if (!pVA(Q)) return !1;
                return !0
            }
            if (!e3.isValidHostLabel(A)) return !1;
            if (A.length < 3 || A.length > 63) return !1;
            if (A !== A.toLowerCase()) return !1;
            if (e3.isIpAddress(A)) return !1;
            return !0
        }, "isVirtualHostableS3Bucket"),
        cVA = ":",
        HWQ = "/",
        zWQ = Mi((A) => {
            let B = A.split(cVA);
            if (B.length < 6) return null;
            let [Q, Z, D, G, F, ...I] = B;
            if (Q !== "arn" || Z === "" || D === "" || I.join(cVA) === "") return null;
            let Y = I.map((W) => W.split(HWQ)).flat();
            return {
                partition: Z,
                service: D,
                region: G,
                accountId: F,
                resourceId: Y
            }
        }, "parseArn"),
        iVA = {
            partitions: [{
                id: "aws",
                outputs: {
                    dnsSuffix: "amazonaws.com",
                    dualStackDnsSuffix: "api.aws",
                    implicitGlobalRegion: "us-east-1",
                    name: "aws",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$",
                regions: {
                    "af-south-1": {
                        description: "Africa (Cape Town)"
                    },
                    "ap-east-1": {
                        description: "Asia Pacific (Hong Kong)"
                    },
                    "ap-northeast-1": {
                        description: "Asia Pacific (Tokyo)"
                    },
                    "ap-northeast-2": {
                        description: "Asia Pacific (Seoul)"
                    },
                    "ap-northeast-3": {
                        description: "Asia Pacific (Osaka)"
                    },
                    "ap-south-1": {
                        description: "Asia Pacific (Mumbai)"
                    },
                    "ap-south-2": {
                        description: "Asia Pacific (Hyderabad)"
                    },
                    "ap-southeast-1": {
                        description: "Asia Pacific (Singapore)"
                    },
                    "ap-southeast-2": {
                        description: "Asia Pacific (Sydney)"
                    },
                    "ap-southeast-3": {
                        description: "Asia Pacific (Jakarta)"
                    },
                    "ap-southeast-4": {
                        description: "Asia Pacific (Melbourne)"
                    },
                    "ap-southeast-5": {
                        description: "Asia Pacific (Malaysia)"
                    },
                    "ap-southeast-7": {
                        description: "Asia Pacific (Thailand)"
                    },
                    "aws-global": {
                        description: "AWS Standard global region"
                    },
                    "ca-central-1": {
                        description: "Canada (Central)"
                    },
                    "ca-west-1": {
                        description: "Canada West (Calgary)"
                    },
                    "eu-central-1": {
                        description: "Europe (Frankfurt)"
                    },
                    "eu-central-2": {
                        description: "Europe (Zurich)"
                    },
                    "eu-north-1": {
                        description: "Europe (Stockholm)"
                    },
                    "eu-south-1": {
                        description: "Europe (Milan)"
                    },
                    "eu-south-2": {
                        description: "Europe (Spain)"
                    },
                    "eu-west-1": {
                        description: "Europe (Ireland)"
                    },
                    "eu-west-2": {
                        description: "Europe (London)"
                    },
                    "eu-west-3": {
                        description: "Europe (Paris)"
                    },
                    "il-central-1": {
                        description: "Israel (Tel Aviv)"
                    },
                    "me-central-1": {
                        description: "Middle East (UAE)"
                    },
                    "me-south-1": {
                        description: "Middle East (Bahrain)"
                    },
                    "mx-central-1": {
                        description: "Mexico (Central)"
                    },
                    "sa-east-1": {
                        description: "South America (Sao Paulo)"
                    },
                    "us-east-1": {
                        description: "US East (N. Virginia)"
                    },
                    "us-east-2": {
                        description: "US East (Ohio)"
                    },
                    "us-west-1": {
                        description: "US West (N. California)"
                    },
                    "us-west-2": {
                        description: "US West (Oregon)"
                    }
                }
            }, {
                id: "aws-cn",
                outputs: {
                    dnsSuffix: "amazonaws.com.cn",
                    dualStackDnsSuffix: "api.amazonwebservices.com.cn",
                    implicitGlobalRegion: "cn-northwest-1",
                    name: "aws-cn",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^cn\\-\\w+\\-\\d+$",
                regions: {
                    "aws-cn-global": {
                        description: "AWS China global region"
                    },
                    "cn-north-1": {
                        description: "China (Beijing)"
                    },
                    "cn-northwest-1": {
                        description: "China (Ningxia)"
                    }
                }
            }, {
                id: "aws-us-gov",
                outputs: {
                    dnsSuffix: "amazonaws.com",
                    dualStackDnsSuffix: "api.aws",
                    implicitGlobalRegion: "us-gov-west-1",
                    name: "aws-us-gov",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-gov\\-\\w+\\-\\d+$",
                regions: {
                    "aws-us-gov-global": {
                        description: "AWS GovCloud (US) global region"
                    },
                    "us-gov-east-1": {
                        description: "AWS GovCloud (US-East)"
                    },
                    "us-gov-west-1": {
                        description: "AWS GovCloud (US-West)"
                    }
                }
            }, {
                id: "aws-iso",
                outputs: {
                    dnsSuffix: "c2s.ic.gov",
                    dualStackDnsSuffix: "c2s.ic.gov",
                    implicitGlobalRegion: "us-iso-east-1",
                    name: "aws-iso",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-iso\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-global": {
                        description: "AWS ISO (US) global region"
                    },
                    "us-iso-east-1": {
                        description: "US ISO East"
                    },
                    "us-iso-west-1": {
                        description: "US ISO WEST"
                    }
                }
            }, {
                id: "aws-iso-b",
                outputs: {
                    dnsSuffix: "sc2s.sgov.gov",
                    dualStackDnsSuffix: "sc2s.sgov.gov",
                    implicitGlobalRegion: "us-isob-east-1",
                    name: "aws-iso-b",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-isob\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-b-global": {
                        description: "AWS ISOB (US) global region"
                    },
                    "us-isob-east-1": {
                        description: "US ISOB East (Ohio)"
                    }
                }
            }, {
                id: "aws-iso-e",
                outputs: {
                    dnsSuffix: "cloud.adc-e.uk",
                    dualStackDnsSuffix: "cloud.adc-e.uk",
                    implicitGlobalRegion: "eu-isoe-west-1",
                    name: "aws-iso-e",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^eu\\-isoe\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-e-global": {
                        description: "AWS ISOE (Europe) global region"
                    },
                    "eu-isoe-west-1": {
                        description: "EU ISOE West"
                    }
                }
            }, {
                id: "aws-iso-f",
                outputs: {
                    dnsSuffix: "csp.hci.ic.gov",
                    dualStackDnsSuffix: "csp.hci.ic.gov",
                    implicitGlobalRegion: "us-isof-south-1",
                    name: "aws-iso-f",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-isof\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-f-global": {
                        description: "AWS ISOF global region"
                    },
                    "us-isof-east-1": {
                        description: "US ISOF EAST"
                    },
                    "us-isof-south-1": {
                        description: "US ISOF SOUTH"
                    }
                }
            }, {
                id: "aws-eusc",
                outputs: {
                    dnsSuffix: "amazonaws.eu",
                    dualStackDnsSuffix: "amazonaws.eu",
                    implicitGlobalRegion: "eusc-de-east-1",
                    name: "aws-eusc",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^eusc\\-(de)\\-\\w+\\-\\d+$",
                regions: {
                    "eusc-de-east-1": {
                        description: "EU (Germany)"
                    }
                }
            }],
            version: "1.1"
        },
        nVA = iVA,
        aVA = "",
        sVA = Mi((A) => {
            let {
                partitions: B
            } = nVA;
            for (let Z of B) {
                let {
                    regions: D,
                    outputs: G
                } = Z;
                for (let [F, I] of Object.entries(D))
                    if (F === A) return {
                        ...G,
                        ...I
                    }
            }
            for (let Z of B) {
                let {
                    regionRegex: D,
                    outputs: G
                } = Z;
                if (new RegExp(D).test(A)) return {
                    ...G
                }
            }
            let Q = B.find((Z) => Z.id === "aws");
            if (!Q) throw new Error("Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.");
            return {
                ...Q.outputs
            }
        }, "partition"),
        rVA = Mi((A, B = "") => {
            nVA = A, aVA = B
        }, "setPartitionInfo"),
        EWQ = Mi(() => {
            rVA(iVA, "")
        }, "useDefaultPartitionInfo"),
        UWQ = Mi(() => aVA, "getUserAgentPrefix"),
        oVA = {
            isVirtualHostableS3Bucket: pVA,
            parseArn: zWQ,
            partition: sVA
        };
    e3.customEndpointFunctions.aws = oVA
});
var YKA = E((SB5, IKA) => {
    var {
        defineProperty: Cz1,
        getOwnPropertyDescriptor: wWQ,
        getOwnPropertyNames: $WQ
    } = Object, qWQ = Object.prototype.hasOwnProperty, Hz1 = (A, B) => Cz1(A, "name", {
        value: B,
        configurable: !0
    }), NWQ = (A, B) => {
        for (var Q in B) Cz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $WQ(B))
                if (!qWQ.call(A, D) && D !== Q) Cz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MWQ = (A) => LWQ(Cz1({}, "__esModule", {
        value: !0
    }), A), eVA = {};
    NWQ(eVA, {
        AlgorithmId: () => ZKA,
        EndpointURLScheme: () => QKA,
        FieldPosition: () => DKA,
        HttpApiKeyAuthLocation: () => BKA,
        HttpAuthLocation: () => AKA,
        IniSectionType: () => GKA,
        RequestHandlerProtocol: () => FKA,
        SMITHY_CONTEXT_KEY: () => SWQ,
        getDefaultClientConfiguration: () => TWQ,
        resolveDefaultRuntimeConfig: () => PWQ
    });
    IKA.exports = MWQ(eVA);
    var AKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(AKA || {}),
        BKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(BKA || {}),
        QKA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(QKA || {}),
        ZKA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(ZKA || {}),
        RWQ = Hz1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        OWQ = Hz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        TWQ = Hz1((A) => {
            return RWQ(A)
        }, "getDefaultClientConfiguration"),
        PWQ = Hz1((A) => {
            return OWQ(A)
        }, "resolveDefaultRuntimeConfig"),
        DKA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(DKA || {}),
        SWQ = "__smithy_context",
        GKA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(GKA || {}),
        FKA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(FKA || {})
});
var CKA = E((jB5, KKA) => {
    var {
        defineProperty: zz1,
        getOwnPropertyDescriptor: jWQ,
        getOwnPropertyNames: yWQ
    } = Object, kWQ = Object.prototype.hasOwnProperty, fy = (A, B) => zz1(A, "name", {
        value: B,
        configurable: !0
    }), _WQ = (A, B) => {
        for (var Q in B) zz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yWQ(B))
                if (!kWQ.call(A, D) && D !== Q) zz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, vWQ = (A) => xWQ(zz1({}, "__esModule", {
        value: !0
    }), A), WKA = {};
    _WQ(WKA, {
        Field: () => hWQ,
        Fields: () => gWQ,
        HttpRequest: () => uWQ,
        HttpResponse: () => mWQ,
        IHttpRequest: () => JKA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => bWQ,
        isValidHostname: () => VKA,
        resolveHttpHandlerRuntimeConfig: () => fWQ
    });
    KKA.exports = vWQ(WKA);
    var bWQ = fy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        fWQ = fy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        JKA = YKA(),
        hWQ = class {
            static {
                fy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = JKA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        gWQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                fy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        uWQ = class A {
            static {
                fy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = XKA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function XKA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    fy(XKA, "cloneQuery");
    var mWQ = class {
        static {
            fy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function VKA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    fy(VKA, "isValidHostname")
});
var cKA = E((xB5, wz1) => {
    var HKA, zKA, EKA, UKA, wKA, $KA, qKA, NKA, LKA, MKA, RKA, OKA, TKA, Ez1, Jt1, PKA, SKA, jKA, Oi, yKA, kKA, _KA, xKA, vKA, bKA, fKA, hKA, gKA, Uz1, uKA, mKA, dKA;
    (function(A) {
        var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(Z) {
            A(Q(B, Q(Z)))
        });
        else if (typeof wz1 === "object" && typeof xB5 === "object") A(Q(B, Q(xB5)));
        else A(Q(B));

        function Q(Z, D) {
            if (Z !== B)
                if (typeof Object.create === "function") Object.defineProperty(Z, "__esModule", {
                    value: !0
                });
                else Z.__esModule = !0;
            return function(G, F) {
                return Z[G] = D ? D(G, F) : F
            }
        }
    })(function(A) {
        var B = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(G, F) {
            G.__proto__ = F
        } || function(G, F) {
            for (var I in F)
                if (Object.prototype.hasOwnProperty.call(F, I)) G[I] = F[I]
        };
        HKA = function(G, F) {
            if (typeof F !== "function" && F !== null) throw new TypeError("Class extends value " + String(F) + " is not a constructor or null");
            B(G, F);

            function I() {
                this.constructor = G
            }
            G.prototype = F === null ? Object.create(F) : (I.prototype = F.prototype, new I)
        }, zKA = Object.assign || function(G) {
            for (var F, I = 1, Y = arguments.length; I < Y; I++) {
                F = arguments[I];
                for (var W in F)
                    if (Object.prototype.hasOwnProperty.call(F, W)) G[W] = F[W]
            }
            return G
        }, EKA = function(G, F) {
            var I = {};
            for (var Y in G)
                if (Object.prototype.hasOwnProperty.call(G, Y) && F.indexOf(Y) < 0) I[Y] = G[Y];
            if (G != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var W = 0, Y = Object.getOwnPropertySymbols(G); W < Y.length; W++)
                    if (F.indexOf(Y[W]) < 0 && Object.prototype.propertyIsEnumerable.call(G, Y[W])) I[Y[W]] = G[Y[W]]
            }
            return I
        }, UKA = function(G, F, I, Y) {
            var W = arguments.length,
                J = W < 3 ? F : Y === null ? Y = Object.getOwnPropertyDescriptor(F, I) : Y,
                X;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") J = Reflect.decorate(G, F, I, Y);
            else
                for (var V = G.length - 1; V >= 0; V--)
                    if (X = G[V]) J = (W < 3 ? X(J) : W > 3 ? X(F, I, J) : X(F, I)) || J;
            return W > 3 && J && Object.defineProperty(F, I, J), J
        }, wKA = function(G, F) {
            return function(I, Y) {
                F(I, Y, G)
            }
        }, $KA = function(G, F, I, Y, W, J) {
            function X(P) {
                if (P !== void 0 && typeof P !== "function") throw new TypeError("Function expected");
                return P
            }
            var V = Y.kind,
                K = V === "getter" ? "get" : V === "setter" ? "set" : "value",
                C = !F && G ? Y.static ? G : G.prototype : null,
                H = F || (C ? Object.getOwnPropertyDescriptor(C, Y.name) : {}),
                z, $ = !1;
            for (var L = I.length - 1; L >= 0; L--) {
                var N = {};
                for (var R in Y) N[R] = R === "access" ? {} : Y[R];
                for (var R in Y.access) N.access[R] = Y.access[R];
                N.addInitializer = function(P) {
                    if ($) throw new TypeError("Cannot add initializers after decoration has completed");
                    J.push(X(P || null))
                };
                var O = I[L](V === "accessor" ? {
                    get: H.get,
                    set: H.set
                } : H[K], N);
                if (V === "accessor") {
                    if (O === void 0) continue;
                    if (O === null || typeof O !== "object") throw new TypeError("Object expected");
                    if (z = X(O.get)) H.get = z;
                    if (z = X(O.set)) H.set = z;
                    if (z = X(O.init)) W.unshift(z)
                } else if (z = X(O))
                    if (V === "field") W.unshift(z);
                    else H[K] = z
            }
            if (C) Object.defineProperty(C, Y.name, H);
            $ = !0
        }, qKA = function(G, F, I) {
            var Y = arguments.length > 2;
            for (var W = 0; W < F.length; W++) I = Y ? F[W].call(G, I) : F[W].call(G);
            return Y ? I : void 0
        }, NKA = function(G) {
            return typeof G === "symbol" ? G : "".concat(G)
        }, LKA = function(G, F, I) {
            if (typeof F === "symbol") F = F.description ? "[".concat(F.description, "]") : "";
            return Object.defineProperty(G, "name", {
                configurable: !0,
                value: I ? "".concat(I, " ", F) : F
            })
        }, MKA = function(G, F) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(G, F)
        }, RKA = function(G, F, I, Y) {
            function W(J) {
                return J instanceof I ? J : new I(function(X) {
                    X(J)
                })
            }
            return new(I || (I = Promise))(function(J, X) {
                function V(H) {
                    try {
                        C(Y.next(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function K(H) {
                    try {
                        C(Y.throw(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function C(H) {
                    H.done ? J(H.value) : W(H.value).then(V, K)
                }
                C((Y = Y.apply(G, F || [])).next())
            })
        }, OKA = function(G, F) {
            var I = {
                    label: 0,
                    sent: function() {
                        if (J[0] & 1) throw J[1];
                        return J[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, W, J, X = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
            return X.next = V(0), X.throw = V(1), X.return = V(2), typeof Symbol === "function" && (X[Symbol.iterator] = function() {
                return this
            }), X;

            function V(C) {
                return function(H) {
                    return K([C, H])
                }
            }

            function K(C) {
                if (Y) throw new TypeError("Generator is already executing.");
                while (X && (X = 0, C[0] && (I = 0)), I) try {
                    if (Y = 1, W && (J = C[0] & 2 ? W.return : C[0] ? W.throw || ((J = W.return) && J.call(W), 0) : W.next) && !(J = J.call(W, C[1])).done) return J;
                    if (W = 0, J) C = [C[0] & 2, J.value];
                    switch (C[0]) {
                        case 0:
                        case 1:
                            J = C;
                            break;
                        case 4:
                            return I.label++, {
                                value: C[1],
                                done: !1
                            };
                        case 5:
                            I.label++, W = C[1], C = [0];
                            continue;
                        case 7:
                            C = I.ops.pop(), I.trys.pop();
                            continue;
                        default:
                            if ((J = I.trys, !(J = J.length > 0 && J[J.length - 1])) && (C[0] === 6 || C[0] === 2)) {
                                I = 0;
                                continue
                            }
                            if (C[0] === 3 && (!J || C[1] > J[0] && C[1] < J[3])) {
                                I.label = C[1];
                                break
                            }
                            if (C[0] === 6 && I.label < J[1]) {
                                I.label = J[1], J = C;
                                break
                            }
                            if (J && I.label < J[2]) {
                                I.label = J[2], I.ops.push(C);
                                break
                            }
                            if (J[2]) I.ops.pop();
                            I.trys.pop();
                            continue
                    }
                    C = F.call(G, I)
                } catch (H) {
                    C = [6, H], W = 0
                } finally {
                    Y = J = 0
                }
                if (C[0] & 5) throw C[1];
                return {
                    value: C[0] ? C[1] : void 0,
                    done: !0
                }
            }
        }, TKA = function(G, F) {
            for (var I in G)
                if (I !== "default" && !Object.prototype.hasOwnProperty.call(F, I)) Uz1(F, G, I)
        }, Uz1 = Object.create ? function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            var W = Object.getOwnPropertyDescriptor(F, I);
            if (!W || ("get" in W ? !F.__esModule : W.writable || W.configurable)) W = {
                enumerable: !0,
                get: function() {
                    return F[I]
                }
            };
            Object.defineProperty(G, Y, W)
        } : function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            G[Y] = F[I]
        }, Ez1 = function(G) {
            var F = typeof Symbol === "function" && Symbol.iterator,
                I = F && G[F],
                Y = 0;
            if (I) return I.call(G);
            if (G && typeof G.length === "number") return {
                next: function() {
                    if (G && Y >= G.length) G = void 0;
                    return {
                        value: G && G[Y++],
                        done: !G
                    }
                }
            };
            throw new TypeError(F ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, Jt1 = function(G, F) {
            var I = typeof Symbol === "function" && G[Symbol.iterator];
            if (!I) return G;
            var Y = I.call(G),
                W, J = [],
                X;
            try {
                while ((F === void 0 || F-- > 0) && !(W = Y.next()).done) J.push(W.value)
            } catch (V) {
                X = {
                    error: V
                }
            } finally {
                try {
                    if (W && !W.done && (I = Y.return)) I.call(Y)
                } finally {
                    if (X) throw X.error
                }
            }
            return J
        }, PKA = function() {
            for (var G = [], F = 0; F < arguments.length; F++) G = G.concat(Jt1(arguments[F]));
            return G
        }, SKA = function() {
            for (var G = 0, F = 0, I = arguments.length; F < I; F++) G += arguments[F].length;
            for (var Y = Array(G), W = 0, F = 0; F < I; F++)
                for (var J = arguments[F], X = 0, V = J.length; X < V; X++, W++) Y[W] = J[X];
            return Y
        }, jKA = function(G, F, I) {
            if (I || arguments.length === 2) {
                for (var Y = 0, W = F.length, J; Y < W; Y++)
                    if (J || !(Y in F)) {
                        if (!J) J = Array.prototype.slice.call(F, 0, Y);
                        J[Y] = F[Y]
                    }
            }
            return G.concat(J || Array.prototype.slice.call(F))
        }, Oi = function(G) {
            return this instanceof Oi ? (this.v = G, this) : new Oi(G)
        }, yKA = function(G, F, I) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Y = I.apply(G, F || []),
                W, J = [];
            return W = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), V("next"), V("throw"), V("return", X), W[Symbol.asyncIterator] = function() {
                return this
            }, W;

            function X(L) {
                return function(N) {
                    return Promise.resolve(N).then(L, z)
                }
            }

            function V(L, N) {
                if (Y[L]) {
                    if (W[L] = function(R) {
                            return new Promise(function(O, P) {
                                J.push([L, R, O, P]) > 1 || K(L, R)
                            })
                        }, N) W[L] = N(W[L])
                }
            }

            function K(L, N) {
                try {
                    C(Y[L](N))
                } catch (R) {
                    $(J[0][3], R)
                }
            }

            function C(L) {
                L.value instanceof Oi ? Promise.resolve(L.value.v).then(H, z) : $(J[0][2], L)
            }

            function H(L) {
                K("next", L)
            }

            function z(L) {
                K("throw", L)
            }

            function $(L, N) {
                if (L(N), J.shift(), J.length) K(J[0][0], J[0][1])
            }
        }, kKA = function(G) {
            var F, I;
            return F = {}, Y("next"), Y("throw", function(W) {
                throw W
            }), Y("return"), F[Symbol.iterator] = function() {
                return this
            }, F;

            function Y(W, J) {
                F[W] = G[W] ? function(X) {
                    return (I = !I) ? {
                        value: Oi(G[W](X)),
                        done: !1
                    } : J ? J(X) : X
                } : J
            }
        }, _KA = function(G) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var F = G[Symbol.asyncIterator],
                I;
            return F ? F.call(G) : (G = typeof Ez1 === "function" ? Ez1(G) : G[Symbol.iterator](), I = {}, Y("next"), Y("throw"), Y("return"), I[Symbol.asyncIterator] = function() {
                return this
            }, I);

            function Y(J) {
                I[J] = G[J] && function(X) {
                    return new Promise(function(V, K) {
                        X = G[J](X), W(V, K, X.done, X.value)
                    })
                }
            }

            function W(J, X, V, K) {
                Promise.resolve(K).then(function(C) {
                    J({
                        value: C,
                        done: V
                    })
                }, X)
            }
        }, xKA = function(G, F) {
            if (Object.defineProperty) Object.defineProperty(G, "raw", {
                value: F
            });
            else G.raw = F;
            return G
        };
        var Q = Object.create ? function(G, F) {
                Object.defineProperty(G, "default", {
                    enumerable: !0,
                    value: F
                })
            } : function(G, F) {
                G.default = F
            },
            Z = function(G) {
                return Z = Object.getOwnPropertyNames || function(F) {
                    var I = [];
                    for (var Y in F)
                        if (Object.prototype.hasOwnProperty.call(F, Y)) I[I.length] = Y;
                    return I
                }, Z(G)
            };
        vKA = function(G) {
            if (G && G.__esModule) return G;
            var F = {};
            if (G != null) {
                for (var I = Z(G), Y = 0; Y < I.length; Y++)
                    if (I[Y] !== "default") Uz1(F, G, I[Y])
            }
            return Q(F, G), F
        }, bKA = function(G) {
            return G && G.__esModule ? G : {
                default: G
            }
        }, fKA = function(G, F, I, Y) {
            if (I === "a" && !Y) throw new TypeError("Private accessor was defined without a getter");
            if (typeof F === "function" ? G !== F || !Y : !F.has(G)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return I === "m" ? Y : I === "a" ? Y.call(G) : Y ? Y.value : F.get(G)
        }, hKA = function(G, F, I, Y, W) {
            if (Y === "m") throw new TypeError("Private method is not writable");
            if (Y === "a" && !W) throw new TypeError("Private accessor was defined without a setter");
            if (typeof F === "function" ? G !== F || !W : !F.has(G)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Y === "a" ? W.call(G, I) : W ? W.value = I : F.set(G, I), I
        }, gKA = function(G, F) {
            if (F === null || typeof F !== "object" && typeof F !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
            return typeof G === "function" ? F === G : G.has(F)
        }, uKA = function(G, F, I) {
            if (F !== null && F !== void 0) {
                if (typeof F !== "object" && typeof F !== "function") throw new TypeError("Object expected.");
                var Y, W;
                if (I) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    Y = F[Symbol.asyncDispose]
                }
                if (Y === void 0) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    if (Y = F[Symbol.dispose], I) W = Y
                }
                if (typeof Y !== "function") throw new TypeError("Object not disposable.");
                if (W) Y = function() {
                    try {
                        W.call(this)
                    } catch (J) {
                        return Promise.reject(J)
                    }
                };
                G.stack.push({
                    value: F,
                    dispose: Y,
                    async: I
                })
            } else if (I) G.stack.push({
                async: !0
            });
            return F
        };
        var D = typeof SuppressedError === "function" ? SuppressedError : function(G, F, I) {
            var Y = new Error(I);
            return Y.name = "SuppressedError", Y.error = G, Y.suppressed = F, Y
        };
        mKA = function(G) {
            function F(J) {
                G.error = G.hasError ? new D(J, G.error, "An error was suppressed during disposal.") : J, G.hasError = !0
            }
            var I, Y = 0;

            function W() {
                while (I = G.stack.pop()) try {
                    if (!I.async && Y === 1) return Y = 0, G.stack.push(I), Promise.resolve().then(W);
                    if (I.dispose) {
                        var J = I.dispose.call(I.value);
                        if (I.async) return Y |= 2, Promise.resolve(J).then(W, function(X) {
                            return F(X), W()
                        })
                    } else Y |= 1
                } catch (X) {
                    F(X)
                }
                if (Y === 1) return G.hasError ? Promise.reject(G.error) : Promise.resolve();
                if (G.hasError) throw G.error
            }
            return W()
        }, dKA = function(G, F) {
            if (typeof G === "string" && /^\.\.?\//.test(G)) return G.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(I, Y, W, J, X) {
                return Y ? F ? ".jsx" : ".js" : W && (!J || !X) ? I : W + J + "." + X.toLowerCase() + "js"
            });
            return G
        }, A("__extends", HKA), A("__assign", zKA), A("__rest", EKA), A("__decorate", UKA), A("__param", wKA), A("__esDecorate", $KA), A("__runInitializers", qKA), A("__propKey", NKA), A("__setFunctionName", LKA), A("__metadata", MKA), A("__awaiter", RKA), A("__generator", OKA), A("__exportStar", TKA), A("__createBinding", Uz1), A("__values", Ez1), A("__read", Jt1), A("__spread", PKA), A("__spreadArrays", SKA), A("__spreadArray", jKA), A("__await", Oi), A("__asyncGenerator", yKA), A("__asyncDelegator", kKA), A("__asyncValues", _KA), A("__makeTemplateObject", xKA), A("__importStar", vKA), A("__importDefault", bKA), A("__classPrivateFieldGet", fKA), A("__classPrivateFieldSet", hKA), A("__classPrivateFieldIn", gKA), A("__addDisposableResource", uKA), A("__disposeResources", mKA), A("__rewriteRelativeImportExtension", dKA)
    })
});
var Xt1 = E((vB5, tKA) => {
    var {
        defineProperty: $z1,
        getOwnPropertyDescriptor: dWQ,
        getOwnPropertyNames: cWQ
    } = Object, lWQ = Object.prototype.hasOwnProperty, qz1 = (A, B) => $z1(A, "name", {
        value: B,
        configurable: !0
    }), pWQ = (A, B) => {
        for (var Q in B) $z1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, iWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of cWQ(B))
                if (!lWQ.call(A, D) && D !== Q) $z1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, nWQ = (A) => iWQ($z1({}, "__esModule", {
        value: !0
    }), A), lKA = {};
    pWQ(lKA, {
        AlgorithmId: () => aKA,
        EndpointURLScheme: () => nKA,
        FieldPosition: () => sKA,
        HttpApiKeyAuthLocation: () => iKA,
        HttpAuthLocation: () => pKA,
        IniSectionType: () => rKA,
        RequestHandlerProtocol: () => oKA,
        SMITHY_CONTEXT_KEY: () => tWQ,
        getDefaultClientConfiguration: () => rWQ,
        resolveDefaultRuntimeConfig: () => oWQ
    });
    tKA.exports = nWQ(lKA);
    var pKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(pKA || {}),
        iKA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(iKA || {}),
        nKA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(nKA || {}),
        aKA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(aKA || {}),
        aWQ = qz1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        sWQ = qz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        rWQ = qz1((A) => {
            return aWQ(A)
        }, "getDefaultClientConfiguration"),
        oWQ = qz1((A) => {
            return sWQ(A)
        }, "resolveDefaultRuntimeConfig"),
        sKA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(sKA || {}),
        tWQ = "__smithy_context",
        rKA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(rKA || {}),
        oKA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(oKA || {})
});
var e91 = E((bB5, ZCA) => {
    var {
        defineProperty: Nz1,
        getOwnPropertyDescriptor: eWQ,
        getOwnPropertyNames: AJQ
    } = Object, BJQ = Object.prototype.hasOwnProperty, hy = (A, B) => Nz1(A, "name", {
        value: B,
        configurable: !0
    }), QJQ = (A, B) => {
        for (var Q in B) Nz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ZJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of AJQ(B))
                if (!BJQ.call(A, D) && D !== Q) Nz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = eWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, DJQ = (A) => ZJQ(Nz1({}, "__esModule", {
        value: !0
    }), A), eKA = {};
    QJQ(eKA, {
        Field: () => IJQ,
        Fields: () => YJQ,
        HttpRequest: () => WJQ,
        HttpResponse: () => JJQ,
        IHttpRequest: () => ACA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => GJQ,
        isValidHostname: () => QCA,
        resolveHttpHandlerRuntimeConfig: () => FJQ
    });
    ZCA.exports = DJQ(eKA);
    var GJQ = hy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        FJQ = hy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        ACA = Xt1(),
        IJQ = class {
            static {
                hy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = ACA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        YJQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                hy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        WJQ = class A {
            static {
                hy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = BCA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function BCA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    hy(BCA, "cloneQuery");
    var JJQ = class {
        static {
            hy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function QCA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    hy(QCA, "isValidHostname")
});
var FCA = E((uB5, GCA) => {
    var {
        defineProperty: Lz1,
        getOwnPropertyDescriptor: XJQ,
        getOwnPropertyNames: VJQ
    } = Object, KJQ = Object.prototype.hasOwnProperty, CJQ = (A, B) => Lz1(A, "name", {
        value: B,
        configurable: !0
    }), HJQ = (A, B) => {
        for (var Q in B) Lz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of VJQ(B))
                if (!KJQ.call(A, D) && D !== Q) Lz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = XJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, EJQ = (A) => zJQ(Lz1({}, "__esModule", {
        value: !0
    }), A), DCA = {};
    HJQ(DCA, {
        isArrayBuffer: () => UJQ
    });
    GCA.exports = EJQ(DCA);
    var UJQ = CJQ((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});
var JCA = E((mB5, WCA) => {
    var {
        defineProperty: Mz1,
        getOwnPropertyDescriptor: wJQ,
        getOwnPropertyNames: $JQ
    } = Object, qJQ = Object.prototype.hasOwnProperty, Vt1 = (A, B) => Mz1(A, "name", {
        value: B,
        configurable: !0
    }), NJQ = (A, B) => {
        for (var Q in B) Mz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $JQ(B))
                if (!qJQ.call(A, D) && D !== Q) Mz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MJQ = (A) => LJQ(Mz1({}, "__esModule", {
        value: !0
    }), A), ICA = {};
    NJQ(ICA, {
        escapeUri: () => YCA,
        escapeUriPath: () => OJQ
    });
    WCA.exports = MJQ(ICA);
    var YCA = Vt1((A) => encodeURIComponent(A).replace(/[!'()*]/g, RJQ), "escapeUri"),
        RJQ = Vt1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        OJQ = Vt1((A) => A.split("/").map(YCA).join("/"), "escapeUriPath")
});
var hCA = E((dB5, fCA) => {
    var {
        defineProperty: yz1,
        getOwnPropertyDescriptor: TJQ,
        getOwnPropertyNames: PJQ
    } = Object, SJQ = Object.prototype.hasOwnProperty, wY = (A, B) => yz1(A, "name", {
        value: B,
        configurable: !0
    }), jJQ = (A, B) => {
        for (var Q in B) yz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, yJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of PJQ(B))
                if (!SJQ.call(A, D) && D !== Q) yz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = TJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, kJQ = (A) => yJQ(yz1({}, "__esModule", {
        value: !0
    }), A), HCA = {};
    jJQ(HCA, {
        ALGORITHM_IDENTIFIER: () => Rz1,
        ALGORITHM_IDENTIFIER_V4A: () => bJQ,
        ALGORITHM_QUERY_PARAM: () => zCA,
        ALWAYS_UNSIGNABLE_HEADERS: () => MCA,
        AMZ_DATE_HEADER: () => $t1,
        AMZ_DATE_QUERY_PARAM: () => zt1,
        AUTH_HEADER: () => wt1,
        CREDENTIAL_QUERY_PARAM: () => ECA,
        DATE_HEADER: () => $CA,
        EVENT_ALGORITHM_IDENTIFIER: () => TCA,
        EXPIRES_QUERY_PARAM: () => wCA,
        GENERATED_HEADERS: () => qCA,
        HOST_HEADER: () => xJQ,
        KEY_TYPE_IDENTIFIER: () => qt1,
        MAX_CACHE_SIZE: () => SCA,
        MAX_PRESIGNED_TTL: () => jCA,
        PROXY_HEADER_PATTERN: () => RCA,
        REGION_SET_PARAM: () => _JQ,
        SEC_HEADER_PATTERN: () => OCA,
        SHA256_HEADER: () => jz1,
        SIGNATURE_HEADER: () => NCA,
        SIGNATURE_QUERY_PARAM: () => Et1,
        SIGNED_HEADERS_QUERY_PARAM: () => UCA,
        SignatureV4: () => nJQ,
        SignatureV4Base: () => bCA,
        TOKEN_HEADER: () => LCA,
        TOKEN_QUERY_PARAM: () => Ut1,
        UNSIGNABLE_PATTERNS: () => vJQ,
        UNSIGNED_PAYLOAD: () => PCA,
        clearCredentialCache: () => hJQ,
        createScope: () => Tz1,
        getCanonicalHeaders: () => Kt1,
        getCanonicalQuery: () => vCA,
        getPayloadHash: () => Pz1,
        getSigningKey: () => yCA,
        hasHeader: () => kCA,
        moveHeadersToQuery: () => xCA,
        prepareRequest: () => Ht1,
        signatureV4aContainer: () => aJQ
    });
    fCA.exports = kJQ(HCA);
    var XCA = nB(),
        zCA = "X-Amz-Algorithm",
        ECA = "X-Amz-Credential",
        zt1 = "X-Amz-Date",
        UCA = "X-Amz-SignedHeaders",
        wCA = "X-Amz-Expires",
        Et1 = "X-Amz-Signature",
        Ut1 = "X-Amz-Security-Token",
        _JQ = "X-Amz-Region-Set",
        wt1 = "authorization",
        $t1 = zt1.toLowerCase(),
        $CA = "date",
        qCA = [wt1, $t1, $CA],
        NCA = Et1.toLowerCase(),
        jz1 = "x-amz-content-sha256",
        LCA = Ut1.toLowerCase(),
        xJQ = "host",
        MCA = {
            authorization: !0,
            "cache-control": !0,
            connection: !0,
            expect: !0,
            from: !0,
            "keep-alive": !0,
            "max-forwards": !0,
            pragma: !0,
            referer: !0,
            te: !0,
            trailer: !0,
            "transfer-encoding": !0,
            upgrade: !0,
            "user-agent": !0,
            "x-amzn-trace-id": !0
        },
        RCA = /^proxy-/,
        OCA = /^sec-/,
        vJQ = [/^proxy-/i, /^sec-/i],
        Rz1 = "AWS4-HMAC-SHA256",
        bJQ = "AWS4-ECDSA-P256-SHA256",
        TCA = "AWS4-HMAC-SHA256-PAYLOAD",
        PCA = "UNSIGNED-PAYLOAD",
        SCA = 50,
        qt1 = "aws4_request",
        jCA = 604800,
        gy = Ey(),
        fJQ = nB(),
        Ti = {},
        Oz1 = [],
        Tz1 = wY((A, B, Q) => `${A}/${B}/${Q}/${qt1}`, "createScope"),
        yCA = wY(async (A, B, Q, Z, D) => {
            let G = await VCA(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${gy.toHex(G)}:${B.sessionToken}`;
            if (F in Ti) return Ti[F];
            Oz1.push(F);
            while (Oz1.length > SCA) delete Ti[Oz1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, qt1]) I = await VCA(A, I, Y);
            return Ti[F] = I
        }, "getSigningKey"),
        hJQ = wY(() => {
            Oz1.length = 0, Object.keys(Ti).forEach((A) => {
                delete Ti[A]
            })
        }, "clearCredentialCache"),
        VCA = wY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(fJQ.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        Kt1 = wY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in MCA || B?.has(G) || RCA.test(G) || OCA.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        gJQ = FCA(),
        uJQ = nB(),
        Pz1 = wY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === jz1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || gJQ.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(uJQ.toUint8Array(B)), gy.toHex(await Z.digest())
            }
            return PCA
        }, "getPayloadHash"),
        KCA = nB(),
        mJQ = class {
            static {
                wY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = KCA.fromUtf8(D);
                    B.push(Uint8Array.from([G.byteLength]), G, this.formatHeaderValue(A[D]))
                }
                let Q = new Uint8Array(B.reduce((D, G) => D + G.byteLength, 0)),
                    Z = 0;
                for (let D of B) Q.set(D, Z), Z += D.byteLength;
                return Q
            }
            formatHeaderValue(A) {
                switch (A.type) {
                    case "boolean":
                        return Uint8Array.from([A.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, A.value]);
                    case "short":
                        let B = new DataView(new ArrayBuffer(3));
                        return B.setUint8(0, 3), B.setInt16(1, A.value, !1), new Uint8Array(B.buffer);
                    case "integer":
                        let Q = new DataView(new ArrayBuffer(5));
                        return Q.setUint8(0, 4), Q.setInt32(1, A.value, !1), new Uint8Array(Q.buffer);
                    case "long":
                        let Z = new Uint8Array(9);
                        return Z[0] = 5, Z.set(A.value.bytes, 1), Z;
                    case "binary":
                        let D = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                        D.setUint8(0, 6), D.setUint16(1, A.value.byteLength, !1);
                        let G = new Uint8Array(D.buffer);
                        return G.set(A.value, 3), G;
                    case "string":
                        let F = KCA.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(cJQ.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!dJQ.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set(gy.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        dJQ = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        cJQ = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                wY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) Ct1(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) Ct1(B);
                return parseInt(gy.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function Ct1(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    wY(Ct1, "negate");
    var kCA = wY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        _CA = e91(),
        xCA = wY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = _CA.HttpRequest.clone(A);
            for (let D of Object.keys(Q)) {
                let G = D.toLowerCase();
                if (G.slice(0, 6) === "x-amz-" && !B.unhoistableHeaders?.has(G) || B.hoistableHeaders?.has(G)) Z[D] = Q[D], delete Q[D]
            }
            return {
                ...A,
                headers: Q,
                query: Z
            }
        }, "moveHeadersToQuery"),
        Ht1 = wY((A) => {
            A = _CA.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (qCA.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        CCA = C5(),
        lJQ = nB(),
        Sz1 = JCA(),
        vCA = wY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === NCA) continue;
                let D = Sz1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${Sz1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${Sz1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        pJQ = wY((A) => iJQ(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        iJQ = wY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        bCA = class {
            static {
                wY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = CCA.normalizeProvider(Q), this.credentialProvider = CCA.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${vCA(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(lJQ.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${gy.toHex(G)}`
            }
            getCanonicalPath({
                path: A
            }) {
                if (this.uriEscapePath) {
                    let B = [];
                    for (let D of A.split("/")) {
                        if (D?.length === 0) continue;
                        if (D === ".") continue;
                        if (D === "..") B.pop();
                        else B.push(D)
                    }
                    let Q = `${A?.startsWith("/")?"/":""}${B.join("/")}${B.length>0&&A?.endsWith("/")?"/":""}`;
                    return Sz1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = pJQ(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        nJQ = class extends bCA {
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                super({
                    applyChecksum: A,
                    credentials: B,
                    region: Q,
                    service: Z,
                    sha256: D,
                    uriEscapePath: G
                });
                this.headerFormatter = new mJQ
            }
            static {
                wY(this, "SignatureV4")
            }
            async presign(A, B = {}) {
                let {
                    signingDate: Q = new Date,
                    expiresIn: Z = 3600,
                    unsignableHeaders: D,
                    unhoistableHeaders: G,
                    signableHeaders: F,
                    hoistableHeaders: I,
                    signingRegion: Y,
                    signingService: W
                } = B, J = await this.credentialProvider();
                this.validateResolvedCredentials(J);
                let X = Y ?? await this.regionProvider(),
                    {
                        longDate: V,
                        shortDate: K
                    } = this.formatDate(Q);
                if (Z > jCA) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = Tz1(K, X, W ?? this.service),
                    H = xCA(Ht1(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[Ut1] = J.sessionToken;
                H.query[zCA] = Rz1, H.query[ECA] = `${J.accessKeyId}/${C}`, H.query[zt1] = V, H.query[wCA] = Z.toString(10);
                let z = Kt1(H, D, F);
                return H.query[UCA] = this.getCanonicalHeaderList(z), H.query[Et1] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await Pz1(A, this.sha256))), H
            }
            async sign(A, B) {
                if (typeof A === "string") return this.signString(A, B);
                else if (A.headers && A.payload) return this.signEvent(A, B);
                else if (A.message) return this.signMessage(A, B);
                else return this.signRequest(A, B)
            }
            async signEvent({
                headers: A,
                payload: B
            }, {
                signingDate: Q = new Date,
                priorSignature: Z,
                signingRegion: D,
                signingService: G
            }) {
                let F = D ?? await this.regionProvider(),
                    {
                        shortDate: I,
                        longDate: Y
                    } = this.formatDate(Q),
                    W = Tz1(I, F, G ?? this.service),
                    J = await Pz1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = gy.toHex(await X.digest()),
                    K = [TCA, Y, W, Z, V, J].join(`
`);
                return this.signString(K, {
                    signingDate: Q,
                    signingRegion: F,
                    signingService: G
                })
            }
            async signMessage(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            }) {
                return this.signEvent({
                    headers: this.headerFormatter.format(A.message.headers),
                    payload: A.message.body
                }, {
                    signingDate: B,
                    signingRegion: Q,
                    signingService: Z,
                    priorSignature: A.priorSignature
                }).then((G) => {
                    return {
                        message: A.message,
                        signature: G
                    }
                })
            }
            async signString(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            } = {}) {
                let D = await this.credentialProvider();
                this.validateResolvedCredentials(D);
                let G = Q ?? await this.regionProvider(),
                    {
                        shortDate: F
                    } = this.formatDate(B),
                    I = new this.sha256(await this.getSigningKey(D, G, F, Z));
                return I.update(XCA.toUint8Array(A)), gy.toHex(await I.digest())
            }
            async signRequest(A, {
                signingDate: B = new Date,
                signableHeaders: Q,
                unsignableHeaders: Z,
                signingRegion: D,
                signingService: G
            } = {}) {
                let F = await this.credentialProvider();
                this.validateResolvedCredentials(F);
                let I = D ?? await this.regionProvider(),
                    Y = Ht1(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = Tz1(J, I, G ?? this.service);
                if (Y.headers[$t1] = W, F.sessionToken) Y.headers[LCA] = F.sessionToken;
                let V = await Pz1(Y, this.sha256);
                if (!kCA(jz1, Y.headers) && this.applyChecksum) Y.headers[jz1] = V;
                let K = Kt1(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[wt1] = `${Rz1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, Rz1),
                    G = new this.sha256(await Q);
                return G.update(XCA.toUint8Array(D)), gy.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return yCA(this.sha256, A, Q, B, Z || this.service)
            }
        },
        aJQ = {
            SignatureV4a: null
        }
});
var aCA = E((iB5, nCA) => {
    var {
        defineProperty: kz1,
        getOwnPropertyDescriptor: sJQ,
        getOwnPropertyNames: rJQ
    } = Object, oJQ = Object.prototype.hasOwnProperty, $Y = (A, B) => kz1(A, "name", {
        value: B,
        configurable: !0
    }), tJQ = (A, B) => {
        for (var Q in B) kz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, eJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of rJQ(B))
                if (!oJQ.call(A, D) && D !== Q) kz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = sJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, AXQ = (A) => eJQ(kz1({}, "__esModule", {
        value: !0
    }), A), cCA = {};
    tJQ(cCA, {
        AWSSDKSigV4Signer: () => DXQ,
        AwsSdkSigV4ASigner: () => FXQ,
        AwsSdkSigV4Signer: () => Mt1,
        NODE_SIGV4A_CONFIG_OPTIONS: () => WXQ,
        resolveAWSSDKSigV4Config: () => XXQ,
        resolveAwsSdkSigV4AConfig: () => YXQ,
        resolveAwsSdkSigV4Config: () => lCA,
        validateSigningProperties: () => Lt1
    });
    nCA.exports = AXQ(cCA);
    var BXQ = e91(),
        QXQ = e91(),
        gCA = $Y((A) => QXQ.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        Nt1 = $Y((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        ZXQ = $Y((A, B) => Math.abs(Nt1(B).getTime() - A) >= 300000, "isClockSkewed"),
        uCA = $Y((A, B) => {
            let Q = Date.parse(A);
            if (ZXQ(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        AQ1 = $Y((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        Lt1 = $Y(async (A) => {
            let B = AQ1("context", A.context),
                Q = AQ1("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await AQ1("signer", Q.signer)(Z),
                F = A?.signingRegion,
                I = A?.signingRegionSet,
                Y = A?.signingName;
            return {
                config: Q,
                signer: G,
                signingRegion: F,
                signingRegionSet: I,
                signingName: Y
            }
        }, "validateSigningProperties"),
        Mt1 = class {
            static {
                $Y(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!BXQ.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await Lt1(Q),
                    {
                        config: D,
                        signer: G
                    } = Z,
                    {
                        signingRegion: F,
                        signingName: I
                    } = Z,
                    Y = Q.context;
                if (Y?.authSchemes?.length ?? 0 > 1) {
                    let [J, X] = Y.authSchemes;
                    if (J?.name === "sigv4a" && X?.name === "sigv4") F = X?.signingRegion ?? F, I = X?.signingName ?? I
                }
                return await G.sign(A, {
                    signingDate: Nt1(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? gCA(B.$response);
                    if (Q) {
                        let Z = AQ1("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = uCA(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = gCA(A);
                if (Q) {
                    let Z = AQ1("config", B.config);
                    Z.systemClockOffset = uCA(Q, Z.systemClockOffset)
                }
            }
        },
        DXQ = Mt1,
        GXQ = e91(),
        FXQ = class extends Mt1 {
            static {
                $Y(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!GXQ.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await Lt1(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: Nt1(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        IXQ = CB(),
        mCA = Z9(),
        YXQ = $Y((A) => {
            return A.sigv4aSigningRegionSet = IXQ.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        WXQ = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new mCA.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new mCA.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        JXQ = jN(),
        _h = CB(),
        dCA = hCA(),
        lCA = $Y((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = pCA(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = iCA(A, J);
                    if (Q && !X.attributed) Z = $Y(async (V) => X(V).then((K) => JXQ.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
                    else Z = X
                },
                get() {
                    return Z
                },
                enumerable: !0,
                configurable: !0
            }), A.credentials = B;
            let {
                signingEscapePath: D = !0,
                systemClockOffset: G = A.systemClockOffset || 0,
                sha256: F
            } = A, I;
            if (A.signer) I = _h.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = $Y(() => _h.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
                useFipsEndpoint: await A.useFipsEndpoint(),
                useDualstackEndpoint: await A.useDualstackEndpoint()
            }) || {}, W]).then(([W, J]) => {
                let {
                    signingRegion: X,
                    signingService: V
                } = W;
                A.signingRegion = A.signingRegion || X || J, A.signingName = A.signingName || V || A.serviceId;
                let K = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || dCA.SignatureV4)(K)
            }), "signer");
            else I = $Y(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await _h.normalizeProvider(A.region)(),
                    properties: {}
                }, W);
                let {
                    signingRegion: J,
                    signingName: X
                } = W;
                A.signingRegion = A.signingRegion || J, A.signingName = A.signingName || X || A.serviceId;
                let V = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || dCA.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        XXQ = lCA;

    function pCA(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = _h.memoizeIdentityProvider(B, _h.isIdentityExpired, _h.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = _h.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = $Y(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    $Y(pCA, "normalizeCredentialProvider");

    function iCA(A, B) {
        if (B.configBound) return B;
        let Q = $Y(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    $Y(iCA, "bindCallerConfig")
});
var bz1 = E((sB5, VHA) => {
    var {
        defineProperty: vz1,
        getOwnPropertyDescriptor: VXQ,
        getOwnPropertyNames: KXQ
    } = Object, CXQ = Object.prototype.hasOwnProperty, y2 = (A, B) => vz1(A, "name", {
        value: B,
        configurable: !0
    }), HXQ = (A, B) => {
        for (var Q in B) vz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zXQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of KXQ(B))
                if (!CXQ.call(A, D) && D !== Q) vz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = VXQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, EXQ = (A) => zXQ(vz1({}, "__esModule", {
        value: !0
    }), A), rCA = {};
    HXQ(rCA, {
        Client: () => UXQ,
        Command: () => tCA,
        LazyJsonString: () => xh,
        NoOpLogger: () => CVQ,
        SENSITIVE_STRING: () => $XQ,
        ServiceException: () => BVQ,
        _json: () => yt1,
        collectBody: () => Rt1.collectBody,
        convertMap: () => HVQ,
        createAggregatedClient: () => qXQ,
        dateToUtcString: () => DHA,
        decorateServiceException: () => GHA,
        emitWarningIfUnsupportedVersion: () => GVQ,
        expectBoolean: () => LXQ,
        expectByte: () => jt1,
        expectFloat32: () => _z1,
        expectInt: () => RXQ,
        expectInt32: () => Pt1,
        expectLong: () => ZQ1,
        expectNonNull: () => TXQ,
        expectNumber: () => QQ1,
        expectObject: () => eCA,
        expectShort: () => St1,
        expectString: () => PXQ,
        expectUnion: () => SXQ,
        extendedEncodeURIComponent: () => Rt1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => VVQ,
        getDefaultClientConfiguration: () => JVQ,
        getDefaultExtensionConfiguration: () => IHA,
        getValueFromTextNode: () => YHA,
        handleFloat: () => kXQ,
        isSerializableHeaderValue: () => KVQ,
        limitedParseDouble: () => xt1,
        limitedParseFloat: () => _XQ,
        limitedParseFloat32: () => xXQ,
        loadConfigsForDefaultMode: () => DVQ,
        logger: () => DQ1,
        map: () => bt1,
        parseBoolean: () => NXQ,
        parseEpochTimestamp: () => iXQ,
        parseRfc3339DateTime: () => gXQ,
        parseRfc3339DateTimeWithOffset: () => mXQ,
        parseRfc7231DateTime: () => pXQ,
        quoteHeader: () => JHA,
        resolveDefaultRuntimeConfig: () => XVQ,
        resolvedPath: () => Rt1.resolvedPath,
        serializeDateTime: () => qVQ,
        serializeFloat: () => $VQ,
        splitEvery: () => XHA,
        splitHeader: () => NVQ,
        strictParseByte: () => ZHA,
        strictParseDouble: () => _t1,
        strictParseFloat: () => jXQ,
        strictParseFloat32: () => AHA,
        strictParseInt: () => vXQ,
        strictParseInt32: () => bXQ,
        strictParseLong: () => QHA,
        strictParseShort: () => Pi,
        take: () => zVQ,
        throwDefaultError: () => FHA,
        withBaseException: () => QVQ
    });
    VHA.exports = EXQ(rCA);
    var oCA = Jw(),
        UXQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = oCA.constructStack()
            }
            static {
                y2(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        Rt1 = T6(),
        Tt1 = Xt1(),
        tCA = class {
            constructor() {
                this.middlewareStack = oCA.constructStack()
            }
            static {
                y2(this, "Command")
            }
            static classBuilder() {
                return new wXQ
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [Tt1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        wXQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                y2(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends tCA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        y2(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        $XQ = "***SensitiveInformation***",
        qXQ = y2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = y2(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        NXQ = y2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        LXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) DQ1.warn(xz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") DQ1.warn(xz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        QQ1 = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) DQ1.warn(xz1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        MXQ = Math.ceil(340282346638528860000000000000000000000),
        _z1 = y2((A) => {
            let B = QQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > MXQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        ZQ1 = y2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        RXQ = ZQ1,
        Pt1 = y2((A) => kt1(A, 32), "expectInt32"),
        St1 = y2((A) => kt1(A, 16), "expectShort"),
        jt1 = y2((A) => kt1(A, 8), "expectByte"),
        kt1 = y2((A, B) => {
            let Q = ZQ1(A);
            if (Q !== void 0 && OXQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        OXQ = y2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        TXQ = y2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        eCA = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        PXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return DQ1.warn(xz1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        SXQ = y2((A) => {
            if (A === null || A === void 0) return;
            let B = eCA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        _t1 = y2((A) => {
            if (typeof A == "string") return QQ1(ji(A));
            return QQ1(A)
        }, "strictParseDouble"),
        jXQ = _t1,
        AHA = y2((A) => {
            if (typeof A == "string") return _z1(ji(A));
            return _z1(A)
        }, "strictParseFloat32"),
        yXQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        ji = y2((A) => {
            let B = A.match(yXQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        xt1 = y2((A) => {
            if (typeof A == "string") return BHA(A);
            return QQ1(A)
        }, "limitedParseDouble"),
        kXQ = xt1,
        _XQ = xt1,
        xXQ = y2((A) => {
            if (typeof A == "string") return BHA(A);
            return _z1(A)
        }, "limitedParseFloat32"),
        BHA = y2((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw new Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        QHA = y2((A) => {
            if (typeof A === "string") return ZQ1(ji(A));
            return ZQ1(A)
        }, "strictParseLong"),
        vXQ = QHA,
        bXQ = y2((A) => {
            if (typeof A === "string") return Pt1(ji(A));
            return Pt1(A)
        }, "strictParseInt32"),
        Pi = y2((A) => {
            if (typeof A === "string") return St1(ji(A));
            return St1(A)
        }, "strictParseShort"),
        ZHA = y2((A) => {
            if (typeof A === "string") return jt1(ji(A));
            return jt1(A)
        }, "strictParseByte"),
        xz1 = y2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        DQ1 = {
            warn: console.warn
        },
        fXQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        vt1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function DHA(A) {
        let B = A.getUTCFullYear(),
            Q = A.getUTCMonth(),
            Z = A.getUTCDay(),
            D = A.getUTCDate(),
            G = A.getUTCHours(),
            F = A.getUTCMinutes(),
            I = A.getUTCSeconds(),
            Y = D < 10 ? `0${D}` : `${D}`,
            W = G < 10 ? `0${G}` : `${G}`,
            J = F < 10 ? `0${F}` : `${F}`,
            X = I < 10 ? `0${I}` : `${I}`;
        return `${fXQ[Z]}, ${Y} ${vt1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    y2(DHA, "dateToUtcString");
    var hXQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        gXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = hXQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = Pi(Si(Z)), X = kN(D, "month", 1, 12), V = kN(G, "day", 1, 31);
            return BQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        uXQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        mXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = uXQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = Pi(Si(Z)), V = kN(D, "month", 1, 12), K = kN(G, "day", 1, 31), C = BQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - AVQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        dXQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        cXQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        lXQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        pXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = dXQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return BQ1(Pi(Si(G)), Ot1(D), kN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = cXQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return sXQ(BQ1(nXQ(G), Ot1(D), kN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = lXQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return BQ1(Pi(Si(W)), Ot1(Z), kN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        iXQ = y2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = _t1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        BQ1 = y2((A, B, Q, Z) => {
            let D = B - 1;
            return oXQ(A, D, Q), new Date(Date.UTC(A, D, Q, kN(Z.hours, "hour", 0, 23), kN(Z.minutes, "minute", 0, 59), kN(Z.seconds, "seconds", 0, 60), eXQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        nXQ = y2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + Pi(Si(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        aXQ = 1576800000000,
        sXQ = y2((A) => {
            if (A.getTime() - new Date().getTime() > aXQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        Ot1 = y2((A) => {
            let B = vt1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        rXQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        oXQ = y2((A, B, Q) => {
            let Z = rXQ[B];
            if (B === 1 && tXQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${vt1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        tXQ = y2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        kN = y2((A, B, Q, Z) => {
            let D = ZHA(Si(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        eXQ = y2((A) => {
            if (A === null || A === void 0) return 0;
            return AHA("0." + A) * 1000
        }, "parseMilliseconds"),
        AVQ = y2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        Si = y2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        BVQ = class A extends Error {
            static {
                y2(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        GHA = y2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        FHA = y2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = ZVQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw GHA(F, B)
        }, "throwDefaultError"),
        QVQ = y2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                FHA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        ZVQ = y2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        DVQ = y2((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        sCA = !1,
        GVQ = y2((A) => {
            if (A && !sCA && parseInt(A.substring(1, A.indexOf("."))) < 16) sCA = !0
        }, "emitWarningIfUnsupportedVersion"),
        FVQ = y2((A) => {
            let B = [];
            for (let Q in Tt1.AlgorithmId) {
                let Z = Tt1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        IVQ = y2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        YVQ = y2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        WVQ = y2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        IHA = y2((A) => {
            return Object.assign(FVQ(A), YVQ(A))
        }, "getDefaultExtensionConfiguration"),
        JVQ = IHA,
        XVQ = y2((A) => {
            return Object.assign(IVQ(A), WVQ(A))
        }, "resolveDefaultRuntimeConfig"),
        VVQ = y2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        YHA = y2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = YHA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        KVQ = y2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        xh = y2(function A(B) {
            return Object.assign(new String(B), {
                deserializeJSON() {
                    return JSON.parse(String(B))
                },
                toString() {
                    return String(B)
                },
                toJSON() {
                    return String(B)
                }
            })
        }, "LazyJsonString");
    xh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof xh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return xh(String(A));
        return xh(JSON.stringify(A))
    };
    xh.fromObject = xh.from;
    var CVQ = class {
        static {
            y2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function bt1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, EVQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            WHA(Z, null, G, F)
        }
        return Z
    }
    y2(bt1, "map");
    var HVQ = y2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        zVQ = y2((A, B) => {
            let Q = {};
            for (let Z in B) WHA(Q, A, B, Z);
            return Q
        }, "take"),
        EVQ = y2((A, B, Q) => {
            return bt1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        WHA = y2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = UVQ, Y = wVQ, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        UVQ = y2((A) => A != null, "nonNullish"),
        wVQ = y2((A) => A, "pass");

    function JHA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    y2(JHA, "quoteHeader");
    var $VQ = y2((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        qVQ = y2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        yt1 = y2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(yt1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = yt1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function XHA(A, B, Q) {
        if (Q <= 0 || !Number.isInteger(Q)) throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
        let Z = A.split(B);
        if (Q === 1) return Z;
        let D = [],
            G = "";
        for (let F = 0; F < Z.length; F++) {
            if (G === "") G = Z[F];
            else G += B + Z[F];
            if ((F + 1) % Q === 0) D.push(G), G = ""
        }
        if (G !== "") D.push(G);
        return D
    }
    y2(XHA, "splitEvery");
    var NVQ = y2((A) => {
        let B = A.length,
            Q = [],
            Z = !1,
            D = void 0,
            G = 0;
        for (let F = 0; F < B; ++F) {
            let I = A[F];
            switch (I) {
                case '"':
                    if (D !== "\\") Z = !Z;
                    break;
                case ",":
                    if (!Z) Q.push(A.slice(G, F)), G = F + 1;
                    break;
                default:
            }
            D = I
        }
        return Q.push(A.slice(G)), Q.map((F) => {
            F = F.trim();
            let I = F.length;
            if (I < 2) return F;
            if (F[0] === '"' && F[I - 1] === '"') F = F.slice(1, I - 1);
            return F.replace(/\\"/g, '"')
        })
    }, "splitHeader")
});
var UHA = E((B95, EHA) => {
    var {
        defineProperty: fz1,
        getOwnPropertyDescriptor: LVQ,
        getOwnPropertyNames: MVQ
    } = Object, RVQ = Object.prototype.hasOwnProperty, wV = (A, B) => fz1(A, "name", {
        value: B,
        configurable: !0
    }), OVQ = (A, B) => {
        for (var Q in B) fz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TVQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MVQ(B))
                if (!RVQ.call(A, D) && D !== Q) fz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LVQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PVQ = (A) => TVQ(fz1({}, "__esModule", {
        value: !0
    }), A), KHA = {};
    OVQ(KHA, {
        _toBool: () => jVQ,
        _toNum: () => yVQ,
        _toStr: () => SVQ,
        awsExpectUnion: () => _VQ,
        loadRestJsonErrorCode: () => bVQ,
        loadRestXmlErrorCode: () => uVQ,
        parseJsonBody: () => HHA,
        parseJsonErrorBody: () => vVQ,
        parseXmlBody: () => zHA,
        parseXmlErrorBody: () => gVQ
    });
    EHA.exports = PVQ(KHA);
    var SVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "number" || typeof A === "bigint") {
                let B = new Error(`Received number ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            if (typeof A === "boolean") {
                let B = new Error(`Received boolean ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            return A
        }, "_toStr"),
        jVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (A !== "" && B !== "false" && B !== "true") {
                    let Q = new Error(`Received string "${A}" where a boolean was expected.`);
                    Q.name = "Warning", console.warn(Q)
                }
                return A !== "" && B !== "false"
            }
            return A
        }, "_toBool"),
        yVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = Number(A);
                if (B.toString() !== A) {
                    let Q = new Error(`Received string "${A}" where a number was expected.`);
                    return Q.name = "Warning", console.warn(Q), A
                }
                return B
            }
            return A
        }, "_toNum"),
        kVQ = bz1(),
        _VQ = wV((A) => {
            if (A == null) return;
            if (typeof A === "object" && "__type" in A) delete A.__type;
            return kVQ.expectUnion(A)
        }, "awsExpectUnion"),
        xVQ = bz1(),
        CHA = wV((A, B) => xVQ.collectBody(A, B).then((Q) => B.utf8Encoder(Q)), "collectBodyString"),
        HHA = wV((A, B) => CHA(A, B).then((Q) => {
            if (Q.length) try {
                return JSON.parse(Q)
            } catch (Z) {
                if (Z?.name === "SyntaxError") Object.defineProperty(Z, "$responseBodyText", {
                    value: Q
                });
                throw Z
            }
            return {}
        }), "parseJsonBody"),
        vVQ = wV(async (A, B) => {
            let Q = await HHA(A, B);
            return Q.message = Q.message ?? Q.Message, Q
        }, "parseJsonErrorBody"),
        bVQ = wV((A, B) => {
            let Q = wV((G, F) => Object.keys(G).find((I) => I.toLowerCase() === F.toLowerCase()), "findKey"),
                Z = wV((G) => {
                    let F = G;
                    if (typeof F === "number") F = F.toString();
                    if (F.indexOf(",") >= 0) F = F.split(",")[0];
                    if (F.indexOf(":") >= 0) F = F.split(":")[0];
                    if (F.indexOf("#") >= 0) F = F.split("#")[1];
                    return F
                }, "sanitizeErrorCode"),
                D = Q(A.headers, "x-amzn-errortype");
            if (D !== void 0) return Z(A.headers[D]);
            if (B.code !== void 0) return Z(B.code);
            if (B.__type !== void 0) return Z(B.__type)
        }, "loadRestJsonErrorCode"),
        fVQ = bz1(),
        hVQ = $N(),
        zHA = wV((A, B) => CHA(A, B).then((Q) => {
            if (Q.length) {
                let Z = new hVQ.XMLParser({
                    attributeNamePrefix: "",
                    htmlEntities: !0,
                    ignoreAttributes: !1,
                    ignoreDeclaration: !0,
                    parseTagValue: !1,
                    trimValues: !1,
                    tagValueProcessor: wV((Y, W) => W.trim() === "" && W.includes(`
`) ? "" : void 0, "tagValueProcessor")
                });
                Z.addEntity("#xD", "\r"), Z.addEntity("#10", `
`);
                let D;
                try {
                    D = Z.parse(Q, !0)
                } catch (Y) {
                    if (Y && typeof Y === "object") Object.defineProperty(Y, "$responseBodyText", {
                        value: Q
                    });
                    throw Y
                }
                let G = "#text",
                    F = Object.keys(D)[0],
                    I = D[F];
                if (I[G]) I[F] = I[G], delete I[G];
                return fVQ.getValueFromTextNode(I)
            }
            return {}
        }), "parseXmlBody"),
        gVQ = wV(async (A, B) => {
            let Q = await zHA(A, B);
            if (Q.Error) Q.Error.message = Q.Error.message ?? Q.Error.Message;
            return Q
        }, "parseXmlErrorBody"),
        uVQ = wV((A, B) => {
            if (B?.Error?.Code !== void 0) return B.Error.Code;
            if (B?.Code !== void 0) return B.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadRestXmlErrorCode")
});
var WI = E((GQ1) => {
    Object.defineProperty(GQ1, "__esModule", {
        value: !0
    });
    var ft1 = cKA();
    ft1.__exportStar(jN(), GQ1);
    ft1.__exportStar(aCA(), GQ1);
    ft1.__exportStar(UHA(), GQ1)
});
var yi = E((Z95, jHA) => {
    var {
        defineProperty: gz1,
        getOwnPropertyDescriptor: mVQ,
        getOwnPropertyNames: dVQ
    } = Object, cVQ = Object.prototype.hasOwnProperty, uO = (A, B) => gz1(A, "name", {
        value: B,
        configurable: !0
    }), lVQ = (A, B) => {
        for (var Q in B) gz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pVQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dVQ(B))
                if (!cVQ.call(A, D) && D !== Q) gz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mVQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, iVQ = (A) => pVQ(gz1({}, "__esModule", {
        value: !0
    }), A), NHA = {};
    lVQ(NHA, {
        DEFAULT_UA_APP_ID: () => LHA,
        getUserAgentMiddlewareOptions: () => SHA,
        getUserAgentPlugin: () => AKQ,
        resolveUserAgentConfig: () => RHA,
        userAgentMiddleware: () => PHA
    });
    jHA.exports = iVQ(NHA);
    var nVQ = CB(),
        LHA = void 0;

    function MHA(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    uO(MHA, "isValidUserAgentAppId");

    function RHA(A) {
        let B = nVQ.normalizeProvider(A.userAgentAppId ?? LHA),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: uO(async () => {
                let Z = await B();
                if (!MHA(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    uO(RHA, "resolveUserAgentConfig");
    var aVQ = Ri(),
        sVQ = CKA(),
        _N = WI(),
        rVQ = /\d{12}\.ddb/;
    async function OHA(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") _N.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) _N.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else _N.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else _N.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(rVQ)) _N.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) _N.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) _N.setFeature(A, F, I)
        }
    }
    uO(OHA, "checkFeatures");
    var wHA = "user-agent",
        ht1 = "x-amz-user-agent",
        $HA = " ",
        gt1 = "/",
        oVQ = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        tVQ = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        qHA = "-",
        eVQ = 1024;

    function THA(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= eVQ) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    uO(THA, "encodeFeatures");
    var PHA = uO((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!sVQ.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map(hz1) || [], I = (await A.defaultUserAgentProvider()).map(hz1);
            await OHA(Q, A, Z);
            let Y = Q;
            I.push(`m/${THA(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map(hz1) || [],
                J = await A.userAgentAppId();
            if (J) I.push(hz1([`app/${J}`]));
            let X = aVQ.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join($HA),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join($HA);
            if (A.runtime !== "browser") {
                if (K) G[ht1] = G[ht1] ? `${G[wHA]} ${K}` : K;
                G[wHA] = V
            } else G[ht1] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        hz1 = uO((A) => {
            let B = A[0].split(gt1).map((F) => F.replace(oVQ, qHA)).join(gt1),
                Q = A[1]?.replace(tVQ, qHA),
                Z = B.indexOf(gt1),
                D = B.substring(0, Z),
                G = B.substring(Z + 1);
            if (D === "api") G = G.toLowerCase();
            return [D, G, Q].filter((F) => F && F.length > 0).reduce((F, I, Y) => {
                switch (Y) {
                    case 0:
                        return I;
                    case 1:
                        return `${F}/${I}`;
                    default:
                        return `${F}#${I}`
                }
            }, "")
        }, "escapeUserAgent"),
        SHA = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        AKQ = uO((A) => ({
            applyToStack: uO((B) => {
                B.add(PHA(A), SHA)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});
var mt1 = E((yHA) => {
    Object.defineProperty(yHA, "__esModule", {
        value: !0
    });
    yHA.resolveHttpAuthSchemeConfig = yHA.defaultSSOHttpAuthSchemeProvider = yHA.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var BKQ = WI(),
        ut1 = C5(),
        QKQ = async (A, B, Q) => {
            return {
                operation: ut1.getSmithyContext(B).operation,
                region: await ut1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    yHA.defaultSSOHttpAuthSchemeParametersProvider = QKQ;

    function ZKQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "awsssoportal",
                region: A.region
            },
            propertiesExtractor: (B, Q) => ({
                signingProperties: {
                    config: B,
                    context: Q
                }
            })
        }
    }

    function uz1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var DKQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(uz1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(uz1(A));
                break
            }
            case "ListAccounts": {
                B.push(uz1(A));
                break
            }
            case "Logout": {
                B.push(uz1(A));
                break
            }
            default:
                B.push(ZKQ(A))
        }
        return B
    };
    yHA.defaultSSOHttpAuthSchemeProvider = DKQ;
    var GKQ = (A) => {
        let B = BKQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: ut1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    yHA.resolveHttpAuthSchemeConfig = GKQ
});
var IzA = E((G95, cz1) => {
    var _HA, xHA, vHA, bHA, fHA, hHA, gHA, uHA, mHA, dHA, cHA, lHA, pHA, mz1, dt1, iHA, nHA, aHA, ki, sHA, rHA, oHA, tHA, eHA, AzA, BzA, QzA, ZzA, dz1, DzA, GzA, FzA;
    (function(A) {
        var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(Z) {
            A(Q(B, Q(Z)))
        });
        else if (typeof cz1 === "object" && typeof G95 === "object") A(Q(B, Q(G95)));
        else A(Q(B));

        function Q(Z, D) {
            if (Z !== B)
                if (typeof Object.create === "function") Object.defineProperty(Z, "__esModule", {
                    value: !0
                });
                else Z.__esModule = !0;
            return function(G, F) {
                return Z[G] = D ? D(G, F) : F
            }
        }
    })(function(A) {
        var B = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(G, F) {
            G.__proto__ = F
        } || function(G, F) {
            for (var I in F)
                if (Object.prototype.hasOwnProperty.call(F, I)) G[I] = F[I]
        };
        _HA = function(G, F) {
            if (typeof F !== "function" && F !== null) throw new TypeError("Class extends value " + String(F) + " is not a constructor or null");
            B(G, F);

            function I() {
                this.constructor = G
            }
            G.prototype = F === null ? Object.create(F) : (I.prototype = F.prototype, new I)
        }, xHA = Object.assign || function(G) {
            for (var F, I = 1, Y = arguments.length; I < Y; I++) {
                F = arguments[I];
                for (var W in F)
                    if (Object.prototype.hasOwnProperty.call(F, W)) G[W] = F[W]
            }
            return G
        }, vHA = function(G, F) {
            var I = {};
            for (var Y in G)
                if (Object.prototype.hasOwnProperty.call(G, Y) && F.indexOf(Y) < 0) I[Y] = G[Y];
            if (G != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var W = 0, Y = Object.getOwnPropertySymbols(G); W < Y.length; W++)
                    if (F.indexOf(Y[W]) < 0 && Object.prototype.propertyIsEnumerable.call(G, Y[W])) I[Y[W]] = G[Y[W]]
            }
            return I
        }, bHA = function(G, F, I, Y) {
            var W = arguments.length,
                J = W < 3 ? F : Y === null ? Y = Object.getOwnPropertyDescriptor(F, I) : Y,
                X;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") J = Reflect.decorate(G, F, I, Y);
            else
                for (var V = G.length - 1; V >= 0; V--)
                    if (X = G[V]) J = (W < 3 ? X(J) : W > 3 ? X(F, I, J) : X(F, I)) || J;
            return W > 3 && J && Object.defineProperty(F, I, J), J
        }, fHA = function(G, F) {
            return function(I, Y) {
                F(I, Y, G)
            }
        }, hHA = function(G, F, I, Y, W, J) {
            function X(P) {
                if (P !== void 0 && typeof P !== "function") throw new TypeError("Function expected");
                return P
            }
            var V = Y.kind,
                K = V === "getter" ? "get" : V === "setter" ? "set" : "value",
                C = !F && G ? Y.static ? G : G.prototype : null,
                H = F || (C ? Object.getOwnPropertyDescriptor(C, Y.name) : {}),
                z, $ = !1;
            for (var L = I.length - 1; L >= 0; L--) {
                var N = {};
                for (var R in Y) N[R] = R === "access" ? {} : Y[R];
                for (var R in Y.access) N.access[R] = Y.access[R];
                N.addInitializer = function(P) {
                    if ($) throw new TypeError("Cannot add initializers after decoration has completed");
                    J.push(X(P || null))
                };
                var O = I[L](V === "accessor" ? {
                    get: H.get,
                    set: H.set
                } : H[K], N);
                if (V === "accessor") {
                    if (O === void 0) continue;
                    if (O === null || typeof O !== "object") throw new TypeError("Object expected");
                    if (z = X(O.get)) H.get = z;
                    if (z = X(O.set)) H.set = z;
                    if (z = X(O.init)) W.unshift(z)
                } else if (z = X(O))
                    if (V === "field") W.unshift(z);
                    else H[K] = z
            }
            if (C) Object.defineProperty(C, Y.name, H);
            $ = !0
        }, gHA = function(G, F, I) {
            var Y = arguments.length > 2;
            for (var W = 0; W < F.length; W++) I = Y ? F[W].call(G, I) : F[W].call(G);
            return Y ? I : void 0
        }, uHA = function(G) {
            return typeof G === "symbol" ? G : "".concat(G)
        }, mHA = function(G, F, I) {
            if (typeof F === "symbol") F = F.description ? "[".concat(F.description, "]") : "";
            return Object.defineProperty(G, "name", {
                configurable: !0,
                value: I ? "".concat(I, " ", F) : F
            })
        }, dHA = function(G, F) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(G, F)
        }, cHA = function(G, F, I, Y) {
            function W(J) {
                return J instanceof I ? J : new I(function(X) {
                    X(J)
                })
            }
            return new(I || (I = Promise))(function(J, X) {
                function V(H) {
                    try {
                        C(Y.next(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function K(H) {
                    try {
                        C(Y.throw(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function C(H) {
                    H.done ? J(H.value) : W(H.value).then(V, K)
                }
                C((Y = Y.apply(G, F || [])).next())
            })
        }, lHA = function(G, F) {
            var I = {
                    label: 0,
                    sent: function() {
                        if (J[0] & 1) throw J[1];
                        return J[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, W, J, X = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
            return X.next = V(0), X.throw = V(1), X.return = V(2), typeof Symbol === "function" && (X[Symbol.iterator] = function() {
                return this
            }), X;

            function V(C) {
                return function(H) {
                    return K([C, H])
                }
            }

            function K(C) {
                if (Y) throw new TypeError("Generator is already executing.");
                while (X && (X = 0, C[0] && (I = 0)), I) try {
                    if (Y = 1, W && (J = C[0] & 2 ? W.return : C[0] ? W.throw || ((J = W.return) && J.call(W), 0) : W.next) && !(J = J.call(W, C[1])).done) return J;
                    if (W = 0, J) C = [C[0] & 2, J.value];
                    switch (C[0]) {
                        case 0:
                        case 1:
                            J = C;
                            break;
                        case 4:
                            return I.label++, {
                                value: C[1],
                                done: !1
                            };
                        case 5:
                            I.label++, W = C[1], C = [0];
                            continue;
                        case 7:
                            C = I.ops.pop(), I.trys.pop();
                            continue;
                        default:
                            if ((J = I.trys, !(J = J.length > 0 && J[J.length - 1])) && (C[0] === 6 || C[0] === 2)) {
                                I = 0;
                                continue
                            }
                            if (C[0] === 3 && (!J || C[1] > J[0] && C[1] < J[3])) {
                                I.label = C[1];
                                break
                            }
                            if (C[0] === 6 && I.label < J[1]) {
                                I.label = J[1], J = C;
                                break
                            }
                            if (J && I.label < J[2]) {
                                I.label = J[2], I.ops.push(C);
                                break
                            }
                            if (J[2]) I.ops.pop();
                            I.trys.pop();
                            continue
                    }
                    C = F.call(G, I)
                } catch (H) {
                    C = [6, H], W = 0
                } finally {
                    Y = J = 0
                }
                if (C[0] & 5) throw C[1];
                return {
                    value: C[0] ? C[1] : void 0,
                    done: !0
                }
            }
        }, pHA = function(G, F) {
            for (var I in G)
                if (I !== "default" && !Object.prototype.hasOwnProperty.call(F, I)) dz1(F, G, I)
        }, dz1 = Object.create ? function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            var W = Object.getOwnPropertyDescriptor(F, I);
            if (!W || ("get" in W ? !F.__esModule : W.writable || W.configurable)) W = {
                enumerable: !0,
                get: function() {
                    return F[I]
                }
            };
            Object.defineProperty(G, Y, W)
        } : function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            G[Y] = F[I]
        }, mz1 = function(G) {
            var F = typeof Symbol === "function" && Symbol.iterator,
                I = F && G[F],
                Y = 0;
            if (I) return I.call(G);
            if (G && typeof G.length === "number") return {
                next: function() {
                    if (G && Y >= G.length) G = void 0;
                    return {
                        value: G && G[Y++],
                        done: !G
                    }
                }
            };
            throw new TypeError(F ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, dt1 = function(G, F) {
            var I = typeof Symbol === "function" && G[Symbol.iterator];
            if (!I) return G;
            var Y = I.call(G),
                W, J = [],
                X;
            try {
                while ((F === void 0 || F-- > 0) && !(W = Y.next()).done) J.push(W.value)
            } catch (V) {
                X = {
                    error: V
                }
            } finally {
                try {
                    if (W && !W.done && (I = Y.return)) I.call(Y)
                } finally {
                    if (X) throw X.error
                }
            }
            return J
        }, iHA = function() {
            for (var G = [], F = 0; F < arguments.length; F++) G = G.concat(dt1(arguments[F]));
            return G
        }, nHA = function() {
            for (var G = 0, F = 0, I = arguments.length; F < I; F++) G += arguments[F].length;
            for (var Y = Array(G), W = 0, F = 0; F < I; F++)
                for (var J = arguments[F], X = 0, V = J.length; X < V; X++, W++) Y[W] = J[X];
            return Y
        }, aHA = function(G, F, I) {
            if (I || arguments.length === 2) {
                for (var Y = 0, W = F.length, J; Y < W; Y++)
                    if (J || !(Y in F)) {
                        if (!J) J = Array.prototype.slice.call(F, 0, Y);
                        J[Y] = F[Y]
                    }
            }
            return G.concat(J || Array.prototype.slice.call(F))
        }, ki = function(G) {
            return this instanceof ki ? (this.v = G, this) : new ki(G)
        }, sHA = function(G, F, I) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Y = I.apply(G, F || []),
                W, J = [];
            return W = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), V("next"), V("throw"), V("return", X), W[Symbol.asyncIterator] = function() {
                return this
            }, W;

            function X(L) {
                return function(N) {
                    return Promise.resolve(N).then(L, z)
                }
            }

            function V(L, N) {
                if (Y[L]) {
                    if (W[L] = function(R) {
                            return new Promise(function(O, P) {
                                J.push([L, R, O, P]) > 1 || K(L, R)
                            })
                        }, N) W[L] = N(W[L])
                }
            }

            function K(L, N) {
                try {
                    C(Y[L](N))
                } catch (R) {
                    $(J[0][3], R)
                }
            }

            function C(L) {
                L.value instanceof ki ? Promise.resolve(L.value.v).then(H, z) : $(J[0][2], L)
            }

            function H(L) {
                K("next", L)
            }

            function z(L) {
                K("throw", L)
            }

            function $(L, N) {
                if (L(N), J.shift(), J.length) K(J[0][0], J[0][1])
            }
        }, rHA = function(G) {
            var F, I;
            return F = {}, Y("next"), Y("throw", function(W) {
                throw W
            }), Y("return"), F[Symbol.iterator] = function() {
                return this
            }, F;

            function Y(W, J) {
                F[W] = G[W] ? function(X) {
                    return (I = !I) ? {
                        value: ki(G[W](X)),
                        done: !1
                    } : J ? J(X) : X
                } : J
            }
        }, oHA = function(G) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var F = G[Symbol.asyncIterator],
                I;
            return F ? F.call(G) : (G = typeof mz1 === "function" ? mz1(G) : G[Symbol.iterator](), I = {}, Y("next"), Y("throw"), Y("return"), I[Symbol.asyncIterator] = function() {
                return this
            }, I);

            function Y(J) {
                I[J] = G[J] && function(X) {
                    return new Promise(function(V, K) {
                        X = G[J](X), W(V, K, X.done, X.value)
                    })
                }
            }

            function W(J, X, V, K) {
                Promise.resolve(K).then(function(C) {
                    J({
                        value: C,
                        done: V
                    })
                }, X)
            }
        }, tHA = function(G, F) {
            if (Object.defineProperty) Object.defineProperty(G, "raw", {
                value: F
            });
            else G.raw = F;
            return G
        };
        var Q = Object.create ? function(G, F) {
                Object.defineProperty(G, "default", {
                    enumerable: !0,
                    value: F
                })
            } : function(G, F) {
                G.default = F
            },
            Z = function(G) {
                return Z = Object.getOwnPropertyNames || function(F) {
                    var I = [];
                    for (var Y in F)
                        if (Object.prototype.hasOwnProperty.call(F, Y)) I[I.length] = Y;
                    return I
                }, Z(G)
            };
        eHA = function(G) {
            if (G && G.__esModule) return G;
            var F = {};
            if (G != null) {
                for (var I = Z(G), Y = 0; Y < I.length; Y++)
                    if (I[Y] !== "default") dz1(F, G, I[Y])
            }
            return Q(F, G), F
        }, AzA = function(G) {
            return G && G.__esModule ? G : {
                default: G
            }
        }, BzA = function(G, F, I, Y) {
            if (I === "a" && !Y) throw new TypeError("Private accessor was defined without a getter");
            if (typeof F === "function" ? G !== F || !Y : !F.has(G)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return I === "m" ? Y : I === "a" ? Y.call(G) : Y ? Y.value : F.get(G)
        }, QzA = function(G, F, I, Y, W) {
            if (Y === "m") throw new TypeError("Private method is not writable");
            if (Y === "a" && !W) throw new TypeError("Private accessor was defined without a setter");
            if (typeof F === "function" ? G !== F || !W : !F.has(G)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Y === "a" ? W.call(G, I) : W ? W.value = I : F.set(G, I), I
        }, ZzA = function(G, F) {
            if (F === null || typeof F !== "object" && typeof F !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
            return typeof G === "function" ? F === G : G.has(F)
        }, DzA = function(G, F, I) {
            if (F !== null && F !== void 0) {
                if (typeof F !== "object" && typeof F !== "function") throw new TypeError("Object expected.");
                var Y, W;
                if (I) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    Y = F[Symbol.asyncDispose]
                }
                if (Y === void 0) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    if (Y = F[Symbol.dispose], I) W = Y
                }
                if (typeof Y !== "function") throw new TypeError("Object not disposable.");
                if (W) Y = function() {
                    try {
                        W.call(this)
                    } catch (J) {
                        return Promise.reject(J)
                    }
                };
                G.stack.push({
                    value: F,
                    dispose: Y,
                    async: I
                })
            } else if (I) G.stack.push({
                async: !0
            });
            return F
        };
        var D = typeof SuppressedError === "function" ? SuppressedError : function(G, F, I) {
            var Y = new Error(I);
            return Y.name = "SuppressedError", Y.error = G, Y.suppressed = F, Y
        };
        GzA = function(G) {
            function F(J) {
                G.error = G.hasError ? new D(J, G.error, "An error was suppressed during disposal.") : J, G.hasError = !0
            }
            var I, Y = 0;

            function W() {
                while (I = G.stack.pop()) try {
                    if (!I.async && Y === 1) return Y = 0, G.stack.push(I), Promise.resolve().then(W);
                    if (I.dispose) {
                        var J = I.dispose.call(I.value);
                        if (I.async) return Y |= 2, Promise.resolve(J).then(W, function(X) {
                            return F(X), W()
                        })
                    } else Y |= 1
                } catch (X) {
                    F(X)
                }
                if (Y === 1) return G.hasError ? Promise.reject(G.error) : Promise.resolve();
                if (G.hasError) throw G.error
            }
            return W()
        }, FzA = function(G, F) {
            if (typeof G === "string" && /^\.\.?\//.test(G)) return G.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(I, Y, W, J, X) {
                return Y ? F ? ".jsx" : ".js" : W && (!J || !X) ? I : W + J + "." + X.toLowerCase() + "js"
            });
            return G
        }, A("__extends", _HA), A("__assign", xHA), A("__rest", vHA), A("__decorate", bHA), A("__param", fHA), A("__esDecorate", hHA), A("__runInitializers", gHA), A("__propKey", uHA), A("__setFunctionName", mHA), A("__metadata", dHA), A("__awaiter", cHA), A("__generator", lHA), A("__exportStar", pHA), A("__createBinding", dz1), A("__values", mz1), A("__read", dt1), A("__spread", iHA), A("__spreadArrays", nHA), A("__spreadArray", aHA), A("__await", ki), A("__asyncGenerator", sHA), A("__asyncDelegator", rHA), A("__asyncValues", oHA), A("__makeTemplateObject", tHA), A("__importStar", eHA), A("__importDefault", AzA), A("__classPrivateFieldGet", BzA), A("__classPrivateFieldSet", QzA), A("__classPrivateFieldIn", ZzA), A("__addDisposableResource", DzA), A("__disposeResources", GzA), A("__rewriteRelativeImportExtension", FzA)
    })
});
var YzA = E((F95, YKQ) => {
    YKQ.exports = {
        name: "@aws-sdk/client-sso",
        description: "AWS SDK for JavaScript Sso Client for Node.js, Browser and React Native",
        version: "3.797.0",
        scripts: {
            build: "concurrently 'yarn:build:cjs' 'yarn:build:es' 'yarn:build:types'",
            "build:cjs": "node ../../scripts/compilation/inline client-sso",
            "build:es": "tsc -p tsconfig.es.json",
            "build:include:deps": "lerna run --scope $npm_package_name --include-dependencies build",
            "build:types": "tsc -p tsconfig.types.json",
            "build:types:downlevel": "downlevel-dts dist-types dist-types/ts3.4",
            clean: "rimraf ./dist-* && rimraf *.tsbuildinfo",
            "extract:docs": "api-extractor run --local",
            "generate:client": "node ../../scripts/generate-clients/single-service --solo sso"
        },
        main: "./dist-cjs/index.js",
        types: "./dist-types/index.d.ts",
        module: "./dist-es/index.js",
        sideEffects: !1,
        dependencies: {
            "@aws-crypto/sha256-browser": "5.2.0",
            "@aws-crypto/sha256-js": "5.2.0",
            "@aws-sdk/core": "3.796.0",
            "@aws-sdk/middleware-host-header": "3.775.0",
            "@aws-sdk/middleware-logger": "3.775.0",
            "@aws-sdk/middleware-recursion-detection": "3.775.0",
            "@aws-sdk/middleware-user-agent": "3.796.0",
            "@aws-sdk/region-config-resolver": "3.775.0",
            "@aws-sdk/types": "3.775.0",
            "@aws-sdk/util-endpoints": "3.787.0",
            "@aws-sdk/util-user-agent-browser": "3.775.0",
            "@aws-sdk/util-user-agent-node": "3.796.0",
            "@smithy/config-resolver": "^4.1.0",
            "@smithy/core": "^3.2.0",
            "@smithy/fetch-http-handler": "^5.0.2",
            "@smithy/hash-node": "^4.0.2",
            "@smithy/invalid-dependency": "^4.0.2",
            "@smithy/middleware-content-length": "^4.0.2",
            "@smithy/middleware-endpoint": "^4.1.0",
            "@smithy/middleware-retry": "^4.1.0",
            "@smithy/middleware-serde": "^4.0.3",
            "@smithy/middleware-stack": "^4.0.2",
            "@smithy/node-config-provider": "^4.0.2",
            "@smithy/node-http-handler": "^4.0.4",
            "@smithy/protocol-http": "^5.1.0",
            "@smithy/smithy-client": "^4.2.0",
            "@smithy/types": "^4.2.0",
            "@smithy/url-parser": "^4.0.2",
            "@smithy/util-base64": "^4.0.0",
            "@smithy/util-body-length-browser": "^4.0.0",
            "@smithy/util-body-length-node": "^4.0.0",
            "@smithy/util-defaults-mode-browser": "^4.0.8",
            "@smithy/util-defaults-mode-node": "^4.0.8",
            "@smithy/util-endpoints": "^3.0.2",
            "@smithy/util-middleware": "^4.0.2",
            "@smithy/util-retry": "^4.0.2",
            "@smithy/util-utf8": "^4.0.0",
            tslib: "^2.6.2"
        },
        devDependencies: {
            "@tsconfig/node18": "18.2.4",
            "@types/node": "^18.19.69",
            concurrently: "7.0.0",
            "downlevel-dts": "0.10.1",
            rimraf: "3.0.2",
            typescript: "~5.2.2"
        },
        engines: {
            node: ">=18.0.0"
        },
        typesVersions: {
            "<4.0": {
                "dist-types/*": ["dist-types/ts3.4/*"]
            }
        },
        files: ["dist-*/**"],
        author: {
            name: "AWS SDK for JavaScript Team",
            url: "https://aws.amazon.com/javascript/"
        },
        license: "Apache-2.0",
        browser: {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.browser"
        },
        "react-native": {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.native"
        },
        homepage: "https://github.com/aws/aws-sdk-js-v3/tree/main/clients/client-sso",
        repository: {
            type: "git",
            url: "https://github.com/aws/aws-sdk-js-v3.git",
            directory: "clients/client-sso"
        }
    }
});
var FQ1 = E((I95, HzA) => {
    var {
        defineProperty: pz1,
        getOwnPropertyDescriptor: WKQ,
        getOwnPropertyNames: JKQ
    } = Object, XKQ = Object.prototype.hasOwnProperty, lz1 = (A, B) => pz1(A, "name", {
        value: B,
        configurable: !0
    }), VKQ = (A, B) => {
        for (var Q in B) pz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, KKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of JKQ(B))
                if (!XKQ.call(A, D) && D !== Q) pz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = WKQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, CKQ = (A) => KKQ(pz1({}, "__esModule", {
        value: !0
    }), A), JzA = {};
    VKQ(JzA, {
        NODE_APP_ID_CONFIG_OPTIONS: () => wKQ,
        UA_APP_ID_ENV_NAME: () => KzA,
        UA_APP_ID_INI_NAME: () => CzA,
        createDefaultUserAgentProvider: () => VzA,
        crtAvailability: () => XzA,
        defaultUserAgent: () => zKQ
    });
    HzA.exports = CKQ(JzA);
    var WzA = W1("os"),
        ct1 = W1("process"),
        XzA = {
            isCrtAvailable: !1
        },
        HKQ = lz1(() => {
            if (XzA.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        VzA = lz1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${WzA.platform()}`, WzA.release()],
                        ["lang/js"],
                        ["md/nodejs", `${ct1.versions.node}`]
                    ],
                    D = HKQ();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (ct1.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${ct1.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        zKQ = VzA,
        EKQ = yi(),
        KzA = "AWS_SDK_UA_APP_ID",
        CzA = "sdk_ua_app_id",
        UKQ = "sdk-ua-app-id",
        wKQ = {
            environmentVariableSelector: lz1((A) => A[KzA], "environmentVariableSelector"),
            configFileSelector: lz1((A) => A[CzA] ?? A[UKQ], "configFileSelector"),
            default: EKQ.DEFAULT_UA_APP_ID
        }
});
var lt1 = E((Y95, MzA) => {
    var {
        defineProperty: iz1,
        getOwnPropertyDescriptor: $KQ,
        getOwnPropertyNames: qKQ
    } = Object, NKQ = Object.prototype.hasOwnProperty, nz1 = (A, B) => iz1(A, "name", {
        value: B,
        configurable: !0
    }), LKQ = (A, B) => {
        for (var Q in B) iz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, MKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qKQ(B))
                if (!NKQ.call(A, D) && D !== Q) iz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $KQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, RKQ = (A) => MKQ(iz1({}, "__esModule", {
        value: !0
    }), A), zzA = {};
    LKQ(zzA, {
        AlgorithmId: () => $zA,
        EndpointURLScheme: () => wzA,
        FieldPosition: () => qzA,
        HttpApiKeyAuthLocation: () => UzA,
        HttpAuthLocation: () => EzA,
        IniSectionType: () => NzA,
        RequestHandlerProtocol: () => LzA,
        SMITHY_CONTEXT_KEY: () => jKQ,
        getDefaultClientConfiguration: () => PKQ,
        resolveDefaultRuntimeConfig: () => SKQ
    });
    MzA.exports = RKQ(zzA);
    var EzA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(EzA || {}),
        UzA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(UzA || {}),
        wzA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(wzA || {}),
        $zA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })($zA || {}),
        OKQ = nz1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        TKQ = nz1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        PKQ = nz1((A) => {
            return OKQ(A)
        }, "getDefaultClientConfiguration"),
        SKQ = nz1((A) => {
            return TKQ(A)
        }, "resolveDefaultRuntimeConfig"),
        qzA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(qzA || {}),
        jKQ = "__smithy_context",
        NzA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(NzA || {}),
        LzA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(LzA || {})
});
var XQ1 = E((W95, dzA) => {
    var {
        defineProperty: rz1,
        getOwnPropertyDescriptor: yKQ,
        getOwnPropertyNames: kKQ
    } = Object, _KQ = Object.prototype.hasOwnProperty, k2 = (A, B) => rz1(A, "name", {
        value: B,
        configurable: !0
    }), xKQ = (A, B) => {
        for (var Q in B) rz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kKQ(B))
                if (!_KQ.call(A, D) && D !== Q) rz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yKQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, bKQ = (A) => vKQ(rz1({}, "__esModule", {
        value: !0
    }), A), OzA = {};
    xKQ(OzA, {
        Client: () => fKQ,
        Command: () => PzA,
        LazyJsonString: () => vh,
        NoOpLogger: () => _CQ,
        SENSITIVE_STRING: () => gKQ,
        ServiceException: () => $CQ,
        _json: () => ot1,
        collectBody: () => pt1.collectBody,
        convertMap: () => xCQ,
        createAggregatedClient: () => uKQ,
        dateToUtcString: () => xzA,
        decorateServiceException: () => vzA,
        emitWarningIfUnsupportedVersion: () => MCQ,
        expectBoolean: () => dKQ,
        expectByte: () => rt1,
        expectFloat32: () => az1,
        expectInt: () => lKQ,
        expectInt32: () => at1,
        expectLong: () => WQ1,
        expectNonNull: () => iKQ,
        expectNumber: () => YQ1,
        expectObject: () => SzA,
        expectShort: () => st1,
        expectString: () => nKQ,
        expectUnion: () => aKQ,
        extendedEncodeURIComponent: () => pt1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => yCQ,
        getDefaultClientConfiguration: () => SCQ,
        getDefaultExtensionConfiguration: () => fzA,
        getValueFromTextNode: () => hzA,
        handleFloat: () => oKQ,
        isSerializableHeaderValue: () => kCQ,
        limitedParseDouble: () => Ae1,
        limitedParseFloat: () => tKQ,
        limitedParseFloat32: () => eKQ,
        loadConfigsForDefaultMode: () => LCQ,
        logger: () => JQ1,
        map: () => Qe1,
        parseBoolean: () => mKQ,
        parseEpochTimestamp: () => XCQ,
        parseRfc3339DateTime: () => DCQ,
        parseRfc3339DateTimeWithOffset: () => FCQ,
        parseRfc7231DateTime: () => JCQ,
        quoteHeader: () => uzA,
        resolveDefaultRuntimeConfig: () => jCQ,
        resolvedPath: () => pt1.resolvedPath,
        serializeDateTime: () => uCQ,
        serializeFloat: () => gCQ,
        splitEvery: () => mzA,
        splitHeader: () => mCQ,
        strictParseByte: () => _zA,
        strictParseDouble: () => et1,
        strictParseFloat: () => sKQ,
        strictParseFloat32: () => jzA,
        strictParseInt: () => ACQ,
        strictParseInt32: () => BCQ,
        strictParseLong: () => kzA,
        strictParseShort: () => _i,
        take: () => vCQ,
        throwDefaultError: () => bzA,
        withBaseException: () => qCQ
    });
    dzA.exports = bKQ(OzA);
    var TzA = Jw(),
        fKQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = TzA.constructStack()
            }
            static {
                k2(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        pt1 = T6(),
        nt1 = lt1(),
        PzA = class {
            constructor() {
                this.middlewareStack = TzA.constructStack()
            }
            static {
                k2(this, "Command")
            }
            static classBuilder() {
                return new hKQ
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [nt1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        hKQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                k2(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends PzA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        k2(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        gKQ = "***SensitiveInformation***",
        uKQ = k2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = k2(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        mKQ = k2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        dKQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) JQ1.warn(sz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") JQ1.warn(sz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        YQ1 = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) JQ1.warn(sz1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        cKQ = Math.ceil(340282346638528860000000000000000000000),
        az1 = k2((A) => {
            let B = YQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > cKQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        WQ1 = k2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        lKQ = WQ1,
        at1 = k2((A) => tt1(A, 32), "expectInt32"),
        st1 = k2((A) => tt1(A, 16), "expectShort"),
        rt1 = k2((A) => tt1(A, 8), "expectByte"),
        tt1 = k2((A, B) => {
            let Q = WQ1(A);
            if (Q !== void 0 && pKQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        pKQ = k2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        iKQ = k2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        SzA = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        nKQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return JQ1.warn(sz1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        aKQ = k2((A) => {
            if (A === null || A === void 0) return;
            let B = SzA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        et1 = k2((A) => {
            if (typeof A == "string") return YQ1(vi(A));
            return YQ1(A)
        }, "strictParseDouble"),
        sKQ = et1,
        jzA = k2((A) => {
            if (typeof A == "string") return az1(vi(A));
            return az1(A)
        }, "strictParseFloat32"),
        rKQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        vi = k2((A) => {
            let B = A.match(rKQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        Ae1 = k2((A) => {
            if (typeof A == "string") return yzA(A);
            return YQ1(A)
        }, "limitedParseDouble"),
        oKQ = Ae1,
        tKQ = Ae1,
        eKQ = k2((A) => {
            if (typeof A == "string") return yzA(A);
            return az1(A)
        }, "limitedParseFloat32"),
        yzA = k2((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw new Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        kzA = k2((A) => {
            if (typeof A === "string") return WQ1(vi(A));
            return WQ1(A)
        }, "strictParseLong"),
        ACQ = kzA,
        BCQ = k2((A) => {
            if (typeof A === "string") return at1(vi(A));
            return at1(A)
        }, "strictParseInt32"),
        _i = k2((A) => {
            if (typeof A === "string") return st1(vi(A));
            return st1(A)
        }, "strictParseShort"),
        _zA = k2((A) => {
            if (typeof A === "string") return rt1(vi(A));
            return rt1(A)
        }, "strictParseByte"),
        sz1 = k2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        JQ1 = {
            warn: console.warn
        },
        QCQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        Be1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function xzA(A) {
        let B = A.getUTCFullYear(),
            Q = A.getUTCMonth(),
            Z = A.getUTCDay(),
            D = A.getUTCDate(),
            G = A.getUTCHours(),
            F = A.getUTCMinutes(),
            I = A.getUTCSeconds(),
            Y = D < 10 ? `0${D}` : `${D}`,
            W = G < 10 ? `0${G}` : `${G}`,
            J = F < 10 ? `0${F}` : `${F}`,
            X = I < 10 ? `0${I}` : `${I}`;
        return `${QCQ[Z]}, ${Y} ${Be1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    k2(xzA, "dateToUtcString");
    var ZCQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        DCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = ZCQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = _i(xi(Z)), X = xN(D, "month", 1, 12), V = xN(G, "day", 1, 31);
            return IQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        GCQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        FCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = GCQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = _i(xi(Z)), V = xN(D, "month", 1, 12), K = xN(G, "day", 1, 31), C = IQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - wCQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        ICQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        YCQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        WCQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        JCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = ICQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return IQ1(_i(xi(G)), it1(D), xN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = YCQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return CCQ(IQ1(VCQ(G), it1(D), xN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = WCQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return IQ1(_i(xi(W)), it1(Z), xN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        XCQ = k2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = et1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        IQ1 = k2((A, B, Q, Z) => {
            let D = B - 1;
            return zCQ(A, D, Q), new Date(Date.UTC(A, D, Q, xN(Z.hours, "hour", 0, 23), xN(Z.minutes, "minute", 0, 59), xN(Z.seconds, "seconds", 0, 60), UCQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        VCQ = k2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + _i(xi(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        KCQ = 1576800000000,
        CCQ = k2((A) => {
            if (A.getTime() - new Date().getTime() > KCQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        it1 = k2((A) => {
            let B = Be1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        HCQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        zCQ = k2((A, B, Q) => {
            let Z = HCQ[B];
            if (B === 1 && ECQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${Be1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        ECQ = k2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        xN = k2((A, B, Q, Z) => {
            let D = _zA(xi(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        UCQ = k2((A) => {
            if (A === null || A === void 0) return 0;
            return jzA("0." + A) * 1000
        }, "parseMilliseconds"),
        wCQ = k2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        xi = k2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        $CQ = class A extends Error {
            static {
                k2(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        vzA = k2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        bzA = k2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = NCQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw vzA(F, B)
        }, "throwDefaultError"),
        qCQ = k2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                bzA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        NCQ = k2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        LCQ = k2((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        RzA = !1,
        MCQ = k2((A) => {
            if (A && !RzA && parseInt(A.substring(1, A.indexOf("."))) < 16) RzA = !0
        }, "emitWarningIfUnsupportedVersion"),
        RCQ = k2((A) => {
            let B = [];
            for (let Q in nt1.AlgorithmId) {
                let Z = nt1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        OCQ = k2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        TCQ = k2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        PCQ = k2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        fzA = k2((A) => {
            return Object.assign(RCQ(A), TCQ(A))
        }, "getDefaultExtensionConfiguration"),
        SCQ = fzA,
        jCQ = k2((A) => {
            return Object.assign(OCQ(A), PCQ(A))
        }, "resolveDefaultRuntimeConfig"),
        yCQ = k2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        hzA = k2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = hzA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        kCQ = k2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        vh = k2(function A(B) {
            return Object.assign(new String(B), {
                deserializeJSON() {
                    return JSON.parse(String(B))
                },
                toString() {
                    return String(B)
                },
                toJSON() {
                    return String(B)
                }
            })
        }, "LazyJsonString");
    vh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof vh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return vh(String(A));
        return vh(JSON.stringify(A))
    };
    vh.fromObject = vh.from;
    var _CQ = class {
        static {
            k2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Qe1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, bCQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            gzA(Z, null, G, F)
        }
        return Z
    }
    k2(Qe1, "map");
    var xCQ = k2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        vCQ = k2((A, B) => {
            let Q = {};
            for (let Z in B) gzA(Q, A, B, Z);
            return Q
        }, "take"),
        bCQ = k2((A, B, Q) => {
            return Qe1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        gzA = k2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = fCQ, Y = hCQ, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        fCQ = k2((A) => A != null, "nonNullish"),
        hCQ = k2((A) => A, "pass");

    function uzA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    k2(uzA, "quoteHeader");
    var gCQ = k2((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        uCQ = k2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        ot1 = k2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(ot1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = ot1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function mzA(A, B, Q) {
        if (Q <= 0 || !Number.isInteger(Q)) throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
        let Z = A.split(B);
        if (Q === 1) return Z;
        let D = [],
            G = "";
        for (let F = 0; F < Z.length; F++) {
            if (G === "") G = Z[F];
            else G += B + Z[F];
            if ((F + 1) % Q === 0) D.push(G), G = ""
        }
        if (G !== "") D.push(G);
        return D
    }
    k2(mzA, "splitEvery");
    var mCQ = k2((A) => {
        let B = A.length,
            Q = [],
            Z = !1,
            D = void 0,
            G = 0;
        for (let F = 0; F < B; ++F) {
            let I = A[F];
            switch (I) {
                case '"':
                    if (D !== "\\") Z = !Z;
                    break;
                case ",":
                    if (!Z) Q.push(A.slice(G, F)), G = F + 1;
                    break;
                default:
            }
            D = I
        }
        return Q.push(A.slice(G)), Q.map((F) => {
            F = F.trim();
            let I = F.length;
            if (I < 2) return F;
            if (F[0] === '"' && F[I - 1] === '"') F = F.slice(1, I - 1);
            return F.replace(/\\"/g, '"')
        })
    }, "splitHeader")
});
var pzA = E((czA) => {
    Object.defineProperty(czA, "__esModule", {
        value: !0
    });
    czA.fromBase64 = void 0;
    var dCQ = DZ(),
        cCQ = /^[A-Za-z0-9+/]*={0,2}$/,
        lCQ = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!cCQ.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = dCQ.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    czA.fromBase64 = lCQ
});
var azA = E((izA) => {
    Object.defineProperty(izA, "__esModule", {
        value: !0
    });
    izA.toBase64 = void 0;
    var pCQ = DZ(),
        iCQ = nB(),
        nCQ = (A) => {
            let B;
            if (typeof A === "string") B = iCQ.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return pCQ.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    izA.toBase64 = nCQ
});
var ozA = E((E95, oz1) => {
    var {
        defineProperty: szA,
        getOwnPropertyDescriptor: aCQ,
        getOwnPropertyNames: sCQ
    } = Object, rCQ = Object.prototype.hasOwnProperty, Ze1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sCQ(B))
                if (!rCQ.call(A, D) && D !== Q) szA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = aCQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rzA = (A, B, Q) => (Ze1(A, B, "default"), Q && Ze1(Q, B, "default")), oCQ = (A) => Ze1(szA({}, "__esModule", {
        value: !0
    }), A), De1 = {};
    oz1.exports = oCQ(De1);
    rzA(De1, pzA(), oz1.exports);
    rzA(De1, azA(), oz1.exports)
});
var CEA = E((VEA) => {
    Object.defineProperty(VEA, "__esModule", {
        value: !0
    });
    VEA.ruleSet = void 0;
    var YEA = "required",
        Vz = "fn",
        Kz = "argv",
        hi = "ref",
        tzA = !0,
        ezA = "isSet",
        VQ1 = "booleanEquals",
        bi = "error",
        fi = "endpoint",
        mO = "tree",
        Ge1 = "PartitionResult",
        Fe1 = "getAttr",
        AEA = {
            [YEA]: !1,
            type: "String"
        },
        BEA = {
            [YEA]: !0,
            default: !1,
            type: "Boolean"
        },
        QEA = {
            [hi]: "Endpoint"
        },
        WEA = {
            [Vz]: VQ1,
            [Kz]: [{
                [hi]: "UseFIPS"
            }, !0]
        },
        JEA = {
            [Vz]: VQ1,
            [Kz]: [{
                [hi]: "UseDualStack"
            }, !0]
        },
        Xz = {},
        ZEA = {
            [Vz]: Fe1,
            [Kz]: [{
                [hi]: Ge1
            }, "supportsFIPS"]
        },
        XEA = {
            [hi]: Ge1
        },
        DEA = {
            [Vz]: VQ1,
            [Kz]: [!0, {
                [Vz]: Fe1,
                [Kz]: [XEA, "supportsDualStack"]
            }]
        },
        GEA = [WEA],
        FEA = [JEA],
        IEA = [{
            [hi]: "Region"
        }],
        tCQ = {
            version: "1.0",
            parameters: {
                Region: AEA,
                UseDualStack: BEA,
                UseFIPS: BEA,
                Endpoint: AEA
            },
            rules: [{
                conditions: [{
                    [Vz]: ezA,
                    [Kz]: [QEA]
                }],
                rules: [{
                    conditions: GEA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: bi
                }, {
                    conditions: FEA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: bi
                }, {
                    endpoint: {
                        url: QEA,
                        properties: Xz,
                        headers: Xz
                    },
                    type: fi
                }],
                type: mO
            }, {
                conditions: [{
                    [Vz]: ezA,
                    [Kz]: IEA
                }],
                rules: [{
                    conditions: [{
                        [Vz]: "aws.partition",
                        [Kz]: IEA,
                        assign: Ge1
                    }],
                    rules: [{
                        conditions: [WEA, JEA],
                        rules: [{
                            conditions: [{
                                [Vz]: VQ1,
                                [Kz]: [tzA, ZEA]
                            }, DEA],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: bi
                        }],
                        type: mO
                    }, {
                        conditions: GEA,
                        rules: [{
                            conditions: [{
                                [Vz]: VQ1,
                                [Kz]: [ZEA, tzA]
                            }],
                            rules: [{
                                conditions: [{
                                    [Vz]: "stringEquals",
                                    [Kz]: [{
                                        [Vz]: Fe1,
                                        [Kz]: [XEA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: bi
                        }],
                        type: mO
                    }, {
                        conditions: FEA,
                        rules: [{
                            conditions: [DEA],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: bi
                        }],
                        type: mO
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Xz,
                            headers: Xz
                        },
                        type: fi
                    }],
                    type: mO
                }],
                type: mO
            }, {
                error: "Invalid Configuration: Missing Region",
                type: bi
            }]
        };
    VEA.ruleSet = tCQ
});
var EEA = E((HEA) => {
    Object.defineProperty(HEA, "__esModule", {
        value: !0
    });
    HEA.defaultEndpointResolver = void 0;
    var eCQ = Ri(),
        Ie1 = O7(),
        AHQ = CEA(),
        BHQ = new Ie1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        QHQ = (A, B = {}) => {
            return BHQ.get(A, () => Ie1.resolveEndpoint(AHQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    HEA.defaultEndpointResolver = QHQ;
    Ie1.customEndpointFunctions.aws = eCQ.awsEndpointFunctions
});
var NEA = E(($EA) => {
    Object.defineProperty($EA, "__esModule", {
        value: !0
    });
    $EA.getRuntimeConfig = void 0;
    var ZHQ = WI(),
        DHQ = CB(),
        GHQ = XQ1(),
        FHQ = VD(),
        UEA = ozA(),
        wEA = nB(),
        IHQ = mt1(),
        YHQ = EEA(),
        WHQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? UEA.fromBase64,
                base64Encoder: A?.base64Encoder ?? UEA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? YHQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? IHQ.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new ZHQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new DHQ.NoAuthSigner
                }],
                logger: A?.logger ?? new GHQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? FHQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? wEA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? wEA.toUtf8
            }
        };
    $EA.getRuntimeConfig = WHQ
});
var PEA = E((OEA) => {
    Object.defineProperty(OEA, "__esModule", {
        value: !0
    });
    OEA.getRuntimeConfig = void 0;
    var JHQ = IzA(),
        XHQ = JHQ.__importDefault(YzA()),
        VHQ = WI(),
        LEA = FQ1(),
        tz1 = H4(),
        KHQ = mG(),
        MEA = h4(),
        gi = FZ(),
        REA = _3(),
        CHQ = dG(),
        HHQ = aD(),
        zHQ = NEA(),
        EHQ = XQ1(),
        UHQ = cG(),
        wHQ = XQ1(),
        $HQ = (A) => {
            wHQ.emitWarningIfUnsupportedVersion(process.version);
            let B = UHQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(EHQ.loadConfigsForDefaultMode),
                Z = zHQ.getRuntimeConfig(A);
            VHQ.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                bodyLengthChecker: A?.bodyLengthChecker ?? CHQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? LEA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: XHQ.default.version
                }),
                maxAttempts: A?.maxAttempts ?? gi.loadConfig(MEA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? gi.loadConfig(tz1.NODE_REGION_CONFIG_OPTIONS, {
                    ...tz1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: REA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? gi.loadConfig({
                    ...MEA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || HHQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? KHQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? REA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? gi.loadConfig(tz1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? gi.loadConfig(tz1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? gi.loadConfig(LEA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    OEA.getRuntimeConfig = $HQ
});
var KQ1 = E((N95, xEA) => {
    var {
        defineProperty: ez1,
        getOwnPropertyDescriptor: qHQ,
        getOwnPropertyNames: NHQ
    } = Object, LHQ = Object.prototype.hasOwnProperty, vN = (A, B) => ez1(A, "name", {
        value: B,
        configurable: !0
    }), MHQ = (A, B) => {
        for (var Q in B) ez1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, RHQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of NHQ(B))
                if (!LHQ.call(A, D) && D !== Q) ez1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = qHQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, OHQ = (A) => RHQ(ez1({}, "__esModule", {
        value: !0
    }), A), jEA = {};
    MHQ(jEA, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => jHQ,
        NODE_REGION_CONFIG_OPTIONS: () => SHQ,
        REGION_ENV_NAME: () => yEA,
        REGION_INI_NAME: () => kEA,
        getAwsRegionExtensionConfiguration: () => THQ,
        resolveAwsRegionExtensionConfiguration: () => PHQ,
        resolveRegionConfig: () => yHQ
    });
    xEA.exports = OHQ(jEA);
    var THQ = vN((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        PHQ = vN((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        yEA = "AWS_REGION",
        kEA = "region",
        SHQ = {
            environmentVariableSelector: vN((A) => A[yEA], "environmentVariableSelector"),
            configFileSelector: vN((A) => A[kEA], "configFileSelector"),
            default: vN(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        jHQ = {
            preferredFile: "credentials"
        },
        _EA = vN((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        SEA = vN((A) => _EA(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        yHQ = vN((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: vN(async () => {
                    if (typeof B === "string") return SEA(B);
                    let Z = await B();
                    return SEA(Z)
                }, "region"),
                useFipsEndpoint: vN(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (_EA(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
var uEA = E((L95, gEA) => {
    var {
        defineProperty: AE1,
        getOwnPropertyDescriptor: kHQ,
        getOwnPropertyNames: _HQ
    } = Object, xHQ = Object.prototype.hasOwnProperty, uy = (A, B) => AE1(A, "name", {
        value: B,
        configurable: !0
    }), vHQ = (A, B) => {
        for (var Q in B) AE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, bHQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _HQ(B))
                if (!xHQ.call(A, D) && D !== Q) AE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = kHQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, fHQ = (A) => bHQ(AE1({}, "__esModule", {
        value: !0
    }), A), vEA = {};
    vHQ(vEA, {
        Field: () => uHQ,
        Fields: () => mHQ,
        HttpRequest: () => dHQ,
        HttpResponse: () => cHQ,
        IHttpRequest: () => bEA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => hHQ,
        isValidHostname: () => hEA,
        resolveHttpHandlerRuntimeConfig: () => gHQ
    });
    gEA.exports = fHQ(vEA);
    var hHQ = uy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        gHQ = uy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        bEA = lt1(),
        uHQ = class {
            static {
                uy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = bEA.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        mHQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                uy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        dHQ = class A {
            static {
                uy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = fEA(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function fEA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    uy(fEA, "cloneQuery");
    var cHQ = class {
        static {
            uy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function hEA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    uy(hEA, "isValidHostname")
});
var CUA = E((T95, KUA) => {
    var {
        defineProperty: BE1,
        getOwnPropertyDescriptor: lHQ,
        getOwnPropertyNames: pHQ
    } = Object, iHQ = Object.prototype.hasOwnProperty, j6 = (A, B) => BE1(A, "name", {
        value: B,
        configurable: !0
    }), nHQ = (A, B) => {
        for (var Q in B) BE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, aHQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pHQ(B))
                if (!iHQ.call(A, D) && D !== Q) BE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lHQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, sHQ = (A) => aHQ(BE1({}, "__esModule", {
        value: !0
    }), A), nEA = {};
    nHQ(nEA, {
        GetRoleCredentialsCommand: () => JUA,
        GetRoleCredentialsRequestFilterSensitiveLog: () => tEA,
        GetRoleCredentialsResponseFilterSensitiveLog: () => AUA,
        InvalidRequestException: () => aEA,
        ListAccountRolesCommand: () => Ye1,
        ListAccountRolesRequestFilterSensitiveLog: () => BUA,
        ListAccountsCommand: () => We1,
        ListAccountsRequestFilterSensitiveLog: () => QUA,
        LogoutCommand: () => XUA,
        LogoutRequestFilterSensitiveLog: () => ZUA,
        ResourceNotFoundException: () => sEA,
        RoleCredentialsFilterSensitiveLog: () => eEA,
        SSO: () => VUA,
        SSOClient: () => ZE1,
        SSOServiceException: () => ui,
        TooManyRequestsException: () => rEA,
        UnauthorizedException: () => oEA,
        __Client: () => yB.Client,
        paginateListAccountRoles: () => qzQ,
        paginateListAccounts: () => NzQ
    });
    KUA.exports = sHQ(nEA);
    var mEA = r91(),
        rHQ = o91(),
        oHQ = t91(),
        dEA = yi(),
        tHQ = H4(),
        dO = CB(),
        eHQ = hG(),
        HQ1 = P6(),
        cEA = h4(),
        lEA = mt1(),
        AzQ = j6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        QE1 = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        BzQ = PEA(),
        pEA = KQ1(),
        iEA = uEA(),
        yB = XQ1(),
        QzQ = j6((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z
            } = A;
            return {
                setHttpAuthScheme(D) {
                    let G = B.findIndex((F) => F.schemeId === D.schemeId);
                    if (G === -1) B.push(D);
                    else B.splice(G, 1, D)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(D) {
                    Q = D
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(D) {
                    Z = D
                },
                credentials() {
                    return Z
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        ZzQ = j6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        DzQ = j6((A, B) => {
            let Q = Object.assign(pEA.getAwsRegionExtensionConfiguration(A), yB.getDefaultExtensionConfiguration(A), iEA.getHttpHandlerExtensionConfiguration(A), QzQ(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, pEA.resolveAwsRegionExtensionConfiguration(Q), yB.resolveDefaultRuntimeConfig(Q), iEA.resolveHttpHandlerRuntimeConfig(Q), ZzQ(Q))
        }, "resolveRuntimeExtensions"),
        ZE1 = class extends yB.Client {
            static {
                j6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = BzQ.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = AzQ(B),
                    Z = dEA.resolveUserAgentConfig(Q),
                    D = cEA.resolveRetryConfig(Z),
                    G = tHQ.resolveRegionConfig(D),
                    F = mEA.resolveHostHeaderConfig(G),
                    I = HQ1.resolveEndpointConfig(F),
                    Y = lEA.resolveHttpAuthSchemeConfig(I),
                    W = DzQ(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(dEA.getUserAgentPlugin(this.config)), this.middlewareStack.use(cEA.getRetryPlugin(this.config)), this.middlewareStack.use(eHQ.getContentLengthPlugin(this.config)), this.middlewareStack.use(mEA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(rHQ.getLoggerPlugin(this.config)), this.middlewareStack.use(oHQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(dO.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: lEA.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: j6(async (J) => new dO.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(dO.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        DE1 = y3(),
        ui = class A extends yB.ServiceException {
            static {
                j6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        aEA = class A extends ui {
            static {
                j6(this, "InvalidRequestException")
            }
            name = "InvalidRequestException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        sEA = class A extends ui {
            static {
                j6(this, "ResourceNotFoundException")
            }
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        rEA = class A extends ui {
            static {
                j6(this, "TooManyRequestsException")
            }
            name = "TooManyRequestsException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "TooManyRequestsException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        oEA = class A extends ui {
            static {
                j6(this, "UnauthorizedException")
            }
            name = "UnauthorizedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "UnauthorizedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        tEA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        eEA = j6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: yB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: yB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        AUA = j6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: eEA(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        BUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        QUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        ZUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        CQ1 = WI(),
        GzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/federation/credentials");
            let D = yB.map({
                    [wzQ]: [, yB.expectNonNull(A[UzQ], "roleName")],
                    [GUA]: [, yB.expectNonNull(A[DUA], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        FzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/assignment/roles");
            let D = yB.map({
                    [WUA]: [, A[YUA]],
                    [IUA]: [() => A.maxResults !== void 0, () => A[FUA].toString()],
                    [GUA]: [, yB.expectNonNull(A[DUA], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        IzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/assignment/accounts");
            let D = yB.map({
                    [WUA]: [, A[YUA]],
                    [IUA]: [() => A.maxResults !== void 0, () => A[FUA].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        YzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        WzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    roleCredentials: yB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        JzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    nextToken: yB.expectString,
                    roleList: yB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        XzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    accountList: yB._json,
                    nextToken: yB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        VzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                $metadata: my(A)
            });
            return await yB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        GE1 = j6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await CQ1.parseJsonErrorBody(A.body, B)
                },
                Z = CQ1.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await CzQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await HzQ(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await zzQ(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await EzQ(Q, B);
                default:
                    let D = Q.body;
                    return KzQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        KzQ = yB.withBaseException(ui),
        CzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new aEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        HzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new sEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        zzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new rEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        EzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new oEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        my = j6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        DUA = "accountId",
        FE1 = "accessToken",
        GUA = "account_id",
        FUA = "maxResults",
        IUA = "max_result",
        YUA = "nextToken",
        WUA = "next_token",
        UzQ = "roleName",
        wzQ = "role_name",
        IE1 = "x-amz-sso_bearer_token",
        JUA = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(tEA, AUA).ser(GzQ).de(WzQ).build() {
            static {
                j6(this, "GetRoleCredentialsCommand")
            }
        },
        Ye1 = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(BUA, void 0).ser(FzQ).de(JzQ).build() {
            static {
                j6(this, "ListAccountRolesCommand")
            }
        },
        We1 = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(QUA, void 0).ser(IzQ).de(XzQ).build() {
            static {
                j6(this, "ListAccountsCommand")
            }
        },
        XUA = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(ZUA, void 0).ser(YzQ).de(VzQ).build() {
            static {
                j6(this, "LogoutCommand")
            }
        },
        $zQ = {
            GetRoleCredentialsCommand: JUA,
            ListAccountRolesCommand: Ye1,
            ListAccountsCommand: We1,
            LogoutCommand: XUA
        },
        VUA = class extends ZE1 {
            static {
                j6(this, "SSO")
            }
        };
    yB.createAggregatedClient($zQ, VUA);
    var qzQ = dO.createPaginator(ZE1, Ye1, "nextToken", "nextToken", "maxResults"),
        NzQ = dO.createPaginator(ZE1, We1, "nextToken", "nextToken", "maxResults")
});
var Je1 = E((x95, LUA) => {
    var {
        defineProperty: YE1,
        getOwnPropertyDescriptor: LzQ,
        getOwnPropertyNames: MzQ
    } = Object, RzQ = Object.prototype.hasOwnProperty, WE1 = (A, B) => YE1(A, "name", {
        value: B,
        configurable: !0
    }), OzQ = (A, B) => {
        for (var Q in B) YE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TzQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MzQ(B))
                if (!RzQ.call(A, D) && D !== Q) YE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LzQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PzQ = (A) => TzQ(YE1({}, "__esModule", {
        value: !0
    }), A), HUA = {};
    OzQ(HUA, {
        AlgorithmId: () => wUA,
        EndpointURLScheme: () => UUA,
        FieldPosition: () => $UA,
        HttpApiKeyAuthLocation: () => EUA,
        HttpAuthLocation: () => zUA,
        IniSectionType: () => qUA,
        RequestHandlerProtocol: () => NUA,
        SMITHY_CONTEXT_KEY: () => _zQ,
        getDefaultClientConfiguration: () => yzQ,
        resolveDefaultRuntimeConfig: () => kzQ
    });
    LUA.exports = PzQ(HUA);
    var zUA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(zUA || {}),
        EUA = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(EUA || {}),
        UUA = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(UUA || {}),
        wUA = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(wUA || {}),
        SzQ = WE1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        jzQ = WE1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        yzQ = WE1((A) => {
            return SzQ(A)
        }, "getDefaultClientConfiguration"),
        kzQ = WE1((A) => {
            return jzQ(A)
        }, "resolveDefaultRuntimeConfig"),
        $UA = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })($UA || {}),
        _zQ = "__smithy_context",
        qUA = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(qUA || {}),
        NUA = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(NUA || {})
});
var KD = E((v95, mUA) => {
    var {
        defineProperty: VE1,
        getOwnPropertyDescriptor: xzQ,
        getOwnPropertyNames: vzQ
    } = Object, bzQ = Object.prototype.hasOwnProperty, _2 = (A, B) => VE1(A, "name", {
        value: B,
        configurable: !0
    }), fzQ = (A, B) => {
        for (var Q in B) VE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, hzQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vzQ(B))
                if (!bzQ.call(A, D) && D !== Q) VE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xzQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, gzQ = (A) => hzQ(VE1({}, "__esModule", {
        value: !0
    }), A), RUA = {};
    fzQ(RUA, {
        Client: () => uzQ,
        Command: () => TUA,
        LazyJsonString: () => bh,
        NoOpLogger: () => bEQ,
        SENSITIVE_STRING: () => dzQ,
        ServiceException: () => LEQ,
        _json: () => Ee1,
        collectBody: () => Xe1.collectBody,
        convertMap: () => fEQ,
        createAggregatedClient: () => czQ,
        dateToUtcString: () => _UA,
        decorateServiceException: () => xUA,
        emitWarningIfUnsupportedVersion: () => TEQ,
        expectBoolean: () => pzQ,
        expectByte: () => ze1,
        expectFloat32: () => JE1,
        expectInt: () => nzQ,
        expectInt32: () => Ce1,
        expectLong: () => UQ1,
        expectNonNull: () => szQ,
        expectNumber: () => EQ1,
        expectObject: () => PUA,
        expectShort: () => He1,
        expectString: () => rzQ,
        expectUnion: () => ozQ,
        extendedEncodeURIComponent: () => Xe1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => xEQ,
        getDefaultClientConfiguration: () => kEQ,
        getDefaultExtensionConfiguration: () => bUA,
        getValueFromTextNode: () => fUA,
        handleFloat: () => AEQ,
        isSerializableHeaderValue: () => vEQ,
        limitedParseDouble: () => $e1,
        limitedParseFloat: () => BEQ,
        limitedParseFloat32: () => QEQ,
        loadConfigsForDefaultMode: () => OEQ,
        logger: () => wQ1,
        map: () => Ne1,
        parseBoolean: () => lzQ,
        parseEpochTimestamp: () => CEQ,
        parseRfc3339DateTime: () => IEQ,
        parseRfc3339DateTimeWithOffset: () => WEQ,
        parseRfc7231DateTime: () => KEQ,
        quoteHeader: () => gUA,
        resolveDefaultRuntimeConfig: () => _EQ,
        resolvedPath: () => Xe1.resolvedPath,
        serializeDateTime: () => cEQ,
        serializeFloat: () => dEQ,
        splitEvery: () => uUA,
        splitHeader: () => lEQ,
        strictParseByte: () => kUA,
        strictParseDouble: () => we1,
        strictParseFloat: () => tzQ,
        strictParseFloat32: () => SUA,
        strictParseInt: () => ZEQ,
        strictParseInt32: () => DEQ,
        strictParseLong: () => yUA,
        strictParseShort: () => mi,
        take: () => hEQ,
        throwDefaultError: () => vUA,
        withBaseException: () => MEQ
    });
    mUA.exports = gzQ(RUA);
    var OUA = Jw(),
        uzQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = OUA.constructStack()
            }
            static {
                _2(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        Xe1 = T6(),
        Ke1 = Je1(),
        TUA = class {
            constructor() {
                this.middlewareStack = OUA.constructStack()
            }
            static {
                _2(this, "Command")
            }
            static classBuilder() {
                return new mzQ
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [Ke1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        mzQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                _2(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends TUA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        _2(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        dzQ = "***SensitiveInformation***",
        czQ = _2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = _2(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        lzQ = _2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        pzQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) wQ1.warn(XE1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") wQ1.warn(XE1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        EQ1 = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) wQ1.warn(XE1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        izQ = Math.ceil(340282346638528860000000000000000000000),
        JE1 = _2((A) => {
            let B = EQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > izQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        UQ1 = _2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        nzQ = UQ1,
        Ce1 = _2((A) => Ue1(A, 32), "expectInt32"),
        He1 = _2((A) => Ue1(A, 16), "expectShort"),
        ze1 = _2((A) => Ue1(A, 8), "expectByte"),
        Ue1 = _2((A, B) => {
            let Q = UQ1(A);
            if (Q !== void 0 && azQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        azQ = _2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        szQ = _2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        PUA = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        rzQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return wQ1.warn(XE1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        ozQ = _2((A) => {
            if (A === null || A === void 0) return;
            let B = PUA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        we1 = _2((A) => {
            if (typeof A == "string") return EQ1(ci(A));
            return EQ1(A)
        }, "strictParseDouble"),
        tzQ = we1,
        SUA = _2((A) => {
            if (typeof A == "string") return JE1(ci(A));
            return JE1(A)
        }, "strictParseFloat32"),
        ezQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        ci = _2((A) => {
            let B = A.match(ezQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        $e1 = _2((A) => {
            if (typeof A == "string") return jUA(A);
            return EQ1(A)
        }, "limitedParseDouble"),
        AEQ = $e1,
        BEQ = $e1,
        QEQ = _2((A) => {
            if (typeof A == "string") return jUA(A);
            return JE1(A)
        }, "limitedParseFloat32"),
        jUA = _2((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw new Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        yUA = _2((A) => {
            if (typeof A === "string") return UQ1(ci(A));
            return UQ1(A)
        }, "strictParseLong"),
        ZEQ = yUA,
        DEQ = _2((A) => {
            if (typeof A === "string") return Ce1(ci(A));
            return Ce1(A)
        }, "strictParseInt32"),
        mi = _2((A) => {
            if (typeof A === "string") return He1(ci(A));
            return He1(A)
        }, "strictParseShort"),
        kUA = _2((A) => {
            if (typeof A === "string") return ze1(ci(A));
            return ze1(A)
        }, "strictParseByte"),
        XE1 = _2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        wQ1 = {
            warn: console.warn
        },
        GEQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        qe1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function _UA(A) {
        let B = A.getUTCFullYear(),
            Q = A.getUTCMonth(),
            Z = A.getUTCDay(),
            D = A.getUTCDate(),
            G = A.getUTCHours(),
            F = A.getUTCMinutes(),
            I = A.getUTCSeconds(),
            Y = D < 10 ? `0${D}` : `${D}`,
            W = G < 10 ? `0${G}` : `${G}`,
            J = F < 10 ? `0${F}` : `${F}`,
            X = I < 10 ? `0${I}` : `${I}`;
        return `${GEQ[Z]}, ${Y} ${qe1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    _2(_UA, "dateToUtcString");
    var FEQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        IEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = FEQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = mi(di(Z)), X = bN(D, "month", 1, 12), V = bN(G, "day", 1, 31);
            return zQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        YEQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        WEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = YEQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = mi(di(Z)), V = bN(D, "month", 1, 12), K = bN(G, "day", 1, 31), C = zQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - NEQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        JEQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        XEQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        VEQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        KEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = JEQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return zQ1(mi(di(G)), Ve1(D), bN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = XEQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return EEQ(zQ1(HEQ(G), Ve1(D), bN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = VEQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return zQ1(mi(di(W)), Ve1(Z), bN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        CEQ = _2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = we1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        zQ1 = _2((A, B, Q, Z) => {
            let D = B - 1;
            return wEQ(A, D, Q), new Date(Date.UTC(A, D, Q, bN(Z.hours, "hour", 0, 23), bN(Z.minutes, "minute", 0, 59), bN(Z.seconds, "seconds", 0, 60), qEQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        HEQ = _2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + mi(di(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        zEQ = 1576800000000,
        EEQ = _2((A) => {
            if (A.getTime() - new Date().getTime() > zEQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        Ve1 = _2((A) => {
            let B = qe1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        UEQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        wEQ = _2((A, B, Q) => {
            let Z = UEQ[B];
            if (B === 1 && $EQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${qe1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        $EQ = _2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        bN = _2((A, B, Q, Z) => {
            let D = kUA(di(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        qEQ = _2((A) => {
            if (A === null || A === void 0) return 0;
            return SUA("0." + A) * 1000
        }, "parseMilliseconds"),
        NEQ = _2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        di = _2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        LEQ = class A extends Error {
            static {
                _2(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        xUA = _2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        vUA = _2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = REQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw xUA(F, B)
        }, "throwDefaultError"),
        MEQ = _2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                vUA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        REQ = _2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        OEQ = _2((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        MUA = !1,
        TEQ = _2((A) => {
            if (A && !MUA && parseInt(A.substring(1, A.indexOf("."))) < 16) MUA = !0
        }, "emitWarningIfUnsupportedVersion"),
        PEQ = _2((A) => {
            let B = [];
            for (let Q in Ke1.AlgorithmId) {
                let Z = Ke1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        SEQ = _2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        jEQ = _2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        yEQ = _2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        bUA = _2((A) => {
            return Object.assign(PEQ(A), jEQ(A))
        }, "getDefaultExtensionConfiguration"),
        kEQ = bUA,
        _EQ = _2((A) => {
            return Object.assign(SEQ(A), yEQ(A))
        }, "resolveDefaultRuntimeConfig"),
        xEQ = _2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        fUA = _2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = fUA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        vEQ = _2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        bh = _2(function A(B) {
            return Object.assign(new String(B), {
                deserializeJSON() {
                    return JSON.parse(String(B))
                },
                toString() {
                    return String(B)
                },
                toJSON() {
                    return String(B)
                }
            })
        }, "LazyJsonString");
    bh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof bh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return bh(String(A));
        return bh(JSON.stringify(A))
    };
    bh.fromObject = bh.from;
    var bEQ = class {
        static {
            _2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Ne1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, gEQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            hUA(Z, null, G, F)
        }
        return Z
    }
    _2(Ne1, "map");
    var fEQ = _2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        hEQ = _2((A, B) => {
            let Q = {};
            for (let Z in B) hUA(Q, A, B, Z);
            return Q
        }, "take"),
        gEQ = _2((A, B, Q) => {
            return Ne1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        hUA = _2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = uEQ, Y = mEQ, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        uEQ = _2((A) => A != null, "nonNullish"),
        mEQ = _2((A) => A, "pass");

    function gUA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    _2(gUA, "quoteHeader");
    var dEQ = _2((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        cEQ = _2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Ee1 = _2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Ee1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Ee1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function uUA(A, B, Q) {
        if (Q <= 0 || !Number.isInteger(Q)) throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
        let Z = A.split(B);
        if (Q === 1) return Z;
        let D = [],
            G = "";
        for (let F = 0; F < Z.length; F++) {
            if (G === "") G = Z[F];
            else G += B + Z[F];
            if ((F + 1) % Q === 0) D.push(G), G = ""
        }
        if (G !== "") D.push(G);
        return D
    }
    _2(uUA, "splitEvery");
    var lEQ = _2((A) => {
        let B = A.length,
            Q = [],
            Z = !1,
            D = void 0,
            G = 0;
        for (let F = 0; F < B; ++F) {
            let I = A[F];
            switch (I) {
                case '"':
                    if (D !== "\\") Z = !Z;
                    break;
                case ",":
                    if (!Z) Q.push(A.slice(G, F)), G = F + 1;
                    break;
                default:
            }
            D = I
        }
        return Q.push(A.slice(G)), Q.map((F) => {
            F = F.trim();
            let I = F.length;
            if (I < 2) return F;
            if (F[0] === '"' && F[I - 1] === '"') F = F.slice(1, I - 1);
            return F.replace(/\\"/g, '"')
        })
    }, "splitHeader")
});
var Me1 = E((dUA) => {
    Object.defineProperty(dUA, "__esModule", {
        value: !0
    });
    dUA.resolveHttpAuthSchemeConfig = dUA.defaultSSOOIDCHttpAuthSchemeProvider = dUA.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var pEQ = WI(),
        Le1 = C5(),
        iEQ = async (A, B, Q) => {
            return {
                operation: Le1.getSmithyContext(B).operation,
                region: await Le1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    dUA.defaultSSOOIDCHttpAuthSchemeParametersProvider = iEQ;

    function nEQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sso-oauth",
                region: A.region
            },
            propertiesExtractor: (B, Q) => ({
                signingProperties: {
                    config: B,
                    context: Q
                }
            })
        }
    }

    function aEQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var sEQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(aEQ(A));
                break
            }
            default:
                B.push(nEQ(A))
        }
        return B
    };
    dUA.defaultSSOOIDCHttpAuthSchemeProvider = sEQ;
    var rEQ = (A) => {
        let B = pEQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: Le1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    dUA.resolveHttpAuthSchemeConfig = rEQ
});
var Oe1 = E((d95, HE1) => {
    var lUA, pUA, iUA, nUA, aUA, sUA, rUA, oUA, tUA, eUA, AwA, BwA, QwA, KE1, Re1, ZwA, DwA, GwA, li, FwA, IwA, YwA, WwA, JwA, XwA, VwA, KwA, CwA, CE1, HwA, zwA, EwA;
    (function(A) {
        var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(Z) {
            A(Q(B, Q(Z)))
        });
        else if (typeof HE1 === "object" && typeof d95 === "object") A(Q(B, Q(d95)));
        else A(Q(B));

        function Q(Z, D) {
            if (Z !== B)
                if (typeof Object.create === "function") Object.defineProperty(Z, "__esModule", {
                    value: !0
                });
                else Z.__esModule = !0;
            return function(G, F) {
                return Z[G] = D ? D(G, F) : F
            }
        }
    })(function(A) {
        var B = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(G, F) {
            G.__proto__ = F
        } || function(G, F) {
            for (var I in F)
                if (Object.prototype.hasOwnProperty.call(F, I)) G[I] = F[I]
        };
        lUA = function(G, F) {
            if (typeof F !== "function" && F !== null) throw new TypeError("Class extends value " + String(F) + " is not a constructor or null");
            B(G, F);

            function I() {
                this.constructor = G
            }
            G.prototype = F === null ? Object.create(F) : (I.prototype = F.prototype, new I)
        }, pUA = Object.assign || function(G) {
            for (var F, I = 1, Y = arguments.length; I < Y; I++) {
                F = arguments[I];
                for (var W in F)
                    if (Object.prototype.hasOwnProperty.call(F, W)) G[W] = F[W]
            }
            return G
        }, iUA = function(G, F) {
            var I = {};
            for (var Y in G)
                if (Object.prototype.hasOwnProperty.call(G, Y) && F.indexOf(Y) < 0) I[Y] = G[Y];
            if (G != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var W = 0, Y = Object.getOwnPropertySymbols(G); W < Y.length; W++)
                    if (F.indexOf(Y[W]) < 0 && Object.prototype.propertyIsEnumerable.call(G, Y[W])) I[Y[W]] = G[Y[W]]
            }
            return I
        }, nUA = function(G, F, I, Y) {
            var W = arguments.length,
                J = W < 3 ? F : Y === null ? Y = Object.getOwnPropertyDescriptor(F, I) : Y,
                X;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") J = Reflect.decorate(G, F, I, Y);
            else
                for (var V = G.length - 1; V >= 0; V--)
                    if (X = G[V]) J = (W < 3 ? X(J) : W > 3 ? X(F, I, J) : X(F, I)) || J;
            return W > 3 && J && Object.defineProperty(F, I, J), J
        }, aUA = function(G, F) {
            return function(I, Y) {
                F(I, Y, G)
            }
        }, sUA = function(G, F, I, Y, W, J) {
            function X(P) {
                if (P !== void 0 && typeof P !== "function") throw new TypeError("Function expected");
                return P
            }
            var V = Y.kind,
                K = V === "getter" ? "get" : V === "setter" ? "set" : "value",
                C = !F && G ? Y.static ? G : G.prototype : null,
                H = F || (C ? Object.getOwnPropertyDescriptor(C, Y.name) : {}),
                z, $ = !1;
            for (var L = I.length - 1; L >= 0; L--) {
                var N = {};
                for (var R in Y) N[R] = R === "access" ? {} : Y[R];
                for (var R in Y.access) N.access[R] = Y.access[R];
                N.addInitializer = function(P) {
                    if ($) throw new TypeError("Cannot add initializers after decoration has completed");
                    J.push(X(P || null))
                };
                var O = I[L](V === "accessor" ? {
                    get: H.get,
                    set: H.set
                } : H[K], N);
                if (V === "accessor") {
                    if (O === void 0) continue;
                    if (O === null || typeof O !== "object") throw new TypeError("Object expected");
                    if (z = X(O.get)) H.get = z;
                    if (z = X(O.set)) H.set = z;
                    if (z = X(O.init)) W.unshift(z)
                } else if (z = X(O))
                    if (V === "field") W.unshift(z);
                    else H[K] = z
            }
            if (C) Object.defineProperty(C, Y.name, H);
            $ = !0
        }, rUA = function(G, F, I) {
            var Y = arguments.length > 2;
            for (var W = 0; W < F.length; W++) I = Y ? F[W].call(G, I) : F[W].call(G);
            return Y ? I : void 0
        }, oUA = function(G) {
            return typeof G === "symbol" ? G : "".concat(G)
        }, tUA = function(G, F, I) {
            if (typeof F === "symbol") F = F.description ? "[".concat(F.description, "]") : "";
            return Object.defineProperty(G, "name", {
                configurable: !0,
                value: I ? "".concat(I, " ", F) : F
            })
        }, eUA = function(G, F) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(G, F)
        }, AwA = function(G, F, I, Y) {
            function W(J) {
                return J instanceof I ? J : new I(function(X) {
                    X(J)
                })
            }
            return new(I || (I = Promise))(function(J, X) {
                function V(H) {
                    try {
                        C(Y.next(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function K(H) {
                    try {
                        C(Y.throw(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function C(H) {
                    H.done ? J(H.value) : W(H.value).then(V, K)
                }
                C((Y = Y.apply(G, F || [])).next())
            })
        }, BwA = function(G, F) {
            var I = {
                    label: 0,
                    sent: function() {
                        if (J[0] & 1) throw J[1];
                        return J[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, W, J, X = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
            return X.next = V(0), X.throw = V(1), X.return = V(2), typeof Symbol === "function" && (X[Symbol.iterator] = function() {
                return this
            }), X;

            function V(C) {
                return function(H) {
                    return K([C, H])
                }
            }

            function K(C) {
                if (Y) throw new TypeError("Generator is already executing.");
                while (X && (X = 0, C[0] && (I = 0)), I) try {
                    if (Y = 1, W && (J = C[0] & 2 ? W.return : C[0] ? W.throw || ((J = W.return) && J.call(W), 0) : W.next) && !(J = J.call(W, C[1])).done) return J;
                    if (W = 0, J) C = [C[0] & 2, J.value];
                    switch (C[0]) {
                        case 0:
                        case 1:
                            J = C;
                            break;
                        case 4:
                            return I.label++, {
                                value: C[1],
                                done: !1
                            };
                        case 5:
                            I.label++, W = C[1], C = [0];
                            continue;
                        case 7:
                            C = I.ops.pop(), I.trys.pop();
                            continue;
                        default:
                            if ((J = I.trys, !(J = J.length > 0 && J[J.length - 1])) && (C[0] === 6 || C[0] === 2)) {
                                I = 0;
                                continue
                            }
                            if (C[0] === 3 && (!J || C[1] > J[0] && C[1] < J[3])) {
                                I.label = C[1];
                                break
                            }
                            if (C[0] === 6 && I.label < J[1]) {
                                I.label = J[1], J = C;
                                break
                            }
                            if (J && I.label < J[2]) {
                                I.label = J[2], I.ops.push(C);
                                break
                            }
                            if (J[2]) I.ops.pop();
                            I.trys.pop();
                            continue
                    }
                    C = F.call(G, I)
                } catch (H) {
                    C = [6, H], W = 0
                } finally {
                    Y = J = 0
                }
                if (C[0] & 5) throw C[1];
                return {
                    value: C[0] ? C[1] : void 0,
                    done: !0
                }
            }
        }, QwA = function(G, F) {
            for (var I in G)
                if (I !== "default" && !Object.prototype.hasOwnProperty.call(F, I)) CE1(F, G, I)
        }, CE1 = Object.create ? function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            var W = Object.getOwnPropertyDescriptor(F, I);
            if (!W || ("get" in W ? !F.__esModule : W.writable || W.configurable)) W = {
                enumerable: !0,
                get: function() {
                    return F[I]
                }
            };
            Object.defineProperty(G, Y, W)
        } : function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            G[Y] = F[I]
        }, KE1 = function(G) {
            var F = typeof Symbol === "function" && Symbol.iterator,
                I = F && G[F],
                Y = 0;
            if (I) return I.call(G);
            if (G && typeof G.length === "number") return {
                next: function() {
                    if (G && Y >= G.length) G = void 0;
                    return {
                        value: G && G[Y++],
                        done: !G
                    }
                }
            };
            throw new TypeError(F ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, Re1 = function(G, F) {
            var I = typeof Symbol === "function" && G[Symbol.iterator];
            if (!I) return G;
            var Y = I.call(G),
                W, J = [],
                X;
            try {
                while ((F === void 0 || F-- > 0) && !(W = Y.next()).done) J.push(W.value)
            } catch (V) {
                X = {
                    error: V
                }
            } finally {
                try {
                    if (W && !W.done && (I = Y.return)) I.call(Y)
                } finally {
                    if (X) throw X.error
                }
            }
            return J
        }, ZwA = function() {
            for (var G = [], F = 0; F < arguments.length; F++) G = G.concat(Re1(arguments[F]));
            return G
        }, DwA = function() {
            for (var G = 0, F = 0, I = arguments.length; F < I; F++) G += arguments[F].length;
            for (var Y = Array(G), W = 0, F = 0; F < I; F++)
                for (var J = arguments[F], X = 0, V = J.length; X < V; X++, W++) Y[W] = J[X];
            return Y
        }, GwA = function(G, F, I) {
            if (I || arguments.length === 2) {
                for (var Y = 0, W = F.length, J; Y < W; Y++)
                    if (J || !(Y in F)) {
                        if (!J) J = Array.prototype.slice.call(F, 0, Y);
                        J[Y] = F[Y]
                    }
            }
            return G.concat(J || Array.prototype.slice.call(F))
        }, li = function(G) {
            return this instanceof li ? (this.v = G, this) : new li(G)
        }, FwA = function(G, F, I) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Y = I.apply(G, F || []),
                W, J = [];
            return W = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), V("next"), V("throw"), V("return", X), W[Symbol.asyncIterator] = function() {
                return this
            }, W;

            function X(L) {
                return function(N) {
                    return Promise.resolve(N).then(L, z)
                }
            }

            function V(L, N) {
                if (Y[L]) {
                    if (W[L] = function(R) {
                            return new Promise(function(O, P) {
                                J.push([L, R, O, P]) > 1 || K(L, R)
                            })
                        }, N) W[L] = N(W[L])
                }
            }

            function K(L, N) {
                try {
                    C(Y[L](N))
                } catch (R) {
                    $(J[0][3], R)
                }
            }

            function C(L) {
                L.value instanceof li ? Promise.resolve(L.value.v).then(H, z) : $(J[0][2], L)
            }

            function H(L) {
                K("next", L)
            }

            function z(L) {
                K("throw", L)
            }

            function $(L, N) {
                if (L(N), J.shift(), J.length) K(J[0][0], J[0][1])
            }
        }, IwA = function(G) {
            var F, I;
            return F = {}, Y("next"), Y("throw", function(W) {
                throw W
            }), Y("return"), F[Symbol.iterator] = function() {
                return this
            }, F;

            function Y(W, J) {
                F[W] = G[W] ? function(X) {
                    return (I = !I) ? {
                        value: li(G[W](X)),
                        done: !1
                    } : J ? J(X) : X
                } : J
            }
        }, YwA = function(G) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var F = G[Symbol.asyncIterator],
                I;
            return F ? F.call(G) : (G = typeof KE1 === "function" ? KE1(G) : G[Symbol.iterator](), I = {}, Y("next"), Y("throw"), Y("return"), I[Symbol.asyncIterator] = function() {
                return this
            }, I);

            function Y(J) {
                I[J] = G[J] && function(X) {
                    return new Promise(function(V, K) {
                        X = G[J](X), W(V, K, X.done, X.value)
                    })
                }
            }

            function W(J, X, V, K) {
                Promise.resolve(K).then(function(C) {
                    J({
                        value: C,
                        done: V
                    })
                }, X)
            }
        }, WwA = function(G, F) {
            if (Object.defineProperty) Object.defineProperty(G, "raw", {
                value: F
            });
            else G.raw = F;
            return G
        };
        var Q = Object.create ? function(G, F) {
                Object.defineProperty(G, "default", {
                    enumerable: !0,
                    value: F
                })
            } : function(G, F) {
                G.default = F
            },
            Z = function(G) {
                return Z = Object.getOwnPropertyNames || function(F) {
                    var I = [];
                    for (var Y in F)
                        if (Object.prototype.hasOwnProperty.call(F, Y)) I[I.length] = Y;
                    return I
                }, Z(G)
            };
        JwA = function(G) {
            if (G && G.__esModule) return G;
            var F = {};
            if (G != null) {
                for (var I = Z(G), Y = 0; Y < I.length; Y++)
                    if (I[Y] !== "default") CE1(F, G, I[Y])
            }
            return Q(F, G), F
        }, XwA = function(G) {
            return G && G.__esModule ? G : {
                default: G
            }
        }, VwA = function(G, F, I, Y) {
            if (I === "a" && !Y) throw new TypeError("Private accessor was defined without a getter");
            if (typeof F === "function" ? G !== F || !Y : !F.has(G)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return I === "m" ? Y : I === "a" ? Y.call(G) : Y ? Y.value : F.get(G)
        }, KwA = function(G, F, I, Y, W) {
            if (Y === "m") throw new TypeError("Private method is not writable");
            if (Y === "a" && !W) throw new TypeError("Private accessor was defined without a setter");
            if (typeof F === "function" ? G !== F || !W : !F.has(G)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Y === "a" ? W.call(G, I) : W ? W.value = I : F.set(G, I), I
        }, CwA = function(G, F) {
            if (F === null || typeof F !== "object" && typeof F !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
            return typeof G === "function" ? F === G : G.has(F)
        }, HwA = function(G, F, I) {
            if (F !== null && F !== void 0) {
                if (typeof F !== "object" && typeof F !== "function") throw new TypeError("Object expected.");
                var Y, W;
                if (I) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    Y = F[Symbol.asyncDispose]
                }
                if (Y === void 0) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    if (Y = F[Symbol.dispose], I) W = Y
                }
                if (typeof Y !== "function") throw new TypeError("Object not disposable.");
                if (W) Y = function() {
                    try {
                        W.call(this)
                    } catch (J) {
                        return Promise.reject(J)
                    }
                };
                G.stack.push({
                    value: F,
                    dispose: Y,
                    async: I
                })
            } else if (I) G.stack.push({
                async: !0
            });
            return F
        };
        var D = typeof SuppressedError === "function" ? SuppressedError : function(G, F, I) {
            var Y = new Error(I);
            return Y.name = "SuppressedError", Y.error = G, Y.suppressed = F, Y
        };
        zwA = function(G) {
            function F(J) {
                G.error = G.hasError ? new D(J, G.error, "An error was suppressed during disposal.") : J, G.hasError = !0
            }
            var I, Y = 0;

            function W() {
                while (I = G.stack.pop()) try {
                    if (!I.async && Y === 1) return Y = 0, G.stack.push(I), Promise.resolve().then(W);
                    if (I.dispose) {
                        var J = I.dispose.call(I.value);
                        if (I.async) return Y |= 2, Promise.resolve(J).then(W, function(X) {
                            return F(X), W()
                        })
                    } else Y |= 1
                } catch (X) {
                    F(X)
                }
                if (Y === 1) return G.hasError ? Promise.reject(G.error) : Promise.resolve();
                if (G.hasError) throw G.error
            }
            return W()
        }, EwA = function(G, F) {
            if (typeof G === "string" && /^\.\.?\//.test(G)) return G.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(I, Y, W, J, X) {
                return Y ? F ? ".jsx" : ".js" : W && (!J || !X) ? I : W + J + "." + X.toLowerCase() + "js"
            });
            return G
        }, A("__extends", lUA), A("__assign", pUA), A("__rest", iUA), A("__decorate", nUA), A("__param", aUA), A("__esDecorate", sUA), A("__runInitializers", rUA), A("__propKey", oUA), A("__setFunctionName", tUA), A("__metadata", eUA), A("__awaiter", AwA), A("__generator", BwA), A("__exportStar", QwA), A("__createBinding", CE1), A("__values", KE1), A("__read", Re1), A("__spread", ZwA), A("__spreadArrays", DwA), A("__spreadArray", GwA), A("__await", li), A("__asyncGenerator", FwA), A("__asyncDelegator", IwA), A("__asyncValues", YwA), A("__makeTemplateObject", WwA), A("__importStar", JwA), A("__importDefault", XwA), A("__classPrivateFieldGet", VwA), A("__classPrivateFieldSet", KwA), A("__classPrivateFieldIn", CwA), A("__addDisposableResource", HwA), A("__disposeResources", zwA), A("__rewriteRelativeImportExtension", EwA)
    })
});