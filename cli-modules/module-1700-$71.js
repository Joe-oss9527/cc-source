var $71 = E((J3) => {
    Object.defineProperty(J3, "__esModule", {
        value: !0
    });
    J3.experimental = J3.ServerInterceptingCall = J3.ResponderBuilder = J3.ServerListenerBuilder = J3.addAdminServicesToServer = J3.getChannelzHandlers = J3.getChannelzServiceDefinition = J3.InterceptorConfigurationError = J3.InterceptingCall = J3.RequesterBuilder = J3.ListenerBuilder = J3.StatusBuilder = J3.getClientChannel = J3.ServerCredentials = J3.Server = J3.setLogVerbosity = J3.setLogger = J3.load = J3.loadObject = J3.CallCredentials = J3.ChannelCredentials = J3.waitForClientReady = J3.closeClient = J3.Channel = J3.makeGenericClientConstructor = J3.makeClientConstructor = J3.loadPackageDefinition = J3.Client = J3.compressionAlgorithms = J3.propagate = J3.connectivityState = J3.status = J3.logVerbosity = J3.Metadata = J3.credentials = void 0;
    var CS1 = QP1();
    Object.defineProperty(J3, "CallCredentials", {
        enumerable: !0,
        get: function() {
            return CS1.CallCredentials
        }
    });
    var q$6 = EJ0();
    Object.defineProperty(J3, "Channel", {
        enumerable: !0,
        get: function() {
            return q$6.ChannelImplementation
        }
    });
    var N$6 = TX0();
    Object.defineProperty(J3, "compressionAlgorithms", {
        enumerable: !0,
        get: function() {
            return N$6.CompressionAlgorithms
        }
    });
    var L$6 = NE();
    Object.defineProperty(J3, "connectivityState", {
        enumerable: !0,
        get: function() {
            return L$6.ConnectivityState
        }
    });
    var HS1 = u31();
    Object.defineProperty(J3, "ChannelCredentials", {
        enumerable: !0,
        get: function() {
            return HS1.ChannelCredentials
        }
    });
    var m1B = zJ0();
    Object.defineProperty(J3, "Client", {
        enumerable: !0,
        get: function() {
            return m1B.Client
        }
    });
    var zV0 = b6();
    Object.defineProperty(J3, "logVerbosity", {
        enumerable: !0,
        get: function() {
            return zV0.LogVerbosity
        }
    });
    Object.defineProperty(J3, "status", {
        enumerable: !0,
        get: function() {
            return zV0.Status
        }
    });
    Object.defineProperty(J3, "propagate", {
        enumerable: !0,
        get: function() {
            return zV0.Propagate
        }
    });
    var d1B = G7(),
        EV0 = wJ0();
    Object.defineProperty(J3, "loadPackageDefinition", {
        enumerable: !0,
        get: function() {
            return EV0.loadPackageDefinition
        }
    });
    Object.defineProperty(J3, "makeClientConstructor", {
        enumerable: !0,
        get: function() {
            return EV0.makeClientConstructor
        }
    });
    Object.defineProperty(J3, "makeGenericClientConstructor", {
        enumerable: !0,
        get: function() {
            return EV0.makeClientConstructor
        }
    });
    var M$6 = GJ();
    Object.defineProperty(J3, "Metadata", {
        enumerable: !0,
        get: function() {
            return M$6.Metadata
        }
    });
    var R$6 = ne2();
    Object.defineProperty(J3, "Server", {
        enumerable: !0,
        get: function() {
            return R$6.Server
        }
    });
    var O$6 = DS1();
    Object.defineProperty(J3, "ServerCredentials", {
        enumerable: !0,
        get: function() {
            return O$6.ServerCredentials
        }
    });
    var T$6 = oe2();
    Object.defineProperty(J3, "StatusBuilder", {
        enumerable: !0,
        get: function() {
            return T$6.StatusBuilder
        }
    });
    J3.credentials = {
        combineChannelCredentials: (A, ...B) => {
            return B.reduce((Q, Z) => Q.compose(Z), A)
        },
        combineCallCredentials: (A, ...B) => {
            return B.reduce((Q, Z) => Q.compose(Z), A)
        },
        createInsecure: HS1.ChannelCredentials.createInsecure,
        createSsl: HS1.ChannelCredentials.createSsl,
        createFromSecureContext: HS1.ChannelCredentials.createFromSecureContext,
        createFromMetadataGenerator: CS1.CallCredentials.createFromMetadataGenerator,
        createFromGoogleCredential: CS1.CallCredentials.createFromGoogleCredential,
        createEmpty: CS1.CallCredentials.createEmpty
    };
    var P$6 = (A) => A.close();
    J3.closeClient = P$6;
    var S$6 = (A, B, Q) => A.waitForReady(B, Q);
    J3.waitForClientReady = S$6;
    var j$6 = (A, B) => {
        throw new Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead")
    };
    J3.loadObject = j$6;
    var y$6 = (A, B, Q) => {
        throw new Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead")
    };
    J3.load = y$6;
    var k$6 = (A) => {
        d1B.setLogger(A)
    };
    J3.setLogger = k$6;
    var _$6 = (A) => {
        d1B.setLoggerVerbosity(A)
    };
    J3.setLogVerbosity = _$6;
    var x$6 = (A) => {
        return m1B.Client.prototype.getChannel.call(A)
    };
    J3.getClientChannel = x$6;
    var zS1 = CJ0();
    Object.defineProperty(J3, "ListenerBuilder", {
        enumerable: !0,
        get: function() {
            return zS1.ListenerBuilder
        }
    });
    Object.defineProperty(J3, "RequesterBuilder", {
        enumerable: !0,
        get: function() {
            return zS1.RequesterBuilder
        }
    });
    Object.defineProperty(J3, "InterceptingCall", {
        enumerable: !0,
        get: function() {
            return zS1.InterceptingCall
        }
    });
    Object.defineProperty(J3, "InterceptorConfigurationError", {
        enumerable: !0,
        get: function() {
            return zS1.InterceptorConfigurationError
        }
    });
    var c1B = Vm();
    Object.defineProperty(J3, "getChannelzServiceDefinition", {
        enumerable: !0,
        get: function() {
            return c1B.getChannelzServiceDefinition
        }
    });
    Object.defineProperty(J3, "getChannelzHandlers", {
        enumerable: !0,
        get: function() {
            return c1B.getChannelzHandlers
        }
    });
    var v$6 = KP1();
    Object.defineProperty(J3, "addAdminServicesToServer", {
        enumerable: !0,
        get: function() {
            return v$6.addAdminServicesToServer
        }
    });
    var UV0 = aX0();
    Object.defineProperty(J3, "ServerListenerBuilder", {
        enumerable: !0,
        get: function() {
            return UV0.ServerListenerBuilder
        }
    });
    Object.defineProperty(J3, "ResponderBuilder", {
        enumerable: !0,
        get: function() {
            return UV0.ResponderBuilder
        }
    });
    Object.defineProperty(J3, "ServerInterceptingCall", {
        enumerable: !0,
        get: function() {
            return UV0.ServerInterceptingCall
        }
    });
    var b$6 = QV0();
    J3.experimental = b$6;
    var f$6 = EX0(),
        h$6 = w1B(),
        g$6 = R1B(),
        u$6 = YS1(),
        m$6 = k1B(),
        d$6 = u1B(),
        c$6 = Vm();
    (() => {
        f$6.setup(), h$6.setup(), g$6.setup(), u$6.setup(), m$6.setup(), d$6.setup(), c$6.setup()
    })()
});