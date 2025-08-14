var zJ0 = E((Ns2) => {
    Object.defineProperty(Ns2, "__esModule", {
        value: !0
    });
    Ns2.Client = void 0;
    var GM = Fs2(),
        FK6 = EJ0(),
        IK6 = NE(),
        Wx = b6(),
        $t = GJ(),
        CP1 = CJ0(),
        G$ = Symbol(),
        qt = Symbol(),
        Nt = Symbol(),
        NP = Symbol();

    function HJ0(A) {
        return typeof A === "function"
    }

    function Lt(A) {
        var B;
        return ((B = A.stack) === null || B === void 0 ? void 0 : B.split(`
`).slice(1).join(`
`)) || "no stack trace available"
    }
    class qs2 {
        constructor(A, B, Q = {}) {
            var Z, D;
            if (Q = Object.assign({}, Q), this[qt] = (Z = Q.interceptors) !== null && Z !== void 0 ? Z : [], delete Q.interceptors, this[Nt] = (D = Q.interceptor_providers) !== null && D !== void 0 ? D : [], delete Q.interceptor_providers, this[qt].length > 0 && this[Nt].length > 0) throw new Error("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
            if (this[NP] = Q.callInvocationTransformer, delete Q.callInvocationTransformer, Q.channelOverride) this[G$] = Q.channelOverride;
            else if (Q.channelFactoryOverride) {
                let G = Q.channelFactoryOverride;
                delete Q.channelFactoryOverride, this[G$] = G(A, B, Q)
            } else this[G$] = new FK6.ChannelImplementation(A, B, Q)
        }
        close() {
            this[G$].close()
        }
        getChannel() {
            return this[G$]
        }
        waitForReady(A, B) {
            let Q = (Z) => {
                if (Z) {
                    B(new Error("Failed to connect before the deadline"));
                    return
                }
                let D;
                try {
                    D = this[G$].getConnectivityState(!0)
                } catch (G) {
                    B(new Error("The channel has been closed"));
                    return
                }
                if (D === IK6.ConnectivityState.READY) B();
                else try {
                    this[G$].watchConnectivityState(D, A, Q)
                } catch (G) {
                    B(new Error("The channel has been closed"))
                }
            };
            setImmediate(Q)
        }
        checkOptionalUnaryResponseArguments(A, B, Q) {
            if (HJ0(A)) return {
                metadata: new $t.Metadata,
                options: {},
                callback: A
            };
            else if (HJ0(B))
                if (A instanceof $t.Metadata) return {
                    metadata: A,
                    options: {},
                    callback: B
                };
                else return {
                    metadata: new $t.Metadata,
                    options: A,
                    callback: B
                };
            else {
                if (!(A instanceof $t.Metadata && B instanceof Object && HJ0(Q))) throw new Error("Incorrect arguments passed");
                return {
                    metadata: A,
                    options: B,
                    callback: Q
                }
            }
        }
        makeUnaryRequest(A, B, Q, Z, D, G, F) {
            var I, Y;
            let W = this.checkOptionalUnaryResponseArguments(D, G, F),
                J = {
                    path: A,
                    requestStream: !1,
                    responseStream: !1,
                    requestSerialize: B,
                    responseDeserialize: Q
                },
                X = {
                    argument: Z,
                    metadata: W.metadata,
                    call: new GM.ClientUnaryCallImpl,
                    channel: this[G$],
                    methodDefinition: J,
                    callOptions: W.options,
                    callback: W.callback
                };
            if (this[NP]) X = this[NP](X);
            let V = X.call,
                K = {
                    clientInterceptors: this[qt],
                    clientInterceptorProviders: this[Nt],
                    callInterceptors: (I = X.callOptions.interceptors) !== null && I !== void 0 ? I : [],
                    callInterceptorProviders: (Y = X.callOptions.interceptor_providers) !== null && Y !== void 0 ? Y : []
                },
                C = CP1.getInterceptingCall(K, X.methodDefinition, X.callOptions, X.channel);
            V.call = C;
            let H = null,
                z = !1,
                $ = new Error;
            return C.start(X.metadata, {
                onReceiveMetadata: (L) => {
                    V.emit("metadata", L)
                },
                onReceiveMessage(L) {
                    if (H !== null) C.cancelWithStatus(Wx.Status.UNIMPLEMENTED, "Too many responses received");
                    H = L
                },
                onReceiveStatus(L) {
                    if (z) return;
                    if (z = !0, L.code === Wx.Status.OK)
                        if (H === null) {
                            let N = Lt($);
                            X.callback(GM.callErrorFromStatus({
                                code: Wx.Status.UNIMPLEMENTED,
                                details: "No message received",
                                metadata: L.metadata
                            }, N))
                        } else X.callback(null, H);
                    else {
                        let N = Lt($);
                        X.callback(GM.callErrorFromStatus(L, N))
                    }
                    $ = null, V.emit("status", L)
                }
            }), C.sendMessage(Z), C.halfClose(), V
        }
        makeClientStreamRequest(A, B, Q, Z, D, G) {
            var F, I;
            let Y = this.checkOptionalUnaryResponseArguments(Z, D, G),
                W = {
                    path: A,
                    requestStream: !0,
                    responseStream: !1,
                    requestSerialize: B,
                    responseDeserialize: Q
                },
                J = {
                    metadata: Y.metadata,
                    call: new GM.ClientWritableStreamImpl(B),
                    channel: this[G$],
                    methodDefinition: W,
                    callOptions: Y.options,
                    callback: Y.callback
                };
            if (this[NP]) J = this[NP](J);
            let X = J.call,
                V = {
                    clientInterceptors: this[qt],
                    clientInterceptorProviders: this[Nt],
                    callInterceptors: (F = J.callOptions.interceptors) !== null && F !== void 0 ? F : [],
                    callInterceptorProviders: (I = J.callOptions.interceptor_providers) !== null && I !== void 0 ? I : []
                },
                K = CP1.getInterceptingCall(V, J.methodDefinition, J.callOptions, J.channel);
            X.call = K;
            let C = null,
                H = !1,
                z = new Error;
            return K.start(J.metadata, {
                onReceiveMetadata: ($) => {
                    X.emit("metadata", $)
                },
                onReceiveMessage($) {
                    if (C !== null) K.cancelWithStatus(Wx.Status.UNIMPLEMENTED, "Too many responses received");
                    C = $, K.startRead()
                },
                onReceiveStatus($) {
                    if (H) return;
                    if (H = !0, $.code === Wx.Status.OK)
                        if (C === null) {
                            let L = Lt(z);
                            J.callback(GM.callErrorFromStatus({
                                code: Wx.Status.UNIMPLEMENTED,
                                details: "No message received",
                                metadata: $.metadata
                            }, L))
                        } else J.callback(null, C);
                    else {
                        let L = Lt(z);
                        J.callback(GM.callErrorFromStatus($, L))
                    }
                    z = null, X.emit("status", $)
                }
            }), X
        }
        checkMetadataAndOptions(A, B) {
            let Q, Z;
            if (A instanceof $t.Metadata)
                if (Q = A, B) Z = B;
                else Z = {};
            else {
                if (A) Z = A;
                else Z = {};
                Q = new $t.Metadata
            }
            return {
                metadata: Q,
                options: Z
            }
        }
        makeServerStreamRequest(A, B, Q, Z, D, G) {
            var F, I;
            let Y = this.checkMetadataAndOptions(D, G),
                W = {
                    path: A,
                    requestStream: !1,
                    responseStream: !0,
                    requestSerialize: B,
                    responseDeserialize: Q
                },
                J = {
                    argument: Z,
                    metadata: Y.metadata,
                    call: new GM.ClientReadableStreamImpl(Q),
                    channel: this[G$],
                    methodDefinition: W,
                    callOptions: Y.options
                };
            if (this[NP]) J = this[NP](J);
            let X = J.call,
                V = {
                    clientInterceptors: this[qt],
                    clientInterceptorProviders: this[Nt],
                    callInterceptors: (F = J.callOptions.interceptors) !== null && F !== void 0 ? F : [],
                    callInterceptorProviders: (I = J.callOptions.interceptor_providers) !== null && I !== void 0 ? I : []
                },
                K = CP1.getInterceptingCall(V, J.methodDefinition, J.callOptions, J.channel);
            X.call = K;
            let C = !1,
                H = new Error;
            return K.start(J.metadata, {
                onReceiveMetadata(z) {
                    X.emit("metadata", z)
                },
                onReceiveMessage(z) {
                    X.push(z)
                },
                onReceiveStatus(z) {
                    if (C) return;
                    if (C = !0, X.push(null), z.code !== Wx.Status.OK) {
                        let $ = Lt(H);
                        X.emit("error", GM.callErrorFromStatus(z, $))
                    }
                    H = null, X.emit("status", z)
                }
            }), K.sendMessage(Z), K.halfClose(), X
        }
        makeBidiStreamRequest(A, B, Q, Z, D) {
            var G, F;
            let I = this.checkMetadataAndOptions(Z, D),
                Y = {
                    path: A,
                    requestStream: !0,
                    responseStream: !0,
                    requestSerialize: B,
                    responseDeserialize: Q
                },
                W = {
                    metadata: I.metadata,
                    call: new GM.ClientDuplexStreamImpl(B, Q),
                    channel: this[G$],
                    methodDefinition: Y,
                    callOptions: I.options
                };
            if (this[NP]) W = this[NP](W);
            let J = W.call,
                X = {
                    clientInterceptors: this[qt],
                    clientInterceptorProviders: this[Nt],
                    callInterceptors: (G = W.callOptions.interceptors) !== null && G !== void 0 ? G : [],
                    callInterceptorProviders: (F = W.callOptions.interceptor_providers) !== null && F !== void 0 ? F : []
                },
                V = CP1.getInterceptingCall(X, W.methodDefinition, W.callOptions, W.channel);
            J.call = V;
            let K = !1,
                C = new Error;
            return V.start(W.metadata, {
                onReceiveMetadata(H) {
                    J.emit("metadata", H)
                },
                onReceiveMessage(H) {
                    J.push(H)
                },
                onReceiveStatus(H) {
                    if (K) return;
                    if (K = !0, J.push(null), H.code !== Wx.Status.OK) {
                        let z = Lt(C);
                        J.emit("error", GM.callErrorFromStatus(H, z))
                    }
                    C = null, J.emit("status", H)
                }
            }), J
        }
    }
    Ns2.Client = qs2
});