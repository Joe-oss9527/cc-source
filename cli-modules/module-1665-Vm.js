var Vm = E((uo2) => {
    var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2236/node_modules/@grpc/grpc-js/build/src";
    Object.defineProperty(uo2, "__esModule", {
        value: !0
    });
    uo2.registerChannelzSocket = uo2.registerChannelzServer = uo2.registerChannelzSubchannel = uo2.registerChannelzChannel = uo2.ChannelzCallTrackerStub = uo2.ChannelzCallTracker = uo2.ChannelzChildrenTrackerStub = uo2.ChannelzChildrenTracker = uo2.ChannelzTrace = uo2.ChannelzTraceStub = void 0;
    uo2.unregisterChannelzRef = Bz6;
    uo2.getChannelzHandlers = ho2;
    uo2.getChannelzServiceDefinition = go2;
    uo2.setup = Vz6;
    var uP1 = W1("net"),
        Xm = oa2(),
        I71 = NE(),
        Y71 = b6(),
        oH6 = LE(),
        tH6 = KP1(),
        eH6 = wJ0();

    function IX0(A) {
        return {
            channel_id: A.id,
            name: A.name
        }
    }

    function YX0(A) {
        return {
            subchannel_id: A.id,
            name: A.name
        }
    }

    function Az6(A) {
        return {
            server_id: A.id
        }
    }

    function mP1(A) {
        return {
            socket_id: A.id,
            name: A.name
        }
    }
    var To2 = 32,
        WX0 = 100;
    class yo2 {
        constructor() {
            this.events = [], this.creationTimestamp = new Date, this.eventsLogged = 0
        }
        addTrace() {}
        getTraceMessage() {
            return {
                creation_timestamp: VM(this.creationTimestamp),
                num_events_logged: this.eventsLogged,
                events: []
            }
        }
    }
    uo2.ChannelzTraceStub = yo2;
    class ko2 {
        constructor() {
            this.events = [], this.eventsLogged = 0, this.creationTimestamp = new Date
        }
        addTrace(A, B, Q) {
            let Z = new Date;
            if (this.events.push({
                    description: B,
                    severity: A,
                    timestamp: Z,
                    childChannel: (Q === null || Q === void 0 ? void 0 : Q.kind) === "channel" ? Q : void 0,
                    childSubchannel: (Q === null || Q === void 0 ? void 0 : Q.kind) === "subchannel" ? Q : void 0
                }), this.events.length >= To2 * 2) this.events = this.events.slice(To2);
            this.eventsLogged += 1
        }
        getTraceMessage() {
            return {
                creation_timestamp: VM(this.creationTimestamp),
                num_events_logged: this.eventsLogged,
                events: this.events.map((A) => {
                    return {
                        description: A.description,
                        severity: A.severity,
                        timestamp: VM(A.timestamp),
                        channel_ref: A.childChannel ? IX0(A.childChannel) : null,
                        subchannel_ref: A.childSubchannel ? YX0(A.childSubchannel) : null
                    }
                })
            }
        }
    }
    uo2.ChannelzTrace = ko2;
    class JX0 {
        constructor() {
            this.channelChildren = new Xm.OrderedMap, this.subchannelChildren = new Xm.OrderedMap, this.socketChildren = new Xm.OrderedMap, this.trackerMap = {
                ["channel"]: this.channelChildren,
                ["subchannel"]: this.subchannelChildren,
                ["socket"]: this.socketChildren
            }
        }
        refChild(A) {
            let B = this.trackerMap[A.kind],
                Q = B.find(A.id);
            if (Q.equals(B.end())) B.setElement(A.id, {
                ref: A,
                count: 1
            }, Q);
            else Q.pointer[1].count += 1
        }
        unrefChild(A) {
            let B = this.trackerMap[A.kind],
                Q = B.getElementByKey(A.id);
            if (Q !== void 0) {
                if (Q.count -= 1, Q.count === 0) B.eraseElementByKey(A.id)
            }
        }
        getChildLists() {
            return {
                channels: this.channelChildren,
                subchannels: this.subchannelChildren,
                sockets: this.socketChildren
            }
        }
    }
    uo2.ChannelzChildrenTracker = JX0;
    class _o2 extends JX0 {
        refChild() {}
        unrefChild() {}
    }
    uo2.ChannelzChildrenTrackerStub = _o2;
    class XX0 {
        constructor() {
            this.callsStarted = 0, this.callsSucceeded = 0, this.callsFailed = 0, this.lastCallStartedTimestamp = null
        }
        addCallStarted() {
            this.callsStarted += 1, this.lastCallStartedTimestamp = new Date
        }
        addCallSucceeded() {
            this.callsSucceeded += 1
        }
        addCallFailed() {
            this.callsFailed += 1
        }
    }
    uo2.ChannelzCallTracker = XX0;
    class xo2 extends XX0 {
        addCallStarted() {}
        addCallSucceeded() {}
        addCallFailed() {}
    }
    uo2.ChannelzCallTrackerStub = xo2;
    var TP = {
            ["channel"]: new Xm.OrderedMap,
            ["subchannel"]: new Xm.OrderedMap,
            ["server"]: new Xm.OrderedMap,
            ["socket"]: new Xm.OrderedMap
        },
        dP1 = (A) => {
            let B = 1;

            function Q() {
                return B++
            }
            let Z = TP[A];
            return (D, G, F) => {
                let I = Q(),
                    Y = {
                        id: I,
                        name: D,
                        kind: A
                    };
                if (F) Z.setElement(I, {
                    ref: Y,
                    getInfo: G
                });
                return Y
            }
        };
    uo2.registerChannelzChannel = dP1("channel");
    uo2.registerChannelzSubchannel = dP1("subchannel");
    uo2.registerChannelzServer = dP1("server");
    uo2.registerChannelzSocket = dP1("socket");

    function Bz6(A) {
        TP[A.kind].eraseElementByKey(A.id)
    }

    function Qz6(A) {
        let B = Number.parseInt(A, 16);
        return [B / 256 | 0, B % 256]
    }

    function Po2(A) {
        if (A === "") return [];
        let B = A.split(":").map((Z) => Qz6(Z));
        return [].concat(...B)
    }

    function Zz6(A) {
        return uP1.isIPv6(A) && A.toLowerCase().startsWith("::ffff:") && uP1.isIPv4(A.substring(7))
    }

    function So2(A) {
        return Buffer.from(Uint8Array.from(A.split(".").map((B) => Number.parseInt(B))))
    }

    function Dz6(A) {
        if (uP1.isIPv4(A)) return So2(A);
        else if (Zz6(A)) return So2(A.substring(7));
        else if (uP1.isIPv6(A)) {
            let B, Q, Z = A.indexOf("::");
            if (Z === -1) B = A, Q = "";
            else B = A.substring(0, Z), Q = A.substring(Z + 2);
            let D = Buffer.from(Po2(B)),
                G = Buffer.from(Po2(Q)),
                F = Buffer.alloc(16 - D.length - G.length, 0);
            return Buffer.concat([D, F, G])
        } else return null
    }

    function vo2(A) {
        switch (A) {
            case I71.ConnectivityState.CONNECTING:
                return {
                    state: "CONNECTING"
                };
            case I71.ConnectivityState.IDLE:
                return {
                    state: "IDLE"
                };
            case I71.ConnectivityState.READY:
                return {
                    state: "READY"
                };
            case I71.ConnectivityState.SHUTDOWN:
                return {
                    state: "SHUTDOWN"
                };
            case I71.ConnectivityState.TRANSIENT_FAILURE:
                return {
                    state: "TRANSIENT_FAILURE"
                };
            default:
                return {
                    state: "UNKNOWN"
                }
        }
    }

    function VM(A) {
        if (!A) return null;
        let B = A.getTime();
        return {
            seconds: B / 1000 | 0,
            nanos: B % 1000 * 1e6
        }
    }

    function bo2(A) {
        let B = A.getInfo(),
            Q = [],
            Z = [];
        return B.children.channels.forEach((D) => {
            Q.push(IX0(D[1].ref))
        }), B.children.subchannels.forEach((D) => {
            Z.push(YX0(D[1].ref))
        }), {
            ref: IX0(A.ref),
            data: {
                target: B.target,
                state: vo2(B.state),
                calls_started: B.callTracker.callsStarted,
                calls_succeeded: B.callTracker.callsSucceeded,
                calls_failed: B.callTracker.callsFailed,
                last_call_started_timestamp: VM(B.callTracker.lastCallStartedTimestamp),
                trace: B.trace.getTraceMessage()
            },
            channel_ref: Q,
            subchannel_ref: Z
        }
    }

    function Gz6(A, B) {
        let Q = parseInt(A.request.channel_id, 10),
            Z = TP.channel.getElementByKey(Q);
        if (Z === void 0) {
            B({
                code: Y71.Status.NOT_FOUND,
                details: "No channel data found for id " + Q
            });
            return
        }
        B(null, {
            channel: bo2(Z)
        })
    }

    function Fz6(A, B) {
        let Q = parseInt(A.request.max_results, 10) || WX0,
            Z = [],
            D = parseInt(A.request.start_channel_id, 10),
            G = TP.channel,
            F;
        for (F = G.lowerBound(D); !F.equals(G.end()) && Z.length < Q; F = F.next()) Z.push(bo2(F.pointer[1]));
        B(null, {
            channel: Z,
            end: F.equals(G.end())
        })
    }

    function fo2(A) {
        let B = A.getInfo(),
            Q = [];
        return B.listenerChildren.sockets.forEach((Z) => {
            Q.push(mP1(Z[1].ref))
        }), {
            ref: Az6(A.ref),
            data: {
                calls_started: B.callTracker.callsStarted,
                calls_succeeded: B.callTracker.callsSucceeded,
                calls_failed: B.callTracker.callsFailed,
                last_call_started_timestamp: VM(B.callTracker.lastCallStartedTimestamp),
                trace: B.trace.getTraceMessage()
            },
            listen_socket: Q
        }
    }

    function Iz6(A, B) {
        let Q = parseInt(A.request.server_id, 10),
            D = TP.server.getElementByKey(Q);
        if (D === void 0) {
            B({
                code: Y71.Status.NOT_FOUND,
                details: "No server data found for id " + Q
            });
            return
        }
        B(null, {
            server: fo2(D)
        })
    }

    function Yz6(A, B) {
        let Q = parseInt(A.request.max_results, 10) || WX0,
            Z = parseInt(A.request.start_server_id, 10),
            D = TP.server,
            G = [],
            F;
        for (F = D.lowerBound(Z); !F.equals(D.end()) && G.length < Q; F = F.next()) G.push(fo2(F.pointer[1]));
        B(null, {
            server: G,
            end: F.equals(D.end())
        })
    }

    function Wz6(A, B) {
        let Q = parseInt(A.request.subchannel_id, 10),
            Z = TP.subchannel.getElementByKey(Q);
        if (Z === void 0) {
            B({
                code: Y71.Status.NOT_FOUND,
                details: "No subchannel data found for id " + Q
            });
            return
        }
        let D = Z.getInfo(),
            G = [];
        D.children.sockets.forEach((I) => {
            G.push(mP1(I[1].ref))
        });
        let F = {
            ref: YX0(Z.ref),
            data: {
                target: D.target,
                state: vo2(D.state),
                calls_started: D.callTracker.callsStarted,
                calls_succeeded: D.callTracker.callsSucceeded,
                calls_failed: D.callTracker.callsFailed,
                last_call_started_timestamp: VM(D.callTracker.lastCallStartedTimestamp),
                trace: D.trace.getTraceMessage()
            },
            socket_ref: G
        };
        B(null, {
            subchannel: F
        })
    }

    function jo2(A) {
        var B;
        if (oH6.isTcpSubchannelAddress(A)) return {
            address: "tcpip_address",
            tcpip_address: {
                ip_address: (B = Dz6(A.host)) !== null && B !== void 0 ? B : void 0,
                port: A.port
            }
        };
        else return {
            address: "uds_address",
            uds_address: {
                filename: A.path
            }
        }
    }

    function Jz6(A, B) {
        var Q, Z, D, G, F;
        let I = parseInt(A.request.socket_id, 10),
            Y = TP.socket.getElementByKey(I);
        if (Y === void 0) {
            B({
                code: Y71.Status.NOT_FOUND,
                details: "No socket data found for id " + I
            });
            return
        }
        let W = Y.getInfo(),
            J = W.security ? {
                model: "tls",
                tls: {
                    cipher_suite: W.security.cipherSuiteStandardName ? "standard_name" : "other_name",
                    standard_name: (Q = W.security.cipherSuiteStandardName) !== null && Q !== void 0 ? Q : void 0,
                    other_name: (Z = W.security.cipherSuiteOtherName) !== null && Z !== void 0 ? Z : void 0,
                    local_certificate: (D = W.security.localCertificate) !== null && D !== void 0 ? D : void 0,
                    remote_certificate: (G = W.security.remoteCertificate) !== null && G !== void 0 ? G : void 0
                }
            } : null,
            X = {
                ref: mP1(Y.ref),
                local: W.localAddress ? jo2(W.localAddress) : null,
                remote: W.remoteAddress ? jo2(W.remoteAddress) : null,
                remote_name: (F = W.remoteName) !== null && F !== void 0 ? F : void 0,
                security: J,
                data: {
                    keep_alives_sent: W.keepAlivesSent,
                    streams_started: W.streamsStarted,
                    streams_succeeded: W.streamsSucceeded,
                    streams_failed: W.streamsFailed,
                    last_local_stream_created_timestamp: VM(W.lastLocalStreamCreatedTimestamp),
                    last_remote_stream_created_timestamp: VM(W.lastRemoteStreamCreatedTimestamp),
                    messages_received: W.messagesReceived,
                    messages_sent: W.messagesSent,
                    last_message_received_timestamp: VM(W.lastMessageReceivedTimestamp),
                    last_message_sent_timestamp: VM(W.lastMessageSentTimestamp),
                    local_flow_control_window: W.localFlowControlWindow ? {
                        value: W.localFlowControlWindow
                    } : null,
                    remote_flow_control_window: W.remoteFlowControlWindow ? {
                        value: W.remoteFlowControlWindow
                    } : null
                }
            };
        B(null, {
            socket: X
        })
    }

    function Xz6(A, B) {
        let Q = parseInt(A.request.server_id, 10),
            Z = TP.server.getElementByKey(Q);
        if (Z === void 0) {
            B({
                code: Y71.Status.NOT_FOUND,
                details: "No server data found for id " + Q
            });
            return
        }
        let D = parseInt(A.request.start_socket_id, 10),
            G = parseInt(A.request.max_results, 10) || WX0,
            I = Z.getInfo().sessionChildren.sockets,
            Y = [],
            W;
        for (W = I.lowerBound(D); !W.equals(I.end()) && Y.length < G; W = W.next()) Y.push(mP1(W.pointer[1].ref));
        B(null, {
            socket_ref: Y,
            end: W.equals(I.end())
        })
    }

    function ho2() {
        return {
            GetChannel: Gz6,
            GetTopChannels: Fz6,
            GetServer: Iz6,
            GetServers: Yz6,
            GetSubchannel: Wz6,
            GetSocket: Jz6,
            GetServerSockets: Xz6
        }
    }
    var gP1 = null;

    function go2() {
        if (gP1) return gP1;
        let A = Oo2().loadSync,
            B = A("channelz.proto", {
                keepCase: !0,
                longs: String,
                enums: String,
                defaults: !0,
                oneofs: !0,
                includeDirs: [`${__dirname}/../../proto`]
            });
        return gP1 = eH6.loadPackageDefinition(B).grpc.channelz.v1.Channelz.service, gP1
    }

    function Vz6() {
        tH6.registerAdminService(go2, ho2)
    }
});