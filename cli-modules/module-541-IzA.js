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