var Jn = E((bQ5, JMA) => {
    var _5 = W1("node:diagnostics_channel"),
        p10 = W1("node:util"),
        bE1 = p10.debuglog("undici"),
        l10 = p10.debuglog("fetch"),
        gh = p10.debuglog("websocket"),
        WMA = !1,
        ZMQ = {
            beforeConnect: _5.channel("undici:client:beforeConnect"),
            connected: _5.channel("undici:client:connected"),
            connectError: _5.channel("undici:client:connectError"),
            sendHeaders: _5.channel("undici:client:sendHeaders"),
            create: _5.channel("undici:request:create"),
            bodySent: _5.channel("undici:request:bodySent"),
            headers: _5.channel("undici:request:headers"),
            trailers: _5.channel("undici:request:trailers"),
            error: _5.channel("undici:request:error"),
            open: _5.channel("undici:websocket:open"),
            close: _5.channel("undici:websocket:close"),
            socketError: _5.channel("undici:websocket:socket_error"),
            ping: _5.channel("undici:websocket:ping"),
            pong: _5.channel("undici:websocket:pong")
        };
    if (bE1.enabled || l10.enabled) {
        let A = l10.enabled ? l10 : bE1;
        _5.channel("undici:client:beforeConnect").subscribe((B) => {
            let {
                connectParams: {
                    version: Q,
                    protocol: Z,
                    port: D,
                    host: G
                }
            } = B;
            A("connecting to %s using %s%s", `${G}${D?`:${D}`:""}`, Z, Q)
        }), _5.channel("undici:client:connected").subscribe((B) => {
            let {
                connectParams: {
                    version: Q,
                    protocol: Z,
                    port: D,
                    host: G
                }
            } = B;
            A("connected to %s using %s%s", `${G}${D?`:${D}`:""}`, Z, Q)
        }), _5.channel("undici:client:connectError").subscribe((B) => {
            let {
                connectParams: {
                    version: Q,
                    protocol: Z,
                    port: D,
                    host: G
                },
                error: F
            } = B;
            A("connection to %s using %s%s errored - %s", `${G}${D?`:${D}`:""}`, Z, Q, F.message)
        }), _5.channel("undici:client:sendHeaders").subscribe((B) => {
            let {
                request: {
                    method: Q,
                    path: Z,
                    origin: D
                }
            } = B;
            A("sending request to %s %s/%s", Q, D, Z)
        }), _5.channel("undici:request:headers").subscribe((B) => {
            let {
                request: {
                    method: Q,
                    path: Z,
                    origin: D
                },
                response: {
                    statusCode: G
                }
            } = B;
            A("received response to %s %s/%s - HTTP %d", Q, D, Z, G)
        }), _5.channel("undici:request:trailers").subscribe((B) => {
            let {
                request: {
                    method: Q,
                    path: Z,
                    origin: D
                }
            } = B;
            A("trailers received from %s %s/%s", Q, D, Z)
        }), _5.channel("undici:request:error").subscribe((B) => {
            let {
                request: {
                    method: Q,
                    path: Z,
                    origin: D
                },
                error: G
            } = B;
            A("request to %s %s/%s errored - %s", Q, D, Z, G.message)
        }), WMA = !0
    }
    if (gh.enabled) {
        if (!WMA) {
            let A = bE1.enabled ? bE1 : gh;
            _5.channel("undici:client:beforeConnect").subscribe((B) => {
                let {
                    connectParams: {
                        version: Q,
                        protocol: Z,
                        port: D,
                        host: G
                    }
                } = B;
                A("connecting to %s%s using %s%s", G, D ? `:${D}` : "", Z, Q)
            }), _5.channel("undici:client:connected").subscribe((B) => {
                let {
                    connectParams: {
                        version: Q,
                        protocol: Z,
                        port: D,
                        host: G
                    }
                } = B;
                A("connected to %s%s using %s%s", G, D ? `:${D}` : "", Z, Q)
            }), _5.channel("undici:client:connectError").subscribe((B) => {
                let {
                    connectParams: {
                        version: Q,
                        protocol: Z,
                        port: D,
                        host: G
                    },
                    error: F
                } = B;
                A("connection to %s%s using %s%s errored - %s", G, D ? `:${D}` : "", Z, Q, F.message)
            }), _5.channel("undici:client:sendHeaders").subscribe((B) => {
                let {
                    request: {
                        method: Q,
                        path: Z,
                        origin: D
                    }
                } = B;
                A("sending request to %s %s/%s", Q, D, Z)
            })
        }
        _5.channel("undici:websocket:open").subscribe((A) => {
            let {
                address: {
                    address: B,
                    port: Q
                }
            } = A;
            gh("connection opened %s%s", B, Q ? `:${Q}` : "")
        }), _5.channel("undici:websocket:close").subscribe((A) => {
            let {
                websocket: B,
                code: Q,
                reason: Z
            } = A;
            gh("closed connection to %s - %s %s", B.url, Q, Z)
        }), _5.channel("undici:websocket:socket_error").subscribe((A) => {
            gh("connection errored - %s", A.message)
        }), _5.channel("undici:websocket:ping").subscribe((A) => {
            gh("ping received")
        }), _5.channel("undici:websocket:pong").subscribe((A) => {
            gh("pong received")
        })
    }
    JMA.exports = {
        channels: ZMQ
    }
});